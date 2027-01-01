// Sylve - Fruit de lumiere (v2.05, N33) : un fruit murit sur l'arbre, un cran par vague ; le cueillir (toucher) rend les gardiens bien plus forts un moment, bien plus longtemps s'il est mur. Un coup dur sur l'arbre le fait tomber : il est perdu.
// Donnees : B.fruit {from (1re vague), sec [duree par cran], dmg (degats en plus), drop (part des PV max perdue dans une vague qui le fait tomber), rest (vagues sans fruit apres une cueillette ou une chute)}
// Etat : S.fu {n crans, h PV de l'arbre a l'image d'avant, l PV perdus dans la vague, w vagues a attendre}, S.fuT (s d'elan restantes), S.fuM (duree de cet elan). Auto cueille des que le fruit est mur, sans choisir le moment
function fuOk(){return !!B.fruit&&S.wave>=B.fruit.from&&S.chal!=='calme'}
// Appele par spawn()
function fuWave(){if(!fuOk()){S.fu=null;return}const F=S.fu=S.fu||{n:0,w:0};F.l=0;F.h=S.hp;if(F.w>0){F.w--;return}if(F.n<B.fruit.sec.length){F.n++;if(F.n===B.fruit.sec.length)sfx('up')}}
function fuCan(){return !!(S.fu&&S.fu.n>0&&!(S.fuT>0)&&!S.over)}
function fuPick(){if(!fuCan())return false;const X=B.fruit,F=S.fu,p=fuPos();S.fuT=S.fuM=X.sec[F.n-1];F.n=0;F.w=X.rest;S.stats.fruits=(S.stats.fruits||0)+1;burst(p.x,p.y,'#ffe680',18);S.guards.forEach(u=>{const q=slotPos(u.slot);burst(q.x,q.y,'#ffe680',6)});FX.push({k:'ring',x:CX,y:CY-20,r:10,R:150,c:'#ffe680',t:0,T:0.6});sfx('record');return true}
function fuTick(dt){if(S.fuT>0)S.fuT-=dt;const F=S.fu;if(!F)return;if(S.hp<F.h)F.l=(F.l||0)+F.h-S.hp;F.h=S.hp;if(F.n>0&&F.l>=S.maxhp*B.fruit.drop){const p=fuPos();F.n=0;F.w=B.fruit.rest;S.stats.fuLost=(S.stats.fuLost||0)+1;burst(p.x,p.y,'#e0705a',14);S.texts.push({x:p.x,y:p.y-10,t:1.4,s:'FRUIT TOMBE'});sfx('hurt')}
 if(S.auto&&autoOk()&&F.n===B.fruit.sec.length&&S.mons.length)fuPick()}
function fuD(){return S.fuT>0?1+B.fruit.dmg:1}
const FUP=[[15,-14],[19,-22],[27,-24],[34,-42],[36,-46]];
function fuPos(){const q=FUP[Math.min(4,stage())];return{x:CX+q[0],y:CY+q[1]}}
// Doigt : zone autour du fruit (repere de l'ecran, comme hot()) ; toucher cueille, rester appuye explique
function fuRect(){const p=fuPos();return{x:CX+(p.x-CX)*ZM-17,y:CY+(p.y-CY)*ZM-17,w:34,h:36}}
function fuBul(){const X=B.fruit,n=S.fu?S.fu.n:0,M=X.sec.length;return{k:'fruit',c:'#f2d649',t:'Fruit de lumiere ('+n+' sur '+M+')',s:'Cueilli maintenant : degats x'+(1+X.dmg)+' pendant '+X.sec[Math.max(0,n-1)]+' s. '+(n<M?'Mur : '+X.sec[M-1]+' s. Il grossit a chaque vague. ':'Il est mur. ')+'Un coup dur sur l\'arbre le fait tomber.'}}
function fuTap(x,y){if(!fuCan()||S.menu||S.title||S.pick!==null||S.grow||S.evo!=null)return false;const r=fuRect();if(x<r.x||x>r.x+r.w||y<r.y||y>r.y+r.h)return false;if(icFirst('fruit',{...r,f:fuBul}))return true;fuPick();return true}
function drawFruit(T){if(!B.fruit||S.over)return;
 if(S.fuT>0){const f=Math.min(1,S.fuT/(S.fuM||1));S.guards.forEach(u=>{if(gEff(u).support)return;const p=slotPos(u.slot);g.globalAlpha=0.3+0.15*Math.sin(T*8+u.slot);g.fillStyle='#ffe680';g.beginPath();g.ellipse(p.x,p.y+6,24,12,0,0,6.283);g.fill();if(OPT.fx)for(let k=0;k<3;k++){const q=(T*0.9+k/3+u.slot*0.2)%1;g.globalAlpha=1-q;g.fillRect(Math.round(p.x+Math.sin(k*2.1+u.slot)*14),Math.round(p.y+6-q*30),2,3)}});
  g.globalAlpha=0.9;g.strokeStyle='#2b1d2a';g.lineWidth=5;g.beginPath();g.arc(CX,CY-20,52,-1.571,-1.571+6.283*f);g.stroke();g.strokeStyle='#f2d649';g.lineWidth=3;g.beginPath();g.arc(CX,CY-20,52,-1.571,-1.571+6.283*f);g.stroke();g.lineWidth=1;g.globalAlpha=1;return}
 const F=S.fu;if(!F||!F.n)return;const X=B.fruit,M=X.sec.length,p=fuPos(),im=SPR['fruit'+Math.min(3,F.n)],mur=F.n===M,risk=F.l>=S.maxhp*X.drop*0.5,sw=Math.round(Math.sin(T*(risk?14:2))*(risk?2:1)),y=p.y-9;
 if(mur&&OPT.fx){g.globalAlpha=0.25+0.15*Math.sin(T*4);g.fillStyle='#ffe680';g.beginPath();g.arc(p.x,p.y+1,16+Math.sin(T*4)*2,0,6.283);g.fill();g.globalAlpha=1}
 g.fillStyle='#2b1d2a';g.fillRect(p.x-12,y-4,14,4);g.fillStyle='#8a5a3a';g.fillRect(p.x-12,y-3,13,2);if(im)g.drawImage(im,Math.round(p.x-im.width/2)+sw,y-2);
 const r=fuRect();hot(r.x,r.y,r.w,r.h,fuBul,1)}
