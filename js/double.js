// Sylve - Double benediction (v1.91, N20) : sur l'ecran des benedictions, un bouton echange une relance contre une 2e carte du meme tirage
// (chercher mieux, ou prendre plus). Rien n'est paye avant d'avoir confirme la 1re carte. Auto ne le fait jamais.
// Donnees : B.twin {minBest, rr (relances payees)}. Etat : S.bnP.tw (choisi), S.bnP.n2 (2e carte en cours)
function twOk(){const P=S.bnP;return !!(B.twin&&P&&!P.n2&&!P.rg&&P.o.length>1&&(S.best||0)>=B.twin.minBest)}
function twCan(){return twOk()&&bnRr()>=B.twin.rr}
function twToggle(){if(!twCan())return false;const P=S.bnP;P.tw=P.tw?0:1;P.sel=-1;P.t=0;sfx('ui');return true}
// Cartes du tirage encore valables apres avoir pris k
function twLeft(o,k){const X=B.boons,n=X.list.filter(t=>bnL(t.key)).length;return o.filter(q=>{if(q===k||(bnT(q)&&bnL(q)&&!rgUp(bnT(q))))return false;const w=bnSw(q);if(w)return bnL(w.o)>0&&!bnL(w.n);if(q===X.generic.key)return true;return bnL(q)?bnL(q)<X.ranks:n<X.max})}
// Apres la 1re carte : paie la relance et rouvre le choix sur les cartes restantes
function twNext(P,k){if(bnRr()<B.twin.rr)return;const o=twLeft(P.o,k);if(!o.length)o.push(B.boons.generic.key);S.bnR=bnRr()-B.twin.rr;S.stats.twin=(S.stats.twin||0)+1;S.bnP={o,sel:-1,t:0,n2:1};save()}
// Boutons du bas de l'ecran de choix : Relancer a gauche, Prendre 2 cartes a droite (Relancer seul au centre si la double benediction n'est pas ouverte)
function bnRrRect(){return twOk()?{x:22,y:556,w:130,h:24}:{x:110,y:556,w:140,h:24}}
function twRect(){return{x:160,y:556,w:178,h:24}}
function drawTwin(){if(!twOk())return;const r=twRect(),on=S.bnP.tw,ok=twCan();pbtn(r.x,r.y,r.w,r.h,on?'#8a6a1a':ok?'#4a5a2a':'#33333a');const cx=r.x+r.w/2,y=r.y+r.h/2;g.globalAlpha=ok||on?1:0.45;icn('cartes',cx-44,y-1,Z15);icn(on?'croix':'relance',cx+44,y-1,Z15);g.globalAlpha=1;g.textAlign='center';g.font='14px Pix,monospace';g.fillStyle=on?'#fff':ok?'#e8f0c0':'#888';g.fillText(on?'x2':'x2     -'+B.twin.rr,cx+(on?0:-2),y+4);hot(r.x,r.y,r.w,r.h,()=>({k:'cartes',t:'Prendre 2 cartes',s:'Echange '+B.twin.rr+' relance contre une 2e carte de ce tirage. Payee quand tu confirmes la 1re carte.'}),1)}
function twTap(x,y){const r=twRect();if(!twOk()||x<r.x-3||x>r.x+r.w+4||y<r.y-4||y>r.y+r.h+4)return false;if(!twToggle())toast('Il faut une relance pour prendre 2 cartes');return true}
