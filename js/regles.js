// Sylve - Regles : degats et multiplicateurs, Colere, Herbier, Sanctuaire, Forets, Epreuves, Auto, synergies, portail, renaissance (decoupe de game.js, v1.23 ; ordre de chargement dans index.html)
// nd=1 : degats continus (pas de carapace) ; nd=2 : degats en % des PV max deja plafonnes par bnBud (venin) : aucun multiplicateur
function hurt(m,d,u,cr,nd){if(m.bur>0)return;if(GUARDS.length&&!B.monsters[m.k].guard){const dm=Math.hypot(m.x-CX,m.y-CY);for(const q of GUARDS){if(q!==m&&q.hp>0&&Math.hypot(m.x-q.x,m.y-q.y)<B.monsters[q.k].guard.r&&dm>Math.hypot(q.x-CX,q.y-CY)){d*=1-B.monsters[q.k].guard.frac;break}}}if(m.gh>0){if(u)num(m.x,m.y-10,'esquive','#b89ad8');return}const mu=u&&nd!==2;if(mu&&B.monsters[m.k].boss)d*=(1+chV(u.type,'boss'))*(1+fV('boss_f'))*(1+rtV('eclat'))*(1+relSum('boss'));if(mu&&B.charms){if(m.slow>0||m.stun>0)d*=1+chV(u.type,'slowed');if(m.gold||m.el)d*=1+chV(u.type,'gold');if(Math.hypot(m.x-CX,m.y-CY)<95)d*=1+chV(u.type,'near')}if(mu)d*=bnMark(m);let e=d*(1-(B.monsters[m.k].armor||0));{const pl=B.monsters[m.k].plate;if(pl&&u&&!nd){const e2=Math.max(e*B.plateMin,e-pl*m.max);if(e2<e*0.6&&Math.random()<0.12)num(m.x,m.y-10,'ricoche','#b8b8c8');e=e2}}{const rs=u?mnRes(m,u):1;if(rs<1){if(Math.random()<0.1)num(m.x,m.y-10,mnO().word||'ricoche','#b8b8c8');e*=rs}}if(m.sh>0){const a=Math.min(m.sh,e);m.sh-=a;e-=a;if(e<=0){if(u&&Math.random()<0.15)num(m.x,m.y-10,'bouclier','#9ae8c8');return}}if(u){const L=m.nm&&NUM.includes(m.nm)&&m.nm.t<0.3&&!cr&&!m.nm.cr?m.nm:null;if(L){L.v+=e;L.t=0}else{m.nm=num(m.x+(Math.random()*10-5),m.y-12,e,cr?'#ffe680':'#ffffff',cr)}}if(u&&S.run&&m.hp>0){const R=S.run.dmg;R[u.type]=(R[u.type]||0)+Math.min(m.hp,e)}m.hp-=e}
function dmgM(){return (1+relSum('dmg'))*Math.pow(B.seedUpgrades[0].mult,S.up.dmg)*ringM()*(1+rtV('force'))*(1+rtV('ancien'))*(1+mileV('dmg'))*(1+grV('dmg'))*(1+snV('autel'))*(1+fV('force_f'))*(1+clV('dmg'))*dmod('dmgMul')}
// soins continus de l'arbre : au plus B.healWave x PV max par vague (S.hw), sinon ralentir les monstres rend l'arbre immortel
function treeHeal(a){const X=B.healWave,r=X?Math.max(0,S.maxhp*X-(S.hw||0)):1/0,h=Math.max(0,Math.min(a,r,S.maxhp-S.hp));if(h>0){S.hp+=h;S.hw=(S.hw||0)+h}else if(X&&r<=0&&a>0&&S.hp<S.maxhp&&S.hwT!==S.wave){S.hwT=S.wave;num(CX,CY-72,'soins epuises','#ffd27a')}return h}
function costM(){return ringM()*(1+rtV('ancien'))*(1+mileV('sap'))}
const ICOS={sap:['..o..','.oGo.','oGGGo','oGHGo','oGGGo','.ooo.'],seed:['.oo..','oWVo.','oWWVo','oBWWo','.oBBo','..oo.']};
function ICO(k,x,y){const P=ICOS[k];if(!P)return;P.forEach((r,j)=>{for(let i=0;i<r.length;i++){const c=r[i];if(c!=='.'){g.fillStyle=PXPAL[c]||'#2b1d2a';g.fillRect(x+i*3,y+j*3,3,3)}}})}
function menuDot(){return !!((S.xp&&xpLeft()<=0)||(S.herb&&['cur','cur2'].some(q=>S.herb[q]&&Date.now()>=S.herb[q].end)))}
function wxO(){return S.wx&&B.weather?B.weather.list.find(q=>q.key===S.wx):null}
// Variantes de monde (v1.41) : une regle tiree en entrant dans un monde, valable tout le monde
function varO(){return S.var&&B.variants?B.variants.list.find(q=>q.key===S.var):null}
function wxV(f){const w=wxO(),v=varO();return ((w&&w[f])||1)*((v&&v[f])||1)}
function sapM(){return (1+relSum('sap'))*Math.pow(B.seedUpgrades[1].mult,S.up.sap)*ringM()*(1+rtV('ancien'))*(1+mileV('sap'))*dmod('sapMul')*wxV('sap')*(1+snV('source'))*(1+fV('sap_f'))*(1+clV('sap'))*(1+bnV('pacte'))}
function seedGainN(w){return Math.max(0,Math.floor((w-2)*B.seedGain*(1+0.1*S.up.seedb)*(1+relSum('seeds'))*(1+rtV('or'))*(1+hbV('germe'))*(1+snV('grenier'))*(1+fV('seeds_f'))*(1+clV('seeds'))))}
function biomeIdx(w){let b=0;B.biomes.forEach((x,i)=>{if(w>=x.from)b=i});return b}
function auraM(){let a=1;S.guards.forEach(u=>{const G=gEff(u);if(G.support)a+=G.support*lvM(u.lv)});return a}
function transGain(){if(S.pStart&&B.portal&&S.wave-S.pStart<B.portal.minPlay)return 0;return S.wave>=B.transcendWave?Math.floor((Math.floor((S.wave-10)/5)+rtL('halo'))*(1+fV('rings_f'))):0}
function upCost(u){return Math.ceil(u.cost*Math.pow(u.growth,S.up[u.key]))}
const ANG=[0,180,60,120,-60,-120];
// Socles speciaux (v1.35) : a chaque partie, quelques socles tires au sort donnent un bonus au gardien pose dessus
function rollSlotFx(p){const X=B.slotFx,b=(p&&p.best)||0;if(!X||b<X.from)return {};const n=Math.min(6,X.n+(b>=X.from2?1:0)+rtL('gemme',p)),ids=[0,1,2,3,4,5].sort(()=>Math.random()-.5).slice(0,n),o={};ids.forEach(i=>o[i]=X.list[Math.floor(Math.random()*X.list.length)].key);return o}
function slotX(i){const k=S.slotFx&&S.slotFx[i];return k&&B.slotFx?B.slotFx.list.find(q=>q.key===k):null}
function slotV(u,k){const q=slotX(u.slot);return q&&q.key===k?q.v:0}
function slotPos(i){const a=ANG[i]*Math.PI/180;return{x:CX+Math.cos(a)*118,y:CY+15+Math.sin(a)*105}}
function wrathOk(){return !!(B.wrath&&S.tutDone&&S.wave>=B.wrath.from&&S.chal!=='calme')}
function wrath(){const Q=B.wrath;S.stats.wrath=(S.stats.wrath||0)+1;S.wrathCd=Q.cd*(1-hbV('colere'))*(1-relSum('wrath'));const ns=bnL('colere');S.mons.forEach(m=>{const bo=B.monsters[m.k].boss,h0=m.hp;hurt(m,m.max*(bo?Q.boss:Q.pct)*(1+grV('dmg')),null,false);if(h0>m.hp)num(m.x,m.y-12,h0-m.hp,'#b8f080',true);if(!ns&&(!bo||!B.monsters[m.k].noSlow)){m.slowF=Q.slowF;m.slow=Q.slow}burst(m.x,m.y,'#8cc76a',6)});FX.push({k:'thorn',x:CX,y:CY-10,r:150,t:0,T:0.6});SHAKE=0.4;S.texts.push({x:180,y:0,t:1.5,s:'Colere de la foret !'});sfx('ronce');sfx('up')}
function drawWrath(){if(!wrathOk()||S.over||S.menu)return;const r=S.wrathCd>0,f=r?1-S.wrathCd/B.wrath.cd:1;pbtn(6,610,164,26,r?'#33402c':'#4f8a32');if(r){g.fillStyle='#4f7a32';g.fillRect(8,612,160*f,21)}g.globalAlpha=r?0.6:1;icn('colere',r?74:88,622,Z15);g.globalAlpha=1;if(r){g.fillStyle='#ddd';g.font='13px Pix,monospace';g.fillText(Math.ceil(S.wrathCd)+'s',90,627)}
 hot(6,606,164,34,()=>({k:'colere',c:'#8cc76a',t:'Colere de la foret',s:'Blesse et ralentit tous les monstres a l\'ecran. Recharge : '+B.wrath.cd+' s.'+(S.wrathCd>0?' Encore '+Math.ceil(S.wrathCd)+' s.':'')}),1)}
