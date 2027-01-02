// Test des benedictions : node tests/boons.js [parties par robot, defaut 96]
// Les choix doivent compter : un robot "coherent" (tests/bnbot.js : suit une famille, evite ce qui dessert son equipe, relance, remplace ses gardiens)
// doit aller plus loin qu'un robot qui choisit au hasard. Objectif de l'audit du 16/12 : +15 % de vague atteinte.
// Echec si l'ecart passe sous SEUIL (les choix ne comptent plus) ou si une partie s'emballe (effet sans limite).
// Un 3e robot, l'explorateur, pose des types tires au hasard (doublons permis) au profil avance : il fait jouer les equipes que les
// autres robots ne posent jamais (v1.61 : c'est une equipe Fee + Givre + Saule qui depassait la vague 120 sans tuer un monstre).
// Un 4e robot joue au profil tres avance l'equipe connue pour s'etre emballee (v1.69 : ralentissement de toute la carte + poison en % des PV,
// « Proie figee » multipliait « Epines venimeuses » au-dela du plafond B.boons.pctMax : vagues 222 et 300 au lieu de 130). Les autres robots ne la posent presque jamais.
// Rapport : tests/benedictions.json
const {chromium}=require('playwright');const http=require('http'),fs=require('fs'),path=require('path');const ROOT=path.join(__dirname,'..');
const K=+(process.argv[2]||96),SEUIL=1.10,OBJECTIF=1.15,EMBALLEMENT=45;
const srv=http.createServer((q,r)=>{const f=path.join(ROOT,decodeURIComponent(q.url.split('?')[0]).replace(/\/$/,'/index.html'));fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end();return}r.writeHead(200,{'content-type':f.endsWith('.js')?'text/javascript':f.endsWith('.json')?'application/json':'text/html'});r.end(d)})}).listen(0);
// Profils de joueur : reference (record 50), avance (record 80) et tres avance (record 135 : c'est la que les equipes de soin et de ralentissement s'emballaient)
const FORCE={equipe:['ronce','givre','saule','luciole','ronce','fee'],benedictions:['marque','brume','gel','venin','ecorce']};
const PROFILS={reference:{best:50,up:6,rings:2},avance:{best:80,up:12,rings:6},tres_avance:{best:135,up:30,rings:60}};
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:360,height:640}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto(`http://localhost:${srv.address().port}/index.html`);await p.waitForTimeout(1200);await p.addScriptTag({path:path.join(__dirname,'bnbot.js')});
 const run=(pol,prof,n)=>p.evaluate(({pol,prof,n,F})=>{window.NODAILY=true;window.BNWAIT=0;OPT.fx=0;OPT.nums=0;window.MNBOT=pol==='coherent'||pol==='explore';if(pol==='explore')Object.values(B.guardians).forEach(G=>{if(G.rings)G.rings=Math.min(G.rings,prof.rings)});const res=[],keys=Object.keys(B.guardians),bad=[];
  for(let k=0;k<n;k++){
   S=fresh(null);Object.assign(S,{title:false,tutDone:true,news:0,away:null,gift:null,best:prof.best,rings:prof.rings,auto:0,seeds:0});B.seedUpgrades.forEach(u=>S.up[u.key]=Math.min(u.max,prof.up));S=fresh(S);S.title=false;S.tips={all:1};
   const act=()=>{
    // benedictions : aucune, au hasard, ou robot coherent
    if(S.bnP){const o=S.bnP.o;if(!pol)S.bnP=null;else if(pol==='hasard')bnTake(o[Math.floor(Math.random()*o.length)]);else if(pol==='force'){const w=F.benedictions.find(x=>o.includes(x)&&bnL(x)<B.boons.ranks)||o.find(x=>bnT(x)&&!bnT(x).fam);if(w)bnTake(w);else if(!(bnRr()>0&&bnReroll()))bnTake(o[0])}else bnPick()}
    // carrefour : Sentier sans choix, au hasard, ou selon l'equipe pour le robot coherent
    if(S.cfP){const o=S.cfP.o;cfTake(!pol?o[0]:pol==='hasard'?o[Math.floor(Math.random()*o.length)]:cfBot(o))}
    // menaces : seul le robot coherent lit l'annonce (il ne pose pas un type gene et remplace ses gardiens genes)
    if(pol==='coherent'){bnPivot();mnPivot(true);prBot();focBot();drBot();cwBot();ofBot()}else if(pol==='explore')mnPivot(true);
    // offrir un gardien : aussi pour les equipes au hasard et forcee, car ces PV passent hors du plafond de soins (controle d'emballement)
    if(pol==='explore'||pol==='force')ofBot();
    if(!(pol==="coherent"&&sgBot())&&S.fr)frFace();if(pol==='coherent'){ryBot();fuBot();pdBot()}
    // pose : types varies, ou plan de la famille suivie pour le robot coherent
    const n=B.stages[stage()].slots;
    for(let i=0;i<n;i++){if(S.guards.find(g=>g.slot==i))continue;const kk=pol==='force'?(S.sap>=B.guardians[F.equipe[i%F.equipe.length]].cost?F.equipe[i%F.equipe.length]:null):pol==='explore'?exPose(i):bnPose(pol==='coherent');if(!kk)break;S.sap-=B.guardians[kk].cost;S.guards.push({slot:i,type:kk,lv:1,cd:0})}
    // depense : toujours le moins cher (niveaux, croissance), evolution a pile ou face, Colere quand il y a du monde
    for(let q=0;q<3;q++){const C=[];S.guards.forEach(u=>{if(u.lv<5||(u.evo!=null&&u.lv<lvMax()))C.push({c:guCost(u),f:()=>{u.lv++}})});
     B.growth.forEach(q=>{if(grL(q.key)<q.max)C.push({c:grCost(q),f:()=>{S.gr[q.key]=grL(q.key)+1;if(q.key==='hp'){const a=S.maxhp/(1+q.per*(grL('hp')-1))*q.per;S.maxhp+=a;S.hp+=a}}})});
     const o=C.sort((a,b)=>a.c-b.c)[0];if(!o||S.sap<o.c)break;S.sap-=o.c;o.f()}
    const e=S.guards.find(u=>u.lv>=5&&u.evo==null);if(e&&S.best>=B.evolution.minBest&&S.sap>=evoCost()){S.sap-=evoCost();e.evo=Math.random()<.5?0:1}
    if(wrathOk()&&!(S.wrathCd>0)&&S.mons.length>=8)wrath()};
   let steps=0;while(!S.over&&steps<600000){if(steps%20===0)act();update(0.05);steps++}
   (function walk(o,pre){for(const k in o){const v=o[k];if(typeof v==='number'&&!isFinite(v))bad.push(pre+k);else if(v&&typeof v==='object'&&pre.length<40)walk(v,pre+k+'.')}})(S,'');
   res.push({w:S.wave,f:pol?bnFocus()||'-':'-',bn:Object.assign({},S.bn),eq:S.guards.map(u=>u.type).sort().join(' ')})}
  const ws=res.map(r=>r.w).sort((a,b)=>a-b),fam={};res.forEach(r=>{(fam[r.f]=fam[r.f]||[]).push(r.w)});
  return {moyenne:+(ws.reduce((a,b)=>a+b,0)/ws.length).toFixed(1),mediane:ws[ws.length>>1],min:ws[0],max:ws[ws.length-1],
   par_famille:Object.fromEntries(Object.entries(fam).map(([k,v])=>[k,(v.reduce((a,b)=>a+b,0)/v.length).toFixed(1)+' ('+v.length+')'])),meilleure:JSON.stringify(res.slice().sort((a,b)=>b.w-a.w)[0].bn),meilleure_equipe:res.slice().sort((a,b)=>b.w-a.w)[0].eq,valeurs_invalides:bad,ERR}},{pol,prof,n,F:FORCE});
 const out={},fails=[];
 // Plafond des effets en % des PV max : un monstre ralenti touche par les Epines venimeuses, avec Proie figee et des tirs de Morille,
 // ne doit pas perdre plus de B.boons.pctMax de ses PV (v1.69 : Proie figee multipliait le poison, 100 % des PV au lieu de 45 %)
 const plaf=await p.evaluate(()=>{window.NODAILY=true;const one=(k,mor)=>{S=fresh(null);Object.assign(S,{title:false,tutDone:true,news:0,away:null,gift:null,best:135,rings:60});S=fresh(S);S.title=false;S.tips={all:1};S.bn={venin:3,lianes:1,marque:3,brume:3,gel:3};S.bnQ=0;S.wave=120;S.timer=1e9;S.guards=[];
   const m={k,x:CX+300,y:CY,hp:1e9,max:1e9,slow:99,slowF:0.5,sm:0.0001};S.mons=[m];bnPo(m,{slot:0,type:'ronce',lv:1,cd:0});
   for(let i=0;i<400;i++){if(mor&&i%10===0){m.ps=Math.max(m.ps||0,5);m.pt=3;m.pu={slot:1,type:'morille',lv:1,cd:0}}m.slow=99;S.bnP=null;S.cfP=null;update(0.05)}return +((1e9-Math.max(0,m.hp))/1e9).toFixed(3)};
  const k=Object.keys(B.monsters).find(q=>{const T=B.monsters[q];return !T.boss&&!T.armor&&!T.regen&&!T.noSlow&&!T.plate&&!T.guard}),bo=Object.keys(B.monsters).find(q=>B.monsters[q].boss);
  return{max:B.boons.pctMax,monstre:one(k,0),avec_morille:one(k,1),boss:one(bo,0)}});
 out.plafond_pct=plaf;console.log('plafond     venin + Proie figee sur un monstre ralenti :',plaf.monstre,'| avec Morille',plaf.avec_morille,'| boss',plaf.boss,'(plafond '+plaf.max+')');
 if(Math.max(plaf.monstre,plaf.avec_morille,plaf.boss)>plaf.max+0.005)fails.push('plafond des effets en % des PV depasse : '+JSON.stringify(plaf));
 for(const [nom,prof] of Object.entries(PROFILS)){const n=nom==='reference'?K:Math.max(8,nom==='avance'?K>>1:K>>2);
  const rien=await run(null,prof,Math.max(8,n>>1)),hasard=await run('hasard',prof,n),coherent=await run('coherent',prof,n),ecart=+(coherent.moyenne/hasard.moyenne).toFixed(3);
  out[nom]={profil:prof,parties:n,sans_benediction:rien,hasard,coherent,ecart_coherent_sur_hasard:ecart,objectif:OBJECTIF,objectif_atteint:ecart>=OBJECTIF};
  console.log(nom.padEnd(11),'sans',rien.moyenne,'(max '+rien.max+') | hasard',hasard.moyenne,'| coherent',coherent.moyenne,'(max '+coherent.max+') | ecart x'+ecart,ecart>=OBJECTIF?'(objectif atteint)':'(objectif x'+OBJECTIF+' pas atteint)');
  for(const r of [rien,hasard,coherent]){if(r.ERR)fails.push('erreur du jeu : '+r.ERR);if(r.valeurs_invalides.length)fails.push('valeurs invalides : '+r.valeurs_invalides.join(','))}
  if(nom==='reference'&&ecart<SEUIL)fails.push('les choix ne comptent plus : coherent / hasard = x'+ecart+' (seuil x'+SEUIL+')');
  const robots=[['hasard',hasard],['coherent',coherent]];
  // robot explorateur (profils avance et tres avance) : equipes tirees au hasard parmi tous les types, pour trouver une equipe qui s'emballe
  if(nom!=='reference'){const explo=await run('explore',prof,n);out[nom].explorateur=explo;robots.push(['explorateur',explo]);console.log(nom.padEnd(11),'explorateur',explo.moyenne,'max',explo.max,'('+explo.meilleure_equipe+')');if(explo.ERR)fails.push('erreur du jeu : '+explo.ERR);if(explo.valeurs_invalides.length)fails.push('valeurs invalides : '+explo.valeurs_invalides.join(','))}
  if(nom==='tres_avance'){const force=await run('force',prof,8);out[nom].equipe_forcee=force;robots.push(['equipe forcee',force]);console.log(nom.padEnd(11),'equipe forcee',force.moyenne,'max',force.max,'('+force.meilleure_equipe+')');if(force.ERR)fails.push('erreur du jeu : '+force.ERR);if(force.valeurs_invalides.length)fails.push('valeurs invalides : '+force.valeurs_invalides.join(','))}
  for(const [q,r] of robots)if(r.max>rien.max+EMBALLEMENT)fails.push('emballement ('+nom+', '+q+') : vague '+r.max+' contre '+rien.max+' sans benediction, avec '+r.meilleure+(r.meilleure_equipe?' et '+r.meilleure_equipe:''))}
 await b.close();srv.close();if(errs.length)fails.push('erreurs de page : '+errs.join(' | '));
 const rep={date:new Date().toISOString(),resultat:fails.length?'ECHEC':'OK',echecs:fails,detail:out};fs.writeFileSync(path.join(__dirname,'benedictions.json'),JSON.stringify(rep,null,1));
 console.log('resultat',rep.resultat,fails.join(' ; '));process.exit(fails.length?1:0)})();
