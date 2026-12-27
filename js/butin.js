// Sylve - Butin (v1.95) : coffres, 16 objets a collectionner (4 emplacements x 4 familles), forge risquee, quitte ou double apres un boss, roue du jour, puits aux voeux.
// Aucun argent reel : tout se gagne en jouant ou s'achete en graines. Les chances sont affichees a l'ecran. Aucun tri : un seul exemplaire par objet, les doublons servent a la forge.
// Donnees : B.loot (balance.json). Etat : S.loot {it:{cle:{lv,c}},eq:{emplacement:cle},ch:coffres a ouvrir,pity:tirages sans legendaire,mig}, S.qd (quitte ou double en cours), S.gift (roue du jour)
function lootS(p){p=p||S;let L=p.loot;if(!L||typeof L!=='object')L=p.loot={};if(!L.it||typeof L.it!=='object')L.it={};if(!L.eq||typeof L.eq!=='object')L.eq={};if(!(L.ch>=0))L.ch=0;if(!(L.pity>=0))L.pity=0;return L}
function ltT(k){return B.loot&&B.loot.list.find(q=>q.key===k)}
function ltI(k,p){const L=(p||S).loot;return (L&&L.it&&L.it[k])||null}
function ltLv(k,p){const o=ltI(k,p);return o?o.lv:0}
function ltVal(t,lv){return t.per*B.loot.rar[t.r].mul*(1+B.loot.lvAdd*(Math.max(1,lv)-1))}
function ltNeed(lv){return lv+1}
function ltFam(f,p){const L=(p||S).loot;if(!L||!L.eq)return 0;return Object.values(L.eq).filter(k=>k&&ltT(k)&&ltT(k).fam===f&&ltLv(k,p)).length}
function ltSet(p){for(const f in B.boons.fams){const n=ltFam(f,p);if(n>=2)return{f,n}}return null}
function ltSets(p){return Object.keys(B.boons.fams).filter(f=>ltFam(f,p)>=2)}
// Album : tous les 10 niveaux d'objets reunis, un petit bonus permanent, meme pour les objets non portes
function ltAlb(p){const L=(p||S).loot;return L&&L.it?Object.values(L.it).reduce((a,o)=>a+(o.lv|0),0):0}
function ltAlbN(p){return Math.floor(ltAlb(p)/B.loot.album.every)}
// Bonus total d'une statistique (objets portes + paire de famille + album). Memorise pour S : lu a chaque coup
let LTC={ref:null,v:{}};function ltDirty(){LTC={ref:null,v:{}}}
function geV(stat,p){if(!B.loot)return 0;const q=p||S,L=q&&q.loot;if(!L||!L.eq)return 0;if(q===S){if(LTC.ref!==L)LTC={ref:L,v:{}};if(LTC.v[stat]!=null)return LTC.v[stat]}
 let v=0;for(const s in L.eq){const t=ltT(L.eq[s]),l=t&&ltLv(t.key,q);if(l&&t.stat===stat)v+=ltVal(t,l)}if(stat==='dmg')v+=ltSets(q).length*B.loot.set2;if(stat==='dmg'||stat==='sap')v+=ltAlbN(q)*B.loot.album.per;if(q===S)LTC.v[stat]=v;return v}