function auraM2(m,T,im){const r=im.width/2+8,c=m.gold?'#ffe680':'#ff3050',a0=g.globalAlpha;g.globalAlpha=a0*(0.3+0.15*Math.sin(T*6));g.fillStyle=c;g.beginPath();g.ellipse(m.x,m.y,r,r*0.85,0,0,6.283);g.fill();g.globalAlpha=a0*0.9;g.strokeStyle=c;g.lineWidth=2;g.stroke();g.lineWidth=1;g.globalAlpha=a0;if(m.gold&&OPT.fx&&Math.random()<0.15)PART.push({x:m.x+(Math.random()-.5)*im.width,y:m.y-im.height/2,vx:0,vy:-20,gr:0,t:0.6,c:'#fff6c0',z:2})}
function hbT(k){return B.herb&&B.herb.list.find(t=>t.key===k)}
function hbL(k,p){p=p||S;return (p&&p.herb&&p.herb.lv&&p.herb.lv[k])||0}
function hbV(k,p){const t=hbT(k);return t?t.per*hbL(k,p):0}
function hbCost(t){return Math.round(t.cost*Math.pow(B.herb.costG,hbL(t.key)))}
function hbTime(t){return Math.round(t.min*60*Math.pow(B.herb.timeG,hbL(t.key)))}
function hbOk(){return B.herb&&(S.best||0)>=B.herb.from}
function fmtT(s){s=Math.max(0,Math.ceil(s));return s>=3600?Math.floor(s/3600)+'h'+String(Math.floor(s%3600/60)).padStart(2,'0'):s>=60?Math.floor(s/60)+'min'+String(s%60).padStart(2,'0'):s+' s'}
// 2 files de recherche (v1.36) : 'cur' toujours, 'cur2' debloquee par le 1er Anneau (permanent)
function hb2Ok(){return !!(B.herb.q2&&(S.rings>0||(S.stats&&S.stats.transc>0)||(S.gold||0)>0))}
function hbQs(){return hb2Ok()?['cur','cur2']:['cur']}
function hbRun(k){return ['cur','cur2'].find(q=>S.herb[q]&&S.herb[q].k===k)}
function hbFree(){return hbQs().find(q=>!S.herb[q])}
function hbAny(){return S.herb&&(S.herb.cur||S.herb.cur2)}
function hbFirst(){return ['cur','cur2'].filter(q=>S.herb&&S.herb[q]).sort((a,b)=>S.herb[a].end-S.herb[b].end)[0]}
function hbLeft(q){const c=S.herb&&S.herb[q||'cur'];return c?(c.end-Date.now())/1000:0}
function hbRush(q){return Math.ceil(B.herb.rush*costM()*Math.max(1,hbLeft(q)/60))}
function hbDone(q){q=q||'cur';const c=S.herb[q];if(!c)return;const t=hbT(c.k);S.herb[q]=null;if(!t)return;S.herb.lv[t.key]=hbL(t.key)+1;if(t.key==='ecorce'&&!S.over){const a=Math.round(S.maxhp*t.per/(1+t.per*(hbL('ecorce')-1)));S.maxhp+=a;S.hp+=a}toast('Herbier : '+t.name+' niveau '+hbL(t.key)+' !');sfx('up');save()}
function hbCheck(){if(!S.herb)return;['cur','cur2'].forEach(q=>{if(S.herb[q]&&Date.now()>=S.herb[q].end)hbDone(q)})}
function snOk(){return B.sanct&&(S.best||0)>=B.sanct.from}
function snL(k,p){p=p||S;return (p&&p.sanct&&p.sanct[k])||0}
function snV(k,p){const t=B.sanct&&B.sanct.list.find(q=>q.key===k);return t?t.per*snL(k,p):0}
function snCost(t){return Math.round(t.base*Math.pow(t.growth,snL(t.key)))}
function snRects(){return B.sanct.list.map((t,i)=>({t,x:14,y:84+i*64,w:332,h:58}))}
function drawSanct(){pbg('#1a1410');g.textAlign='center';g.font='20px Pix,monospace';pbanner('Sanctuaire',180,34);icn('sap',150,60,Z15);g.font='14px Pix,monospace';g.fillStyle='#9fe8a8';g.textAlign='left';g.fillText(fmtI(S.sap),164,65);
 snRects().forEach(r=>{const t=r.t,L=snL(t.key),mx=L>=t.max,c=snCost(t),ok=!mx&&S.sap>=c;pbtn(r.x,r.y,r.w,r.h,ok?'#4a3a20':'#2a2218');icBox(SNIC[t.key]||'dmg',r.x+8,r.y+10,38,'#8a6a3a',3);g.fillStyle='#fff';g.font='13px Pix,monospace';g.fillText(t.name,r.x+56,r.y+22);g.textAlign='right';g.font='12px Pix,monospace';g.fillStyle='#e8d8b0';g.fillText(L+'/'+t.max,r.x+r.w-10,r.y+22);g.fillStyle=mx?'#9fe8a8':ok?'#f2d649':'#888';g.fillText(mx?'Max':fmtI(c),r.x+r.w-10,r.y+44);if(!mx)icn('sap',r.x+r.w-20-g.measureText(fmtI(c)).width,r.y+40,1);g.textAlign='left';g.fillStyle='#9fe8a8';g.font='14px Pix,monospace';g.fillText('+'+Math.round(t.per*100*L)+'%'+(mx?'':'  > '+Math.round(t.per*100*(L+1))+'%'),r.x+56,r.y+44);hot(r.x,r.y,r.w,r.h,()=>({k:SNIC[t.key],t:t.name,s:t.desc.replace('#',Math.round(t.per*100*L))+(mx?'':', +'+Math.round(t.per*100)+' par niveau')+'. Batiment permanent, paye avec la seve de la partie.'}),1)});
 g.textAlign='center';pbtn(90,520,180,28,'#6a6a6a');g.fillStyle='#fff';g.font='13px Pix,monospace';g.fillText('Fermer',180,539);g.textAlign='left'}
