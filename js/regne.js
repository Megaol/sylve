// Sylve - Regne de famille (v1.99, N24) : a la 3e benediction differente d'une meme famille, l'ecran des benedictions propose UNE fois par partie d'ouvrir
// le Regne de cette famille : une regle change et se voit sur la carte. Prix : les benedictions des autres familles ne montent plus de rang. Auto refuse.
// Chasse : volee de tous les tireurs sur la cible touchee et ses voisins. Epines : anneau de ronces qui repousse une fois chaque monstre.
// Givre : plaque de blizzard loin de l'arbre qui fige ce qui y entre. Esprit : la Colere laisse un sol sacre qui soigne l'arbre (sous B.healWave).
// Donnees : B.reign {n, minBest, fams}. Etat de partie : S.rg (famille ouverte, 'non' = refuse), S.rgC (offre a verifier), S.rgT, S.rgB {x,y} plaque, S.rgS (sol sacre, s) ; monstre : m.rgE, m.rgK (recul restant), m.rgG
function rgO(){return S&&S.rg&&S.rg!=='non'?S.rg:null}
function rgF(f){return B.reign&&B.reign.fams[f]}
// Une benediction peut encore monter de rang
function rgUp(t){const f=rgO();return !f||!t.fam||t.fam===f}
function rgDue(){const X=B.reign;if(!X||S.rg||(S.best||0)<X.minBest)return null;return Object.keys(X.fams).find(f=>B.boons.list.filter(t=>t.fam===f&&bnL(t.key)).length>=X.n)||null}
// Ouvre l'offre apres la prise d'une carte (S.bnP.rg) ; vrai si l'ecran s'ouvre
function rgOffer(){if(!S.rgC)return false;S.rgC=0;const f=rgDue();if(!f)return false;S.bnP={rg:f,o:['rg:'+f,'rg:non'],sel:-1,t:0};sfx('world');return true}
function rgTake(k){const f=k.slice(3);S.bnP=null;S.rg=f;S.timer=Math.max(S.timer||0,1.2);if(f==='non'){sfx('ui');save();return}
 S.stats.reign=(S.stats.reign||0)+1;S.rgT=0;S.rgB=null;const c=B.boons.fams[f].color;burst(CX,CY-30,c,36);FX.push({k:'ring',x:CX,y:CY-20,r:10,R:170,c,t:0,T:0.9});SHAKE=0.3;toast(rgF(f).name);sfx('record');save()}
// Regles du Regne pendant la vague
function rgTick(dt,aura,FC){const f=rgO();if(!f||!rgF(f))return;const X=rgF(f);S.rgT=(S.rgT||0)+dt;
 if(f==='chasse'){if(S.rgT<X.every)return;const m=rgPrey(FC);if(!m)return;S.rgT=0;rgVolley(m,X,aura)}
 else if(f==='epine')S.mons.forEach(m=>{if(m.hp<=0)return;const d=Math.hypot(m.x-CX,m.y-CY)||1;if(!m.rgE&&d<X.r){m.rgE=1;m.rgK=X.push*(rgBig(m)?X.boss:1);hurt(m,bnBud(m,X.pct*(rgBig(m)?X.boss:1)),null,false);if(OPT.fx)spark(m.x,m.y,'#c080e0',8,70,40,3,0.4)}if(m.rgK>0){const s=Math.min(m.rgK,X.speed*dt);m.rgK-=s;m.x+=(m.x-CX)/d*s;m.y+=(m.y-CY)/d*s}});
 else if(f==='givre'){if(!S.rgB||S.rgT>=X.every){const q=rgCold(X);if(q){S.rgB=q;S.rgT=0}}const P=S.rgB;if(P)S.mons.forEach(m=>{if(m.hp<=0||m.rgG||m.bur>0||Math.hypot(m.x-P.x,(m.y-P.y)/0.8)>X.r)return;m.rgG=1;m.stun=Math.max(m.stun||0,X.stun*(rgBig(m)?X.boss:1));hurt(m,bnBud(m,X.pct*(rgBig(m)?X.boss:1)),null,false);if(OPT.fx)spark(m.x,m.y-6,'#d8f4ff',10,60,0,3,0.5)})}
 else if(f==='esprit'&&S.rgS>0){S.rgS-=dt;if(!(S.noHeal>0))HEALACC+=treeHeal(S.maxhp*X.heal*dt)}}
function rgBig(m){return !!(B.monsters[m.k].boss||m.mb)}
function rgPrey(FC){if(FC&&!FC.cr&&!(FC.bur>0)&&Math.hypot(FC.x-CX,FC.y-CY)<260)return FC;let b=null,bd=240;S.mons.forEach(m=>{const d=Math.hypot(m.x-CX,m.y-CY);if(m.hp>0&&!(m.bur>0)&&d<bd){bd=d;b=m}});return b}
// Volee : chaque tireur place d'un coup X.sec secondes de ses tirs sur la cible, et X.near de ce montant sur chaque voisin, sans limite de portee
function rgVolley(m,X,aura){S.guards.forEach(u=>{const G=gEff(u);if(G.support||G.all||!G.damage)return;const p=slotPos(u.slot),d=guDmg(u,G,aura)*X.sec/G.rate;
  shoot(u,G,p,m,d,h=>{S.mons.forEach(o=>{if(o.hp<=0)return;if(o===h.m)hurt(o,d,u,false);else if(Math.hypot(o.x-h.x,o.y-h.y)<X.r)hurt(o,d*X.near,u,false)})})});
 FX.push({k:'ring',x:m.x,y:m.y,r:X.r,R:8,c:'#e8c070',t:0,T:0.45});sfx('shoot_archer')}
