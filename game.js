// Sylve - base : canvas et texte, etat (fresh), astuces, tutoriel, defis du jour/semaine, quetes, stats des gardiens, reliques. Suite dans js/*.js
const cv=document.getElementById('c'),g=cv.getContext('2d'),W=360,H=640,CX=180,CY=300;
let TSH=1,REPAIRED=0,NEWSV=195,FONTK=1.05,TSZ=[1,1.1,0.92];const RES=Math.min(3,Math.max(1,Math.round(window.devicePixelRatio||1)));cv.width=W*RES;cv.height=H*RES;g.setTransform(RES,0,0,RES,0,0);try{document.fonts&&document.fonts.load('12px Pix')}catch(e){}
{const FT=g.fillText.bind(g),MT=g.measureText.bind(g),LUM={},FC={},cf=()=>{const z=TSZ[OPT.tsz|0]||1;if(!OPT.font&&z===1)return;const f=g.font;if(f.indexOf('Pix')<0)return;const key=f+'|'+(OPT.font|0)+'|'+z;let r=FC[key];if(!r){const k=/([\d.]+)px/.exec(f),px=(k?+k[1]:12)*z;r=FC[key]=OPT.font?'600 '+Math.round(px*FONTK)+'px -apple-system,system-ui,"Segoe UI",Arial,sans-serif':px.toFixed(1)+'px Pix,monospace'}g.font=r};g.measureText=function(t){const f=g.font;cf();const v=MT(t);g.font=f;return v};g.fillText=function(t,x,y,m){const F0=g.font;cf();if(m==null)m=txM(x);const c=g.fillStyle;let L=LUM[c];if(L==null){L=0.6;if(typeof c==='string'&&c[0]==='#'&&c.length===7){const v=parseInt(c.slice(1),16);L=((v>>16&255)*0.3+(v>>8&255)*0.59+(v&255)*0.11)/255}LUM[c]=L}
 if(L>0.35&&TSH){g.fillStyle='rgba(24,14,28,.85)';m!=null?FT(t,x+1,y+1,m):FT(t,x+1,y+1);g.fillStyle=c}const v=m!=null?FT(t,x,y,m):FT(t,x,y);g.font=F0;return v}}
