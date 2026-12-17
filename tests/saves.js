// Sauvegardes anciennes : node tests/saves.js
// Charge dans la version courante des sauvegardes ecrites par d'anciennes versions (tests/saves/vNNN.json : en pleine vague, en fin de simulation, et retour apres 8 h d'absence),
// passe les ecrans d'accueil au doigt, puis joue 20 minutes simulees. Echec si une erreur survient, si la progression (record, Anneaux, graines, ameliorations, reliques, or)
// ou la partie en cours (vague, gardiens, benedictions, chemin, menace) change au chargement, si la copie de secours est utilisee ou si une valeur devient NaN. Rapport : tests/sauvegardes.json
// Ajouter une sauvegarde : jouer la version voulue, copier localStorage.sylve2 dans tests/saves/vNNN.json sous la forme {"version":NNN,"mid":"...","end":"..."}.
const {chromium}=require('playwright');const http=require('http'),fs=require('fs'),path=require('path');
const ROOT=path.join(__dirname,'..'),DIR=path.join(__dirname,'saves');
const srv=http.createServer((q,r)=>{const f=path.join(ROOT,decodeURIComponent(q.url.split('?')[0]).replace(/\/$/,'/index.html'));
 fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end();return}r.writeHead(200,{'content-type':f.endsWith('.js')?'text/javascript':f.endsWith('.json')?'application/json':'text/html'});r.end(d)})}).listen(0);
(async()=>{const port=srv.address().port,b=await chromium.launch(),res=[];
 for(const f of fs.readdirSync(DIR).filter(f=>f.endsWith('.json')).sort()){const sv=JSON.parse(fs.readFileSync(path.join(DIR,f),'utf8'));
  for(const kind of ['mid','end','absence']){const old=JSON.parse(sv[kind==='absence'?'mid':kind]);old.t=Date.now()-(kind==='absence'?8*3600e3:20e3);
   const ctx=await b.newContext({viewport:{width:360,height:640},hasTouch:true}),p=await ctx.newPage(),errs=[];p.on('pageerror',e=>errs.push(e.message));
   await p.addInitScript(s=>{if(!sessionStorage.getItem('_inj')){sessionStorage.setItem('_inj','1');localStorage.setItem('sylve2',s)}},JSON.stringify(old));
   await p.goto(`http://localhost:${port}/index.html`);await p.waitForTimeout(1500);
   const st=()=>p.evaluate(()=>({ERR,RESTORED,REPAIRED,scr:S.title?'titre':S.away?'retour':S.news?'nouveautes':S.gift?'cadeau':'jeu',best:S.best||0,rings:S.rings||0,gold:S.gold||0,seeds:Math.round(S.seeds),up:JSON.stringify(S.up),relics:(S.relics||[]).length,wave:S.wave,guards:S.guards.map(u=>u.type+u.lv).join(),bn:JSON.stringify(S.bn||{}),var:S.var||null,mn:S.mn||null}));
   const s0=await st(),diff=[];
   for(const k of ['best','rings','gold'])if((old[k]||0)!==s0[k])diff.push(k);
   if(JSON.stringify(old.up)!==s0.up)diff.push('up');if((old.relics||[]).length!==s0.relics)diff.push('relics');
   if(Math.abs(Math.round(old.seeds)-s0.seeds)>1)diff.push('seeds');
   if(old.wave!==s0.wave)diff.push('wave');if((old.guards||[]).map(u=>u.type+u.lv).join()!==s0.guards)diff.push('guards');
   if(JSON.stringify(old.bn||{})!==s0.bn)diff.push('bn');if((old.var||null)!==s0.var)diff.push('var');if((old.mn||null)!==s0.mn)diff.push('mn');
   const seq=[];for(let i=0;i<8;i++){const s=await st();seq.push(s.scr);if(s.scr==='jeu')break;await p.touchscreen.tap(180,560);await p.waitForTimeout(350)}
   if(seq[seq.length-1]!=='jeu')diff.push('accueil bloque');if(kind==='absence'&&!seq.includes('retour'))diff.push('pas de gain hors ligne');
   const sim=await p.evaluate(()=>{window.NODAILY=true;const dt=0.05,keys=Object.keys(B.guardians),nan=[];let over=0,maxW=0;
    try{for(let s=0;s<24000;s++){if(s%20==0){if(S.over){over++;S=fresh(S);S.title=false}
       if(S.bnP){const o=S.bnP.o;bnTake(o[Math.floor(Math.random()*o.length)])}
       if(S.cfP){const o=S.cfP.o;cfTake(o[Math.floor(Math.random()*o.length)])}
       if(autoOk())S.auto=1;
       for(let i=0;i<B.stages[stage()].slots;i++){if(S.guards.find(u=>u.slot==i))continue;const ok=keys.filter(k=>!glk(B.guardians[k])&&S.sap>=B.guardians[k].cost);if(ok.length){const k=ok[Math.floor(Math.random()*ok.length)];S.sap-=B.guardians[k].cost;S.guards.push({slot:i,type:k,lv:1,cd:0})}}
       const up=S.guards.filter(u=>u.lv<5).map(u=>({u,c:Math.floor(B.upgradeBase*Math.pow(B.upgradeGrowth,u.lv-1))})).sort((a,b)=>a.c-b.c)[0];if(up&&S.sap>=up.c){S.sap-=up.c;up.u.lv++}}
      update(dt);if(S.wave>maxW)maxW=S.wave;if(s%150==0)draw();
      if(s%4000==0){S.menu=true;for(const v of [null,'stats','codex','opt']){S.view=v;draw()}S.menu=false;S.view=null}}
     save();const walk=(x,q,d)=>{if(d>4||x==null)return;if(typeof x==='number'){if(!isFinite(x))nan.push(q)}else if(typeof x==='object')for(const k in x)walk(x[k],q+'.'+k,d+1)};walk(JSON.parse(localStorage.getItem('sylve2')),'S',0)}catch(e){return{exc:e.message}}
    return{ERR,over,maxW,nan:nan.slice(0,6)}});
   const fail=!!(errs.length||s0.ERR||s0.RESTORED||s0.REPAIRED||diff.length||sim.exc||sim.ERR||(sim.nan&&sim.nan.length));
   res.push({sauvegarde:f.replace('.json','')+' '+kind,record:s0.best,vague:s0.wave,accueil:seq.join(' > '),ecarts:diff,erreurs:errs.concat(s0.ERR||[],sim.exc||[],sim.ERR||[]),nan:sim.nan||[],parties:sim.over,vague_max:sim.maxW,resultat:fail?'ECHEC':'OK'});
   console.log((fail?'ECHEC ':'ok    ')+res[res.length-1].sauvegarde.padEnd(14),'record',s0.best,'vague',s0.wave,'|',seq.join(' > '),'| 20 min :',sim.exc||(sim.over+' parties, vague max '+sim.maxW),diff.length?'| ECARTS '+diff.join(', '):'',errs.length?'| '+errs[0]:'');
   await ctx.close()}}
 await b.close();srv.close();const bad=res.filter(r=>r.resultat!=='OK').length;
 fs.writeFileSync(path.join(__dirname,'sauvegardes.json'),JSON.stringify({date:new Date().toISOString(),version:JSON.parse(fs.readFileSync(path.join(ROOT,'data/balance.json'),'utf8')).build,cas:res,resultat:bad?'ECHEC':'OK'},null,1));
 console.log(bad?'ECHEC ('+bad+' cas)':'OK');process.exit(bad?1:0)})();