function ltOk(){return !!B.loot&&((S.best||0)>=B.loot.from||ltAlb()>0||lootS().ch>0)}
// Coffres : chaque coffre contient 1 objet. ltGive ajoute des coffres a ouvrir quand on veut
function ltGive(n,why){if(!B.loot||!(n>0))return;lootS().ch+=n;gaFly('chest',CX,CY-40,Math.min(n,6));S.stats.chests=(S.stats.chests||0)+n;S.texts.push({x:180,y:0,t:2.2,s:'+'+n+' coffre'+(n>1?'s':'')+(why?' : '+why:'')});sfx('up')}
function chDrop(p,force){if(!p||(!force&&S.wave<B.loot.from)||Math.random()>p)return;ltGive(1)}
function ltRoll(){const X=B.loot,L=lootS();let r=3;if(L.pity+1<X.pity){let a=Math.random()*X.rar.reduce((s,q)=>s+q.w,0);for(r=0;r<3;r++){a-=X.rar[r].w;if(a<=0)break}}L.pity=r===3?0:L.pity+1;const C=X.list.filter(t=>t.r===r);return C[Math.floor(Math.random()*C.length)]}
function ltDupS(){return Math.max(3,Math.round(seedGainN(Math.max(S.best||0,10))*B.loot.dup))}
// Ajoute un exemplaire : nouveau, doublon, niveau gagne (assez de doublons) ou graines (niveau maximum)
function ltAdd(t){const L=lootS();let o=L.it[t.key],st='dup',s=0;if(!o){o=L.it[t.key]={lv:1,c:0};st='new';if(!L.eq[t.slot])L.eq[t.slot]=t.key}else if(o.lv>=B.loot.max){s=ltDupS();S.seeds+=s;st='max'}else{o.c=(o.c||0)+1;if(o.c>=ltNeed(o.lv)){o.c=0;o.lv++;st='lv'}}ltDirty();return{k:t.key,st,s,lv:o.lv}}
function ltOpen(n){const L=lootS();n=Math.min(n||8,L.ch,8);if(n<=0)return null;L.ch-=n;if(Math.random()<geV('luck'))n=Math.min(9,n+1);const R=[];for(let i=0;i<n;i++)R.push(ltAdd(ltRoll()));S.stats.items=(S.stats.items||0)+R.length;return R}
function ltPrice(){return Math.max(B.loot.minPrice,Math.round(seedGainN(Math.max(S.best||0,10))*B.loot.price))}
function ltBuy(n){const c=ltPrice()*n;if(S.seeds<c){toast('Il faut '+fmtI(c)+' graines');return false}S.seeds-=c;lootS().ch+=n;return true}
// Forge : chance = doublons / besoin. Rate = les doublons engages sont perdus (jamais l'objet). Reussite critique = 2 niveaux
function ltCh(k){const o=ltI(k);return !o||o.lv>=B.loot.max?0:Math.min(1,(o.c||0)/ltNeed(o.lv))}
function ltForge(k){const o=ltI(k),p=ltCh(k);if(!(p>0))return null;o.c=0;S.stats.forge=(S.stats.forge||0)+1;let r='rate';if(Math.random()<p){const cr=Math.random()<B.loot.crit&&o.lv+2<=B.loot.max;o.lv+=cr?2:1;r=cr?'crit':'ok'}ltDirty();save();return r}
// Porter un objet : un par emplacement
function ltWear(k){const t=ltT(k);if(!t||!ltLv(k))return false;const L=lootS();L.eq[t.slot]=k;ltDirty();return true}
// Troupe des expeditions retiree en v1.97 : 1 coffre par niveau. Reprise des anciens charmes (avant v1.95) : meme niveau dans le nouvel objet, les 4 meilleurs portes. S.charms reste dans la sauvegarde
function ltMig(p){if(B.loot&&p.troop&&p.troop.lv>0){lootS(p).ch+=p.troop.lv;p.troop=null}const M=B.loot&&B.loot.from95;if(!M)return;const L=lootS(p);if(L.mig)return;L.mig=1;const C=p.charms;if(C&&typeof C==='object')for(const k in C){const t=ltT(M[k]);if(t&&C[k]>0&&!L.it[t.key])L.it[t.key]={lv:Math.min(B.loot.max,Math.max(1,C[k]|0)),c:0}}
 B.loot.slots.forEach(s=>{if(L.eq[s.key])return;const o=B.loot.list.filter(t=>t.slot===s.key&&L.it[t.key]).sort((a,b)=>L.it[b.key].lv*(b.r+2)-L.it[a.key].lv*(a.r+2))[0];if(o)L.eq[s.key]=o.key});ltDirty()}

