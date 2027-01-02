// Sylve - Lanceurs (v2.00, N25) : un monstre qui s'arrete a distance et tire sur l'arbre jusqu'a sa mort ; le toucher (cible designee) le fait viser en premier.
// Donnees : champ throw d'un monstre {range (distance d'arret), every (s entre deux tirs), dmg, step (il avance d'autant a chaque tir : il finit toujours par arriver a portee, aucune partie bloquee), cap (part des PV max de l'arbre qu'un tir ne depasse pas), max (en vie a la fois)}. Etat du monstre : m.lh (distance d'arret), m.lt (recharge)
function lcOn(){return S.mons.filter(m=>m.hp>0&&B.monsters[m.k].throw).length}
// Vrai si la sorte k ne peut pas arriver maintenant (trop de lanceurs, ou grand monstre : mini-boss, proie)
function lcNo(k,big){const X=B.monsters[k].throw;return !!X&&(big||lcOn()>=X.max)}
// A chaque image ; vrai = le monstre reste sur place
function lcTick(m,T,d,dt){const X=T.throw;if(!X)return false;if(m.lh==null)m.lh=X.range;if(d>m.lh||m.lh<=30)return false;if(m.stun>0)return true;m.lt=(m.lt||0)+dt*(m.slow>0?0.5:1);if(m.lt<X.every)return true;m.lt=0;m.lh-=X.step;const el=m.el;
 PROJ.push({k:'spore',x:m.x,y:m.y-10,m:null,tx:CX+(Math.random()*16-8),ty:CY-18,sp:X.speed,a:0,t:0,fn:()=>lcHit(X,el)});sfx('morille');return true}
function lcHit(X,el){if(S.over||pdStop())return;const v=Math.min(S.maxhp*X.cap,X.dmg*(el?1.5:1)*(1+(B.dmgPerWave||0)*S.wave)*(1-Math.min(0.6,geV('guard'))));S.hp-=v;S.stats.spores=(S.stats.spores||0)+1;FLASH=Math.max(FLASH,0.25);SHAKE=Math.max(SHAKE,0.08);const n=num(CX,CY-52,v,'#ff8a7a');n.pre='-'}
// Avant le tir : une lueur grandit au-dessus de lui
function drawLc(){if(!OPT.fx)return;S.mons.forEach(m=>{const X=B.monsters[m.k].throw;if(!X||m.hp<=0||!(m.lt>0))return;const f=m.lt/X.every,r=Math.round(1+f*3);g.fillStyle='#2b1d2a';g.fillRect(Math.round(m.x)-r-1,Math.round(m.y)-17-r,r*2+2,r*2+2);g.fillStyle=f>0.75?'#ffe680':'#e08a3a';g.fillRect(Math.round(m.x)-r,Math.round(m.y)-16-r,r*2,r*2)})}