// v1.78-1.86 : taille du canevas calculee en JS et recalculee au moindre changement. Appli d'ecran d'accueil iOS (navigator.standalone) : la page couvre tout l'ecran (viewport-fit=cover, barre d'etat transparente)
// mais iOS donne une hauteur trop courte de la hauteur de la barre d'etat (au 1er lancement en v1.77 avec 100dvh, a chaque lancement en v1.78 avec position fixe) : on prend la taille de l'ecran (screen), jeu centre.
let FITK='';function vpSize(){let w=innerWidth,h=innerHeight;const b=document.body;if(b){w=Math.max(w,b.clientWidth||0);h=Math.max(h,b.clientHeight||0)}if(navigator.standalone===true&&screen.width&&screen.height){const land=w>h,sw=land?Math.max(screen.width,screen.height):Math.min(screen.width,screen.height),sh=land?Math.min(screen.width,screen.height):Math.max(screen.width,screen.height);w=sw;h=Math.max(h,sh)}return{w,h}}
function cvFit(){const b=document.body;if(!b)return;const{w,h}=vpSize();if(!w||!h)return;const k=w+'x'+h;if(k===FITK)return;FITK=k;b.style.bottom='auto';b.style.right='auto';b.style.width=w+'px';b.style.height=h+'px';const s=Math.min(w/W,h/H);cv.style.width=Math.floor(W*s)+'px';cv.style.height=Math.floor(H*s)+'px';cv.style.maxWidth='none'}
['resize','orientationchange','pageshow','load'].forEach(e=>window.addEventListener(e,()=>{FITK='';cvFit();setTimeout(cvFit,120)}));if(window.visualViewport)visualViewport.addEventListener('resize',()=>{FITK='';cvFit()});cvFit();[60,300,1000,2500].forEach(t=>setTimeout(()=>{FITK='';cvFit()},t));
const BUILD=195,VERSION=(BUILD/100).toFixed(2);let OPT=(()=>{try{return Object.assign({nums:1,fx:1},JSON.parse(localStorage.getItem('sylveOpt')||'{}'))}catch(e){return{nums:1,fx:1}}})();
let B,S,ERR=null,PART=[],DEAD=[],GUARDS=[],WHT={},PROJ=[],FX=[],NUM=[],HEALACC=0,SHAKE=0,FLASH=0,GJ=0,AMB=[],lastDraw=0;
// Zoom de la carte (v1.56) : pincer, molette ou bouton Zoom ; centre sur l'arbre, 0.6 a 1.25, garde dans OPT.zoom
const ZMIN=0.6,ZMAX=1.25;let ZM=Math.max(ZMIN,Math.min(ZMAX,+OPT.zoom||1));
// v1.79 : coup de grace d'un boss = ralenti (le temps du jeu passe a 25 % puis revient) et zoom leger vers lui (Effets oui)
let SLO=null;function sloK(){if(!SLO)return 0;const p=SLO.t/SLO.d;return Math.min(1,p*3)}
function zOn(){ZT++;g.save();const k=sloK();if(k>0){const z=1+0.12*k;g.translate(SLO.x,SLO.y);g.scale(z,z);g.translate(-SLO.x,-SLO.y)}g.translate(CX,CY);g.scale(ZM,ZM);g.translate(-CX,-CY)}
function zOff(){ZT=Math.max(0,ZT-1);g.restore()}
// Largeur maximale d'un texte d'ecran pose en x (selon l'alignement) : au-dela, fillText le resserre au lieu de le laisser sortir de l'ecran (texte grand ou classique). Pas dans le monde zoome (ZT).
let ZT=0;function txM(x){if(ZT)return null;const a=g.textAlign,m=a==='center'?2*Math.min(x,W-x)-4:a==='right'||a==='end'?x-2:W-x-2;return m>8?m:null}
function zw(x,y){return{x:CX+(x-CX)/ZM,y:CY+(y-CY)/ZM}}
function zSet(z,keep){z=Math.max(ZMIN,Math.min(ZMAX,z));if(Math.abs(z-1)<0.04)z=1;ZM=z;if(keep){OPT.zoom=ZM;try{localStorage.setItem('sylveOpt',JSON.stringify(OPT))}catch(e){}}}
function zStep(){zSet(ZM>1.02?0.7:ZM<0.98?1:1.25,1);sfx('ui')}
function zOk(){return !!S&&!S.title&&!S.menu&&!S.over&&!S.away&&!S.news&&!S.gift&&!S.bi&&!S.qd&&!S.bnP&&!S.cfP&&!S.rm&&!DRG&&!ERR}
function anim(im,t){return im&&im.f2&&(Math.floor(t)&1)?im.f2:im}
function spark(x,y,c,n,sp,gr,z,life){if(PART.length>partCap()||!OPT.fx)return;if(busy())n=Math.ceil(n/2);for(let i=0;i<n;i++){const a=Math.random()*6.283,v=sp*(0.4+Math.random()*0.6);PART.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,t:life*(0.6+Math.random()*0.4),c,gr,z})}}
function burst(x,y,c,n){if(PART.length>partCap())return;if(busy())n=Math.ceil(n/2);for(let i=0;i<n;i++){const a=Math.random()*6.283,s=20+Math.random()*50;PART.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-20,t:0.5+Math.random()*0.3,c})}}
window.onerror=(m,s,l,c)=>{ERR=String(m)+' ('+String(s||'').split('/').pop().split('?')[0]+':'+l+':'+c+')'};
const SAVE='sylve2';
const UP0=()=>({dmg:0,sap:0,start:0,hp:0,crit:0,haste:0,seedb:0});
function fresh(p){p=p||{};PROJ.length=0;FX.length=0;NUM.length=0;const up=Object.assign(UP0(),p.up||{}),mh=(ltMig(p),1)&&Math.round((1+geV('hp',p))*(B.treeHp+20*up.hp+relSum('hp',p.relics))*(1+hbV('ecorce',p))*(1+snV('rempart',p))*(1+fV('ecorce_f',p))*(1+clV('hp',p))*(1+rtV('cristal',p))*(p.chalNext==='fragile'?0.5:1));return{bn:{},bnP:null,bnQ:p.tutDone?(ltSets(p).some(f=>ltFam(f,p)>=4)?2:1):0,bnW:0,bnR:(B.boons&&B.boons.rerolls)||0,wrathCd:0,sap:Math.round((20+15*up.start)*(1+rtV('pousse',p))*(1+geV('start',p))),total:0,hp:mh,maxhp:mh,wave:0,timer:3,guards:[],mons:[],shots:[],texts:[],over:false,menu:false,view:null,confirm:false,gained:0,pick:null,
 seeds:p.seeds||0,up,best:p.best||0,stats:Object.assign({kills:0,bosses:0,time:0,rebirths:0,maxStage:0,transc:0},p.stats||{}),rings:p.rings||0,confirmT:false,ach:p.ach||{},speed:p.speed||1,tut:p.tut||0,tutDone:!!p.tutDone,daily:p.daily||null,login:p.login||null,quests:p.quests||null,relics:p.relics||[],rt:p.rt||{},gr:{},off:0,seen:p.seen||{},gifts:p.gifts||0,miles:p.miles||0,weekly:p.weekly||null,tips:p.tips||{},run:{dmg:{},k:0,b:0,t:0,sap:0},evoSeen:p.evoSeen||{},herb:p.herb||{lv:{},cur:null},pStart:0,recent:p.recent||[],wRec:p.wRec||{},top:Array.isArray(p.top)?p.top:[],xp:p.xp||null,newsV:p.newsV||0,wTime:p.wTime||{},fix79:p.fix79||0,charms:p.charms||{},loot:p.loot||{},wq:p.wq||null,autoSw:p.autoSw||0,autoPr:p.autoPr||0,auto:p.auto||0,portal:p.portal||0,sanct:p.sanct||{},gold:p.gold||0,ft:p.ft||{},troop:p.troop||null,xpLead:p.xpLead||null,chB:p.chB||{},chal:p.chalNext||null,chalNext:null,rec0:p.best||0,recStart:p.best||0,slotFx:typeof rollSlotFx==='function'?rollSlotFx(p):{},var:null,t:Date.now()}}