function tapSanct(x,y){const h=snRects().find(q=>x>q.x&&x<q.x+q.w&&y>q.y&&y<q.y+q.h);if(!h){S.view=null;return}const t=h.t,c=snCost(t);if(snL(t.key)>=t.max)return;if(S.sap<c){toast('Il faut '+fmtI(c)+' seve');return}S.sap-=c;S.sanct[t.key]=snL(t.key)+1;S.stats.sanct=(S.stats.sanct||0)+1;sfx('up')}
function fOk(){return B.forest&&((S.best||0)>=B.forest.from||S.gold>0||(S.stats&&S.stats.forests>0))}
function fL(k,p){p=p||S;return (p&&p.ft&&p.ft[k])||0}
function fV(k,p){const t=B.forest&&B.forest.talents.find(q=>q.key===k);return t?t.per*fL(k,p):0}
function fCost(t){return t.base*(fL(t.key)+1)}
function fGain(){const F=B.forest;if((S.best||0)<F.from)return 0;return Math.floor(Math.sqrt((S.rings||0)/F.ringsDiv))+Math.floor(((S.best||0)-F.from)/F.bestStep)+1}
function fRects(){return B.forest.talents.map((t,i)=>{const j=B.forest.talents.filter(q=>q.b===t.b).indexOf(t);return {t,x:12+j*114,y:104+t.b*108,w:108,h:76}})}
function plant(){const n=fGain();if(!n)return;const st=Object.assign({},S.stats,{forests:(S.stats.forests||0)+1});S=fresh(Object.assign({},S,{rings:0,rt:{},seeds:0,up:UP0(),sanct:{},recent:[],portal:0,stats:st,gold:(S.gold||0)+n}));S.view='forest';S.menu=true;S.over=false;S.texts.push({x:180,y:0,t:3,s:'Nouvelle foret !'});toast('+'+n+" Graines d'or");sfx('up');save()}
function drawForest(){pbg('#0e1a10');g.textAlign='center';g.font='20px Pix,monospace';pbanner('Forets',180,34);g.font='12px Pix,monospace';g.fillStyle='#f2d649';g.fillText("Graines d'or : "+(S.gold||0)+'   Forets plantees : '+((S.stats.forests)||0),180,60);g.fillStyle='#cfe8c0';g.font='11px Pix,monospace';g.fillText('Talents permanents, jamais remis a 0',180,76);
 B.forest.branches.forEach((n,b)=>{g.fillStyle='#b8f080';g.font='12px Pix,monospace';g.fillText(n,180,98+b*108)});g.textAlign='left';
 fRects().forEach(r=>{const t=r.t,L=fL(t.key),mx=L>=t.max,c=fCost(t),ok=!mx&&(S.gold||0)>=c;pbtn(r.x,r.y,r.w,r.h,mx?'#2f5a34':ok?'#3a5a2a':'#1e261c');g.fillStyle='#fff';g.font='12px Pix,monospace';g.fillText(t.name,r.x+6,r.y+16);g.fillStyle='#cfe8c0';g.font='10px Pix,monospace';g.fillText(t.max>1?t.desc.replace('#',Math.round(t.per*100*Math.max(L,1))):t.desc,r.x+6,r.y+34);g.fillStyle='#ddd';g.fillText(L+'/'+t.max,r.x+6,r.y+52);g.fillStyle=mx?'#b8f080':ok?'#f2d649':'#888';g.fillText(mx?'Max':c+' or',r.x+6,r.y+68)});
 const n=fGain();g.textAlign='center';pbtn(30,436,300,44,n?(S.confirmF?'#8a5a20':'#5a4a20'):'#2a2a2a');g.fillStyle=n?'#fff':'#888';g.font='13px Pix,monospace';g.fillText(n?(S.confirmF?"Confirmer : anneaux, talents d'anneaux,":"Planter une foret (+"+n+" Graines d'or)"):'Planter une foret : record vague '+B.forest.from,180,455);g.font='10px Pix,monospace';g.fillStyle='#e8d8b0';g.fillText(n?(S.confirmF?'graines et Sanctuaire repartent a 0':'Remet a 0 anneaux, graines et Sanctuaire'):'Gain : racine(anneaux / 4) + 1 par 10 vagues de record',180,472);
 pbtn(90,520,180,28,'#6a6a6a');g.fillStyle='#fff';g.font='13px Pix,monospace';g.fillText('Fermer',180,539);g.textAlign='left'}
