// Test anti-boucle infinie : node tests/loops.js
// Cherche les facons de gagner graines ou anneaux plus vite qu'en jouant normalement
// (portail + abandon, offrandes en boucle...). Evenements du Nouvel An et de l'hiver toujours allumes : c'est le pire cas, et le test ne depend plus de la date (31/12).
// Rapport : tests/boucles.json
const {chromium}=require('playwright');const http=require('http'),fs=require('fs'),path=require('path');const ROOT=path.join(__dirname,'..');
const srv=http.createServer((q,r)=>{const f=path.join(ROOT,decodeURIComponent(q.url.split('?')[0]).replace(/\/$/,'/index.html'));fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end();return}r.writeHead(200,{'content-type':f.endsWith('.js')?'text/javascript':f.endsWith('.json')?'application/json':'text/html'});r.end(d)})}).listen(0);
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:360,height:640}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto(`http://localhost:${srv.address().port}/index.html`);await p.waitForTimeout(1200);
 const res=await p.evaluate(()=>{window.NODAILY=true;window.BNWAIT=0;window.NYEV=1;window.EVENT=1;const out={},fails=[];
  // Etat de depart commun : joueur avance (record 160, 10 anneaux, portail actif)
  let FULL=0;const full=()=>{const o={sanct:{},ft:{},chB:{}};if(B.sanct)B.sanct.list.forEach(t=>o.sanct[t.key]=t.max);if(B.forest)B.forest.talents.forEach(t=>o.ft[t.key]=t.max);if(B.challenges)B.challenges.list.forEach(c=>o.chB[c.key]=999);return o};
  const base=()=>{S=fresh(FULL?full():null);Object.assign(S,{title:false,tutDone:true,news:0,away:null,best:160,recent:[160],rings:10,portal:1,auto:1,seeds:0});
   B.seedUpgrades.forEach(u=>S.up[u.key]=Math.min(u.max,8));rebirth();S.title=false};
  // Joue H heures simulees ; abandonne apres k vagues jouees depuis le portail (k=0 : jamais) ;
  // tr : transcende a chaque fin de partie possible (anneaux), sinon on mesure les graines
  const end=tr=>{if(tr&&transGain()>0){S.rings+=transGain();S.seeds=0;S.up=UP0()}rebirth();S.title=false};
  const play=(H,k,tr)=>{base();const s0=S.seeds,r0=S.rings,dt=0.05;let runs=0,sd=0;
   for(let t=0;t<H*3600;t+=dt){update(dt);
    if(S.over){runs++;sd+=S.gained||0;end(tr);continue}
    if(k&&S.pStart&&S.wave>=S.pStart+k){const g=runSeeds();S.seeds+=g;sd+=g;runs++;end(tr)}}
   // partie en cours a la fin de l'heure : comptee comme si on la quittait (sinon une longue partie finale vaut 0)
   if(tr){const q=transGain()>0?transGain():0;S.rings+=q}else{const g=runSeeds();S.seeds+=g}
   return {graines:tr?sd:S.seeds-s0,anneaux:S.rings-r0,parties:runs}};
  // B. 1 h normal contre 1 h (moyenne de 3 essais) d'abandons apres k vagues, sans puis avec transcendance
  const avg=(k,tr)=>{const R=[0,1,2].map(()=>play(1,k,tr)),m=f=>Math.round(R.reduce((x,r)=>x+r[f],0)/R.length);return {graines:m('graines'),anneaux:m('anneaux'),parties:m('parties')}};
  for(const tr of [0,1]){const N=avg(0,tr),key=tr?'anneaux':'graines';out[(tr?'trans_':'')+'normal_1h']=N;
   for(const k of [1,3,8,15,16,25]){const E=avg(k,tr);out[(tr?'trans_':'')+'abandon_apres_'+k]=E;
    if(E[key]>Math.max(N[key]*(tr?1.5:1.3),N[key]+(tr?8:200)))fails.push((tr?'anneaux':'graines')+' : abandon apres '+k+' vagues = '+E[key]+' contre '+N[key]+' en jouant')}}
  // B2. meme comparaison avec tous les bonus de fin de jeu au maximum (Sanctuaire, Forets, Epreuves)
  // Note : relancer tous les 15-25 vagues rapporte ~+50 % de graines/h (vagues faciles plus rapides) : borne, toleree jusqu'a x2 (endurance v1.24 : ~x1.4 mesure ; profil max : jouer jusqu'a la mort dans les vagues lentes est volontairement moins rentable ; le test vise les boucles infinies, x5 et plus)
  FULL=1;for(const tr of [0,1]){const N=avg(0,tr),key=tr?'anneaux':'graines';out['max_'+(tr?'trans_':'')+'normal_1h']=N;
   for(const k of [1,8,15,25]){const E=avg(k,tr);out['max_'+(tr?'trans_':'')+'abandon_apres_'+k]=E;
    if(E[key]>Math.max(N[key]*2,N[key]+(tr?8:200)))fails.push('bonus max, '+key+' : abandon apres '+k+' vagues = '+E[key]+' contre '+N[key])}}FULL=0;
  // C. offrandes en boucle avec une sève enorme
  base();S.sap=1e30;let n=0;while(n<5000&&S.sap>=offCost()){wlGo(1);n++}
  out.offrandes_seve_1e30={achats:n,graines:S.seeds};if(n>=1000)fails.push('offrandes sans limite');
  // D. valeurs numeriques saines
  const bad=[];(function walk(o,pre){for(const k in o){const v=o[k];if(typeof v==='number'&&!isFinite(v))bad.push(pre+k);else if(v&&typeof v==='object'&&pre.length<40)walk(v,pre+k+'.')}})(S,'');
  out.valeurs_invalides=bad;if(bad.length)fails.push('valeurs invalides : '+bad.join(','));
  return {out,fails,ERR}});
 const rep={date:new Date().toISOString(),resultat:res.fails.length||errs.length||res.ERR?'ECHEC':'OK',echecs:res.fails,erreursPage:errs,detail:res.out};
 fs.writeFileSync(path.join(__dirname,'boucles.json'),JSON.stringify(rep,null,1));console.log(JSON.stringify(rep,null,1));await b.close();srv.close();process.exit(rep.resultat==='OK'?0:1)})();