let TOAST={s:'',until:0},LORE=null;function toast(s){TOAST={s,until:performance.now()+3500}}
function entF(w){const E=B.worldEntry;if(!E)return 0;let f=0;B.biomes.forEach(x=>{if(x.from>0&&w>=x.from)f=x.from});const d=w-f;return f&&d<E.waves?1-d/E.waves:0}
function favT(){if(!B.favorite||window.NODAILY)return null;const K=Object.keys(B.guardians),d=dayKey();let h=0;for(const c of d)h=(h*31+c.charCodeAt(0))%9973;for(let j=0;j<K.length;j++){const k=K[(h+j)%K.length],G=B.guardians[k];if(!(G.rings&&(S.rings||0)<G.rings))return k}return null}
function favM(t){return t===favT()?1+B.favorite.dmg:1}
function hpW(w,nl){return (nl?1:1+(B.worldEntry?B.worldEntry.hp*entF(w):0))*B.monsterBaseHp*Math.pow(B.monsterHpGrowth,w)*Math.pow(B.midHpGrowth||1,Math.max(0,Math.min(w,B.midTo||B.lateFrom||w)-(B.midFrom||w)))*(nl?1:Math.pow(B.lateHpGrowth||1,Math.max(0,w-(B.lateFrom||0))))}
function achVal(a){const st=S.stats;return a.type=='kills'?st.kills:a.type=='wave'?S.best:a.type=='boss'?st.bosses:a.type=='stage'?st.maxStage:a.type=='rebirth'?st.rebirths:a.type=='transc'?st.transc:a.type=='time'?st.time/60:a.type=='bestiary'?Object.keys(S.seen||{}).length:a.type=='bossTypes'?Object.keys(S.seen||{}).filter(k=>B.monsters[k]&&B.monsters[k].boss&&S.seen[k]>0).length:a.type=='rtMax'?(B.ringTalents||[]).filter(t=>rtL(t.key)>=t.max).length:a.type=='relics'?(S.relics||[]).length:a.type=='evo'?Object.keys(S.evoSeen||{}).length:a.type=='gifts'?(S.gifts||0):a.type=='xps'?(st.xps||0):a.type=='deer'?(st.deer||0):a.type=='wx'?(st.wx||0):a.type=='charmLv'?ltAlb():a.type=='lootN'?Object.keys(lootS().it).length:(st[a.type]||0)}
let TIP=null,TIPL=0;const TIPS=[
 ['boon',()=>bnKeys().length>0&&!S.bnP&&!S.cfP,"Tes benedictions sont les icones en haut a droite. Touche une icone pour lire son effet ; sur un bouton, reste appuye."],
 ['move',()=>S.tutDone&&S.guards.length>=2&&S.wave>=4&&!S.bnP&&!S.cfP,"Pose le doigt sur un gardien et glisse-le vers une autre dalle pour le deplacer, ou vers le bas pour le retirer (60 % de sa seve rendue)."],
 ['sacri',()=>typeof ofOk==='function'&&ofOk()&&S.hp<S.maxhp*0.35&&S.guards.length>2&&!S.bnP&&!S.cfP,"L'arbre va tomber ? Glisse un gardien vers Retirer : tu peux l'offrir a l'arbre pour lui rendre des PV."],
 ['threat',()=>S.tutDone&&!S.bnP&&!S.cfP&&(!!mnO()||mnSoon()),"Menace : chaque monde gene certains gardiens, marques d'un signe rouge. Glisse-les vers le bas pour les retirer (toute leur seve est rendue) et pose un autre type. La menace suivante est annoncee 3 vagues avant le nouveau monde."],
 ['heal',()=>S.tutDone&&S.hwT===S.wave&&S.wave>0&&!S.bnP&&!S.cfP,"Soins epuises : l'arbre ne regagne pas plus de 20 % de ses PV par vague, et rien pendant les 4 s qui suivent un coup. Tue les monstres avant qu'ils ne le touchent."],
 ['path',()=>!!S.var&&S.tutDone&&!S.bnP&&!S.cfP,"Tu as pris un chemin : son icone est en haut a gauche, touche-la pour le relire. Au milieu du monde, une bifurcation te laissera le garder ou en changer."],
 ['front',()=>!!S.fr&&S.tutDone&&!S.bnP&&!S.cfP,"Assaut : pendant 5 vagues, les monstres arrivent du cote des fleches rouges, plus nombreux. Glisse tes gardiens de courte portee (Ronce, Abeille, Herisson) de ce cote. Le bloc suivant est annonce en jaune."],
 ['prey',()=>typeof prOk==='function'&&prOk()&&!S.bnP&&!S.cfP,"Appeler une proie (bouton en bas a gauche) : un monstre de prime bien plus dur. Tue-le pour de la seve et une relance de benediction ; s'il touche l'arbre, il frappe fort. Plus dur a chaque appel."],
 ['dare',()=>drOk()&&!S.bnP&&!S.cfP,"Defier le boss (bouton en bas a droite) : il arrive avec 4 fois plus de PV. Vaincu, il donne une benediction de plus. Tot dans la partie c'est rentable, pres de ton record c'est risque."],
 ['call',()=>typeof cwCan==='function'&&cwCan()&&cwLeft()>0&&cwLeft()<=3,"Vague presque finie ? Le bouton Vague (en bas au centre) lance la suivante sans attendre : +25 % de seve, mais +10 % de PV par monstre encore en vie. Attends d'avoir nettoye la carte."],
 ['focus',()=>S.tutDone&&S.wave>=6&&S.mons.length>=6&&!FOC&&!S.bnP&&!S.cfP,"Touche un monstre pour le viser : tes gardiens qui l'ont a portee tirent sur lui en premier (viseur rouge). Vise ceux qui vont toucher l'arbre ; touche-le encore pour annuler."],
 ['zoom',()=>S.tutDone&&S.wave>=3&&ZM===1,"Pince la carte a deux doigts (ou touche le bouton Zoom) pour voir plus loin ou plus pres."],
 ['seeds',()=>S.seeds>0&&B.seedUpgrades.some(u=>S.seeds>=upCost(u)&&S.up[u.key]<u.max),'Tu as des graines ! Touche le cadre Graines en haut a droite pour acheter des ameliorations.'],
 ['grow',()=>B.growth&&S.wave>=4&&S.sap>=grCost(B.growth[0])*2,"Trop de seve ? Touche l'arbre : Croissance (degats, cadence, PV, portee) sans limite pour cette partie."],
 ['wrath',()=>wrathOk()&&!(S.wrathCd>0)&&S.mons.length>6,'Bouton en bas a gauche : Colere de la foret. Blesse et ralentit tous les monstres. Recharge en 45 s.'],
 ['gold',()=>S.mons.some(m=>m.gold),"Un monstre DORE ! Il court vite : tue-le pour gagner des graines et beaucoup de seve."],
 ['herb',()=>hbOk()&&!hbAny()&&S.seeds>=hbCost(B.herb.list[0]),"Herbier debloque (menu Graines) : lance une recherche, elle avance meme quand tu ne joues pas."],
 ['auto',()=>autoOk()&&!S.auto,"Esprit de la foret debloque ! Menu Graines > Options > Mode Auto : ameliorations et Colere se font toutes seules."],
 ['syn',()=>B.synergies&&S.guards.length>=2&&stage()>=1&&!S.guards.some(u=>synFor(u).length),"Synergies : certains gardiens VOISINS se renforcent. Un + vert sur le choix du gardien l'indique."],
 ['portal',()=>portalOk()&&!S.portal&&(S.over||S.menu),"Portail de depart debloque : renais directement a la moitie de ton record, avec la seve correspondante (bouton Portail)."],
 ['charm',()=>lootS().ch>0,"Un coffre ! Touche l'icone du coffre, a cote du bouton Zoom, pour l'ouvrir et equiper ton arbre."],
 ['lvpost',()=>B.maxLv&&S.guards.some(u=>u.evo!=null&&u.lv<B.maxLv&&S.sap>=guCost(u)),'Un gardien evolue peut monter jusqu au niveau 25 : touche-le encore.'],
 ['goals',()=>S.wave>=3,'Touche le bandeau Objectifs (en haut a gauche) : defi du jour et quetes donnent des graines.'],
 ['evo',()=>B.evolution&&S.best>=B.evolution.minBest&&S.guards.some(u=>u.lv>=5&&u.evo==null),'Un gardien niveau 5 peut evoluer : touche-le et choisis sa specialisation.'],
 ['trans',()=>transGain()>0,'Tu peux Transcender (menu Graines) : tout repart a 0 mais tu gagnes des Anneaux, bonus permanents.'],
 ['rings',()=>S.rings>0,'Anneaux : depense-les dans menu > Anneaux. Le Herisson est debloque !'],
 ['col',()=>S.stats.bosses>0,'Nouveau : la Collection (menu) liste monstres, formes evoluees et reliques.'],
 ['relic',()=>(S.relics||[]).length>0,'Relique trouvee ! Bonus permanent, voir menu > Collection.']];
