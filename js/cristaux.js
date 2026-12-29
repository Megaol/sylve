// Sylve - Cristaux de boss (v2.01, N26) : des cristaux tournent autour du boss et le protegent ; les gardiens ne tirent dessus que si le joueur les touche (cible designee, FOC).
// Chaque cristal casse rend une part des degats, le dernier etourdit le boss. Auto en casse un toutes les `auto` secondes.
// Donnees : champ crys d'un boss {n, frac (degats bloques, tous cristaux entiers), hp (PV d'un cristal, part des PV max du boss), r (rayon), stun (s), auto (s)}
// Etat du boss : m.cry [{cr:1, id, hp, max, a, x, y}] (un cristal n'est PAS dans S.mons : ni vague, ni seve, ni bestiaire), m.crT (recharge Auto)
function crInit(m){const X=B.monsters[m.k].crys;if(!X)return m;m.cry=[];for(let i=0;i<X.n;i++){const h=m.max*X.hp;m.cry.push({cr:1,hp:h,max:h,a:i/X.n*6.283,x:m.x,y:m.y})}crPos(m,0);return m}
function crOn(m){return m.cry?m.cry.filter(c=>c.hp>0):[]}
function crCut(m){const X=B.monsters[m.k].crys;return X&&m.cry?X.frac*crOn(m).length/X.n:0}
function crOf(c){return S.mons.find(m=>m.cry&&m.cry.includes(c))}
// Cible encore valable : monstre sur la carte, ou cristal entier d'un boss vivant
function crLive(o){if(!(o.hp>0))return false;if(!o.cr)return S.mons.includes(o);const b=crOf(o);return !!b&&b.hp>0}
function crPos(m,dt){const X=B.monsters[m.k].crys;m.cry.forEach(c=>{c.a+=dt*0.7;c.x=m.x+Math.cos(c.a)*X.r;c.y=m.y+Math.sin(c.a)*X.r*0.8})}
function crHurt(c,d,u,cr){if(!(c.hp>0))return;c.hp-=d;num(c.x,c.y-12,d,cr?'#ffe680':'#d8f4ff',cr);if(c.hp<=0)crBreak(c)}
function crBreak(c){c.hp=0;const m=crOf(c);if(FOC===c)FOC=null;if(!m)return;const X=B.monsters[m.k].crys,n=crOn(m).length;S.stats.crys=(S.stats.crys||0)+1;burst(c.x,c.y,'#d8f4ff',18);SHAKE=Math.max(SHAKE,0.15);sfx('shield');
 if(n)S.texts.push({x:c.x,y:c.y-16,t:1.3,s:'-'+Math.round(crCut(m)*100)+' %'});
 else{m.stun=Math.max(m.stun||0,X.stun);S.texts.push({x:m.x,y:m.y-34,t:2,s:'BRISE !'});FX.push({k:'ring',x:m.x,y:m.y,r:10,R:90,c:'#d8f4ff',t:0,T:0.6});SHAKE=Math.max(SHAKE,0.4)}}
function crTick(m,dt){if(!m.cry)return;crPos(m,dt);if(!S.auto||!autoOk())return;const L=crOn(m);if(!L.length)return;m.crT=(m.crT||0)+dt;if(m.crT>=B.monsters[m.k].crys.auto){m.crT=0;crBreak(L[0])}}
// Doigt : le cristal le plus proche (large zone, ils bougent)
function crHit(x,y){let b=null,bd=17;S.mons.forEach(m=>crOn(m).forEach(c=>{const d=Math.hypot(c.x-x,c.y-y);if(d<bd){bd=d;b=c}}));return b}
function crInfo(c){const m=crOf(c),X=m&&B.monsters[m.k].crys;return{L:['Cristal de glace','PV '+fmtN(Math.max(0,c.hp))+' / '+fmtN(c.max),'Le boss perd '+Math.round(X?crCut(m)*100:0)+' % de degats en moins',FOC===c?'CIBLE : tes gardiens le visent en premier':'Touche-le encore pour le viser'],c:'#8ccbf0'}}
function drawCr(T){const im=SPR.cristalGlace;S.mons.forEach(m=>{if(m.hp<=0)return;crOn(m).forEach(c=>{if(OPT.fx){g.globalAlpha=0.35+0.2*Math.sin(T*5+c.a);g.strokeStyle='#d8f4ff';g.lineWidth=2;g.beginPath();g.moveTo(m.x,m.y);g.lineTo(c.x,c.y);g.stroke();g.lineWidth=1;g.globalAlpha=1}
  g.drawImage(im,Math.round(c.x-im.width/2),Math.round(c.y-im.height/2));if(c.hp<c.max){g.fillStyle='#2b1d2a';g.fillRect(Math.round(c.x)-10,Math.round(c.y+im.height/2)+1,20,4);g.fillStyle='#8ccbf0';g.fillRect(Math.round(c.x)-9,Math.round(c.y+im.height/2)+2,18*c.hp/c.max,2)}if(c===FOC)focDraw(c,im)})})}
