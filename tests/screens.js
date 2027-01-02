// Tests d'ecrans : node tests/screens.js [dossier_captures]
// Ouvre chaque ecran, capture une image et repere les textes qui sortent de l'ecran (erreur)
// ou qui se chevauchent (avertissement). Chaque ecran est aussi dessine avec les options de texte « grand » et « classique + grand » :
// un texte hors ecran y est une erreur, un texte resserre de plus de 15 % (txM dans game.js) un avertissement. Rapport : tests/ecrans.json
const {chromium}=require('playwright');const http=require('http'),fs=require('fs'),path=require('path');const ROOT=path.join(__dirname,'..');
const OUT=process.argv[2]||'/tmp/ecrans';fs.mkdirSync(OUT,{recursive:true});
const srv=http.createServer((q,r)=>{const f=path.join(ROOT,decodeURIComponent(q.url.split('?')[0]).replace(/\/$/,'/index.html'));fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end();return}r.writeHead(200,{'content-type':f.endsWith('.js')?'text/javascript':f.endsWith('.json')?'application/json':f.endsWith('.woff2')?'font/woff2':'text/html'});r.end(d)})}).listen(0);
// Etat de milieu de partie, puis chaque ecran
const BASE=`INFO=null;S.qd=null;S.gift=null;LO=null;WL=null;LTMSG=null;S.ltOdds=0;S.ltSel=null;window.NODAILY=true;S.loot={it:{croc:{lv:4,c:3},epine:{lv:2,c:1},oeil:{lv:3,c:0},flocon:{lv:1,c:1},peau:{lv:2,c:2},carapace:{lv:5,c:4},miel:{lv:10,c:0},ambre:{lv:1,c:0},perle:{lv:3,c:2}},eq:{rameau:"croc",feuille:"oeil",ecorce:"carapace",fleur:"miel"},ch:5,pity:12,mig:1};ltDirty();BUL=null;S.grow=false;if(typeof PUB!=="undefined")PUB.ok=false;TIP=null;NUM.length=0;DRG=null;TOAST.until=0;WB=null;S.qOpen=false;S.mn=null;S.mnN=null;S.mnNb=null;S.bnQ=0;S.bnP=null;S.cfP=null;S.var=null;S.bnS=0;S.bn={};S.title=false;S.tutDone=true;S.news=0;S.away=null;S.tips={all:1};S.wave=62;S.best=130;S.rings=6;S.sap=1.2e9;S.total=5e10;S.seeds=4321;
 Object.keys(B.monsters).forEach(k=>{S.seen=S.seen||{};S.seen[k]=1});`;