function checkTips(){if(TIP||!S.tutDone||S.over||S.menu)return;for(const [k,f,t] of TIPS){if(!S.tips[k]&&f()){S.tips[k]=1;TIP={s:t,t:0};sfx('up');return}}}
function wrapW(s){return s.split(' ').reduce((a,x)=>{if(a.length&&/^[%:!?;][%:!?;,.)]*$/.test(x))a[a.length-1]+=' '+x;else a.push(x);return a},[])}
function wrapT(s,n){const w=wrapW(s),L=[];let c='';w.forEach(x=>{if((c+' '+x).trim().length>n){L.push(c);c=x}else c=(c+' '+x).trim()});if(c)L.push(c);return L}
function drawTip(dt){if(!TIP)return;if(S.pick!==null||S.grow||S.evo!=null)return;TIP.t+=dt;if(TIP.t>9){TIP=null;return}const L=wrapT(TIP.s,40),h=22+L.length*14,y=H-140-h,a=Math.min(1,TIP.t*4,(9-TIP.t)*2);g.globalAlpha=a;
 ppanel(12,y-2,336,h+4,'#221a2e');g.fillStyle='#f2d649';g.font='11px Pix,monospace';g.fillText('Astuce',24,y+14);g.fillStyle='#8a8a7a';g.textAlign='right';g.fillText('x',338,y+14);g.textAlign='left';
 g.fillStyle='#fff';g.font='11px Pix,monospace';L.forEach((l,i)=>g.fillText(l,24,y+30+i*14));g.globalAlpha=1}
