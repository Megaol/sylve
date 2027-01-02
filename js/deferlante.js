// Sylve - Deferlante (v2.07, N36) : a certaines vagues, toute la horde arrive en un seul paquet serre, d'un seul cote, au meme pas. Le cote est annonce une vague avant (empreintes bleues) : tourner l'equipe, garder le fruit ou la parade pour elle.
// Donnees : B.surge {from (1re vague), waves (dernier chiffre des vagues), spread (demi-ouverture en degres), dist (distance de depart), deep (profondeur du paquet), pace (pas commun, part de la vitesse moyenne de la vague), more (monstres en plus)}
// Etat : S.sg cote de la deferlante en cours (degres, null = aucune), S.sgN {w, a} celle de la vague suivante. Auto ne tourne pas l'equipe pour elle
function sgOn(w){const X=B.surge;return !!X&&w>=X.from&&w%B.bossEvery!==0&&X.waves.includes(w%10)&&S.chal!=='calme'}
function sgRoll(){const D=B.front.dirs;return D[Math.floor(Math.random()*D.length)]}
// Appele par spawn(), apres frTick
function sgTick(){const N=S.sgN,w=S.wave;S.sg=sgOn(w)?(N&&N.w===w?N.a:sgRoll()):null;S.sgN=sgOn(w+1)?{w:w+1,a:sgRoll()}:null;if(S.sg!=null){S.stats.surges=(S.stats.surges||0)+1;SHAKE=Math.max(SHAKE,0.25)}}
function sgMore(){return S.sg!=null&&B.surge?1+B.surge.more:1}
// Range les monstres de la vague (n0 = 1er arrive) en paquet
function sgSet(n0){const X=B.surge;if(!X||S.sg==null)return;const L=S.mons.slice(n0),sp=m=>B.monsters[m.k].speed*(m.sm||1),v=X.pace*L.reduce((a,m)=>a+sp(m),0)/(L.length||1);L.forEach(m=>{const T=B.monsters[m.k];const a=(S.sg+(Math.random()*2-1)*X.spread)*Math.PI/180,d=X.dist+Math.random()*X.deep;m.x=CX+Math.cos(a)*d;m.y=CY+Math.sin(a)*d*0.9;m.sm=v/T.speed;m.sg=1})}
// Cote a surveiller : deferlante en cours, sinon celle de la vague suivante
function sgDir(){return S.sg!=null&&S.mons.some(m=>m.sg&&m.hp>0)?S.sg:S.sgN?S.sgN.a:null}
function drawSurge(T){if(!B.surge||S.over||!S.tutDone)return;const a=sgDir();if(a==null)return;const on=S.sg!=null&&a===S.sg&&S.mons.some(m=>m.sg&&m.hp>0),r=a*Math.PI/180,ca=Math.cos(r),sa=Math.sin(r);if(on&&!OPT.fx)return;
 for(let k=0;k<6;k++){const f=((T*(on?1:0.5)+k/6)%1),d=208-f*62,s=k%2?9:-9,x=Math.round(CX+ca*d-sa*s),y=Math.round(CY+15+(sa*d+ca*s)*0.9);g.globalAlpha=Math.sin(f*3.14)*(on?0.5:1);g.fillStyle='#2b1d2a';g.fillRect(x-8,y-7,16,15);g.fillStyle='#8ccbf0';g.fillRect(x-4,y,8,6);g.fillRect(x-6,y-4,3,3);g.fillRect(x-1,y-5,3,3);g.fillRect(x+4,y-4,3,3)}g.globalAlpha=1}