function tapForest(x,y){if(y>436&&y<480&&x>30&&x<330){if(!fGain())return;if(!S.confirmF){S.confirmF=true;return}S.confirmF=false;plant();return}S.confirmF=false;
 const h=fRects().find(q=>x>q.x&&x<q.x+q.w&&y>q.y&&y<q.y+q.h);if(!h){if(y>516&&y<552)S.view=null;return}const t=h.t,c=fCost(t);if(fL(t.key)>=t.max)return;if((S.gold||0)<c){toast("Il faut "+c+" Graines d'or");return}S.gold-=c;S.ft=S.ft||{};S.ft[t.key]=fL(t.key)+1;sfx('up')}
function clOk(){return B.challenges&&((S.best||0)>=B.challenges.from)}
function clT(k){return B.challenges&&B.challenges.list.find(q=>q.key===k)}
function clTier(k,p){p=p||S;const w=(p.chB&&p.chB[k])||0;return B.challenges?B.challenges.tiers.filter(t=>w>=t).length:0}
function clV(ty,p){p=p||S;if(!B.challenges||!p.chB)return 0;return B.challenges.list.reduce((a,c)=>a+(c.type===ty?c.per*clTier(c.key,p):0),0)}
function clBan(G){const c=S&&S.chal;if(!c)return false;const k=Object.keys(B.guardians).find(q=>B.guardians[q]===G);return c==='sansronce'?k==='ronce':c==='trio'?S.guards.length>=3:c==='solo'?S.guards.some(u=>u.type!==k):false}
const CLN={dmg:'degats',sap:'seve',seeds:'graines',hp:'PV arbre'};
function clRects(){return B.challenges.list.map((c,i)=>({c,x:14,y:92+i*78,w:332,h:70}))}
function drawChal(){pbg('#1a1020');g.textAlign='center';g.font='20px Pix,monospace';pbanner('Epreuves',180,34);g.font='11px Pix,monospace';g.fillStyle='#e0d0f0';g.fillText('Choisis une epreuve pour ta prochaine partie (sans portail).',180,56);g.fillText('Chaque palier atteint donne un bonus pour toujours.',180,72);g.textAlign='left';
 const T=B.challenges.tiers;clRects().forEach(r=>{const c=r.c,n=clTier(c.key),on=S.chalNext===c.key,cur=S.chal===c.key;pbtn(r.x,r.y,r.w,r.h,on?'#5a3a7a':cur?'#3a2a5a':'#2a2236');g.fillStyle='#fff';g.font='13px Pix,monospace';g.fillText(c.name,r.x+8,r.y+17);g.textAlign='right';g.fillStyle=on?'#f2d649':cur?'#9fe8a8':'#aaa';g.font='11px Pix,monospace';g.fillText(on?'Prochaine partie':cur?'En cours':'Record : vague '+((S.chB&&S.chB[c.key])||0),r.x+r.w-8,r.y+17);g.textAlign='left';
  g.fillStyle='#d8c8e8';g.fillText(c.rule,r.x+8,r.y+34);T.forEach((t,i)=>{const ok=i<n;g.fillStyle=ok?'#f2d649':'#3a3048';g.fillRect(r.x+8+i*26,r.y+42,22,8);g.fillStyle=ok?'#f2d649':'#8a80a0';g.font='10px Pix,monospace';g.fillText(t,r.x+10+i*26,r.y+62)});
  g.font='11px Pix,monospace';g.fillStyle='#9fe8a8';g.textAlign='right';g.fillText('+'+Math.round(c.per*n*100)+'% '+CLN[c.type]+(n<T.length?' (+'+Math.round(c.per*100)+'%/palier)':''),r.x+r.w-8,r.y+52);g.textAlign='left'});
 g.textAlign='center';pbtn(90,520,180,28,'#6a6a6a');g.fillStyle='#fff';g.font='13px Pix,monospace';g.fillText('Fermer',180,539);g.textAlign='left'}