function hidRun(){const st=S.stats,R=S.run||(S.run={dmg:{},k:0,b:0,t:0});if(S.guards.some(u=>u.type==='ronce'))R.ron=1;R.mg=Math.max(R.mg||0,S.guards.length);if(!R.ron)st.noRonce=Math.max(st.noRonce||0,S.wave);if(R.mg<=1)st.solo=Math.max(st.solo||0,S.wave);if(S.wave>1&&S.hp>0&&S.hp<S.maxhp*0.05)st.close=1;if(S.wave>=5&&new Date().getHours()<5)st.night=1}
function checkAch(){B.achievements.forEach(a=>{if(!S.ach[a.id]&&achVal(a)>=a.val){S.ach[a.id]=1;S.seeds+=a.seeds;toast((a.hidden?'Succes cache : ':'Succes : ')+a.label+' (+'+a.seeds+' graine'+(a.seeds>1?'s':'')+')');sfx('up')}})}
const TUT=[["Touche une dalle de pierre vide","puis choisis un gardien (15 seve)."],["Touche un gardien pour l'ameliorer,","ou pose-en un deuxieme."],["Les monstres tues donnent de la seve :","elle fait grandir l'arbre."],["Si l'arbre tombe, tes graines (en haut","a droite) te rendent plus fort."]];
function tutStep(dt){if(S.tutDone)return;const t=S.tut||0;
 if(t==0&&S.guards.length>0)S.tut=1;
 else if(t==1&&(S.guards.some(u=>u.lv>=2)||S.total>=40))S.tut=2;
 else if(t==2&&stage()>=1){S.tut=3;S.tutT=0}
 else if(t==3){S.tutT=(S.tutT||0)+dt;if(S.tutT>9)S.tutDone=true}}
function exportSave(){const code=btoa(unescape(encodeURIComponent(JSON.stringify(S))));
 try{navigator.clipboard.writeText(code).then(()=>toast('Sauvegarde copiee'),()=>window.prompt('Copie ta sauvegarde :',code))}catch(e){window.prompt('Copie ta sauvegarde :',code)}}
function importSave(){const c=window.prompt('Colle ta sauvegarde :');if(!c)return;
 try{const p=JSON.parse(decodeURIComponent(escape(atob(c.trim()))));if(typeof p.seeds!=='number'||!p.up)throw 0;S=fresh(p);S.title=false;save();toast('Sauvegarde chargee')}catch(e){toast('Sauvegarde invalide')}}
function stage(){let s=0;B.stages.forEach((x,i)=>{if(S.total>=x.sap)s=i});return s}
function rtL(k,p){p=p||S;return (p&&p.rt&&p.rt[k])||0}
function rtT(k){return (B.ringTalents||[]).find(t=>t.key===k)}
function rtV(k,p){const t=rtT(k);return t?t.per*rtL(k,p):0}
function rtLv1(){return (B.ringTalents||[]).filter(t=>(t.row||1)===1).reduce((a,t)=>a+rtL(t.key),0)}
function rtLvR(r){return (B.ringTalents||[]).filter(t=>(t.row||1)===r).reduce((a,t)=>a+rtL(t.key),0)}
function rtNeed(r){return r===2?(B.ringRow2||0):r===3?(B.ringRow3||0):0}
function rtOpen(t){const r=t.row||1;return r===1||rtLvR(r-1)>=rtNeed(r)}
function rtCost(t){return t.base*(rtL(t.key)+1)}
function ringFree(){return S.rings-(B.ringTalents||[]).reduce((a,t)=>{let c=0;for(let i=0;i<rtL(t.key);i++)c+=t.base*(i+1);return a+c},0)}
function offCap(){const t=rtT('memoire');return B.offline.capHours+(t?t.hours*rtL('memoire'):0)}
function ringM(){return Math.pow(1+B.ringAdd*S.rings,B.ringPow||1)}
function dayKey(o){const d=new Date(Date.now()+(o||0)*864e5);return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()}
function daily(){if(window.NODAILY||!B.daily)return null;const k=dayKey();if(!S.daily||S.daily.day!==k){const o=S.daily||{};let h=0;for(const c of k)h=(h*31+c.charCodeAt(0))>>>0;
 S.daily={day:k,mod:h%B.daily.mods.length,target:Math.max(B.daily.minTarget,Math.round((S.best||0)*B.daily.targetFrac)),done:false,streak:o.streak||0,last:o.last||''}}const d=S.daily;if(!d.t){const T=B.daily.tiers||[];d.t=[d.target];for(let i=1;i<T.length;i++)d.t.push(Math.max(d.t[i-1]+3,Math.round((S.best||0)*T[i].frac)));d.lv=d.done?1:0}return d}