// Quitte ou double (apres chaque boss) : 1 coffre, puis 2, 4, 8. On prend, ou on risque tout
function qdOpen(){if(!B.loot||!S.tutDone)return;S.qd={n:1,i:0,t:0,st:'ask'};S.pick=null;S.grow=false;S.evo=null}
function qdP(){const Q=S.qd;return Q?B.loot.dbl[Q.i]||0:0}
function qdTake(){const Q=S.qd;if(!Q)return;S.qd=null;ltGive(Q.n);S.stats.qdMax=Math.max(S.stats.qdMax||0,Q.n);burst(CX,CY-30,'#ffe680',24);S.timer=Math.max(S.timer||0,1);save()}
function qdRisk(){const Q=S.qd;if(!Q||Q.st!=='ask'||!qdP())return;Q.win=Math.random()<qdP();Q.st='roll';Q.t=0;sfx('spin')}
function qdTick(dt){const Q=S.qd,d=dt/(S.speed||1);Q.t+=d;if(Q.st==='roll'&&Q.t>=0.9){Q.t=0;if(Q.win){Q.n*=2;Q.i++;Q.st='ask';sfx(Q.i>=B.loot.dbl.length?'jackpot':'up')}else{Q.st='lost';sfx('hurt');S.stats.qdLost=(S.stats.qdLost||0)+1}}
 else if(Q.st==='lost'&&Q.t>1.4){S.qd=null;S.timer=Math.max(S.timer||0,1);save()}else if(Q.st==='ask'&&(!qdP()&&Q.t>1.2||(window.NODAILY||S.auto&&autoOk()&&Q.t>B.loot.autoWait)))qdTake()}
function qdRects(){return{a:{x:30,y:430,w:140,h:62},b:{x:190,y:430,w:140,h:62}}}
function inR(r,x,y){return x>r.x&&x<r.x+r.w&&y>r.y&&y<r.y+r.h}
function qdTap(x,y){const Q=S.qd,R=qdRects();if(Q.st!=='ask'||Q.t<0.25)return;if(inR(R.a,x,y))qdTake();else if(inR(R.b,x,y))qdRisk()}
function drawQd(){const Q=S.qd;if(!Q)return;g.fillStyle='rgba(10,6,20,.8)';g.fillRect(0,0,W,H);g.textAlign='center';pbanner(Q.st==='lost'?'Perdu !':'Quitte ou double',180,120,Q.st==='lost'?'#7a2a2a':'#7a5a1a');
 const lk=Q.st==='roll'?Math.round(Math.sin(Q.t*60)*5*Math.min(1,Q.t*2)):0,n=Q.n,z=n===1?8:n===2?5:n===4?4:3.4;
 if(Q.st!=='lost'){const col=n>4?4:n,cw=n===1?1:n===2?2:n===4?2:4,rw=Math.ceil(n/cw);for(let i=0;i<n;i++){const cx=180+((i%cw)-(cw-1)/2)*14*z+lk,cy=270+(Math.floor(i/cw)-(rw-1)/2)*13*z+(Q.st==='ask'?Math.sin(Q.t*3+i)*2:0);ltDraw('coffre'+(n>=8?3:n>=4?2:n>=2?1:0),cx,cy,z)}}else ltDraw('vide',180,270,8);
 g.font='26px Pix,monospace';g.fillStyle=Q.st==='lost'?'#ff8a8a':'#ffe680';g.fillText(Q.st==='lost'?'x0':'x'+n,180,385);
 if(Q.st==='ask'){const R=qdRects(),p=qdP();pbtn(R.a.x,R.a.y,R.a.w,R.a.h,'#4f8a32');g.fillStyle='#fff';g.font='18px Pix,monospace';g.fillText('Prendre',R.a.x+70,R.a.y+28);g.font='14px Pix,monospace';g.fillText('x'+n,R.a.x+70,R.a.y+48);
  if(p){pbtn(R.b.x,R.b.y,R.b.w,R.b.h,'#8a3a5a');g.fillStyle='#fff';g.font='18px Pix,monospace';g.fillText('Doubler',R.b.x+70,R.b.y+28);g.fillStyle='#ffe680';g.font='14px Pix,monospace';g.fillText(Math.round(p*100)+' %  >  x'+n*2,R.b.x+70,R.b.y+48)}}
 g.textAlign='left'}

