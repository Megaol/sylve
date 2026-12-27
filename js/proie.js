// Sylve - Appel de la proie (v1.73, N8) : un bouton appelle un monstre de prime (elite du monde, PV sur ceux du boss, plus dur a chaque appel de la partie).
// Le tuer : +1 relance de benediction et de la seve ; s'il touche l'arbre : gros degats. Un appel a la fois, attente entre deux. Auto n'appelle que si l'option Auto appelle les proies est mise (v1.84). Donnees : B.prey. Etat : S.prN (appels de la partie), S.prK (proies tuees), S.prCd (attente)
function prOk(){const X=B.prey;return !!(X&&S&&S.tutDone&&!S.title&&S.wave>=X.from&&S.chal!=='calme')}
function prOn(){return S.mons.some(m=>m.pr&&m.hp>0)}
function prCan(){return prOk()&&!S.over&&!(S.prCd>0)&&!prOn()&&!S.bnP&&!S.cfP}
function prHp(n){const X=B.prey,bi=biomeIdx(Math.max(1,S.wave)),bm=B.biomes[bi],bk=(B.monsters[bm.boss]&&bm.boss)||'boss';return hpW(Math.max(1,S.wave),1)*B.monsters[bk].hp*(bm.hpMul||1)*X.hp*Math.pow(X.grow,n)}
function prCall(){if(!prCan())return false;const X=B.prey,n=S.prN||0,bi=biomeIdx(Math.max(1,S.wave)),bm=B.biomes[bi],k=pickType(bi),t=B.monsters[k],hp=prHp(n),a=typeof frAng==='function'?frAng():Math.random()*6.283,nm='Proie '+bnRom(n+1)+' ('+((t.label||k).split(' (')[0])+')';
 S.mons.push({k,x:CX+Math.cos(a)*290,y:CY+Math.sin(a)*260,hp,max:hp,slow:0,sm:(bm.speedMul||1)*X.speed,mb:1,pr:1,mbn:nm});S.prN=n+1;S.prCd=X.cd;S.stats.prey=(S.stats.prey||0)+1;
 S.texts.push({x:180,y:200,t:2.2,s:'PROIE APPELEE : '+nm.split(' (')[0].toUpperCase()});SHAKE=0.2;sfx('wave');return true}
// Recompense (appelee a la mort, a la place de celle du mini-boss) : s = seve du monstre tue
function prKill(m,s){const X=B.prey,n=Math.max(0,(S.prN||1)-1),v=s*X.sapMul*(1+X.sapGrow*n);S.sap+=v;S.total+=v;if(S.run)S.run.sap=(S.run.sap||0)+v;const rr=bnRr()<X.rrMax;if(rr)S.bnR=bnRr()+1;S.stats.preyK=(S.stats.preyK||0)+1;S.prK=(S.prK||0)+1;
 S.texts.push({x:m.x,y:m.y-20,t:2.2,s:'Proie vaincue ! +'+fmtI(v)+' seve'+(rr?', +1 relance':'')});burst(m.x,m.y,'#ffe680',24);sfx('bossKill')}
// v1.84 : option Auto « appelle les proies » (S.autoPr) : entre deux vagues, arbre a plus de 80 %, arret pour la partie apres une proie manquee (S.prMiss). C'est la conduite mesuree en v1.73 (+2 vagues au record 50 ; appeler des que possible coutait 5 vagues).
function autoPrey(){if(!S.auto||!S.autoPr||S.prMiss||S.mons.length||S.hp<S.maxhp*0.8||!prCan()||(typeof autoOk==='function'&&!autoOk()))return;prCall()}
function prHit(){S.prMiss=1;return S.maxhp*B.prey.hit}
// Bouton en bas a gauche, au-dessus de la barre du prochain monde : attente, proie en cours, ou pret
function prRect(){return{x:6,y:532,w:62,h:34}}
// Vrai quand rien d'autre n'occupe le bas de l'ecran (sert aussi au bouton du defi, js/defi.js)
function prFree(){return !S.over&&!S.menu&&!S.view&&!S.qOpen&&!S.qd&&!S.bnP&&!S.cfP&&!S.rm&&S.pick===null&&!S.grow&&S.evo==null&&!S.away&&!S.news&&!S.gift}
function prVis(){return prOk()&&prFree()}
function prBul(){return{k:'prey',c:'#e08a3a',t:'Appeler une proie',s:prOn()?'Une proie est deja en chasse.':S.prCd>0?'Prochaine proie dans '+Math.ceil(S.prCd)+' s.':'Un monstre de prime arrive (appel '+((S.prN||0)+1)+', plus dur a chaque fois). Vaincu : 1 relance et de la seve. S\'il touche l\'arbre : gros degats.'}}
function drawPrey(){if(!prVis()||DRG)return;const r=prRect(),on=prOn(),cd=S.prCd>0;icBtn(r,'prey','#7a3a2a',!on&&!cd,on?'...':cd?Math.ceil(S.prCd)+'s':String((S.prN||0)+1),on||cd?'#aaa':'#ffe0a0',cd&&!on?1-S.prCd/B.prey.cd:null);hot(r.x,r.y,r.w,r.h,prBul,1)}
function prTap(x,y){const r=prRect();if(!prVis()||x<r.x||x>r.x+r.w||y<r.y-2||y>r.y+r.h+2)return false;if(prOn())toast('Une proie est deja en chasse');else if(S.prCd>0)toast('Prochaine proie dans '+Math.ceil(S.prCd)+' s');else if(!icFirst('prey',{...r,f:prBul}))prCall();return true}
