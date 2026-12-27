// Sylve - Appeler la vague suivante (v1.90, N19) : un bouton lance la vague suivante sans attendre la fin de celle en cours ; ses monstres rapportent
// un peu plus de seve, mais ont +B.call.hp de PV par monstre encore en vie au moment de l'appel (ecrit sur le bouton). Jamais par-dessus un boss, une vague d'elite ou une proie, ni avant une benediction ou un carrefour. Auto n'appelle jamais.
// Donnees : B.call {from (vague), minBest, sap, hp, gap (secondes entre deux appels), max (monstres sur la carte au plus)}. Etat : S.cwT (attente), m.cw (monstre d'une vague appelee)
function cwOk(){const X=B.call;return !!(X&&S.tutDone&&!S.over&&S.wave>=X.from&&(S.best||0)>=X.minBest&&S.chal!=='calme')}
function cwLeft(){return S.mons.filter(m=>m.hp>0).length}
// Raison qui empeche d'appeler, ou null
function cwNo(){const X=B.call;if(S.mons.some(m=>m.hp>0&&B.monsters[m.k].boss))return'un boss est en vie';if(S.eliteW===S.wave&&S.mons.length)return'vague d elite en cours';if(prOn())return'une proie est en chasse';
 if(S.bnQ>0||S.drR>0||bnDue())return'une benediction t attend apres cette vague';if(cfDue())return'un carrefour t attend apres cette vague';if(S.mons.length>=X.max)return'trop de monstres sur la carte';if(S.cwT>0)return'la vague vient d arriver';return null}
function cwCan(){return cwOk()&&!S.qd&&!S.bnP&&!S.cfP&&!S.bi&&!cwNo()}
function cwCall(){if(!cwCan())return false;const X=B.call,L=new Set(S.mons);const n=cwLeft();spawn();S.timer=B.waveDelay;S.mons.forEach(m=>{if(!L.has(m)){m.cw=1;m.hp*=1+X.hp*n;m.max=m.hp}});S.cwT=X.gap;S.stats.calls=(S.stats.calls||0)+1;return true}
function cwSap(m){return m.cw&&B.call?1+B.call.sap:1}
// Bouton en bas a droite : montre les monstres de la vague suivante (js/vague.js) et, des le record B.call.minBest, l'appelle
function cwRect(){return{x:194,y:532,w:160,h:36}}
function cwVis(){return cwOk()&&prFree()}
function cwBul(){const no=cwNo(),n=cwLeft(),X=B.call;return{k:'next',c:'#8ccbf0',t:'Vague suivante',s:wvTxt()+' '+(!cwOk()?'':no?'Pas encore : '+no+'.':'Lance la vague suivante sans attendre : +'+Math.round(X.sap*100)+' % de seve sur ses monstres'+(n?', mais +'+Math.round(n*X.hp*100)+' % de PV car '+n+' monstre(s) sont encore en vie.':'.'))}}
function wvVis(){return !!(S.tutDone&&!S.over&&S.wave>=1&&prFree())}
function drawCall(){if(!wvVis()||DRG)return;const r=cwRect(),can=cwOk(),ok=can&&!cwNo(),n=cwLeft();pbtn(r.x,r.y,r.w,r.h,ok?'#2f5a6a':'#2a2636');if(can){g.globalAlpha=ok?1:0.4;icn('next',r.x+18,r.y+(ok&&n?13:17),2);g.globalAlpha=1;if(ok&&n){g.font='11px Pix,monospace';g.textAlign='center';g.fillStyle='#ff9a8a';g.fillText('+'+Math.round(n*B.call.hp*100)+'%',r.x+19,r.y+31);g.textAlign='left'}}drawWv(can?{x:r.x+36,y:r.y,w:r.w-40,h:r.h}:r);hot(r.x,r.y,r.w,r.h,cwBul,can?1:0)}
function cwTap(x,y){const r=cwRect();if(!cwVis()||x<r.x||x>r.x+r.w||y<r.y-2||y>r.y+r.h+2)return false;if(cwCan()&&icFirst('call',{...r,f:cwBul}))return true;if(!cwCall())toast('Pas encore : '+(cwNo()||'attends un instant'));return true}