// Ouverture : cartes qui se retournent une a une (toucher : tout montrer, puis fermer)
let LO=null;function loShow(R){if(!R||!R.length)return;LO={R,t:0,k:0};sfx('spin')}
function loEnd(){return LO?0.5+LO.R.length*0.28:0}
function loTap(){if(!LO)return false;if(LO.t<loEnd()){LO.t=loEnd();LO.k=LO.R.length;return true}LO=null;return true}
function drawLo(dt){if(!LO)return;LO.t+=dt;const R=LO.R,cw=R.length<=1?1:R.length<=4?2:3,s=cw===1?150:cw===2?120:98,rw=Math.ceil(R.length/cw);g.fillStyle='rgba(10,6,20,.9)';g.fillRect(0,0,W,H);g.textAlign='center';
 const up=Math.max(0,Math.min(R.length,Math.floor((LO.t-0.5)/0.28)+1));while(LO.k<up){const q=ltT(R[LO.k].k);sfx(q.r===3?'jackpot':q.r===2?'record':'place');LO.k++}
 R.forEach((o,i)=>{const t=ltT(o.k),q=B.loot.rar[t.r],inc=Math.min(cw,R.length-Math.floor(i/cw)*cw),x=180+((i%cw)-(inc-1)/2)*(s+10)-s/2,y=300+(Math.floor(i/cw)-(rw-1)/2)*(s+34)-s/2,a=(LO.t-0.5-i*0.28)/0.25;
  if(a<=0){ppanel(x,y,s,s,'#241a30');ltDraw('coffre0',x+s/2,y+s/2,s/24);return}const f=Math.min(1,a),w=s*Math.max(0.08,f);if(t.r>=2&&OPT.fx){g.globalAlpha=0.16+0.08*Math.sin(LO.t*5+i);g.fillStyle=q.color;g.beginPath();g.arc(x+s/2,y+s/2,s*0.68,0,6.283);g.fill();g.globalAlpha=1}
  pbtn(x+s/2-w/2,y,w,s,q.color);g.fillStyle='#1c1426';g.fillRect(Math.round(x+s/2-w/2)+5,Math.round(y)+5,Math.max(0,w-10),s-10);if(f>=1){ltDraw(o.k,x+s/2,y+s/2,s/20);ltPip(t,x+s-16,y+8);g.font='12px Pix,monospace';g.fillStyle=o.st==='new'?'#ffe680':o.st==='lv'?'#b8f080':'#ddd';g.fillText(o.st==='new'?'Nouveau !':o.st==='lv'?'Niveau '+o.lv+' !':o.st==='max'?'+'+fmtI(o.s)+' graines':'Doublon',x+s/2,y+s+17)}});
 g.fillStyle='#8a8a98';g.font='12px Pix,monospace';if(LO.t>=loEnd())g.fillText('Toucher pour continuer',180,H-30);g.textAlign='left'}

// Ecran Butin : colonnes = emplacements, lignes = familles
function ltCell(si,fi){return{x:18+si*82,y:166+fi*66,w:76,h:60}}
function ltStat(t,lv){const v=ltVal(t,lv)*100;return t.desc.replace('#',v>=10?Math.round(v):String(+v.toFixed(1)))}
function ltNx(t,lv){const s=ltStat(t,lv),m=s.match(/[+-]?[\d.]+%?/);return 'Niv. '+lv+' : '+(m?m[0]:s)}
function ltPip(t,x,y){const c=B.boons.fams[t.fam].color;g.fillStyle='#2b1d2a';g.fillRect(x-1,y-1,9,9);g.fillStyle=c;g.fillRect(x,y,7,7)}
function ltBox(r,t,on,sel,big){const o=t&&ltI(t.key),q=t&&B.loot.rar[t.r];pbtn(r.x,r.y,r.w,r.h,o?q.color:'#2a2430');g.fillStyle=on?'#33402c':'#1c1426';g.fillRect(r.x+4,r.y+4,r.w-8,r.h-9);if(!t)return;
 if(!o){g.globalAlpha=0.22;ltDraw(t.key,r.x+r.w/2,r.y+r.h/2,big?4:3);g.globalAlpha=1;return}ltDraw(t.key,r.x+r.w/2,r.y+r.h/2-3,big?4:3);ltPip(t,r.x+r.w-14,r.y+7);
 g.font='11px Pix,monospace';g.textAlign='left';g.fillStyle='#fff';g.fillText(String(o.lv),r.x+8,r.y+17);if(o.lv<B.loot.max){const f=Math.min(1,(o.c||0)/ltNeed(o.lv));g.fillStyle='#0c0812';g.fillRect(r.x+8,r.y+r.h-12,r.w-16,4);g.fillStyle='#ffe680';g.fillRect(r.x+8,r.y+r.h-12,(r.w-16)*f,4)}else{g.fillStyle='#ffe680';g.fillRect(r.x+8,r.y+r.h-12,r.w-16,4)}
 if(sel){g.strokeStyle='#fff';g.lineWidth=2;g.strokeRect(r.x-1,r.y-1,r.w+2,r.h+2);g.lineWidth=1}}
