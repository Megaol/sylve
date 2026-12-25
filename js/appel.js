// Sylve - Appeler la vague suivante (v1.90, N19) : un bouton lance la vague suivante sans attendre la fin de celle en cours ; ses monstres rapportent
// un peu plus de seve, mais ont +B.call.hp de PV par monstre encore en vie au moment de l'appel (ecrit sur le bouton). Jamais par-dessus un boss, une vague d'elite ou une proie, ni avant une benediction ou un carrefour. Auto n'appelle jamais.
// Donnees : B.call {from (vague), minBest, sap, hp, gap (secondes entre deux appels), max (monstres sur la carte au plus)}. Etat : S.cwT (attente), m.cw (monstre d'une vague appelee)
function cwOk(){const X=B.call;return !!(X&&S.tutDone&&!S.over&&S.wave>=X.from&&(S.best||0)>=X.minBest&&S.chal!=='calme')}
function cwLeft(){return S.mons.filter(m=>m.hp>0).length}
// Raison qui empeche d'appeler, ou null
function cwNo(){const X=B.call;if(S.mons.some(m=>m.hp>0&&B.monsters[m.k].boss))return'un boss est en vie';if(S.eliteW===S.wave&&S.mons.length)return'vague d elite en cours';if(prOn())return'une proie est en chasse';
 if(S.bnQ>0||S.drR>0||bnDue())return'une benediction t attend apres cette vague';if(cfDue())return'un carrefour t attend apres cette vague';if(S.mons.length>=X.max)return'trop de monstres sur la carte';if(S.cwT>0)return'la vague vient d arriver';return null}
function cwCan(){return cwOk()&&!S.bnP&&!S.cfP&&!S.bi&&!cwNo()}
function cwCall(){if(!cwCan())return false;const X=B.call,L=new Set(S.mons);const n=cwLeft();spawn();S.timer=B.waveDelay;S.mons.forEach(m=>{if(!L.has(m)){m.cw=1;m.hp*=1+X.hp*n;m.max=m.hp}});S.cwT=X.gap;S.stats.calls=(S.stats.calls||0)+1;S.texts.push({x:180,y:200,t:1.6,s:'VAGUE '+S.wave+' APPELEE'});return true}
function cwSap(m){return m.cw&&B.call?1+B.call.sap:1}
// Bouton en bas, entre celui de la proie et celui du defi
function cwRect(){return{x:110,y:528,w:86,h:18}}
function cwVis(){return cwOk()&&prFree()}
function drawCall(){if(!cwVis())return;const r=cwRect(),ok=!cwNo();pbtn(r.x,r.y,r.w,r.h,ok?'#2f5a6a':'#33333a');g.textAlign='center';g.font='10px Pix,monospace';g.fillStyle=ok?'#c8f0ff':'#888';g.fillText(ok?(cwLeft()?'Vague, PV +'+Math.round(cwLeft()*B.call.hp*100)+'%':'Vague suivante'):'Vague : attends',r.x+r.w/2,r.y+13,r.w-8);g.textAlign='left'}
function cwTap(x,y){const r=cwRect();if(!cwVis()||x<r.x||x>r.x+r.w||y<r.y-2||y>r.y+r.h+2)return false;if(!cwCall())toast('Pas encore : '+(cwNo()||'attends un instant'));return true}