function tapChal(x,y){const h=clRects().find(q=>x>q.x&&x<q.x+q.w&&y>q.y&&y<q.y+q.h);if(!h){S.view=null;return}const k=h.c.key;S.chalNext=S.chalNext===k?null:k;if(S.chalNext)toast('Epreuve '+h.c.name+' : active a ta prochaine renaissance');sfx('ui')}
function hbRects(){return B.herb.list.map((t,i)=>({t,x:14,y:80+i*48,w:332,h:44}))}
function hbRushR(){const R=hbQs().filter(q=>S.herb[q]);return R.map((q,i)=>({q,x:R.length>1?14+i*170:40,y:530,w:R.length>1?162:280,h:28}))}
function drawHerb(){pbg('#0f1a12');g.textAlign='center';g.fillStyle='#b8f080';g.font='20px Pix,monospace';pbanner('Herbier',180,30);g.font='11px Pix,monospace';g.fillStyle='#cfd8c0';g.fillText('Recherches permanentes, continuent hors-ligne',180,50);g.fillStyle='#f2d649';g.fillText('Graines : '+fmtI(S.seeds),180,66);g.textAlign='left';
 const fr=hbFree();hbRects().forEach(r=>{const t=r.t,L=hbL(t.key),mx=L>=t.max,rq=hbRun(t.key),cost=hbCost(t),ok=fr&&!rq&&!mx&&S.seeds>=cost;g.fillStyle=rq?'#2a4a26':ok?'#25351f':'#1c221a';pbtn(r.x,r.y,r.w,r.h);
  g.fillStyle='#fff';g.font='12px Pix,monospace';g.fillText(t.name+'  '+L+'/'+t.max,r.x+8,r.y+15);g.fillStyle='#cfd8c0';g.font='11px Pix,monospace';g.fillText(t.desc.replace('#',Math.round(t.per*100*Math.min(L+1,t.max))+''),r.x+8,r.y+31);g.textAlign='right';
  if(rq){const T0=hbTime(t),f=1-hbLeft(rq)/T0;g.fillStyle='#3a2a20';g.fillRect(r.x+8,r.y+36,r.w-16,4);g.fillStyle='#8cc76a';g.fillRect(r.x+8,r.y+36,(r.w-16)*Math.max(0,Math.min(1,f)),4);g.fillStyle='#b8f080';g.fillText((rq==='cur2'?'file 2 : ':'')+fmtT(hbLeft(rq)),r.x+r.w-8,r.y+15)}
  else if(!mx){g.fillStyle=ok?'#f2d649':'#888';g.fillText(fmtI(cost)+' gr. - '+fmtT(hbTime(t)),r.x+r.w-8,r.y+15)}else{g.fillStyle='#b8f080';g.fillText('Maximum',r.x+r.w-8,r.y+15)}g.textAlign='left'});
 g.textAlign='center';g.font='10px Pix,monospace';g.fillStyle='#9aa890';const nq=hbQs().length,nu=hbQs().filter(q=>S.herb[q]).length;g.fillText(B.herb.q2&&nq<2?'Files : '+nu+'/1  -  2e file au 1er Anneau':'Files : '+nu+'/'+nq,180,522);
 if(!S.over)hbRushR().forEach(r=>{const k=hbRush(r.q),ok=S.sap>=k;g.fillStyle=ok?'#6a4a20':'#333';g.fillRect(r.x,r.y,r.w,r.h);g.fillStyle=ok?'#ffe680':'#999';g.font='11px Pix,monospace';g.fillText((r.w<200?'Finir '+(r.q==='cur2'?'2':'1')+' : ':'Finir avec la seve : ')+fmtI(k),r.x+r.w/2,r.y+18)});
 g.fillStyle='#8a8a8a';g.fillRect(90,572,180,28);g.fillStyle='#fff';g.font='13px Pix,monospace';g.fillText('Fermer',180,591);g.textAlign='left'}