const LTR={open:{x:18,y:548,w:158,h:42},buy:{x:184,y:548,w:158,h:42},forge:{x:236,y:478,w:100,h:44},close:{x:120,y:602,w:120,h:26},odds:{x:312,y:18,w:32,h:26}};
let LTMSG=null;function drawLoot(dt){const L=lootS(),X=B.loot;fgTick(dt);pbg('#1a1424');pbanner('Butin',180,34);g.textAlign='center';
 X.slots.forEach((s,i)=>{const t=ltT(L.eq[s.key]),r={x:18+i*82,y:62,w:76,h:70};if(t)ltBox(r,t,1,0,1);else{pbtn(r.x,r.y,r.w,r.h,'#2a2430');g.globalAlpha=0.5;g.textAlign='center';g.font='11px Pix,monospace';g.fillStyle='#aaa';g.fillText(s.name,r.x+38,r.y+38);g.globalAlpha=1}});
 {const st=ltSets(),a=ltAlb(),n=X.album.every;g.textAlign='left';g.font='11px Pix,monospace';let x=20;st.forEach(f=>{const c=B.boons.fams[f],k=ltFam(f);g.fillStyle=c.color;for(let i=0;i<k;i++)g.fillRect(x+i*9,143,7,7);x+=k*9+4;const m='+'+Math.round(X.set2*100)+'%'+(k>=4?' et 1 benediction':'');g.fillText(m,x,151);x+=g.measureText(m).width+12});if(!st.length){g.fillStyle='#8a80a0';g.fillText('2 objets d une couleur : +'+Math.round(X.set2*100)+'% degats',20,151)}
  g.textAlign='right';g.fillStyle='#e8c8a0';g.fillText('Album '+a+(ltAlbN()?'  +'+Math.round(ltAlbN()*X.album.per*100)+'%':''),342,151);{const f=(a%n)/n;g.fillStyle='#0c0812';g.fillRect(252,155,90,4);g.fillStyle='#e8c8a0';g.fillRect(252,155,90*f,4)}hot(240,139,104,22,()=>({k:'trophee',c:'#e8c8a0',t:'Album : '+a+' niveaux',s:'Tous tes objets comptent, meme non portes. Encore '+(n-a%n)+' niveau(x) pour +'+Math.round(X.album.per*100)+'% degats et seve.'}));hot(16,139,200,18,()=>({k:'meute',t:'Couleurs assorties',s:'2 objets portes d une meme couleur : +'+Math.round(X.set2*100)+'% degats. 4 : une benediction offerte en debut de partie.'}))}
 const F=Object.keys(B.boons.fams);X.slots.forEach((s,i)=>F.forEach((f,j)=>{const t=X.list.find(q=>q.slot===s.key&&q.fam===f);ltBox(ltCell(i,j),t,L.eq[s.key]===t.key,S.ltSel===t.key)}));
 const t=ltT(S.ltSel),o=t&&ltI(t.key);ppanel(14,434,332,106,'#221a2e');g.textAlign='left';
 if(t){const q=X.rar[t.r];if(o)fgItem(t.key,50,482);else ltDraw('vide',50,482,4);g.font='14px Pix,monospace';g.fillStyle=q.color;g.fillText(o?t.name:'???',86,458);g.font='11px Pix,monospace';g.fillStyle='#8a80a0';g.fillText(q.name+(o?'  niv. '+o.lv+'/'+X.max:''),86,474);g.fillStyle='#fff';g.font='12px Pix,monospace';g.fillText(ltStat(t,o?o.lv:1),86,494,o&&o.lv<X.max?144:250);
  if(o&&o.lv<X.max){g.fillStyle='#b8f080';g.font='11px Pix,monospace';g.fillText(ltNx(t,o.lv+1),86,510,144);const p=ltCh(t.key),r=LTR.forge;pbtn(r.x,r.y,r.w,r.h,p>0?'#8a4a1a':'#33303a');g.textAlign='center';g.fillStyle=p>0?'#fff':'#777';g.font='14px Pix,monospace';g.fillText('Forger',r.x+50,r.y+19);g.font='12px Pix,monospace';g.fillStyle=p>0?'#ffe680':'#777';g.fillText(p>0?Math.round(p*100)+' %':'0 doublon',r.x+50,r.y+36);g.textAlign='left'}
  if(LTMSG&&LTMSG.t>0){LTMSG.t-=dt;g.font='13px Pix,monospace';g.fillStyle=LTMSG.c;g.fillText(LTMSG.s,86,528)}else if(o&&o.lv<X.max){g.font='10px Pix,monospace';g.fillStyle='#8a80a0';g.fillText('Doublons '+(o.c||0)+' / '+ltNeed(o.lv),86,527,144)}}
 else{g.font='12px Pix,monospace';g.fillStyle='#cfc4dc';g.textAlign='center';g.fillText('Touche un objet pour le porter',180,482);g.fillStyle='#8a80a0';g.font='11px Pix,monospace';g.fillText('Legendaire garanti dans '+(X.pity-L.pity)+' coffre'+(X.pity-L.pity>1?'s':''),180,502)}
 ptBar();hot(18,538,324,9,()=>({k:'elite',c:'#f0a030',t:'Prochain legendaire',s:'Garanti dans '+(X.pity-L.pity)+' coffre(s) au plus. La jauge monte a chaque coffre ouvert.'}));g.textAlign='center';{const r=LTR.open,n=L.ch;pbtn(r.x,r.y,r.w,r.h,n?'#a8741a':'#33303a');ltDraw(n>=4?'coffre2':'coffre0',r.x+26,r.y+19,2);g.fillStyle=n?'#fff':'#777';g.font='15px Pix,monospace';g.fillText('Ouvrir '+(n>8?'8':n||'')+(n>8?'/'+n:''),r.x+92,r.y+26)}
 {const r=LTR.buy,c=ltPrice(),ok=S.seeds>=c;pbtn(r.x,r.y,r.w,r.h,ok?'#3a5a8a':'#33303a');ltDraw('coffre0',r.x+26,r.y+19,2);g.fillStyle=ok?'#fff':'#777';g.font='13px Pix,monospace';g.fillText('+1',r.x+58,r.y+26);ICO('seed',r.x+76,r.y+12);g.fillText(fmtI(c),r.x+120,r.y+26)}
 {const r=LTR.close;pbtn(r.x,r.y,r.w,r.h,'#6a6a6a');g.fillStyle='#fff';g.font='13px Pix,monospace';g.fillText('Fermer',180,r.y+18)}
 {const r=LTR.odds;pbtn(r.x,r.y,r.w,r.h,'#3a3048');g.fillStyle='#fff';g.font='13px Pix,monospace';g.fillText('%',r.x+16,r.y+18)}
 if(S.ltOdds){ppanel(40,60,280,150,'#221a2e');g.fillStyle='#fff';g.font='13px Pix,monospace';g.fillText('Chances par coffre',180,84);const T=X.rar.reduce((a,q)=>a+q.w,0);X.rar.forEach((q,i)=>{g.textAlign='left';g.fillStyle=q.color;g.fillText(q.name,70,108+i*18);g.textAlign='right';g.fillText((q.w/T*100).toFixed(0)+' %',290,108+i*18)});g.textAlign='center';g.fillStyle='#8a80a0';g.font='11px Pix,monospace';g.fillText('Legendaire garanti dans '+(X.pity-L.pity)+' coffre'+(X.pity-L.pity>1?'s':''),180,186);g.fillText('Graines du jeu, jamais d argent reel',180,200)}
 g.textAlign='left';if(LO)drawLo(dt)}