const SC=[
 ['jeu','S.bn={brume:2,marque:1,ecorce:1,canopee:3}'],
 ['proie','S.bn={brume:2};S.prN=1;S.prK=1;S.prCd=0;S.mons=[];prCall();const m=S.mons.find(q=>q.pr);m.x=CX+70;m.y=CY+120'],
 ['proie-attente','S.prN=2;S.prCd=30;S.mons=[]'],
 ['defi-boss','S.wave=67;S.mons=[]'],
 ['appel-vague','S.wave=61;S.mons=[];S.timer=99;S.bnW=60;spawn();S.eliteW=0;S.bi=null;S.mons=S.mons.slice(0,4)'],
 ['appel-vague-attends','S.wave=61;S.mons=[];S.timer=99;S.bnW=60;spawn();S.eliteW=0;S.bi=null;S.dr=0;TOAST.s="Pas encore : "+cwNo();TOAST.until=performance.now()+60000'],
 ['appel-vague-defi','S.wave=67;S.mons=[];S.bnW=65;S.timer=99'],
 ['defi-boss-pris','S.wave=67;S.mons=[];S.dr=70'],
 ['defi-boss-enrage','S.wave=69;S.mons=[];S.dr=70;S.bi=null;spawn();S.bi=null;const m=S.mons.find(q=>q.dr);m.x=CX+70;m.y=CY+120;INFO={h:{m}}'],
 ['objectifs','S.qOpen=true;S.best=130;window.NODAILY=0'],
 ['graines','S.menu=true;S.view=null;S.mtab=0'],
 ['graines-onglet2','S.menu=true;S.view=null;S.mtab=1'],
 ['graines-onglet3','S.menu=true;S.view=null;S.mtab=2'],
 ['options','S.menu=true;S.view="opt"'],
 ['options-auto','S.menu=true;S.view="opt";S.best=Math.max(S.best||0,60);S.auto=1;S.autoSw=1;S.autoPr=1'],
 ['succes-1','S.menu=true;S.view="ach";S.achTab=0;S.achP=0'],
 ['succes-2','S.menu=true;S.view="ach";S.achTab=0;S.best=60;S.stats.kills=4200;["h_night","k100","k1000","w10","w20","b1","it16"].forEach(k=>S.ach[k]=1)'],
 ['journal','S.menu=true;S.view="col";S.colP=2;S.best=80'],
 ['journal-tout','S.menu=true;S.view="col";S.colP=2;S.best=160'],
 ['records-top','S.menu=true;S.view="ach";S.achTab=1;S.wRec={0:12,1:34,2:62};S.top=[{w:132,t:9000,g:["ronce","chouette","archer"],d:Date.now()},{w:118,t:7300,g:["givre","saule","fee"],d:Date.now()-864e5},{w:97,t:4100,g:["ronce","luciole"],d:Date.now()-2*864e5},{w:62,t:1325,g:["archer"],d:Date.now()-3*864e5},{w:9,t:200,g:[],d:Date.now()-4*864e5}]'],
 ['records','S.menu=true;S.view="ach";S.achTab=1'],
 ['retour-absence','window.NODAILY=0;S.daily=null;S.herb.cur={k:B.herb.list[0].key,end:Date.now()+3e6};S.xp={k:B.expeditions.list[1].key,end:Date.now()-5,dur:60};S.away={s:20000,sap:123456789,capped:false}'],
 ['cadeau-du-jour','S.login={last:dayKey(-1),d:3};S.gift=null;window.NODAILY=0;loginCheck()'],
 ['fiche-monstre','S.menu=true;Object.keys(B.monsters).forEach(k=>S.seen[k]=3);S.view="mon";S.mSel="chamane"'],
 ['fiche-boss','S.menu=true;Object.keys(B.monsters).forEach(k=>S.seen[k]=3);S.view="mon";S.mSel="bossAurore"'],
 ['talents-anneaux','S.menu=true;S.view="rt"'],
 ['talents-anneaux-3','S.menu=true;S.view="rt";S.rings=400;S.rt.ancien=20;S.rt.trophee=3'],
 ['collection','S.menu=true;S.view="col";S.colP=0'],
 ['collection-reliques','S.menu=true;S.view="col";S.colP=1;S.relics=B.relics.list.slice(0,6).map(r=>r.id)'],
 ['gardiens','S.menu=true;S.view="gard"'],
 ['gardiens-fee','S.menu=true;S.view="gard";S.gSel="fee"'],
 ['evolution','S.guards=[{slot:0,type:"archer",lv:5,cd:0}];S.evo=0'],
 ['eveil','S.guards=[{slot:0,type:"archer",lv:15,evo:0,cd:0}];S.evo=0'],
 ['infobulle-achat','S.menu=true;S.view="rt";S.rings=8;draw();tapRT(40,150)'],
 ['herbier','S.menu=true;S.view="herb";S.rings=1;S.herb.cur={k:"germe",end:Date.now()+9e5};S.herb.cur2={k:"mig",end:Date.now()+3e6}'],
 ['sanctuaire','S.menu=true;S.view="sanct";S.sanct={autel:3}'],
 ['forets','S.menu=true;S.view="forest";S.best=131;S.rings=320;S.gold=7;S.ft={force_f:10,boss_f:5,auto_evo:1}'],
 ['epreuves','S.menu=true;S.view="chal";S.chB={sansronce:64,trio:130};S.chalNext="solo"'],
 ['forets-confirmer','S.menu=true;S.view="forest";S.best=131;S.rings=320;S.confirmF=true'],
 ['expeditions','S.menu=true;S.view="xp";S.rings=8;S.xp=null'],
 ['expeditions-en-cours','S.menu=true;S.view="xp";S.xp={k:"marais",end:Date.now()+3e6,dur:7200,n:40,ld:"abeille"}'],
 ['benediction-debut','S.wave=0;S.bn={};S.bnP={o:["percant","venin","canopee"],sel:-1,t:5}'],
 ['benediction-choix','S.auto=1;S.bn={brume:2,marque:1,ecorce:1};S.bnP={o:["gel","meute","brume"],sel:0,t:5}'],
 ['benediction-echange','S.bn={brume:3,marque:3,ecorce:3,pacte:3,rempart:3};S.bnP={o:["sw:marque:gel","bourgeon","sw:rempart:canopee"],sel:0,t:5}'],
 ['benediction-double','S.bn={brume:2,marque:1};S.bnR=2;S.bnP={o:["gel","eclats","brume"],sel:1,t:5,tw:1}'],
 ['benediction-double-2e','S.bn={brume:2,marque:1,gel:1};S.bnR=1;S.bnP={o:["eclats","brume"],sel:-1,t:5,n2:1}'],
 ['benediction-double-sans-relance','S.bn={brume:2,marque:1};S.bnR=0;S.bnP={o:["gel","eclats","brume"],sel:-1,t:5}'],
 ['lanceur','S.wave=22;S.bn={};S.mons=[{x:CX+130,y:CY-60},{x:CX-120,y:CY+90}].map((q,i)=>Object.assign(q,{k:"lanceur",hp:50,max:50,slow:0,sm:1,lh:150,lt:1+i}));PROJ.push({k:"spore",x:CX+70,y:CY-45,m:null,tx:CX,ty:CY-18,sp:1,a:0,t:0,fn:()=>{}});FOC=S.mons[0]'],
 ['cristaux','S.wave=40;S.bn={};S.mons=[crInit({k:"bossHiver",x:CX+70,y:CY-130,hp:900,max:900,slow:0,sm:1})];const m=S.mons[0];crPos(m,1);crBreak(m.cry[2]);m.stun=0;S.texts=[];const c=m.cry[0];c.hp*=0.6;FOC=c;INFO={h:{m:c}}'],
 ['oeufs','S.wave=20;S.bn={};S.mons=[crInit({k:"bossMarais",x:CX+70,y:CY-130,hp:900,max:900,slow:0,sm:1})];const m=S.mons[0];crPos(m,1);crBreak(m.cry[2]);m.stun=0;S.texts=[];const c=m.cry[0];c.hp*=0.6;FOC=c;INFO={h:{m:c}}'],
 ['lanternes','S.wave=50;S.bn={};S.mons=[crInit({k:"bossNuit",x:CX+70,y:CY-130,hp:900,max:900,slow:0,sm:1})];const m=S.mons[0];crPos(m,1);crBreak(m.cry[1]);m.stun=0;S.texts=[];const c=m.cry[0];c.hp*=0.6;FOC=c;INFO={h:{m:c}}'],
 ['phenix-cendres','S.wave=80;S.bn={};S.mons=[{k:"bossCendres",x:CX+70,y:CY-130,hp:0,max:900,slow:0,sm:1}];nsStart(S.mons[0]);S.texts=[];S.mons[0].nid=4;const c=S.mons[0].cry[0];c.hp*=0.6;FOC=c;INFO={h:{m:c}}'],
 ['fiche-phenix','S.menu=true;Object.keys(B.monsters).forEach(k=>S.seen[k]=3);S.view="mon";S.mSel="bossCendres"'],
 ['etendard','S.wave=26;S.bn={};S.mons=[[70,-120,"limace"],[-60,-95,"loup"],[20,-85,"crapaud"],[-95,40,"loup"],[85,60,"crapaud"]].map(([x,y,k])=>({k,x:CX+x,y:CY+y,hp:50,max:50,slow:0,sm:1}));S.mons[0].et=1;etTick(0);FOC=S.mons[0];INFO={h:{m:S.mons[0]}}'],
 ['deroute','S.wave=26;S.bn={};S.mons=[[-60,-95,"loup"],[20,-85,"crapaud"],[-95,40,"loup"],[85,60,"crapaud"]].map(([x,y,k])=>({k,x:CX+x,y:CY+y,hp:50,max:50,slow:0,sm:1}));S.etR=2'],
 ['rayon','S.wave=22;S.bn={};S.ry=2;S.ryN=null;S.mons=[[70,-120,"limace"],[-60,-95,"loup"]].map(([x,y,k])=>({k,x:CX+x,y:CY+y,hp:50,max:50,slow:0,sm:1}));S.guards=["archer","ronce","chouette"].map((type,slot)=>({slot,type,lv:4,cd:0}));INFO={h:{u:S.guards[2]}}'],
 ['fruit-mur','S.wave=24;S.bn={};S.ry=null;S.ryN=null;S.fuT=0;S.fu={n:3,w:0,l:0,h:S.hp};S.mons=[];draw();bulOpen(HOT.find(q=>q.f===fuBul))'],
 ['parade','S.wave=24;S.bn={};S.ry=null;S.ryN=null;S.fuT=0;S.fu={n:0,w:0,l:0,h:S.hp};S.pd=1.8;PDU=true;PDB=0.2;S.mons=[[50,-20,"limace"],[-48,-10,"loup"]].map(([x,y,k])=>({k,x:CX+x,y:CY+y,hp:50,max:50,slow:0,sm:1}))'],
 ['deferlante-annonce','S.wave=23;S.bn={};S.ry=null;S.ryN=null;S.fuT=0;S.fr=S.frN=null;S.sg=null;S.sgN={w:24,a:120};S.mons=[]'],
 ['deferlante','S.wave=24;S.bn={};S.ry=null;S.ryN=null;S.sgN=null;S.fr=S.frN=null;S.sg=120;S.mons=[];for(let i=0;i<14;i++)S.mons.push({k:["limace","loup","crapaud"][i%3],x:CX,y:CY,hp:50,max:50,slow:0,sm:1});sgSet(0);S.mons.forEach(m=>{m.x+=(CX-m.x)*0.55;m.y+=(CY-m.y)*0.55})'],
 ['fruit-elan','S.wave=24;S.bn={};S.ry=null;S.ryN=null;S.fu={n:0,w:0,l:0,h:S.hp};S.fuT=6;S.fuM=9;S.mons=[[70,-120,"limace"],[-60,-95,"loup"]].map(([x,y,k])=>({k,x:CX+x,y:CY+y,hp:50,max:50,slow:0,sm:1}))'],
 ['rayon-annonce','S.wave=24;S.bn={};S.ry=null;S.ryN={w:25,i:4};S.mons=[]'],
 ['fiche-yeti','S.menu=true;Object.keys(B.monsters).forEach(k=>S.seen[k]=3);S.view="mon";S.mSel="bossHiver"'],
 ['fiche-lanceur','S.menu=true;Object.keys(B.monsters).forEach(k=>S.seen[k]=3);S.view="mon";S.mSel="lanceur"'],
 ['regne-offre','S.best=80;S.bn={brume:3,marque:2,gel:1,ecorce:1};S.bnP={rg:"givre",o:["rg:givre","rg:non"],sel:-1,t:5}'],
 ['regne-offre-lue','S.auto=1;S.best=80;S.bn={brume:3,marque:2,gel:1,ecorce:1};S.bnP={rg:"givre",o:["rg:givre","rg:non"],sel:0,t:5}'],
 ['regne-offre-refus','S.best=80;S.bn={meute:3,percant:2,elite:1};S.bnP={rg:"chasse",o:["rg:chasse","rg:non"],sel:1,t:5}'],
 ['regne-offre-chasse','S.best=80;S.bn={meute:3,percant:2,elite:1};S.bnP={rg:"chasse",o:["rg:chasse","rg:non"],sel:0,t:5}'],
 ['regne-offre-esprit','S.best=80;S.bn={rempart:3,canopee:2,colere:1};S.bnP={rg:"esprit",o:["rg:esprit","rg:non"],sel:0,t:5}'],
 ['regne-epines','S.wave=52;S.bn={lianes:2,venin:2,ecorce:1};S.rg="epine";draw();bulOpen(HOT.find(q=>q.x===255&&q.y===86))'],
 ['regne-givre','S.wave=52;S.bn={brume:2,gel:2,marque:1};S.rg="givre";S.rgB={x:CX+95,y:CY-95}'],
 ['regne-esprit','S.wave=52;S.bn={rempart:2,colere:2,canopee:1};S.rg="esprit";S.rgS=6'],
 ['infobulle-benediction','S.wave=73;S.bn={brume:3,marque:2,gel:1,eclats:1,ecorce:3,bourgeon:2};S.var="nuit";S.wx="lune";S.mn="cuirasses";S.mnN="vifs";S.mnNb=4;S.frB=frBk(73);S.fr={k:"assaut",a:180};S.frN={k:"tenaille",a:60};S.frNb=S.frB+1;draw();bulOpen(HOT.find(q=>q.x===330))'],
 ['infobulle-menace','S.wave=52;S.mn="cuirasses";draw();bulOpen(HOT.find(q=>q.x===30&&q.y===86))'],
 ['infobulle-bouton','S.wave=52;S.mons=[];draw();bulOpen(HOT.find(q=>q.x===6&&q.y===532),"Touche encore le bouton pour le faire")'],
 ['aide-legende','S.menu=true;S.view="codex";S.cdx="ic"'],
 ['croissance','S.grow=true'],
 ['choix-gardien','S.guards=[{slot:0,type:"archer",lv:5,cd:0}];S.pick=1;S.prev="chouette"'],
 ['deplacer','S.guards=[{slot:0,type:"archer",lv:5,cd:0},{slot:2,type:"ronce",lv:3,cd:0},{slot:3,type:"luciole",lv:4,cd:0}];DRG={u:S.guards[0],x:124,y:400}'],
 ['retirer-zone','S.guards=[{slot:0,type:"archer",lv:5,cd:0},{slot:2,type:"ronce",lv:3,cd:0}];DRG={u:S.guards[1],x:180,y:566}'],
 ['offrir','DRG=null;S.hp=S.maxhp*0.2;S.ofN=0;S.ofCd=0;S.guards=[{slot:0,type:"archer",lv:12,evo:0,cd:0},{slot:2,type:"ronce",lv:9,evo:1,cd:0},{slot:3,type:"fee",lv:11,evo:0,cd:0}];S.rm={slot:0}'],
 ['offrir-attente','DRG=null;S.hp=S.maxhp*0.2;S.ofN=1;S.ofCd=22;S.guards=[{slot:0,type:"archer",lv:12,evo:0,cd:0},{slot:2,type:"ronce",lv:9,evo:1,cd:0}];S.rm={slot:0}'],
 ['retirer-confirmer','DRG=null;S.guards=[{slot:0,type:"archer",lv:12,evo:0,cd:0},{slot:2,type:"ronce",lv:3,cd:0}];S.rm={slot:0}'],
 ['assaut','S.wave=64;S.frB=frBk(64);S.fr={k:"assaut",a:180};S.frN={k:"tenaille",a:60};S.frNb=S.frB+1;S.guards=[{slot:0,type:"archer",lv:5,cd:0},{slot:1,type:"ronce",lv:3,cd:0}]'],
 ['assaut-tenaille','S.wave=62;S.frB=frBk(62);S.fr={k:"tenaille",a:60};S.frN=null;S.frNb=S.frB+1'],
 ['carrefour','S.wave=29;S.cfH={1:"brouillard"};S.cfP={o:["sentier","autel","defile"],sel:-1,t:5,a:5,s:5,bi:2,fa:300}'],
 ['carrefour-choix','S.auto=1;S.wave=49;S.cfH={1:"sentier",2:"taniere"};S.cfP={o:["sentier","nuit","source"],sel:1,t:5,a:5,s:5,bi:3,fa:0}'],
 ['carrefour-carapaces','S.auto=0;S.wave=49;S.cfH={1:"sentier",2:"brouillard"};S.cfP={o:["sentier","carapaces","clairiere"],sel:1,t:5,a:5,s:5,bi:3,fa:0}'],
 ['carrefour-3','S.auto=0;S.wave=74;S.cfH={1:"autel",2:"defile",3:"nuit"};S.cfP={o:["sentier","brouillard","clairiere"],sel:-1,t:5,a:5,s:5,bi:4,fa:0}'],
 ['carrefour-4','S.wave=99;S.cfH={1:"autel",2:"defile",3:"nuit",4:"clairiere"};S.cfP={o:["sentier","taniere","defile"],sel:2,t:5,a:5,s:5,bi:5,fa:240}'],
 ['carrefour-5','S.wave=149;S.cfH={1:"tempete",2:"source",3:"nuit",4:"clairiere",5:"taniere",6:"sentier"};S.cfP={o:["sentier","tempete","source"],sel:-1,t:5,a:5,s:5,bi:7,fa:0}'],
 ['chemin-en-jeu','S.wave=52;S.var="taniere"'],
 ['chemin-en-jeu-2','S.wave=152;S.var="brouillard";S.wx="etoiles"'],
 ['chemin-en-jeu-3','S.wave=20;S.var="source";S.wx=null'],
 ['objectif-arbre','S.wave=9;S.best=9;S.total=420;S.sap=34;S.guards=[{slot:0,type:"archer",lv:3,cd:0},{slot:1,type:"ronce",lv:2,cd:0},{slot:2,type:"fee",lv:1,cd:0}]'],
 ['glisser-neige','S.wave=35;S.guards=[{slot:0,type:"archer",lv:5,cd:0},{slot:1,type:"ronce",lv:4,cd:0},{slot:2,type:"fee",lv:3,cd:0}];DRG={u:S.guards[0],x:150,y:420}'],
 ['glisser-retirer','S.wave=35;S.guards=[{slot:0,type:"archer",lv:5,cd:0},{slot:1,type:"ronce",lv:4,cd:0},{slot:2,type:"fee",lv:3,cd:0}];DRG={u:S.guards[0],x:180,y:570}'],
 ['objectifs-message','S.wave=35;S.qOpen=true;TOAST.s="Synergie avec le voisin : Chasseurs +20% degats";TOAST.until=performance.now()+60000'],
 ['astuce-soins','S.wave=40;S.hp=S.maxhp*0.4;S.guards=[{slot:0,type:"saule",lv:5,cd:0},{slot:1,type:"fee",lv:4,cd:0}];{const q=TIPS.find(t=>t[0]==="threat");TIP={s:q[2],k:q[3],t:1}};NUM.push({x:CX,y:CY-72,v:"soins epuises",c:"#ffd27a",t:0})'],
 ['menace-en-jeu','S.wave=52;S.mn="cuirasses";S.mnN="vifs";S.mnNb=4;S.guards=[{slot:0,type:"archer",lv:5,cd:0},{slot:1,type:"abeille",lv:4,cd:0},{slot:2,type:"luciole",lv:6,evo:0,cd:0},{slot:3,type:"ronce",lv:3,cd:0},{slot:4,type:"herisson",lv:2,cd:0},{slot:5,type:"chouette",lv:5,cd:0}]'],
 ['menace-annonce','S.wave=73;S.mn="volants";S.mnN="vifs";S.mnNb=4;S.frB=frBk(73);S.fr={k:"assaut",a:180};S.frN={k:"tenaille",a:60};S.frNb=S.frB+1;S.guards=[{slot:0,type:"archer",lv:5,cd:0},{slot:1,type:"abeille",lv:4,cd:0},{slot:2,type:"luciole",lv:6,evo:0,cd:0},{slot:3,type:"ronce",lv:3,cd:0},{slot:4,type:"herisson",lv:2,cd:0},{slot:5,type:"chouette",lv:5,cd:0}]'],
 ['menace-fiche','S.wave=52;S.mn="cuirasses";S.mnN="vifs";S.mnNb=4;S.guards=[{slot:0,type:"archer",lv:5,cd:0},{slot:1,type:"abeille",lv:4,cd:0},{slot:2,type:"luciole",lv:6,evo:0,cd:0},{slot:3,type:"ronce",lv:3,cd:0},{slot:4,type:"herisson",lv:2,cd:0},{slot:5,type:"chouette",lv:5,cd:0}];INFO={h:{u:S.guards[1]}}'],
 ['menace-fiche-annonce','S.wave=73;S.mn="volants";S.mnN="cuirasses";S.mnNb=4;S.guards=[{slot:0,type:"archer",lv:5,cd:0},{slot:1,type:"abeille",lv:4,cd:0},{slot:2,type:"luciole",lv:6,evo:0,cd:0},{slot:3,type:"ronce",lv:3,cd:0},{slot:4,type:"herisson",lv:2,cd:0},{slot:5,type:"chouette",lv:5,cd:0}];INFO={h:{u:S.guards[2]}}'],
 ['menace-retirer','S.wave=52;S.mn="cuirasses";S.mnN="vifs";S.mnNb=4;S.guards=[{slot:0,type:"archer",lv:5,cd:0},{slot:1,type:"abeille",lv:4,cd:0},{slot:2,type:"luciole",lv:6,evo:0,cd:0},{slot:3,type:"ronce",lv:3,cd:0},{slot:4,type:"herisson",lv:2,cd:0},{slot:5,type:"chouette",lv:5,cd:0}];DRG={u:S.guards[2],x:180,y:566}'],
 ['menace-retirer-confirmer','DRG=null;S.wave=52;S.mn="cuirasses";S.mnN="vifs";S.mnNb=4;S.guards=[{slot:0,type:"archer",lv:5,cd:0},{slot:1,type:"abeille",lv:4,cd:0},{slot:2,type:"luciole",lv:6,evo:0,cd:0},{slot:3,type:"ronce",lv:3,cd:0},{slot:4,type:"herisson",lv:2,cd:0},{slot:5,type:"chouette",lv:5,cd:0}];S.rm={slot:2}'],
 ['menace-lianes','S.wave=73;S.bn={lianes:1};S.mn="cuirasses";S.mnN="volants";S.mnNb=4;S.guards=[{slot:0,type:"ronce",lv:5,cd:0}]'],
 ['carrefour-menace-lianes','S.wave=49;S.bn={lianes:2};S.mn="vifs";S.mnN="volants";S.mnNb=3;S.cfH={1:"sentier"};S.cfP={o:["sentier","brouillard","defile"],sel:-1,t:5,a:5,s:5,bi:3,fa:120}'],
 ['menace-annonce-hiver','S.wave=47;S.mn="vifs";S.mnN="cuirasses";S.mnNb=3;S.frB=frBk(47);S.fr={k:"assaut",a:180};S.frN={k:"tenaille",a:60};S.frNb=S.frB+1;S.guards=[{slot:0,type:"archer",lv:5,cd:0},{slot:1,type:"abeille",lv:4,cd:0},{slot:2,type:"luciole",lv:6,evo:0,cd:0}]'],
 ['menace-pose','S.wave=52;S.mn="cuirasses";S.mnN="vifs";S.mnNb=4;S.guards=[{slot:0,type:"archer",lv:5,cd:0}];S.pick=2;S.prev="abeille"'],
 ['menace-monde-long','S.wave=152;S.var="brouillard";S.wx="etoiles";S.mn="cuirasses";S.mnN="volants";S.mnNb=8'],
 ['carrefour-menace','S.wave=49;S.mn="vifs";S.mnN="volants";S.mnNb=3;S.cfH={1:"sentier",2:"taniere"};S.cfP={o:["sentier","brouillard","defile"],sel:2,t:5,a:5,s:5,bi:3,fa:120}'],
 ['aide','DRG=null;S.menu=true;S.view="codex";S.cdx=null'],
 ['aide-bases','S.menu=true;S.view="codex";S.cdx=0'],
 ['aide-hors','S.menu=true;S.view="codex";S.cdx=8'],
 ['aide-graines','S.menu=true;S.view="codex";S.cdx=7'],
 ['monde-nouveau','S.wave=50;S.var="nuit";S.mn="cuirasses";WB={bi:3,t:2.5}'],
 ['vague-suivante-boss','S.wave=59;S.mons=[];S.wpN={w:60,l:["loup","chauvesouris","scarabee"],v:""}'],
 ['vague-suivante-debut','S.wave=3;S.best=3;S.wpN={w:4,l:["ronceMonstre","corbeau","limace"],v:""}'],
 ['butin','S.menu=true;S.view="loot"'],
 ['butin-objet','S.menu=true;S.view="loot";S.ltSel="carapace"'],
 ['butin-forge','S.menu=true;S.view="loot";S.ltSel="croc";LTMSG={t:60,s:"Rate... doublons perdus",c:"#ff8a8a"}'],
 ['butin-vide','S.menu=true;S.view="loot";S.loot={it:{},eq:{},ch:0,pity:0,mig:1};ltDirty();S.ltSel="lune"'],
 ['butin-chances','S.menu=true;S.view="loot";S.ltOdds=1'],
 ['butin-ouverture','S.menu=true;S.view="loot";loShow(["croc","trefle","miel","lune","epine","oeil","ambre","perle"].map((k,i)=>({k,st:["dup","new","max","lv"][i%4],s:12,lv:3})));LO.t=9'],
 ['quitte-ou-double','window.NODAILY=0;S.auto=0;S.qd={n:2,i:1,t:1,st:"ask"}'],
 ['quitte-ou-double-8','window.NODAILY=0;S.auto=0;S.qd={n:8,i:3,t:-9,st:"ask"}'],
 ['quitte-ou-double-perdu','window.NODAILY=0;S.auto=0;S.qd={n:2,i:1,t:-9,st:"lost"}'],
 ['roue-gagnee','S.gift={k:dayKey(0),d:4,i:1,t:3,txt:"+3 coffres"}'],
 ['puits','S.grow=true;S.sap=1e12;WL={t:2,r:["graine","graine","graine"],s:"+12 graines",q:B.loot.well[0],Y:["graine"]}'],
 ['nouveautes','S.news=1'],
 ['fin-de-partie','S.over=true;S.menu=true;S.view=null'],
 ['fin-de-partie-pub','S.over=true;S.menu=true;S.view=null;PUB.ok=true;S.adX=0;S.gained=12'],
 ['plus-soutien','S.menu=true;S.view=null;S.mtab=2'],
 ['bilan','S.over=true;S.menu=true;S.view="run";S.gained=37;S.run={t:1325,k:2140,b:6,sap:3.4e8,dmg:{ronce:5e9,chouette:2e9,archer:1.4e9,abeille:9e8,luciole:6e8,givre:1e8}};S.bn={percant:3,elite:2,meute:1,brume:3,marque:2}'],
 ['bilan-chemins','S.over=true;S.menu=true;S.view="run";S.gained=37;S.chest={s:12,c:1};S.cfH={1:"brouillard",2:"sentier",3:"carapaces",4:"defile"};S.mnH={1:"volants",2:"cuirasses",3:"vifs",4:"volants"};S.run={t:1325,k:2140,b:6,sap:3.4e8,dmg:{ronce:5e9,chouette:2e9,archer:1.4e9,abeille:9e8,luciole:6e8,givre:1e8}};S.bn={percant:3,elite:2}'],
 ['bilan-rythme','S.over=true;S.menu=true;S.view="run";S.runT=1;S.gained=37;S.wave=62;S.run={t:1325,k:2140,b:6,sap:3.4e8,dmg:{ronce:5e9,chouette:2e9},w0:1,wt:Array.from({length:62},(_,i)=>Math.round(i*i*0.33+i*4))};S.bn={percant:3,elite:2}'],
 ['bilan-message','S.over=true;S.menu=true;S.view="run";S.gained=37;S.run={t:1325,k:2140,b:6,sap:3.4e8,dmg:{ronce:5e9,chouette:2e9,archer:1.4e9,abeille:9e8,luciole:6e8,givre:1e8}};S.bn={percant:3,elite:2,meute:1,brume:3,marque:2};TOAST.s="Succes : Chasseur de boss (+4 graines)";TOAST.until=performance.now()+60000;'],
 ['menu-nouveau-monde','S.menu=true;S.view=null;S.mtab=0;'],
 ['texte-grand','OPT.tsz=1;S.menu=true;S.view=null;S.mtab=0'],
 ['texte-classique','OPT.font=1;OPT.tsz=0;S.menu=true;S.view="opt"'],
];
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:360,height:640}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto(`http://localhost:${srv.address().port}/index.html`);await p.waitForTimeout(1200);
 await p.evaluate(()=>{const f=g.fillText;window.__T=null;g.fillText=function(t,x,y,...a){if(window.__T&&String(t).trim()){const w0=g.measureText(t).width,mw=a[0]!=null?a[0]:(typeof txM==='function'?txM(x):null),w=mw!=null?Math.min(w0,mw):w0,al=g.textAlign,x0=al==='center'?x-w/2:al==='right'||al==='end'?x-w:x,fs=parseFloat(g.font)||10;__T.push({t:String(t).slice(0,40),x0,x1:x0+w,y0:y-fs*0.75,y1:y,k:w0>0?w/w0:1})}return f.call(this,t,x,y,...a)};const fr=g.fillRect;g.fillRect=function(x,y,w,h){if(window.__T&&x<=0&&y<=0&&w>=W&&h>=H)__T.length=0;return fr.apply(this,arguments)};const pb=window.pbg;window.pbg=function(){if(window.__T)__T.length=0;return pb.apply(this,arguments)}});
 const rep=[];let bad=0;
 // 3 passes : texte normal (captures, chevauchements), puis options « grand » et « classique + grand » (hors ecran = echec ; texte resserre de plus de 15 % = avertissement)
 for(const [mode,ft,tz] of [['',0,0],['grand',0,1],['classique-grand',1,1]])for(const [name,code] of SC){
  await p.evaluate(`OPT.font=${ft};OPT.tsz=${tz};S=fresh(S);${BASE}S.over=false;S.menu=false;S.view=null;${mode?code.replace(/OPT\.(font|tsz)=\d;?/g,''):code}`);await p.waitForTimeout(mode?60:250);
  const T=await p.evaluate(()=>{__T=[];draw();const r=__T;__T=null;return r});
  const out=T.filter(o=>o.x0<-1||o.x1>361||o.y0<-1||o.y1>641).map(o=>o.t);
  const sq=[...new Set(T.filter(o=>o.k<0.85).map(o=>o.t+' x'+o.k.toFixed(2)))];
  const ov=[];if(!mode)for(let i=0;i<T.length;i++)for(let j=i+1;j<T.length;j++){const a=T[i],c=T[j];if(a.t===c.t&&Math.abs(a.x0-c.x0)<3&&Math.abs(a.y1-c.y1)<3)continue;// ombre/contour
   const ix=Math.min(a.x1,c.x1)-Math.max(a.x0,c.x0),iy=Math.min(a.y1,c.y1)-Math.max(a.y0,c.y0);if(ix>2&&iy>3)ov.push(a.t+' / '+c.t)}
  const err=await p.evaluate(()=>ERR),nm=(mode?mode+'/':'')+name;
  if(!mode)await p.screenshot({path:path.join(OUT,name+'.png')});else if(out.length||sq.length){fs.mkdirSync(path.join(OUT,mode),{recursive:true});await p.screenshot({path:path.join(OUT,mode,name+'.png')})}
  if(out.length||err)bad++;if(!mode||out.length||sq.length||err)rep.push({ecran:nm,textes:T.length,hors:out,chevauche:[...new Set(ov)].slice(0,8),resserre:sq,erreur:err||null});
  if(!mode||out.length||sq.length||err)console.log((out.length||err?'KO ':ov.length||sq.length?'!  ':'ok ')+nm+(out.length?' hors: '+out.join(' | '):'')+(ov.length?' chevauche: '+ov.length:'')+(sq.length?' resserre: '+sq.join(' | '):'')+(err?' ERR '+err:''))}
 await p.evaluate('OPT.font=0;OPT.tsz=0');
 // Vrais touchers : poser un gardien (apercu puis confirmation, puis sans apercu)
 const taps={};for(const conf of [1,0]){await p.evaluate(`OPT.conf=${conf};S=fresh(null);Object.assign(S,{title:false,tutDone:true,news:0,away:null,sap:200,over:false,menu:false})`);await p.waitForTimeout(100);
  const P=await p.evaluate(()=>({s:slotPos(0),b:btn(0)}));const c=async(x,y)=>{await p.mouse.click(x,y);await p.waitForTimeout(120)};
  await c(P.s.x,P.s.y);await c(P.b.x+P.b.w/2,P.b.y+P.b.h/2);if(conf)await c(P.b.x+P.b.w/2,P.b.y+P.b.h/2);
  const n=await p.evaluate(()=>S.guards.length);taps['pose_apercu_'+(conf?'oui':'non')]=n;if(n!==1){bad++;console.log('KO toucher : gardien non pose (apercu '+(conf?'oui':'non')+')')}}
 // Infobulles : toucher une icone l'ouvre sans agir, rester appuye sur un bouton aussi, un toucher court agit (apres l'explication du premier usage)
 {const c=async(x,y,ms)=>{await p.mouse.move(x,y);await p.mouse.down();await p.waitForTimeout(ms||30);await p.mouse.up();await p.waitForTimeout(80)},ev=q=>p.evaluate(q),ck=(n,ok)=>{taps[n]=!!ok;if(!ok){bad++;console.log('KO toucher : '+n)}};
  const init=`S=fresh(null);${BASE}S.over=false;S.menu=false;S.view=null;S.auto=0;S.wave=52;S.timer=99;S.bnW=60;S.cfW=99;S.hp=S.maxhp=1e6;S.bn={brume:2};S.mons=[];S.prN=0;S.prCd=0;S.speed=1;draw()`;await ev(init);await p.waitForTimeout(80);
  await c(341,99);ck('icone_ouvre_bulle',await ev(()=>!!BUL&&/Brume/.test(BUL.d.t)&&!S.menu));await c(341,99);ck('icone_retouchee_ferme',await ev(()=>!BUL));
  await c(37,549,600);ck('bouton_appuye_explique',await ev(()=>!!BUL&&!S.prN));await c(180,300);ck('ailleurs_ferme',await ev(()=>!BUL));
  await c(37,549);ck('premier_usage_explique',await ev(()=>!!BUL&&!S.prN));await c(37,549);ck('bouton_agit',await ev(()=>S.prN===1&&!BUL));
  await c(262,623);ck('vitesse',await ev(()=>S.speed===2));await c(262,623,600);ck('vitesse_appui_long',await ev(()=>S.speed===2&&!!BUL));
  await ev('BUL=null;S.bnP={o:["gel","meute","brume"],sel:-1,t:5,a:5,s:5}');await p.waitForTimeout(80);await c(180,200);ck('carte_montre_texte',await ev(()=>S.bnP&&S.bnP.sel===0));await p.waitForTimeout(350);await c(180,200);ck('carte_prise',await ev(()=>!S.bnP&&S.bn.gel===1))}
 // Tuiles : le premier toucher explique, le deuxieme achete ; Options change le reglage
 {const c=async(x,y)=>{await p.mouse.click(x,y);await p.waitForTimeout(90)},ev=q=>p.evaluate(q),ck=(n,ok)=>{taps[n]=!!ok;if(!ok){bad++;console.log('KO toucher : '+n)}},go=v=>ev(`BUL=null;TSEL=null;S=fresh(null);${BASE}S.over=false;S.menu=true;S.view='${v}';S.herb={lv:{},cur:null};S.rt={};S.gold=9;S.ft={}`);
  for(const [v,x,y,q] of [['herb',60,120,'!!S.herb.cur'],['rt',40,150,'rtL("force")===1'],['forest',60,120,'fL("force_f")===1']]){await go(v);await c(x,y);ck('tuile_'+v+'_explique',await ev(`!!BUL&&!(${q})`));await c(x,y);ck('tuile_'+v+'_achete',await ev(q))}
  await go('opt');const t0=await ev('optTxt()');await c(90,215);ck('options_texte',await ev('optTxt()')!==t0);await ev('OPT.font=0;OPT.tsz=0');await c(180,606);ck('options_retour',await ev('!S.view'));
  await ev('S.mtab=1');await c(90,160);ck('menu_tuile_butin',await ev('S.view==="loot"'))}
 // Gains (v1.98) : bilan, forge, Sanctuaire, seve qui vole
 {const c=async(x,y)=>{await p.mouse.click(x,y);await p.waitForTimeout(90)},ev=q=>p.evaluate(q),ck=(n,ok)=>{taps[n]=!!ok;if(!ok){bad++;console.log('KO toucher : '+n)}},go=v=>ev(`BUL=null;TSEL=null;S=fresh(null);${BASE}S.menu=true;S.view='${v}';S.over=${v==='run'}`);
  await go('run');await ev('S.run={t:300,k:20,b:1,sap:50,dmg:{archer:9},w0:1,wt:[0,20,50]};S.gained=5;lootS().ch=3');await c(260,257);ck('bilan_rythme',await ev('S.runT===1'));await c(140,107);ck('bilan_infobulle',await ev('!!BUL&&S.view==="run"'));await ev('BUL=null');await c(262,574);ck('bilan_coffres',await ev('S.view==="loot"&&lootS().ch===0&&!!LO'));await ev('LO=null');
  await go('loot');await ev('lootS().it.croc={lv:1,c:2};S.ltSel="croc"');await c(286,500);ck('forge_tremble',await ev('!!LTF&&ltLv("croc")===1'));await p.waitForTimeout(1100);ck('forge_reussie',await ev('ltLv("croc")>1'));
  await go('sanct');await ev('S.sap=1e9;S.sanct={}');await c(60,140);ck('sanct_explique',await ev('!!BUL&&!snL("autel")'));await c(60,140);if(!await ev('snL("autel")'))await c(60,140);ck('sanct_achete',await ev('snL("autel")===1'));
  await go('');await ev('S.menu=false;S.view=null;OPT.fx=1;window.NODAILY=0;FLY.length=0;gaFly("sap",180,200,4)');const n0=await ev('FLY.length');await p.waitForTimeout(1500);ck('seve_vole',n0===4&&await ev('FLY.length===0'))}
 // Hors-ligne : chaque script d'index.html est dans FILES de sw.js, avec la version courante
 {const fs=require('fs'),R=require('path').join(__dirname,'..')+'/',sw=fs.readFileSync(R+'sw.js','utf8'),F=new Function('self',sw+';return FILES')({addEventListener(){}});const m=[...fs.readFileSync(R+'index.html','utf8').matchAll(/<script src="([^"]+)"/g)].map(q=>q[1]).filter(s=>!F.includes(s));taps.hors_ligne=!m.length;if(m.length){bad++;console.log('KO hors-ligne : '+m.join(' '))}}
 await p.evaluate('OPT.conf=1');rep.push({touchers:taps});
 const res={resultat:bad||errs.length?'ECHEC':'OK',ecrans:SC.length,erreursPage:errs,detail:rep};
 fs.writeFileSync(path.join(__dirname,'ecrans.json'),JSON.stringify(res,null,1));console.log('resultat',res.resultat,'captures',OUT);await b.close();srv.close();process.exit(bad?1:0)})();
