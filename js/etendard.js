// Sylve - Porte-etendard (v2.03, N30) : dans certaines vagues ordinaires, un monstre reste en retrait avec un drapeau et fait courir tous les autres ; le tuer met la horde en deroute.
// Donnees : B.banner {from (1re vague), waves (dernier chiffre des vagues), hp (PV du porteur x), hold (distance ou il attend, tant qu'il reste des monstres ordinaires devant lui), speed (vitesse des autres x), rout (s de recul), back (vitesse de recul x)}
// Etat : m.et=1 sur le porteur, S.etR (s de deroute restantes). ETD = porteur en vie, ETS = il a encore une horde devant lui (les gardiens ne le visent alors que si le joueur le touche) ; refaits a chaque image. Pose par spawn() ; jamais boss, mini-boss, elite, dore, volant, ni monstre a role (tir, soin, retrait)
let ETD=null,ETS=false;
function etOn(w){const X=B.banner;return !!X&&w>=X.from&&w%B.bossEvery!==0&&X.waves.includes(w%10)&&S.eliteW!==w}
function etSet(n0){if(!etOn(S.wave))return;const X=B.banner,L=S.mons.slice(n0).filter(m=>{const T=B.monsters[m.k];return !m.gold&&!m.el&&!m.mb&&!T.boss&&!T.fly&&!T.throw&&!T.hold&&!T.burrow&&!T.pack});if(!L.length)return;const m=L[Math.floor(Math.random()*L.length)];m.et=1;m.hp*=X.hp;m.max=m.hp;S.stats.etN=(S.stats.etN||0)+1}
function etTick(dt){ETD=B.banner&&S.mons.find(m=>m.et&&m.hp>0)||null;ETS=!!ETD&&S.mons.some(o=>o.hp>0&&!o.et&&!B.monsters[o.k].hold);if(S.etR>0)S.etR-=dt}
// Vitesse d'un monstre (multiplicateur ; negatif = il recule)
function etSp(m,d){const X=B.banner;if(!X||B.monsters[m.k].boss||m.mb||m.gold)return 1;if(S.etR>0)return d<280?-X.back:0;return ETD?(ETD===m?X.lead:X.speed):1}
// Vrai : le porteur attend derriere les autres (ceux qui attendent aussi ne comptent pas, sinon tout le monde s'attendrait)
function etWait(m,d){return !!(m.et&&B.banner&&d<B.banner.hold&&ETS)}
function etKill(m){if(!m.et||!B.banner)return;S.etR=B.banner.rout;S.stats.etK=(S.stats.etK||0)+1;FX.push({k:'ring',x:m.x,y:m.y,r:10,R:160,c:'#f2d649',t:0,T:0.6});burst(m.x,m.y,'#e04040',16);S.texts.push({x:m.x,y:m.y-24,t:1.4,s:'DEROUTE !'});SHAKE=Math.max(SHAKE,0.2);sfx('shield')}
function drawEt(T){const m=S.mons.find(q=>q.et&&q.hp>0);if(m){const x=Math.round(m.x)+8,y=Math.round(m.y)-30,f=Math.round(Math.sin(T*7)*1.5);
  if(OPT.fx){g.globalAlpha=0.35+0.2*Math.sin(T*5);g.strokeStyle='#f2d649';g.lineWidth=2;g.beginPath();g.ellipse(m.x,m.y+9,15,6,0,0,6.283);g.stroke();g.lineWidth=1;g.globalAlpha=1}
  g.fillStyle='#2b1d2a';g.fillRect(x-1,y-1,4,34);g.fillRect(x+2,y,16,13);g.fillRect(x+8,y+f,12,13);g.fillStyle='#c98d4a';g.fillRect(x,y,2,32);g.fillStyle='#e04040';g.fillRect(x+2,y+2,8,9);g.fillRect(x+10,y+2+f,8,9);g.fillStyle='#f2d649';g.fillRect(x+6,y+4,4,4);g.fillRect(x+10,y+4+f,2,4);g.fillRect(x-1,y-3,4,3)}
 if(!OPT.fx)return;const R=S.etR>0;if(!m&&!R)return;S.mons.forEach(o=>{if(o===m||o.hp<=0||o.mb||o.gold||B.monsters[o.k].boss)return;const d=Math.hypot(o.x-CX,o.y-CY)||1,ux=(o.x-CX)/d,uy=(o.y-CY)/d,q=((T*3+(o.ph||0))%1);
  if(R){g.fillStyle='#ffe680';g.fillRect(Math.round(o.x)-1,Math.round(o.y)-20,3,6);g.fillRect(Math.round(o.x)-1,Math.round(o.y)-12,3,2)}
  else{g.globalAlpha=0.7*(1-q);g.fillStyle='#ff8a7a';for(let i=-1;i<2;i+=2)g.fillRect(Math.round(o.x+ux*(10+q*9)-uy*4*i)-1,Math.round(o.y+uy*(10+q*9)+ux*4*i)-1,3,3);g.globalAlpha=1}})}