function tapLoot(x,y){if(LO){loTap();return}if(S.ltOdds){S.ltOdds=0;return}if(inR(LTR.odds,x,y)){S.ltOdds=1;sfx('ui');return}if(y>598){S.view=null;return}
 if(inR(LTR.open,x,y)){const R=ltOpen(8);if(R){loShow(R);save()}else toast('Pas de coffre : bats un boss');return}if(inR(LTR.buy,x,y)){if(ltBuy(1)){loShow(ltOpen(1));save()}return}
 if(S.ltSel&&inR(LTR.forge,x,y)){fgGo(S.ltSel);return}
 if(y>60&&y<134){const i=Math.floor((x-18)/82),s=B.loot.slots[i];if(s&&lootS().eq[s.key]){S.ltSel=lootS().eq[s.key];sfx('ui')}return}
 const F=Object.keys(B.boons.fams);B.loot.slots.forEach((s,i)=>F.forEach((f,j)=>{if(inR(ltCell(i,j),x,y)){const t=B.loot.list.find(q=>q.slot===s.key&&q.fam===f);S.ltSel=t.key;if(ltWear(t.key)){sfx('place');save()}else sfx('ui')}}))}
function ltDot(){return !!(B.loot&&S.loot&&S.loot.ch>0)}

// Roue du jour (remplace le cadeau quotidien) : 1 tour gratuit par jour, la serie de 7 jours grossit les graines
function whSec(){return B.loot.wheel}
function whS(q){const d=(S.gift&&S.gift.d)||1;return Math.max(1,Math.round(((B.login.seeds[d-1]||1)+seedGainN(S.best||0)*B.loot.whFrac*(1+d*0.1))*q.v))}
function whTxt(q){return q.r==='seeds'?'+'+fmtI(whS(q))+' graines':q.r==='chest'?'+'+q.v+' coffre'+(q.v>1?'s':''):'+1 Anneau'}
function whSpin(){const G=S.gift,W0=whSec();if(!G||G.i!=null)return;let a=Math.random()*W0.reduce((s,q)=>s+q.w,0),i=0;for(;i<W0.length-1;i++){a-=W0[i].w;if(a<=0)break}let q=W0[i];if(q.r==='ring'&&!(S.rings>0||(S.stats.transc||0)>0)){i=W0.findIndex(z=>z.r==='chest'&&z.v>=3);q=W0[i]}
 G.i=i;G.t=0;G.txt=whTxt(q);S.login={last:G.k,d:G.d,n:((S.login&&S.login.n)||0)+1};if(q.r==='seeds')S.seeds+=whS(q);else if(q.r==='chest')lootS().ch+=q.v;else S.rings=(S.rings||0)+1;sfx('spin');save()}