// Plaque : la ou les monstres pas encore figes sont les plus nombreux, entre X.min et X.max pas de l'arbre
function rgCold(X){let b=null,bn=0;S.mons.forEach(m=>{if(m.hp<=0||m.rgG)return;const dx=m.x-CX,dy=m.y-CY,d=Math.hypot(dx,dy);if(d<X.min)return;const k=Math.max(X.min,Math.min(X.max,d-X.r*0.6))/d,q={x:CX+dx*k,y:CY+dy*k},n=S.mons.filter(o=>o.hp>0&&!o.rgG&&Math.hypot(o.x-m.x,o.y-m.y)<X.r*1.5).length+Math.random()*0.5;if(n>bn){bn=n;b=q}});return b}
function rgWrath(){if(rgO()==='esprit')S.rgS=rgF('esprit').dur}
// Dessin au sol (sous les monstres)
function drawRegne(T){const f=rgO();if(!f||!rgF(f))return;const X=rgF(f),fx=OPT.fx;
 if(f==='epine'){const n=26;for(let i=0;i<n;i++){const a=i/n*6.283,x=Math.round(CX+Math.cos(a)*X.r*0.97),y=Math.round(CY+Math.sin(a)*X.r*0.97),h=8+(i*7%5)+(fx?Math.round(Math.sin(T*2+i)):0);g.fillStyle='#2b1d2a';g.fillRect(x-7,y-3,14,6);g.fillRect(x-3,y-h,6,h);g.fillStyle='#5a3a78';g.fillRect(x-6,y-2,12,4);g.fillStyle='#7a4aa0';g.fillRect(x-2,y-h+1,4,h);g.fillStyle='#c080e0';g.fillRect(x-2,y-h+1,1,h-2);g.fillRect(x-5,y-2,3,1);g.fillStyle='#e04040';if(i%5===0)g.fillRect(x+2,y-3,3,3)}}
 else if(f==='givre'&&S.rgB){const P=S.rgB,r=X.r;g.fillStyle='#8ccbf0';g.globalAlpha=0.28;g.beginPath();g.ellipse(P.x,P.y,r,r*0.8,0,0,6.283);g.fill();g.globalAlpha=0.5;g.fillStyle='#d8f4ff';g.beginPath();g.ellipse(P.x,P.y,r*0.66,r*0.5,0,0,6.283);g.fill();g.globalAlpha=0.9;for(let i=0;i<14;i++){const a=i*2.4+(fx?T*0.9:0),q=r*(0.25+0.7*((i*0.37)%1)),x=Math.round(P.x+Math.cos(a)*q),y=Math.round(P.y+Math.sin(a)*q*0.8);g.fillStyle=i%3?'#ffffff':'#4a80b8';g.fillRect(x-1,y-3,2,6);g.fillRect(x-3,y-1,6,2)}g.globalAlpha=1}
 else if(f==='esprit'&&S.rgS>0){const a=Math.min(1,S.rgS);g.globalAlpha=0.22*a;g.fillStyle='#f0a0d0';g.beginPath();g.ellipse(CX,CY+4,72,54,0,0,6.283);g.fill();g.globalAlpha=0.8*a;g.strokeStyle='#ffd0ec';g.lineWidth=2;g.beginPath();g.ellipse(CX,CY+4,72,54,0,0,6.283);g.stroke();g.lineWidth=1;for(let i=0;i<10;i++){const q=(T*0.5+i*0.1)%1,b=i*2.4;g.globalAlpha=a*(1-q);g.fillStyle=i%2?'#ffffff':'#f0a0d0';g.fillRect(Math.round(CX+Math.cos(b)*62*((i*0.37)%1)),Math.round(CY+30-q*46+Math.sin(b)*14),3,3)}g.globalAlpha=1}
 else if(f==='chasse'){const l=X.every-(S.rgT||0);if(l>1.6)return;const m=rgPrey(focOk());if(!m)return;const r=16+Math.max(0,l)*16;g.strokeStyle='#e8c070';g.lineWidth=2;g.globalAlpha=0.9;for(let i=0;i<4;i++){const a=i*1.571+T*1.5;g.beginPath();g.arc(m.x,m.y,r,a,a+0.8);g.stroke()}g.lineWidth=1;g.globalAlpha=1}}
// Cartes de l'offre
function rgIc(f){return 'rg_'+f}
function rgFmt(f,s){const X=rgF(f);return s.replace(/\{(\w+)\}/g,(q,k)=>k==='heal'?bnPct(X.heal):k==='pct'?bnPct(X.pct):String(X[k]))}
function rgCard(r,k,sel){const f=k.slice(3);if(f==='non'){icCard(r,{k:'croix',t:'Refuser',c:'#8a8a98',sel,none:'Rien ne change.',txt:sel?"L'offre ne revient pas pendant cette partie. Toutes tes benedictions peuvent encore monter de rang.":null,ft:'Touche encore pour refuser'});return}
 const X=rgF(f),c=B.boons.fams[f].color;icCard(r,{k:rgIc(f),t:X.name,c,sel,fx:X.ic.map(e=>[e[0],rgFmt(f,e[1]),e[2]]),txt:sel?rgFmt(f,X.desc)+'.':null,sub:'Prix : les autres familles ne montent plus',ft:'Touche encore pour ouvrir'})}
function rgBul(){const f=rgO(),X=rgF(f);return{k:rgIc(f),c:B.boons.fams[f].color,t:X.name,s:rgFmt(f,X.desc)+'. Les autres familles ne montent plus de rang.'}}
