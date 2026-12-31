// Sylve - Rayon de lumiere (v2.04, N31) : a certaines vagues, un rayon eclaire une dalle ; le gardien qui s'y trouve tape bien plus fort et plus loin. Le joueur le voit venir une vague avant et peut y glisser un autre gardien (js/deplacer.js).
// Donnees : B.ray {from (1re vague), waves (dernier chiffre des vagues), dmg (degats en plus), range (portee en plus)}
// Etat : S.ry dalle eclairee (null = aucune), S.ryN {w, i} rayon de la vague suivante, S.ryK dalle ou le joueur a lui-meme mis un gardien pour le rayon (Auto ne la touche plus quand il tourne l'equipe). Auto ne deplace jamais personne pour un rayon
function ryOn(w){const X=B.ray;return !!X&&w>=X.from&&X.waves.includes(w%10)&&S.chal!=='calme'}
function ryRoll(){return Math.floor(Math.random()*B.stages[stage()].slots)}
// Appele par spawn(), avant frTick
function ryTick(){const N=S.ryN,w=S.wave;S.ry=ryOn(w)?(N&&N.w===w?N.i:ryRoll()):null;S.ryN=ryOn(w+1)?{w:w+1,i:ryRoll()}:null;if(S.ry==null){S.ryK=null;return}if(S.ryK!==S.ry)S.ryK=null;S.stats.rays=(S.stats.rays||0)+1;const p=slotPos(S.ry);if(OPT.fx)burst(p.x,p.y-6,'#ffe680',14)}
function ryLit(u){return !!B.ray&&S.ry!=null&&u.slot===S.ry}
function ryD(u){return ryLit(u)?1+B.ray.dmg:1}
function ryR(u){return ryLit(u)?1+B.ray.range:1}
// Le joueur vient de glisser un gardien sur la dalle j (l'autre dalle du geste : i)
function ryMoved(i,j){const a=[S.ry,S.ryN&&S.ryN.i];if(a.includes(j)&&j!=null)S.ryK=j;else if(S.ryK===i)S.ryK=null}
function ryHold(){return S.ryK!=null&&(S.ryK===S.ry||(S.ryN&&S.ryK===S.ryN.i))?S.ryK:-1}
// Colonne de lumiere sur la dalle (rayon en cours) ; cercle pointille et petit soleil (rayon de la vague suivante)
function drawRay(T){if(!B.ray||S.over)return;
 if(S.ry!=null&&S.ry<B.stages[stage()].slots){const p=slotPos(S.ry),q=0.5+0.5*Math.sin(T*2.4);g.fillStyle='#ffe680';for(let k=0;k<3;k++){g.globalAlpha=0.1+0.05*q;const w=22-k*6;g.beginPath();g.moveTo(p.x-w*0.55+26,p.y-190);g.lineTo(p.x+w*0.55+26,p.y-190);g.lineTo(p.x+w,p.y+6);g.lineTo(p.x-w,p.y+6);g.closePath();g.fill()}
  g.globalAlpha=0.3+0.15*q;g.beginPath();g.ellipse(p.x,p.y+6,25,13,0,0,6.283);g.fill();g.globalAlpha=0.9;g.strokeStyle='#fff6c0';g.lineWidth=2;g.beginPath();g.ellipse(p.x,p.y+6,25,13,0,0,6.283);g.stroke();
  if(OPT.fx){g.fillStyle='#fff6c0';for(let k=0;k<6;k++){const f=(T*0.35+k/6)%1;g.globalAlpha=1-f;g.fillRect(Math.round(p.x+Math.sin(k*2.4+T)*15),Math.round(p.y+8-f*46),2,2)}}}
 if(S.ryN&&S.ryN.i<B.stages[stage()].slots){const p=slotPos(S.ryN.i);g.globalAlpha=0.55+0.4*Math.sin(T*4);g.strokeStyle='#ffe680';g.lineWidth=2;g.setLineDash([5,4]);g.lineDashOffset=-T*10;g.beginPath();g.ellipse(p.x,p.y+6,25,13,0,0,6.283);g.stroke();g.setLineDash([]);g.globalAlpha=1;rySun(Math.round(p.x)-19,Math.round(p.y)-20,T)}
 g.globalAlpha=1;g.lineWidth=1}
function rySun(x,y,T){g.fillStyle='#2b1d2a';g.fillRect(x-5,y-5,10,10);g.fillStyle='#f2d649';g.fillRect(x-3,y-3,6,6);g.fillStyle='#fff6c0';g.fillRect(x-2,y-2,3,3);g.fillStyle='#ffe680';const d=Math.sin(T*4)>0?7:6;[[0,-1],[0,1],[-1,0],[1,0]].forEach(([a,b])=>g.fillRect(x+a*d-1,y+b*d-1,2,2))}