function whTap(){const G=S.gift;if(!G)return;if(G.i==null){whSpin();return}if(G.t<2.2){G.t=2.2;return}S.gift=null;sfx('up')}
function drawWheel(dt){const G=S.gift,X=whSec(),n=X.length;if(G.i!=null){const t0=G.t;G.t+=dt;if(t0<2.2&&G.t>=2.2)sfx(X[G.i].jack?'jackpot':'record')}g.fillStyle='rgba(10,6,20,.88)';g.fillRect(0,0,W,H);pbanner('Roue du jour',180,96,'#7a5a1a');
 const st=6.283/n,end=G.i!=null?6.283*4-(G.i+0.5)*st-Math.PI/2:0,k=G.i!=null?1-Math.pow(1-Math.min(1,G.t/2.2),3):0,rot=G.i!=null?end*k:performance.now()/4000,cy=290,R=122;
 g.fillStyle='#2b1d2a';g.beginPath();g.arc(180,cy,R+7,0,6.283);g.fill();g.fillStyle='#c9962a';g.beginPath();g.arc(180,cy,R+5,0,6.283);g.fill();
 X.forEach((q,i)=>{const a=rot+i*st;g.fillStyle=q.color;g.beginPath();g.moveTo(180,cy);g.arc(180,cy,R,a,a+st);g.closePath();g.fill();g.strokeStyle='#2b1d2a';g.lineWidth=2;g.stroke();const m=a+st/2,x=180+Math.cos(m)*82,y=cy+Math.sin(m)*82;if(q.r==='seeds')ltDraw('graine',x,y-6,2.4);else if(q.r==='ring')ltDraw('anneau',x,y-6,2.4);else ltDraw(q.v>2?'coffre2':'coffre0',x,y-6,2.2);g.textAlign='center';g.font='13px Pix,monospace';g.fillStyle='#fff';g.fillText(q.r==='seeds'?fmtI(whS(q)):'x'+q.v,x,y+18)});
 g.lineWidth=1;g.fillStyle='#2b1d2a';g.beginPath();g.arc(180,cy,17,0,6.283);g.fill();g.fillStyle='#f2d649';g.beginPath();g.arc(180,cy,13,0,6.283);g.fill();g.fillStyle='#2b1d2a';g.beginPath();g.moveTo(166,cy-R-16);g.lineTo(194,cy-R-16);g.lineTo(180,cy-R+12);g.fill();g.fillStyle='#e04040';g.beginPath();g.moveTo(170,cy-R-13);g.lineTo(190,cy-R-13);g.lineTo(180,cy-R+6);g.fill();
 g.textAlign='center';for(let i=0;i<7;i++){g.fillStyle='#2b1d2a';g.fillRect(105+i*22,458,18,12);g.fillStyle=i<G.d?'#f2d649':'#4a4258';g.fillRect(106+i*22,459,16,10)}g.font='11px Pix,monospace';g.fillStyle='#cfc4dc';g.fillText('Jour '+G.d+' sur 7',180,488);
 const done=G.i!=null&&G.t>=2.2;if(done){g.font='22px Pix,monospace';g.fillStyle='#ffe680';g.fillText(G.txt,180,522)}if(G.i==null||done){pbtn(100,540,160,42,'#4f8a32');g.fillStyle='#fff';g.font='18px Pix,monospace';g.fillText(done?'Super !':'Tourner',180,567)}g.textAlign='left'}