function tapHerb(x,y){if(!S.over){const R=hbRushR().find(r=>x>r.x&&x<r.x+r.w&&y>r.y&&y<r.y+r.h);if(R){const k=hbRush(R.q);if(S.sap>=k){S.sap-=k;hbDone(R.q)}else toast('Il faut '+fmtI(k)+' seve');return}}
 const h=hbRects().find(q=>x>q.x&&x<q.x+q.w&&y>q.y&&y<q.y+q.h);if(!h){S.view=null;return}const t=h.t,cost=hbCost(t);
 if(hbRun(t.key))return;const fq=hbFree();if(!fq){toast(hb2Ok()?'Les 2 files sont occupees':'Une seule recherche a la fois (2e file au 1er Anneau)');return}if(hbL(t.key)>=t.max)return;if(S.seeds<cost){toast('Il faut '+fmtI(cost)+' graines');return}
 S.seeds-=cost;S.herb[fq]={k:t.key,end:Date.now()+hbTime(t)*1000};sfx('place');save()}
function autoOk(){return B.auto&&((S.best||0)>=B.auto.from||S.rings>0)}
// Option Auto « remplace les genes » (v1.75, S.autoSw) : entre deux vagues, retire un gardien gene par la menace du monde ou par celle annoncee
// (seve rendue en entier, regle v1.62) si un type non gene est abordable ; la pose automatique qui suit met un type non gene. Pas les gardiens eveilles.
function autoBad(k){return !!(B.threats&&(mnBad(k)||(mnSoon()&&mnBad(k,1))))}
function autoSwap(){if(!S.autoSw||!B.threats||!B.rearr||S.mons.length||S.pick!==null||S.rm)return;const u=S.guards.filter(q=>!q.aw&&autoBad(q.type)).sort((a,b)=>a.lv-b.lv)[0];if(!u)return;const v=rrRefund(u);
 if(!Object.keys(B.guardians).some(k=>!glk(B.guardians[k])&&!autoBad(k)&&S.sap+v>=B.guardians[k].cost))return;S.guards=S.guards.filter(q=>q!==u);S.sap+=v;S.stats.removed=(S.stats.removed||0)+1;S.stats.autoSw=(S.stats.autoSw||0)+1;const p=slotPos(u.slot);burst(p.x,p.y,'#b8f080',10);S.texts.push({x:p.x,y:p.y-24,t:1.4,s:'remplace'})}
