// Sylve - Defi du boss (v1.89, N15) : pendant les vagues qui precedent un boss, un bouton permet de le defier : il arrive enrage (plus de PV, plus rapide),
// et le vaincre donne une benediction de plus une fois la vague finie. S'il touche l'arbre : rien. Auto ne defie jamais.
// Donnees : B.dare {minBest (record a partir duquel le bouton existe), from (premier boss), before (vagues avant), hp, speed}. Etat : S.dr (vague du boss defie, 0 = aucun), S.drR (benediction gagnee, donnee quand la carte est vide)
function drNext(){const E=B.bossEvery;return (Math.floor((S.wave||0)/E)+1)*E}
function drOk(){const X=B.dare;return !!(X&&B.boons&&S&&S.tutDone&&!S.over&&S.wave>=1&&(S.best||0)>=X.minBest&&drNext()>=X.from&&drNext()-S.wave<=X.before)}
function drOn(){return drOk()&&S.dr===drNext()}
function drToggle(){if(!drOk())return false;S.dr=drOn()?0:drNext();if(S.dr)S.texts.push({x:180,y:200,t:2,s:'BOSS DEFIE'});sfx(S.dr?'wave':'ui');return true}
// A l'arrivee du boss (spawn dans combat.js)
function drBoss(m){const X=B.dare;if(!X||!S.dr||S.dr!==S.wave)return m;m.hp*=X.hp;m.max=m.hp;m.sm*=X.speed;m.dr=1;S.stats.dare=(S.stats.dare||0)+1;S.texts.push({x:180,y:146,t:2.5,s:'ENRAGE : PV x'+X.hp});return m}
// A sa mort (jamais appele s'il a touche l'arbre)
function drKill(m){if(!m.dr)return;S.drR=(S.drR||0)+1;S.stats.dareK=(S.stats.dareK||0)+1;S.texts.push({x:m.x,y:m.y-34,t:2.5,s:'Defi reussi ! +1 benediction'})}
function drTick(){if(S.drR>0&&!S.mons.length){S.drR--;S.bnQ=(S.bnQ||0)+1}}
// Bouton en bas a droite, en face de celui de la proie
function drRect(){return{x:200,y:528,w:154,h:18}}
function drVis(){return drOk()&&prFree()}
function drawDare(T){if(!drVis())return;const r=drRect(),on=drOn();pbtn(r.x,r.y,r.w,r.h,on?'#b03a3a':'#4a2a4a');g.textAlign='center';g.font='10px Pix,monospace';g.fillStyle=on?'#fff':'#f0c0e0';g.fillText(on?'Boss '+drNext()+' defie ! (annuler)':'Defier le boss '+drNext()+' : +1 bened.',r.x+r.w/2,r.y+13,r.w-8);g.textAlign='left'}
function drTap(x,y){const r=drRect();if(!drVis()||x<r.x||x>r.x+r.w||y<r.y-2||y>r.y+r.h+2)return false;drToggle();toast(drOn()?'Boss enrage : PV x'+B.dare.hp+', plus rapide. Vaincu : 1 benediction de plus':'Defi annule : le boss vient comme d habitude');return true}