function weekKey(){return Math.floor((Date.now()/864e5+3)/7)}
function weekly(){if(window.NODAILY||!B.weekly)return null;const k=weekKey();if(!S.weekly||S.weekly.wk!==k){const W=B.weekly;S.weekly={wk:k,kind:(k*7+3)%W.kinds.length,target:Math.max(W.minTarget,Math.round((S.best||0)*W.targetFrac)),done:false}}return S.weekly}
function wOk(){const w=weekly();if(!w)return false;const K=B.weekly.kinds[w.kind];return K.id==='maxG'?S.guards.length<=K.n:K.id==='lowLv'?S.guards.every(u=>u.lv<=K.n):K.id==='mono'?new Set(S.guards.map(u=>u.type)).size<=K.n:K.id==='fast'?(S.run?S.run.t:0)<=K.n*60:false}
function weeklyCheck(){const w=weekly();if(!w||w.done||S.wave<w.target||!wOk())return;w.done=true;const W=B.weekly;S.rings+=W.rings;let msg='+'+W.rings+' Anneau';if(B.relics){const free=B.relics.list.filter(r=>!S.relics.includes(r.id)&&(!r.minW||(S.best||0)>=r.minW));if(free.length){const R=free[Math.floor(Math.random()*free.length)];S.relics.push(R.id);if(R.hp){S.maxhp+=R.hp;S.hp+=R.hp}msg+=' + relique '+R.name}else{S.seeds+=W.seeds;msg+=' + '+W.seeds+' graines'}}
 toast('Defi de la semaine reussi ! '+msg);S.texts.push({x:180,y:170,t:3.5,s:'DEFI DE LA SEMAINE !'});sfx('bossKill');save()}
function mileV(k){return B.milestones?(S.miles||0)*B.milestones[k]:0}
function mileBig(w){const M=B.milestones,b=(M.big||[]).find(x=>x.w===w),A=M.after;return b||(A&&w>A.from&&(w-A.from)%A.every===0?A:null)}
function mileTxt(b){return b.r==='ring'?'+'+b.n+' Anneau'+(b.n>1?'x':''):b.r==='charm'?'+1 coffre':'+1 relique'}
function mileCheck(){const M=B.milestones;if(!M)return;while((S.best||0)>=((S.miles||0)+1)*M.every){S.miles=(S.miles||0)+1;sfx('mile');const w=S.miles*M.every,sd=M.seedsPer*S.miles;S.seeds+=sd;const bb=mileBig(w);if(bb){if(bb.r==='ring')S.rings=(S.rings||0)+bb.n;else if(bb.r==='charm')chDrop(1,true);else{const n0=S.relics.length;dropRelic(CX,CY-40,true);if(S.relics.length===n0)S.seeds+=sd}S.texts.push({x:180,y:220,t:4,s:'Grand palier : '+mileTxt(bb)})}
 toast('Palier vague '+w+' : +'+Math.round(M.dmg*100)+'% degats et seve pour toujours, +'+sd+' graines');S.texts.push({x:180,y:190,t:4,s:'PALIER '+w+' !'});burst(CX,CY-40,'#ffe680',40);burst(CX,CY-40,'#ffffff',16);SHAKE=0.3;sfx('bossKill');save()}}
function newYear(){if(window.NYEV!=null)return !!window.NYEV;const d=new Date();return(d.getMonth()===11&&d.getDate()===31)||(d.getMonth()===0&&d.getDate()<=2)}
const FW=[];function firework(n){const t0=performance.now()/1000,C=['#ff6a6a','#ffe680','#8ccbf0','#b8f080','#e0a0ff','#ffffff'];for(let i=0;i<n;i++)FW.push({x:50+Math.random()*260,y:110+Math.random()*190,t0:t0+i*0.45,c:C[i%C.length],b:0})}
function drawFW(){if(!FW.length)return;const now=performance.now()/1000;for(let i=FW.length-1;i>=0;i--){const f=FW[i],a=now-f.t0;if(a<0)continue;if(a<0.6){const yy=f.y+(0.6-a)*300;g.fillStyle=f.c;g.fillRect(Math.round(f.x)-1,Math.round(yy)-2,2,4);g.fillStyle='rgba(255,230,160,.5)';g.fillRect(Math.round(f.x)-1,Math.round(yy)+3,2,6)}else if(!f.b){f.b=1;spark(f.x,f.y,f.c,40,110,35,3,1.3);spark(f.x,f.y,'#ffffff',12,50,35,2,0.8);sfx('firework')}else if(a>1.5)FW.splice(i,1)}}
function winter(){if(window.EVENT!=null)return !!window.EVENT;const d=new Date();return d.getMonth()===11||(d.getMonth()===0&&d.getDate()<=7)}
const ORN={},SNOW=[];function ornaments(bi,st){const k=bi+'_'+st;if(ORN[k])return ORN[k];const L=[];if(window.treeImg&&st>0){const im=treeImg(bi,st),x=im.getContext('2d'),D=x.getImageData(0,0,im.width,im.height).data;let s=7+st*13;const R=()=>(s=(s*16807)%2147483647)/2147483647;
 for(let n=0;n<400&&L.length<4+st*3;n++){const i=Math.floor(R()*im.width),j=Math.floor(R()*im.height*0.62);const a=D[(j*im.width+i)*4+3];if(a>200&&!L.some(o=>Math.abs(o.i-i)+Math.abs(o.j-j)<8))L.push({i,j,c:['#e04040','#f2d649','#8ccbf0','#f0a8c0'][L.length%4]})}L.w=im.width;L.h=im.height}return ORN[k]=L}