function autoTick(){if(!S.auto||!autoOk()||S.over)return;autoSwap();autoPrey();{const n=B.stages[stage()].slots,GK=Object.keys(B.guardians);for(let i=0;i<n;i++){if(S.guards.some(q=>q.slot==i)||S.pick===i)continue;const ok0=GK.filter(k=>!glk(B.guardians[k])&&S.sap>=B.guardians[k].cost),ok=S.autoSw&&ok0.some(k=>!autoBad(k))?ok0.filter(k=>!autoBad(k)):ok0;if(!ok.length)break;const used=S.guards.map(q=>q.type);
 const sc=k=>synPick(i,k).filter(r=>r.a!==r.b).length*2+synPick(i,k).length+(used.includes(k)?0:3)+B.guardians[k].cost/100-(B.guardians[k].damage?0:(used.some(t=>!B.guardians[t].damage)?5:1))-(mnBad(k)?8:mnSoon()&&mnBad(k,1)?4:0),k=ok.sort((a,b)=>sc(b)-sc(a))[0];S.sap-=B.guardians[k].cost;S.guards.push({slot:i,type:k,lv:1+rtL('racines'),cd:0});const p=slotPos(i);burst(p.x,p.y,'#8cc76a',8);sfx('place');if(S.fr)frFace()}}for(let n=0;n<B.auto.buys;n++){const C=[];S.guards.forEach(u=>{if(u.lv<5||(u.evo!=null&&u.lv<lvMax()))C.push({c:guCost(u),f:()=>{u.lv++}})});
 if(B.growth&&S.tutDone&&S.chal!=='calme')B.growth.forEach(q=>{if(grL(q.key)<q.max)C.push({c:grCost(q),f:()=>{S.gr[q.key]=grL(q.key)+1;if(q.key==='hp'){const a=S.maxhp/(1+q.per*(grL('hp')-1))*q.per;S.maxhp+=a;S.hp+=a}}})});
 const o=C.sort((a,b)=>a.c-b.c)[0];if(!o||S.sap<o.c)break;S.sap-=o.c;o.f();S.stats.autoBuys=(S.stats.autoBuys||0)+1}
 if(fL('auto_evo')&&B.evolution&&S.best>=B.evolution.minBest){const e=S.guards.find(u=>u.lv>=5&&u.evo==null);if(e&&S.sap>=evoCost()){S.sap-=evoCost();e.evo=Math.random()<.5?0:1;S.evoSeen[e.type+'_'+e.evo]=1}}
 if(fL('auto_off')&&B.offering&&S.guards.length&&S.guards.every(u=>u.lv>=5)&&S.sap>=offCost()*2){S.sap-=offCost();S.off=(S.off||0)+1;S.stats.offer=(S.stats.offer||0)+1;S.seeds+=offGain()}
 if(fL('auto_sanct')&&snOk()){S.sanct=S.sanct||{};const o=B.sanct.list.filter(t=>snL(t.key)<t.max).map(t=>({t,c:snCost(t)})).sort((a,b)=>a.c-b.c)[0];if(o&&S.sap>=o.c*3){S.sap-=o.c;S.sanct[o.t.key]=snL(o.t.key)+1}}
 if(wrathOk()&&!(S.wrathCd>0)&&(S.mons.length>=B.auto.wrathMons||S.mons.some(m=>B.monsters[m.k].boss)))wrath()}
