// Sylve - Boss a briser (v2.01 Yeti, v2.02 Reine Crapaud et Spectre) : des morceaux tournent autour du boss ; les gardiens ne tirent dessus que si le joueur les touche (cible designee, FOC).
// Yeti : 3 cristaux bloquent les degats. Reine Crapaud : 4 oeufs, chacun fait naitre un crapaud tant qu'il est entier. Spectre : 2 lanternes, intouchable tant qu'une brule. Le dernier casse etourdit le boss. Auto en casse un toutes les `auto` secondes.
// Donnees : champ crys d'un boss {name, many, sp (sprite), c (couleur), n, frac (degats bloques, tous entiers), all (1 = bloque tout tant qu'il en reste un), hp (PV d'un morceau, part des PV max du boss), r (rayon), spin (vitesse), stun (s), auto (s), hatch {k, every, hp} (naissances), life (s avant de s'eteindre seul, compte a moins de lifeR pas de l'arbre)}
// Etat du boss : m.cry [{cr:1, hp, max, a, x, y, h (eclosion)}] (un morceau n'est PAS dans S.mons : ni vague, ni seve, ni bestiaire), m.crT (recharge Auto), m.crL (s de lanterne)
function crInit(m){const X=B.monsters[m.k].crys;if(!X||X.nest)return m;m.cry=[];for(let i=0;i<X.n;i++){const h=m.max*X.hp;m.cry.push({cr:1,hp:h,max:h,a:i/X.n*6.283,x:m.x,y:m.y,h:X.hatch?i/X.n*X.hatch.every:0})}crPos(m,0);return m}
function crOn(m){return m.cry?m.cry.filter(c=>c.hp>0):[]}
function crCut(m){const X=B.monsters[m.k].crys;if(!X||!m.cry)return 0;const n=crOn(m).length;return X.all?(n?X.frac:0):X.frac*n/X.n}
function crOf(c){return S.mons.find(m=>m.cry&&m.cry.includes(c))}
// Cible encore valable : monstre sur la carte, ou cristal entier d'un boss vivant
function crLive(o){if(!(o.hp>0))return false;if(!o.cr)return S.mons.includes(o);const b=crOf(o);return !!b&&b.hp>0}
function crPos(m,dt){const X=B.monsters[m.k].crys;m.cry.forEach(c=>{c.a+=dt*(X.spin||0.7);if(X.nest){c.x=m.x;c.y=m.y-4;return}c.x=m.x+Math.cos(c.a)*X.r;c.y=m.y+Math.sin(c.a)*X.r*0.8})}
function crHurt(c,d,u,cr){if(!(c.hp>0))return;c.hp-=d;num(c.x,c.y-12,d,cr?'#ffe680':'#d8f4ff',cr);if(c.hp<=0)crBreak(c)}
function crBreak(c){c.hp=0;const m=crOf(c);if(FOC===c)FOC=null;if(!m)return;const X=B.monsters[m.k].crys,n=crOn(m).length;S.stats.crys=(S.stats.crys||0)+1;burst(c.x,c.y,X.c,18);SHAKE=Math.max(SHAKE,0.15);sfx('shield');if(X.nest){S.texts.push({x:m.x,y:m.y-28,t:2,s:'BRAISE ETEINTE !'});return}
 if(X.flash){S.mons.forEach(o=>{if(o!==m&&o.hp>0)o.stun=Math.max(o.stun||0,X.flash)});FX.push({k:'ring',x:c.x,y:c.y,r:10,R:220,c:'#ffe680',t:0,T:0.5})}
 if(n)S.texts.push({x:c.x,y:c.y-16,t:1.3,s:X.frac&&!X.all?'-'+Math.round(crCut(m)*100)+' %':n+' / '+X.n});
 else{m.stun=Math.max(m.stun||0,X.stun);S.texts.push({x:m.x,y:m.y-34,t:2,s:'BRISE !'});FX.push({k:'ring',x:m.x,y:m.y,r:10,R:90,c:X.c,t:0,T:0.6});SHAKE=Math.max(SHAKE,0.4)}}
