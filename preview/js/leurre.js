// Sylve - Leurre (v1.90, N16) : un bouton arme le leurre, toucher le sol le pose. Pendant quelques secondes les monstres proches vont vers lui au lieu de l'arbre :
// a poser la ou tes gardiens tirent. Un monstre n'est attire que B.lure.t secondes dans sa vie ; boss, mini-boss, proies et dores l'ignorent. Auto ne pose jamais de leurre.
// Donnees : B.lure {minBest, from, cd (attente), t (duree), r (rayon), near (distance minimale a l'arbre)}. Etat : S.lu {x,y,t} leurre pose, S.luCd attente, LUA arme (non sauvegarde)
let LUA=0;
function luOk(){const X=B.lure;return !!(X&&S&&S.tutDone&&!S.title&&!S.over&&(S.best||0)>=X.minBest&&S.wave>=X.from&&S.chal!=='calme')}
function luCan(){return luOk()&&!(S.luCd>0)&&!S.bnP&&!S.cfP}
function luSpot(x,y){const X=B.lure;return Math.hypot(x-CX,y-CY)>=X.near&&x>=-60&&x<=W+60&&y>=30&&y<=H-60}
function luPut(x,y){const X=B.lure;if(!luCan()||!luSpot(x,y))return false;S.lu={x,y,t:X.t};S.luCd=X.cd;S.stats.lure=(S.stats.lure||0)+1;burst(x,y,'#f2a0c0',12);FX.push({k:'ring',x,y,r:X.r,R:12,c:'#f2a0c0',t:0,T:0.5});sfx('place');return true}
function luTick(dt){if(S.luCd>0)S.luCd-=dt;const L=S.lu;if(L){L.t-=dt;if(L.t<=0){burst(L.x,L.y,'#f2a0c0',8);S.lu=null}}}
// Le leurre qui attire ce monstre, ou null (appele par update, js/combat.js) ; chaque monstre n'a que B.lure.t secondes d'attirance
function luOn(m,dt){const L=S.lu,X=B.lure;if(!L||!X||m.gold||m.mb||B.monsters[m.k].boss||(m.lu||0)>=X.t||Math.hypot(m.x-L.x,m.y-L.y)>X.r)return null;m.lu=(m.lu||0)+dt;return L}
// Un monstre attire puis relache (leurre fane ou attirance epuisee) repart en colere : B.lure.rage x sa vitesse. Un leurre pose hors de portee des gardiens coute donc plus qu'il ne rapporte
function luRage(m){return m.lu>0&&B.lure?B.lure.rage||1:1}
// Bouton en bas, entre celui de la proie et celui du defi du boss
function luRect(){return{x:110,y:528,w:86,h:18}}
function luVis(){return luOk()&&prFree()}
function drawLureBtn(){if(!luVis()){LUA=0;return}const r=luRect(),cd=S.luCd>0;if(cd)LUA=0;pbtn(r.x,r.y,r.w,r.h,LUA?'#b0487a':cd?'#33333a':'#6a3050');if(cd){g.fillStyle='#4a2a3a';g.fillRect(r.x+2,r.y+2,(r.w-4)*Math.max(0,1-S.luCd/B.lure.cd),r.h-5)}
 g.textAlign='center';g.font='10px Pix,monospace';g.fillStyle=cd?'#aaa':'#ffd0e4';g.fillText(LUA?'Annuler':cd?'Leurre : '+Math.ceil(S.luCd)+' s':'Poser un leurre',r.x+r.w/2,r.y+13,r.w-6);
 if(LUA){g.fillStyle='rgba(10,6,20,.8)';g.fillRect(40,506,280,18);g.fillStyle='#ffd0e4';g.font='11px Pix,monospace';g.fillText('Touche le sol, la ou tes gardiens tirent',180,519)}g.textAlign='left'}
function luTap(x,y){const r=luRect();if(!luVis()||x<r.x||x>r.x+r.w||y<r.y-2||y>r.y+r.h+2)return false;if(S.luCd>0)toast('Prochain leurre dans '+Math.ceil(S.luCd)+' s');else{LUA=LUA?0:1;sfx('ui')}return true}
// Leurre arme : le prochain toucher sur le terrain le pose (pointerdown, js/entrees.js). x,y : ecran
function luAim(x,y){if(!LUA||!luVis()||y<=66||y>=526)return false;const q=zw(x,y);if(!luPut(q.x,q.y)){toast('Trop pres de l arbre : pose-le plus loin');return true}LUA=0;return true}
// Dans le monde (sous le zoom) : portee des gardiens quand le leurre est arme, fleur du leurre et son rayon quand il est pose
const LUP=['..rr.rr..','.rpprppr.','.rppyppr.','..rryrr..','.rppyppr.','.rpprppr.','..rrgrr..','....g....','..g.g.g..','...ggg...'],LUC={r:'#2b1d2a',p:'#f2a0c0',y:'#f2d649',g:'#4f8a32'};
function drawLure(T){if(LUA&&luCan()){g.lineWidth=1.5;g.setLineDash([4,4]);S.guards.forEach(u=>{const G=gEff(u);if(G.support&&!G.zone)return;const p=slotPos(u.slot);g.fillStyle='rgba(242,160,192,.07)';g.strokeStyle='rgba(242,160,192,.55)';g.beginPath();g.arc(p.x,p.y,G.range,0,6.283);g.fill();g.stroke()});g.setLineDash([]);g.lineWidth=1}
 const L=S.lu;if(!L)return;const X=B.lure,k=Math.max(0,L.t/X.t),b=Math.round(Math.sin(T*8)*1.5);g.strokeStyle='#f2a0c0';g.globalAlpha=0.35+0.35*k;g.setLineDash([3,6]);g.lineDashOffset=T*14;g.beginPath();g.arc(L.x,L.y,X.r,0,6.283);g.stroke();g.setLineDash([]);g.globalAlpha=1;shadow(g,L.x,L.y+9,9,3);
 const x=Math.round(L.x)-9,y=Math.round(L.y)-11+b;LUP.forEach((r,j)=>{for(let i=0;i<r.length;i++){const c=LUC[r[i]];if(c){g.fillStyle=c;g.fillRect(x+i*2,y+j*2,2,2)}}});g.fillStyle='#2b1d2a';g.fillRect(L.x-11,L.y+13,22,4);g.fillStyle='#f2a0c0';g.fillRect(L.x-10,L.y+14,20*k,2)}
