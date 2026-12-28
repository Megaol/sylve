// Tests automatiques Sylve : node tests/check.js [heures simulees]
// 1) smoke : le jeu charge et dessine chaque biome sans erreur
// 2) simulation : un joueur-robot joue N heures (temps simule), on mesure la progression. Benedictions : robot de tests/bnbot.js qui lit les cartes et relance (joueur moyen : equipe variee). BN=rand : choix au hasard ; BN=expert : suit aussi un plan d'equipe et remplace ses gardiens. Menaces : le robot ne pose pas un type gene et remplace ses gardiens genes pas encore evolues (BN=expert : tous ; BN=rand : il ne lit pas l'annonce)
const {chromium}=require('playwright');const http=require('http'),fs=require('fs'),path=require('path');
const ROOT=path.join(__dirname,'..'),HOURS=+(process.argv[2]||3);
const srv=http.createServer((q,r)=>{const f=path.join(ROOT,decodeURIComponent(q.url.split('?')[0]).replace(/\/$/,'/index.html'));
 fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end();return}r.writeHead(200,{'content-type':f.endsWith('.js')?'text/javascript':f.endsWith('.json')?'application/json':'text/html'});r.end(d)})}).listen(0);
(async()=>{const port=srv.address().port,b=await chromium.launch(),p=await b.newPage({viewport:{width:360,height:640}});
 const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto(`http://localhost:${port}/index.html`);await p.waitForTimeout(1500);await p.addScriptTag({path:path.join(__dirname,'bnbot.js')});await p.evaluate(([pol,cf])=>{window.BNPOL=pol;window.MNBOT=pol!=='rand';window.CFPOL=cf||(pol==='rand'?'rand':pol==='expert'?'bot':'avg')},[process.env.BN||'smart',process.env.CF||'']);
 const smoke=await p.evaluate(()=>{const out=[];for(const w of [1,16,31,52,76,101]){try{S.title=false;S.tutDone=true;S.wave=w;S.total=5000;draw();out.push('ok')}catch(e){out.push(e.message)}}try{const w0=S.stats.wrath||0;S.mons=[];S.over=false;wrath();out.push(S.stats.wrath-w0===1?'ok':'colere compte '+(S.stats.wrath-w0)+' fois')}catch(e){out.push('colere: '+e.message)}
  // double benediction : au doigt, 2 cartes prises, 1 relance payee ; sans relance, une seule carte
  try{const q=(rr)=>{S.best=50;S.bn={};S.bnR=rr;S.maxhp=S.hp=100;S.bnP={o:['brume','gel','marque'],sel:-1,t:5,a:9,s:9};const r=twRect(),c=i=>{const k=bnRects(3)[i];S.bnP.a=S.bnP.s=9;bnTap(k.x+9,k.y+9);S.bnP.s=9;bnTap(k.x+9,k.y+9)};bnTap(r.x+9,r.y+9);c(0);const two=!!S.bnP;if(two)c(0);return[Object.keys(S.bn).join('+'),bnRr(),S.bnP?1:0,two?1:0].join(' ')};const a=q(2),z=q(0);out.push(a==='brume+gel 1 0 1'&&z==='brume 0 0 0'?'ok':'double benediction : '+a+' / '+z)}catch(e){out.push('double benediction : '+e.message)}
  // Regne de famille : offert a la 3e carte d'une famille, une seule fois, au doigt ; les autres familles ne montent plus ; chaque regle agit
  try{const go=(f,i)=>{S=fresh(null);Object.assign(S,{title:false,tutDone:true,best:80,bnQ:0,cfW:999,wave:41,bnW:41,timer:99});S.bn=f==='epine'?{lianes:1,venin:1,meute:1}:{};const L=B.boons.list.filter(t=>t.fam===f).map(t=>t.key);L.slice(0,2).forEach(k=>S.bn[k]=1);bnTake(L[2]);update(0.05);const o=S.bnP&&S.bnP.rg===f,r=bnRects(2)[i];for(let n=0;n<2&&S.bnP;n++){S.bnP.a=S.bnP.s=9;bnTap(r.x+9,r.y+9)}return o&&!S.bnP};
   const mo=(d)=>{const m={k:'ronceMonstre',x:CX+d,y:CY,hp:1e6,max:1e6,slow:0,sm:1};S.mons=[m];return m},R=[];
   R.push(go('givre',1)&&S.rg==='non'&&!rgO());S.bn.meute=1;bnTake('gel');update(0.05);R.push(!S.bnP);
   R.push(go('epine',0)&&rgO()==='epine'&&!rgUp(bnT('meute'))&&![...Array(40)].some(()=>bnRoll().includes('meute')));let m=mo(80);for(let i=0;i<20;i++)update(0.05);R.push(Math.hypot(m.x-CX,m.y-CY)>120);
   go('givre',0);m=mo(200);let fz=0;for(let i=0;i<200;i++){update(0.05);if(m.stun>0)fz=1}R.push(fz===1);
   go('chasse',0);S.guards=[{slot:0,type:'archer',lv:1,cd:999}];m=mo(150);for(let i=0;i<160;i++)update(0.05);R.push(m.hp<m.max);
   go('esprit',0);S.mons=[];S.hp=S.maxhp*0.5;const h=S.hp;wrath();for(let i=0;i<20;i++)update(0.05);R.push(S.hp>h);
   out.push(R.every(q=>q)?'ok':'regne : '+R.map(q=>q?1:0).join(''))}catch(e){out.push('regne : '+e.message)}
  // vagues : 3 sortes de monstres au plus, et l'apercu dit vrai (hors changement de monde)
  try{S=fresh(null);S.title=false;S.tutDone=true;S.best=80;S.cfW=999;S.wave=60;let ok=1;for(let i=0;i<12;i++){const n=wvNext();S.mons=[];S.bnQ=0;spawn();const K=new Set(S.mons.filter(m=>!B.monsters[m.k].boss).map(m=>m.k));if(K.size>B.maxTypes||(i&&!n.nw&&[...K].some(k=>!n.l.includes(k))))ok=0;S.bi=null}out.push(ok?'ok':'apercu de vague faux')}catch(e){out.push('apercu : '+e.message)}
  // offrir un gardien, au doigt : PV rendus selon sa part, gardien perdu, aucune seve ; refuse pendant l'attente et pour le dernier gardien ; Retirer rend toujours la seve
  try{S=fresh(null);S.title=false;S.tutDone=true;S.best=80;S.sap=1000;S.maxhp=100;S.hp=20;S.guards=[0,1,2,3].map(i=>({slot:i,type:'archer',lv:5,cd:0}));const c=k=>{const r=rmRects()[k];rmTap(r.x+9,r.y+9)};S.rm={slot:0};c('of');const a=[S.guards.length===3&&S.hp===80&&S.sap===1000&&S.ofN===1&&!S.rm];S.pick=null;S.rm={slot:1};c('of');a.push(S.guards.length===3&&!!S.rm);c('re');a.push(S.guards.length===2&&S.sap>1000);S.pick=null;S.ofCd=0;S.guards.pop();a.push(!ofOk());out.push(a.every(x=>x)?'ok':'offrir : '+a.join(' ')+' '+S.hp)}catch(e){out.push('offrir : '+e.message)}
  return {ERR,out,version:VERSION}});
 const sim=await p.evaluate((H)=>{
  window.NODAILY=true;S=fresh(null);S.title=false;S.tutDone=true;const dt=0.05,steps=Math.round(H*3600/dt),firsts={},runs=[];let t=0,runBest=0;
  const keys=Object.keys(B.guardians);
  const rT=[];const act=()=>{if(S.over){runs.push(S.wave);if(rT.length<25)rT.push(S.wave+'@'+Math.round(t/60)+(S.rings?'r'+S.rings:''));const last=runs.slice(-6);if(last.length==6&&Math.max(...last.slice(3))<=Math.max(...last.slice(0,3))&&transGain()>0){S.rings+=transGain();S.stats.transc++;S.seeds=0;S.up=UP0();runs.push('T')}if(B.ringTalents){let b2=true;while(b2){b2=false;const o=B.ringTalents.filter(q=>rtL(q.key)<q.max&&rtOpen(q)).sort((x,y)=>rtCost(x)-rtCost(y))[0];if(o&&ringFree()>=rtCost(o)){S.rt[o.key]=rtL(o.key)+1;b2=true}}}S.stats.rebirths++;if(typeof rebirth=="function"){S.portal=portalOk()?1:0;rebirth()}else S=fresh(S);S.title=false;S.tutDone=true;
     let bought=true;while(bought){bought=false;const ups=B.seedUpgrades.filter(u=>S.up[u.key]<u.max).map(u=>({u,c:upCost(u)})).sort((a,b)=>a.c-b.c);if(ups.length&&S.seeds>=ups[0].c){S.seeds-=ups[0].c;S.up[ups[0].u.key]++;bought=true}}return}
   if(S.bnP){const o=S.bnP.o;if(window.BNPOL==='rand')bnTake(o[Math.floor(Math.random()*o.length)]);else bnPick();bnN++}
   if(typeof drBot==='function')drBot();
   if(typeof cwBot==='function')cwBot();
   if(typeof ofBot==='function')ofBot();
   if(S.cfP){const o=S.cfP.o,k=window.CFPOL==='rand'?o[Math.floor(Math.random()*o.length)]:window.CFPOL==='bot'?cfBot(o):window.CFPOL==='sentier'?o[0]:cfAvg(o);cfK[k]=(cfK[k]||0)+1;cfTake(k)}
   if(S.fr&&(window.BNPOL==='expert'||cfFront()))frFace();
   const st=stage(),n=B.stages[st].slots,plan=window.BNPOL==='expert';if(plan&&bnPivot())rmN++;
   if(S.mn&&S.mn!==mnL)mnK[S.mn]=(mnK[S.mn]||0)+1;mnL=S.mn;if(mnPivot(plan))mnN++;
   if(B.rearr&&S.guards.length>1&&!S.mons.length&&Math.random()<0.02){const u=S.guards[Math.floor(Math.random()*S.guards.length)],j=Math.floor(Math.random()*n);if(j!==u.slot){rrMove(u,j);mvN++}}
   for(let i=0;i<n;i++){if(S.guards.find(g=>g.slot==i))continue;const ok=keys.filter(k=>!glk(B.guardians[k])&&S.sap>=B.guardians[k].cost);
     if(ok.length){const k=bnPose(plan);if(!k)break;S.sap-=B.guardians[k].cost;S.guards.push({slot:i,type:k,lv:1,cd:0})}}
   while(ltOpen(8))itN++;B.loot.slots.forEach(s=>{const o=B.loot.list.filter(t=>t.slot===s.key&&ltLv(t.key)).sort((a,b)=>ltVal(b,ltLv(b.key))/b.per-ltVal(a,ltLv(a.key))/a.per)[0];if(o)ltWear(o.key)});
   if(typeof autoOk=="function"&&autoOk())S.auto=1;
   const up=S.guards.filter(u=>u.lv<5).map(u=>({u,c:Math.floor(B.upgradeBase*Math.pow(B.upgradeGrowth,u.lv-1))})).sort((a,b)=>a.c-b.c)[0];
   if(up&&S.sap>=up.c){S.sap-=up.c;up.u.lv++}
   if(B.growth){for(let n=0;n<8;n++){const o=B.growth.filter(q=>grL(q.key)<q.max).map(q=>({q,c:grCost(q)})).sort((a,b)=>a.c-b.c)[0];if(!o||S.sap<o.c||(S.guards.some(u=>u.lv<5)&&n==0&&S.sap<o.c*3))break;S.sap-=o.c;S.gr[o.q.key]=grL(o.q.key)+1;if(o.q.key==='hp'){const a=S.maxhp/(1+o.q.per*(grL('hp')-1))*o.q.per;S.maxhp+=a;S.hp+=a}}}
   if(typeof fGain=='function'){if((S.best||0)>(window._bb||0)){window._bb=S.best;window._bt=t}const fg=fGain();if(fg>=8+4*((S.stats.forests)||0)&&t-(window._bt||0)>4*3600){plant();S.menu=false;S.view=null;window._bt=t;window._bb=0;runs.push('F')}
    for(let n=0;n<20;n++){const o=B.forest.talents.filter(q=>fL(q.key)<q.max).map(q=>({q,c:fCost(q)})).sort((a,b)=>a.c-b.c)[0];if(!o||(S.gold||0)<o.c)break;S.gold-=o.c;S.ft[o.q.key]=fL(o.q.key)+1}}
   if(typeof snOk=='function'&&snOk()){S.sanct=S.sanct||{};for(let n=0;n<6;n++){const o=B.sanct.list.filter(t=>snL(t.key)<t.max).map(t=>({t,c:snCost(t)})).sort((a,b)=>a.c-b.c)[0];if(!o||S.sap<o.c*2)break;S.sap-=o.c;S.sanct[o.t.key]=snL(o.t.key)+1}}
   if(B.offering&&S.guards.every(u=>u.lv>=5)&&S.sap>=offCost()*1.5){wlGo(1);offers=(typeof offers=='number'?offers:0)+1}
   if(B.evolution){const e=S.guards.find(u=>u.lv>=5&&u.evo==null);if(e&&S.best>=B.evolution.minBest&&S.sap>=evoCost()){S.sap-=evoCost();e.evo=Math.random()<.5?0:1}};if(B.maxLv){for(let n=0;n<4;n++){const o=S.guards.filter(u=>u.evo!=null&&u.lv<lvMax()).sort((a,b)=>guCost(a)-guCost(b))[0];if(!o||S.sap<guCost(o))break;const gc=B.growth?Math.min(...B.growth.filter(q=>grL(q.key)<q.max).map(grCost)):1/0;if(guCost(o)>gc*2)break;S.sap-=guCost(o);o.lv++}}};
  var offers=0,itN=0,bnN=0,rmN=0,mvN=0,cfK={},mnK={},mnN=0,mnL=null;let sapMax=0,sapByWave={};const recH=[],wH=[];let wm=0;for(let s=0;s<steps;s++){t+=dt;if(S.wave>wm)wm=S.wave;if(s%72000==0){recH.push(S.best||0);if(s)wH.push(wm);wm=0}if(s%20==0)act();update(dt);if(S.sap>sapMax)sapMax=S.sap;if(s%600==0&&S.wave)sapByWave[S.wave]=Math.max(sapByWave[S.wave]||0,Math.round(S.sap));for(const w of [5,10,15,20,25,30,35,40,50,55,60,75,80,100,105,125,130])if(S.wave>=w&&!(w in firsts))firsts[w]=Math.round(t/60)}
  return {debut_parties:rT.join(' '),minutes_seuil_par_monde:B.biomes.filter(b=>b.from>0&&(b.from in firsts)&&((b.from+5) in firsts)).map(b=>b.name+' '+(firsts[b.from+5]-firsts[b.from])).join(', '),vague_max_par_heure:wH.join(','),forets:((S.stats.forests)||0)+' / or '+(S.gold||0)+' '+JSON.stringify(S.ft||{}),sanctuaire:JSON.stringify(S.sanct||{}),record_par_heure:recH.join(','),objets:Object.entries(lootS().it).map(([k,o])=>k+o.lv).join(' '),coffres:S.stats.chests||0,portes:Object.values(lootS().eq).join(' '),benedictions:bnN+' choix ('+window.BNPOL+'), partie en cours : '+JSON.stringify(S.bn||{}),chemins:JSON.stringify(cfK),menaces:JSON.stringify(mnK),gardiens_remplaces_menace:mnN,gardiens_retires:rmN,gardiens_deplaces:mvN,offrandes:typeof offers=='number'?offers:0,niveaux:S.guards.map(u=>u.lv).join(','),croissance:JSON.stringify(S.gr||{}),seve_max:Math.round(sapMax),seve_par_vague:Object.fromEntries(Object.entries(sapByWave).filter(([w])=>w%10==0)),talents_anneaux:JSON.stringify(S.rt||{}),reliques:(S.relics||[]).length,evolues:S.guards.filter(u=>u.evo!=null).length,heures:H,minutes_pour_atteindre_vague:firsts,parties:runs.length,vagues_par_partie:runs.slice(0,30),vague_actuelle:S.wave,graines:S.seeds,anneaux:S.rings,ERR};
 },HOURS);
 await b.close();srv.close();
 const fail=errs.length||smoke.ERR||smoke.out.some(x=>x!=='ok')||sim.ERR;
 const rep={date:new Date().toISOString(),version:smoke.version,smoke,erreurs_page:errs,simulation:sim,resultat:fail?'ECHEC':'OK'};
 fs.writeFileSync(path.join(__dirname,HOURS>=48?'rapport72.json':'rapport.json'),JSON.stringify(rep,null,1));console.log(JSON.stringify(rep,null,1));process.exit(fail?1:0)})();