function crTick(m,dt){if(nsTick(m,dt)||!m.cry||m.hp<=0)return;const X=B.monsters[m.k].crys;if(!X)return;crPos(m,dt);
 if(X.hatch)crOn(m).forEach(c=>{c.h=(c.h||0)+dt;if(c.h<X.hatch.every)return;c.h=0;const q=B.monsters[X.hatch.k],hp=m.max/B.monsters[m.k].hp*q.hp*X.hatch.hp;S.mons.push({k:X.hatch.k,x:c.x,y:c.y+4,hp,max:hp,slow:0,sm:m.sm});burst(c.x,c.y,X.c,6);sfx('summon')});
 if(X.life&&crOn(m).length&&Math.hypot(m.x-CX,m.y-CY)<X.lifeR){m.crL=(m.crL||0)+dt;if(m.crL>=X.life){crOn(m).forEach(c=>{c.hp=0;burst(c.x,c.y,'#8a8a98',10)});S.texts.push({x:m.x,y:m.y-34,t:1.5,s:'ETEINTES'});return}}
 if(!S.auto||!autoOk())return;const L=crOn(m);if(!L.length)return;m.crT=(m.crT||0)+dt;if(m.crT>=B.monsters[m.k].crys.auto){m.crT=0;crBreak(L[0])}}
// Doigt : le cristal le plus proche (large zone, ils bougent)
function crHit(x,y){let b=null,bd=17;S.mons.forEach(m=>crOn(m).forEach(c=>{const d=Math.hypot(c.x-x,c.y-y);if(d<bd){bd=d;b=c}}));return b}
function crInfo(c){const m=crOf(c),X=m?B.monsters[m.k].crys:{name:'',c:'#ffffff'},w=X.nest?'Entiere, le Phenix renait dans '+Math.ceil(m?m.nid||0:0)+' s':X.hatch?'Un crapaud en sort toutes les '+X.hatch.every+' s':X.all?'Boss intouchable, sa vague perd '+Math.round((X.veil||0)*100)+' % de PV en moins':'Le boss perd '+Math.round(m?crCut(m)*100:0)+' % de degats en moins';
 return{L:[X.name,'PV '+fmtN(Math.max(0,c.hp))+' / '+fmtN(c.max),w,FOC===c?'CIBLE : tes gardiens le visent en premier':'Touche-le encore pour le viser'],c:X.c}}
function drawCr(T){S.mons.forEach(m=>{const X=B.monsters[m.k].crys;if(!X||m.hp<=0)return;const im=SPR[X.sp];crOn(m).forEach(c=>{const soon=X.hatch&&c.h>X.hatch.every-1.2,dx=soon&&OPT.fx?Math.round(Math.sin(T*30)*1.5):0;
  if(OPT.fx){if(X.life){const f=1-(m.crL||0)/X.life;g.globalAlpha=0.12+0.2*f;g.fillStyle='#ffe680';g.beginPath();g.arc(c.x,c.y,9+9*f+Math.sin(T*9+c.a),0,6.283);g.fill()}g.globalAlpha=0.35+0.2*Math.sin(T*5+c.a);g.strokeStyle=X.c;g.lineWidth=2;g.beginPath();g.moveTo(m.x,m.y);g.lineTo(c.x,c.y);g.stroke();g.lineWidth=1;g.globalAlpha=1}
  g.drawImage(im,Math.round(c.x-im.width/2)+dx,Math.round(c.y-im.height/2));if(c.hp<c.max){g.fillStyle='#2b1d2a';g.fillRect(Math.round(c.x)-10,Math.round(c.y+im.height/2)+1,20,4);g.fillStyle=X.c;g.fillRect(Math.round(c.x)-9,Math.round(c.y+im.height/2)+2,18*c.hp/c.max,2)}if(c===FOC)focDraw(c,im)})})}
function crTip(k){return S.mons.some(m=>m.k===k&&crOn(m).length>0&&Math.hypot(m.x-CX,m.y-CY)<260)&&!S.bnP&&!S.cfP}
// Voile d'ombre (champ veil) : tant qu'une lanterne brule et que le boss est a moins de lifeR pas, tous les autres monstres perdent moins de PV. CRV = boss qui voile, refait a chaque image
let CRV=null;function crVeil(){CRV=S.mons.find(m=>m.hp>0&&m.cry&&(B.monsters[m.k].crys||{}).veil&&crOn(m).length&&Math.hypot(m.x-CX,m.y-CY)<B.monsters[m.k].crys.lifeR)||null}