function drawWinter(bi,st,T,dt){const L=ornaments(bi,st);L.forEach((o,n)=>{const x=Math.round(CX-L.w/2+o.i),y=Math.round(CY+11-L.h+o.j),on=Math.sin(T*3+n*1.7)>-0.3;g.fillStyle='#2b1d2a';g.fillRect(x-1,y-1,4,4);g.fillStyle=on?o.c:'#3a2a3a';g.fillRect(x,y,2,2);if(on){g.globalAlpha=0.3;g.fillStyle=o.c;g.fillRect(x-2,y-2,6,6);g.globalAlpha=1}});
 if(st>0&&L.w){const x=CX,y=CY+11-L.h-2;g.fillStyle='#2b1d2a';g.fillRect(x-4,y-3,8,7);g.fillStyle='#f2d649';g.fillRect(x-3,y-2,6,5);g.fillStyle='#fff6b0';g.fillRect(x-1,y-4,2,9);g.fillRect(x-5,y,10,1)}
}
function drawSnow(bi,T,dt){if(bi===2)return;if(SNOW.length<35)for(let i=SNOW.length;i<35;i++)SNOW.push({x:Math.random()*W,y:Math.random()*H,v:14+Math.random()*16,ph:Math.random()*6.283});
 g.fillStyle='#ffffff';SNOW.forEach(f=>{f.y+=f.v*dt;f.x+=Math.sin(T+f.ph)*8*dt;if(f.y>H)f.y=-3;if(f.x<0)f.x=W;if(f.x>W)f.x=0;g.globalAlpha=0.75;g.fillRect(f.x|0,f.y|0,f.v>24?3:2,f.v>24?3:2)});g.globalAlpha=1}
function hat(x,y){x=Math.round(x);y=Math.round(y);g.fillStyle='#2b1d2a';g.fillRect(x-6,y-2,12,4);g.fillRect(x-4,y-7,8,6);g.fillRect(x+2,y-10,6,4);g.fillStyle='#c0504a';g.fillRect(x-3,y-6,6,5);g.fillRect(x+3,y-9,3,3);g.fillStyle='#f4ecd8';g.fillRect(x-5,y-1,10,2);g.fillRect(x+5,y-9,2,2)}
function dmod(f){const d=daily();return d?(B.daily.mods[d.mod][f]||1):1}
function dailyCheck(){const d=daily();if(!d)return;if(d.done){const T=B.daily.tiers;while(T&&d.lv<d.t.length&&S.wave>=d.t[d.lv]){const q=T[d.lv];d.lv++;const r=(q.seeds||0)+Math.min(d.streak,B.daily.streakCap);S.seeds+=r;if(q.charm)chDrop(1,true);toast('Defi du jour : medaille '+q.name+' ! +'+r+' graines'+(q.charm?' + 1 coffre':''));S.texts.push({x:180,y:150,t:3,s:'MEDAILLE '+q.name.toUpperCase()});sfx(q.charm?'record':'up');save()}return}if(S.wave<d.target)return;d.lv=1;d.streak=d.last===dayKey(-1)?d.streak+1:1;d.last=d.day;d.done=true;const r=B.daily.baseReward+Math.min(d.streak,B.daily.streakCap);S.seeds+=r;toast('Defi du jour : medaille Bronze ! +'+r+' graines (serie '+d.streak+')');S.texts.push({x:180,y:150,t:3,s:'MEDAILLE BRONZE'});sfx('up');save();dailyCheck()}
function newQuest(){const Q=B.quests,b=S.best||0,ty=['kill','wave','up','place'];if(b>=10)ty.push('boss');const have=(S.quests||[]).filter(q=>q).map(q=>q.t),free=ty.filter(x=>!have.includes(x)),pool=free.length?free:ty,t=pool[Math.floor(Math.random()*pool.length)];
 const n=t=='kill'?Q.killBase+Q.killPerBest*b:t=='wave'?Math.max(5,b-2+Math.floor(Math.random()*5)):t=='up'?Q.upBase+Math.floor(b/8):t=='place'?Q.placeBase:1+Math.floor(b/30);
 return{t,n,p:0,r:Q.rewardBase+Math.floor(b/Q.rewardPerBest)}}