// Puits aux voeux (panneau de l'arbre, remplace l'offrande) : on jette de la seve, trois rouleaux tournent. Le prix double a chaque voeu de la partie
function wlOk(){return !!(B.loot&&B.offering&&(S.best||0)>=B.loot.wellFrom)}
function wlRoll(){const X=B.loot.well;let a=Math.random()*X.reduce((s,q)=>s+q.w,0);for(const q of X){a-=q.w;if(a<=0)return q}return X[0]}
function wlOdds(){const X=B.loot.well,T=X.reduce((a,q)=>a+q.w,0),p=f=>Math.round(X.filter(f).reduce((a,q)=>a+q.w,0)/T*100)+' %';return 'Graines '+p(q=>q.r==='seeds')+', seve x3 '+p(q=>q.r==='sap')+', coffres '+p(q=>q.r==='chest')+', relance '+p(q=>q.r==='rr')+', rien '+p(q=>!q.r)+'. Le prix double a chaque voeu.'}
let WL=null;function wlGo(quiet){const c=offCost();if(S.sap<c)return null;S.sap-=c;S.off=(S.off||0)+1;S.stats.offer=(S.stats.offer||0)+1;const q=wlRoll();let s='';if(q.r==='seeds'){const n=Math.max(1,Math.round(offGain()*q.v));S.seeds+=n;s='+'+fmtI(n)+' graines'}else if(q.r==='sap'){const n=c*q.v;S.sap+=n;s='+'+fmtI(n)+' seve'}else if(q.r==='chest'){lootS().ch+=q.v;S.stats.chests=(S.stats.chests||0)+q.v;s='+'+q.v+' coffre'+(q.v>1?'s':'')}else if(q.r==='rr'){S.bnR=bnRr()+1;s='+1 relance'}else s='Rien...';
 if(!quiet){const Y=B.loot.well.filter(z=>z.sym).map(z=>z.sym);let r=[q.sym,q.sym,q.sym];if(!q.sym){r=Y.slice().sort(()=>Math.random()-.5).slice(0,3)}WL={t:0,r,s,q,Y};sfx('spin')}save();return q}
function drawWl(dt,x,y){if(!WL)return false;WL.t+=dt;const T=[0.7,1.05,1.4];for(let i=0;i<3;i++){const r={x:x+i*44,y,w:40,h:40};pbtn(r.x,r.y,r.w,r.h,'#c9962a');g.fillStyle='#1c1426';g.fillRect(r.x+4,r.y+4,32,31);const stp=WL.t>=T[i],k=stp?WL.r[i]:WL.Y[Math.floor(WL.t*16+i*2)%WL.Y.length];ltDraw(k,r.x+20,r.y+19,k.slice(0,6)==='coffre'?2:2.2)}if(!WL.d&&WL.t>=1.4){WL.d=1;sfx(WL.q.jack?'jackpot':WL.q.r?'record':'hurt')}return WL.t>=1.4}