function nbSlots(i){const n=B.stages[stage()].slots,o=[];for(let j=0;j<n;j++){if(j===i)continue;const d=Math.abs(((ANG[i]-ANG[j])%360+540)%360-180);if(d===60)o.push(j)}return o}
function synRule(a,b){return (B.synergies||[]).find(r=>(r.a===a&&r.b===b)||(r.a===b&&r.b===a))}
function synFor(u){const o=[];nbSlots(u.slot).forEach(j=>{const v=S.guards.find(q=>q.slot==j);if(v){const r=synRule(u.type,v.type);if(r&&(!r.only||r.only===u.type))o.push(r)}});return o}
function synD(u){return synFor(u).reduce((a,r)=>a*(1+(r.dmg||0)),1)}
function synR(u){return synFor(u).reduce((a,r)=>a*(1+(r.rate||0)),1)}
function synPick(i,k){return nbSlots(i).map(j=>S.guards.find(q=>q.slot==j)).filter(v=>v&&synRule(k,v.type)).map(v=>synRule(k,v.type))}
function drawSyn(T){const n=B.stages[stage()].slots;for(let i=0;i<n;i++)for(const j of nbSlots(i)){if(j<i)continue;const u=S.guards.find(q=>q.slot==i),v=S.guards.find(q=>q.slot==j);if(!u||!v)continue;const r=synRule(u.type,v.type);if(!r)continue;const a=slotPos(i),b=slotPos(j);
 g.globalAlpha=0.55+0.25*Math.sin(T*3+i);g.strokeStyle=r.color||'#b8f080';g.lineWidth=3;g.setLineDash([4,4]);g.lineDashOffset=-T*12;g.beginPath();g.moveTo(a.x,a.y+4);g.lineTo(b.x,b.y+4);g.stroke();g.setLineDash([]);g.lineWidth=1;g.globalAlpha=1;
 if(S.synShow&&S.synShow.t>0&&S.synShow.s.includes(i)&&S.synShow.s.includes(j)){g.font='10px Pix,monospace';g.textAlign='center';g.fillStyle='#000';g.fillText(r.name,(a.x+b.x)/2+1,(a.y+b.y)/2-5);g.fillStyle=r.color||'#b8f080';g.fillText(r.name,(a.x+b.x)/2,(a.y+b.y)/2-6);g.textAlign='left'}}}
function portalOk(){return B.portal&&(S.best||0)>=B.portal.from}
function portalW(){const P=B.portal,R=S.recent&&S.recent.length?Math.max(...S.recent):Math.min(S.best||0,P.firstCap);return Math.max(P.min,Math.floor(R*P.frac/5)*5)}
function portalSap(W){let a=0;for(let w=1;w<W;w++)a+=Math.min(B.maxPerWave,B.perWave+w);return Math.round(a*B.portal.avgSap*B.portal.keep*sapM())}
function endRun(){if((S.wave||0)<2)return;if(S.chal){S.chB=S.chB||{};const o=clTier(S.chal);S.chB[S.chal]=Math.max(S.chB[S.chal]||0,S.wave);if(clTier(S.chal)>o)toast('Epreuve '+clT(S.chal).name+' : palier '+clTier(S.chal)+' !')}S.recent=(S.recent||[]).concat([S.wave]).slice(-5)}
function runSeeds0(){const s=seedGainN(S.wave);if(!S.pStart)return s;const sk=seedGainN(S.pStart),pl=Math.max(0,s-sk);const played=S.wave-S.pStart;return Math.floor(pl+(played>=B.portal.minPlay?Math.min(sk*B.portal.seedKeep,pl*(B.portal.keepCap||1)):0))}
// Endurance (v1.24) : les longues parties rapportent plus (bonus par vague jouee au-dela de 'from')
function endurM(){const E=B.endurance;if(!E)return 1;const pl=S.wave-(S.pStart||0);return 1+Math.min(E.max,Math.max(0,pl-E.from)*E.per)}
function runSeeds(){return Math.floor(runSeeds0()*endurM())}
// Coffre du record (v1.55) : battre son record donne un coffre a la fin de la partie (graines en plus, parfois un charme)
function chestOk(){const C=B.chest;return C&&(S.recStart||0)>=C.minBest}
function chestCheck(){const C=B.chest;S.chest=null;if(!chestOk()||S.wave<=S.recStart)return;const s=Math.max(C.min,Math.round(S.gained*C.frac));let c=0;if(B.charms&&S.best>=B.charms.from){const n0=JSON.stringify(S.charms);chDrop(C.charmP,true);c=JSON.stringify(S.charms)!==n0?1:0}S.seeds+=s;S.chest={s,c};S.stats.chests=(S.stats.chests||0)+1;if(S.view!=='run')toast('Coffre du record : +'+s+' graines'+(c?' et un charme':''));sfx('record')}
function rebirth(){endRun();pubPlay(1);S=fresh(S);if(S.portal&&portalOk()&&!S.chal){const W=portalW(),v=portalSap(W);S.wave=W-1;S.pStart=W;S.sap+=v;S.total+=v;S.timer=B.portal.delay;bnPortal(W);S.texts.push({x:180,y:0,t:3,s:'Portail : vague '+W});toast('Portail : depart vague '+W+' avec '+fmtI(v)+' seve')}}

// Cadeau de connexion quotidienne (v1.44) : 1 cadeau par jour, serie de 7 jours (jour manque = retour au jour 1)
function loginCheck(){const L0=B.login;if(window.NODAILY||!L0||!S.tutDone||(S.best||0)<L0.minBest)return;const k=dayKey(),L=S.login||{};if(L.last===k)return;
 const d=L.last===dayKey(-1)?(L.d||0)%7+1:1,s=L0.seeds[d-1]||1,c=d===L0.charmDay&&B.charms&&S.best>=B.charms.from;S.login={last:k,d,n:(L.n||0)+1};S.seeds+=s;if(c)chDrop(1,true);S.gift={d,s,c:c?1:0};sfx('up')}