function quests(){if(!B.quests)return[];if(!Array.isArray(S.quests))S.quests=[];while(S.quests.length<B.quests.active)S.quests.push(newQuest());return S.quests}
function qText(q){return(q.t=='kill'?'Vaincre '+q.n+' monstres':q.t=='wave'?'Atteindre la vague '+q.n:q.t=='up'?'Ameliorer '+q.n+' fois':q.t=='place'?'Poser '+q.n+' gardiens':'Vaincre '+q.n+' boss')}
function wqs(){const W=B.wquests;if(!W||(S.best||0)<W.from)return[];const k=weekKey();if(!S.wq||S.wq.wk!==k){const b=S.best||0;S.wq={wk:k,l:W.list.map((q,i)=>({i,n:Math.round(q.base+q.per*b),p:0}))}}return S.wq.l}
function wqS(q){const Q=B.wquests.list[q.i];return Q.seeds+Math.floor((S.best||0)/4)}
function wqText(q){const Q=B.wquests.list[q.i];return Q.label.replace('{n}',fmtI(q.n))+' '+fmtI(Math.min(q.p,q.n))+'/'+fmtI(q.n)+'  '+Q.rl.replace('{s}',wqS(q))}
function wqEv(t){wqs().forEach(q=>{const Q=B.wquests.list[q.i];if(Q.t!==t||q.p>=q.n)return;q.p++;if(q.p>=q.n){if(Q.r==='ring'){S.rings=(S.rings||0)+1;toast('Quete de la semaine : +1 Anneau')}else if(Q.r==='charm'){toast('Quete de la semaine reussie !');chDrop(1,true)}else{const n=wqS(q);S.seeds+=n;toast('Quete de la semaine : +'+n+' graines')}sfx('record')}})}
function qEv(t,v){if((t=='place'||t=='up'||t=='kill')&&S.wave<(S.pStart||1)+2)return;wqEv(t);const qs=quests();qs.forEach((q,i)=>{if(q.t!==t)return;q.p=t=='wave'?Math.max(q.p,v):q.p+1;if(q.p>=q.n){S.seeds+=q.r;toast('Quete : '+qText(q)+' (+'+q.r+' graines)');sfx('up');qs[i]=null;qs[i]=newQuest()}})}
function evoP(u){const E=B.evolution;if(!E||!(u.evo===0||u.evo===1))return null;const P=E.paths[u.type][u.evo],A=u.aw&&awT(u.type);if(!A)return P;const o=Object.assign({},P);for(const k in A){if(typeof A[k]!=='number')continue;if(k==='heal'){if(o.heal)o.heal*=A[k]}else o[k]=(o[k]||1)*A[k]}return o}
// Eveil (v1.42) : 3e evolution au niveau 15 pour un gardien deja evolue (record 100)
function awT(t){const A=B.evolution&&B.evolution.awaken;return A&&A.paths[t]}
function awOk(){const A=B.evolution&&B.evolution.awaken;return !!A&&(S.best||0)>=A.minBest}
function awCost(u){return Math.floor(guCost(u)*B.evolution.awaken.costMul)}
function grL(k){return (S&&S.gr&&S.gr[k])||0}
function grT(k){return (B.growth||[]).find(q=>q.key===k)}
function grV(k){const q=grT(k);return q?q.per*grL(k):0}
function grCost(q){return Math.ceil(q.base*Math.pow(q.growth,grL(q.key))*(1+stage()*0.5)*costM())}
// Niveaux au-dela de 25 (v1.39) : record 100, jusqu'a 50, cout plus raide, +20% par niveau au lieu de +50%
function lvMax(){const P=B.lvPost2;return P&&(S.best||0)>=P.from?P.max:(B.maxLv||5)}
function lvM(lv){const P=B.lvPost2,M=B.maxLv||25;return lv<=M||!P?1+0.5*(lv-1):1+0.5*(M-1)+P.per*(lv-M)}
function guCost(u){return u.lv>=(B.maxLv||25)&&B.lvPost2?Math.floor(guCost0(u)*Math.pow(B.lvPost2.extra,u.lv-(B.maxLv||25)+1)):guCost0(u)}
function guCost0(u){return u.lv<5?Math.floor(B.upgradeBase*Math.pow(B.upgradeGrowth,u.lv-1)):Math.floor(B.upgradeBase*Math.pow(B.upgradeGrowth,4)*4*Math.pow(B.lvGrowthPost||1.22,u.lv-5)*costM())}
function gEff(u){const G=gEff0(u),r=(1+grV('range'))*(1+geV('range'))*wxV('range')*(1+slotV(u,'range'))*(1+relSum('range'))*bnR(u)-1,cap=S.var?cfV('rcap'):0;return r||(cap&&G.range>cap)?Object.assign({},G,{range:cap?Math.min(cap,G.range*(1+r)):G.range*(1+r)}):G}
function gEff0(u){const G=B.guardians[u.type],P=evoP(u);if(!P)return G;const m=k=>P[k]||1;return Object.assign({},G,{damage:G.damage*m('damage'),rate:G.rate*m('rate'),range:G.range*m('range'),aoe:G.aoe*m('aoe'),slow:(G.slow||0.5)*m('slow'),support:(G.support||0)*m('support'),heal:(P.heal||0)*lvM(u.lv),multi:Math.round((G.multi||0)*m('multi')),stun:Math.min(0.8,(G.stun||0)*m('stun')),poison:(G.poison||0)*m('poison'),pmax:(G.pmax||0)*m('pmax'),pdur:(G.pdur||0)*m('pdur'),steal:(G.steal||0)*m('steal')})}
function evoCost(){return Math.floor(B.upgradeBase*Math.pow(B.upgradeGrowth,4)*B.evolution.costMul*(1-rtV('metamorph')))}
function relSum(k,L){L=L||(S&&S.relics)||[];if(!B.relics)return 0;return B.relics.list.filter(x=>L.includes(x.id)).reduce((a,x)=>a+(x[k]||0),0)}
function dropRelic(x,y,force){if(!B.relics||(!force&&(S.wave<(B.relics.minWave||0)||Math.random()>B.relics.dropChance*(1+rtV('chasse'))/(1+S.relics.length))))return;const free=B.relics.list.filter(r=>!S.relics.includes(r.id)&&(!r.minW||(S.best||0)>=r.minW));if(!free.length)return;const R=free[Math.floor(Math.random()*free.length)];S.relics.push(R.id);if(R.hp){S.maxhp+=R.hp;S.hp+=R.hp}S.texts.push({x:180,y:170,t:3.5,s:'RELIQUE : '+R.name});toast(R.desc+' (permanent)');burst(x,y,'#ffe680',30);sfx('up');save()}
