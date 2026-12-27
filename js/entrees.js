// Sylve - Toucher (tap), fiches info, demarrage (chargement de balance.json) (decoupe de game.js, v1.23 ; ordre de chargement dans index.html)
function tap(e){
 if(S.bi&&!S.menu&&!S.title){S.bi=null;return}
 if(ERR){try{const b=localStorage.getItem(SAVE+'b');if(b&&!sessionStorage.getItem('bk')){sessionStorage.setItem('bk','1');localStorage.setItem(SAVE,b)}else{localStorage.removeItem(SAVE);localStorage.removeItem(SAVE+'b')}}catch(x){}sessionStorage.removeItem('rl');location.reload();return}
 const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)*W/r.width,y=(e.clientY-r.top)*H/r.height,wq=zw(x,y),wx=wq.x,wy=wq.y;
 auInit();
 if(S.title){S.title=false;sfx('up');pubPlay(1);loginCheck();if((S.newsV||0)<NEWSV){if(S.tutDone)S.news=1;else S.newsV=NEWSV}if(REPAIRED){REPAIRED=0;toast('Sauvegarde reparee : record ramene a '+B.portal.repairCap+' (bug corrige)')}return}
 if(S.away){S.away=null;sfx('up');return}
 if(S.news){S.news=0;S.newsV=NEWSV;save();sfx('up');return}
 if(S.gift){whTap();return}
 if(S.qd&&!S.menu&&!S.over){if(!SLO)qdTap(x,y);return}if(S.bnP&&!S.menu&&!S.over){bnTap(x,y);return}if(S.cfP&&!S.menu&&!S.over){cfTap(x,y);return}if(S.rm&&!S.menu&&!S.over){rmTap(x,y);return}
 if(TIP&&S.pick===null&&!S.grow&&S.evo==null&&!S.menu&&!S.over&&y>H-140-(22+wrapT(TIP.s,40).length*14)&&y<H-140){TIP=null;return}
 if(!S.bnP&&!S.cfP&&!S.rm&&(prTap(x,y)||cwTap(x,y)||drTap(x,y)))return;
 if(!S.over&&!S.menu&&y>606&&x<172&&wrathOk()){if(S.wrathCd>0)toast('Colere de la foret : encore '+Math.ceil(S.wrathCd)+' s');else wrath();return}
 if(!S.over&&!S.menu&&y>606&&x>292){toggleSound();return}
 if(!S.over&&!S.menu&&y>606&&x>172&&x<=232){toggleMusic();return}
 if(!S.over&&!S.menu&&y>606&&x>232){S.speed=S.speed==2?1:2;return}
 if(!S.over&&!S.menu&&S.tutDone&&!S.view&&!S.qOpen&&x>308&&y>62&&y<87){zStep();return}
 if(S.view==='herb'){tapHerb(x,y);return}if(S.view==='sanct'){tapSanct(x,y);return}if(S.view==='forest'){tapForest(x,y);return}if(S.view==='chal'){tapChal(x,y);return}
 if(S.view==='xp'){tapXp(x,y);return}
 if(S.view==='codex'){tapCodex(x,y);return}
 if(S.view==='loot'){tapLoot(x,y);if(!S.view&&S.ltHud){S.ltHud=0;S.menu=false}return}
 if(!S.over&&!S.menu&&S.tutDone&&!S.view&&!S.qOpen&&ltOk()&&x>258&&x<=308&&y>62&&y<87){S.menu=true;S.view='loot';S.ltHud=1;S.pick=null;S.grow=false;S.evo=null;sfx('ui');return}
 if(S.view==='col'&&x>246&&y<42){S.view='gard';return}
 if(S.view==='gard'){tapGard(x,y);return}
 if(S.view==='mon'){const MK=Object.keys(B.monsters).filter(k=>S.seen[k]!=null),i=MK.indexOf(S.mSel);if(y>560&&y<600&&x<120){S.mSel=MK[(i-1+MK.length)%MK.length];return}if(y>560&&y<600&&x>240){S.mSel=MK[(i+1)%MK.length];return}S.view='col';return}
 if(S.view==='col'&&y>570&&y<606){S.colP=x<124?0:x<234?1:2;sfx('ui');return}
 if(S.view==='col'&&!S.colP&&y>78&&y<104+Math.ceil(Object.keys(B.monsters).length/6)*62-30){const MK=Object.keys(B.monsters),c=Math.floor((x-2)/60),r=Math.floor((y-78)/62),k=MK[r*6+c];if(c>=0&&c<6&&k){if(S.seen[k]!=null){S.mSel=k;S.view='mon'}else toast('Monstre jamais vu');return}}
 if(S.view==='ach'&&y>48&&y<80){S.achTab=x<180?0:1;return}if(S.view==='ach'&&!S.achTab&&y>580&&y<612){{const np=Math.ceil(B.achievements.length/11);S.achP=((S.achP||0)+(x<180?-1:1)+np)%np}return}
 if(S.view==='run'&&x>90&&x<270&&y>552&&y<586){shareCard();return}if(S.view==='run'&&RUNHY&&y>RUNHY-16&&y<RUNHY+6){S.runT=x<180?0:1;sfx('up');return}if(S.view==='ach'||S.view==='col'||S.view==='run'){S.view=null;return}
 if(S.view==='rt'){{const tb=rtTabs().find(q=>x>q.x&&x<q.x+q.w&&y>q.y&&y<q.y+q.h);if(tb){S.rtP=tb.r;sfx('ui');return}}const h=rtRects().find(q=>x>q.x&&x<q.x+q.w&&y>q.y&&y<q.y+q.h);if(!h){S.view=null;return}const t=h.t,c=rtCost(t);if(!rtOpen(t)){const r=t.row||1;toast((r===3?'3e':'2e')+' cercle : '+rtNeed(r)+' niveaux du '+(r===3?'2e':'1er')+' cercle requis');return}if(rtL(t.key)<t.max&&ringFree()>=c){S.rt[t.key]=rtL(t.key)+1;if(t.key==='pousse'&&!S.wave)S.sap=Math.round(S.sap*(1+t.per*rtL(t.key))/(1+t.per*(rtL(t.key)-1)));sfx('up');save()}else toast(rtL(t.key)>=t.max?'Deja au maximum':'Il faut '+c+' anneaux libres');return}
 if(S.over||S.menu){const wasT=S.confirmT;S.confirmT=false;const hit=menuRects().find(q=>x>q.x&&x<q.x+q.w&&y>q.y&&y<q.y+q.h);
  if(!hit){S.confirm=false;return}
  if(hit.id==='main'){S.confirm=false;if(!S.over){S.seeds+=runSeeds()}S.stats.rebirths++;rebirth();save();return}
  if(hit.id==='trans'){const N=transGain();if(N<=0)return;if(!wasT){S.confirmT=true;toast('Touche encore: graines et talents remis a 0');return}S.rings+=N;S.stats.transc++;S.seeds=0;S.up=UP0();endRun();S=fresh(S);save();const nu=Object.values(B.guardians).filter(G=>G.rings&&S.rings>=G.rings&&S.rings-N<G.rings).map(G=>G.label);toast('+'+N+' anneaux !'+(nu.length?' Nouveau gardien : '+nu.join(', '):''));return}
  if(hit.id==='ach'){S.view='ach';return}
  if(hit.id.startsWith('tab')){S.mtab=+hit.id[3];S.confirm=false;return}
  if(hit.id==='rt'){S.view='rt';return}
  if(hit.id==='col'){S.view='col';return}
  if(hit.id==='loot'){S.view='loot';S.ltHud=0;return}
  if(hit.id==='herb'){hbCheck();S.view='herb';return}if(hit.id==='chal'){S.view='chal';return}if(hit.id==='forest'){S.confirmF=false;S.view='forest';return}if(hit.id==='sanct'){if(!S.sanct)S.sanct={};S.view='sanct';return}
  if(hit.id==='xp'){S.view='xp';return}
  if(hit.id==='oauto'){if(!S.auto){S.auto=1;S.autoSw=0}else if(!S.autoSw&&B.threats)S.autoSw=1;else{S.auto=0;S.autoSw=0}toast(!S.auto?'Mode automatique coupe':S.autoSw?'Auto remplace aussi les gardiens genes par la menace':'Esprit de la foret : pose, ameliorations et Colere automatiques');return}
  if(hit.id==='oconf'){OPT.conf=OPT.conf===0?1:0;try{localStorage.setItem('sylveOpt',JSON.stringify(OPT))}catch(e){}return}
  if(hit.id==='oprey'){S.autoPr=S.autoPr?0:1;toast(S.autoPr?'Auto appelle une proie entre deux vagues, arbre a plus de 80 %, et arrete apres une proie manquee':'Auto n appelle plus de proie');save();return}
  if(hit.id==='otsz'){OPT.tsz=((OPT.tsz|0)+1)%3;try{localStorage.setItem('sylveOpt',JSON.stringify(OPT))}catch(e){}return}
  if(hit.id==='ofont'){OPT.font=OPT.font?0:1;try{localStorage.setItem('sylveOpt',JSON.stringify(OPT))}catch(e){}return}
  if(hit.id==='onum'||hit.id==='ofx'){if(hit.id==='onum')OPT.nums=OPT.nums?0:1;else OPT.fx=OPT.fx?0:1;try{localStorage.setItem('sylveOpt',JSON.stringify(OPT))}catch(e){}if(!OPT.fx){PART.length=0;FX.length=0}if(!OPT.nums)NUM.length=0;return}
  if(hit.id==='exp'){exportSave();return}
  if(hit.id==='imp'){importSave();return}
  if(hit.id==='portal'){S.portal=S.portal?0:1;toast(S.portal?'Prochaine renaissance : depart vague '+portalW()+' avec la seve correspondante':'Portail coupe : depart vague 1');return}
  if(hit.id==='vm'||hit.id==='va'||hit.id==='vs'){auVolStep(hit.id[1]);return}
  if(hit.id==='soutien'){supOpen();return}
  if(hit.id==='pubx2'){pubX2();return}
  if(hit.id==='codex'){S.view='codex';S.cdx=null;return}
  if(hit.id==='opt'){S.view='opt';S.confirm=false;return}
  if(hit.id==='back'){S.view=null;S.confirm=false;return}
  if(hit.id==='close'){S.menu=false;S.confirm=false;return}
  if(hit.id==='reset'){if(S.confirm){localStorage.removeItem(SAVE);S=fresh(null)}else S.confirm=true;return}
  S.confirm=false;const u=B.seedUpgrades.find(q=>q.key===hit.id),c=upCost(u);
  if(S.seeds>=c&&S.up[u.key]<u.max){S.seeds-=c;S.up[u.key]++;sfx('up');save()}
  return}
 if(S.evo!=null){const u=S.guards.find(q=>q.slot==S.evo);S.evo=null;if(u&&u.evo!=null&&!u.aw&&y>530&&y<604){const c=awCost(u),A=awT(u.type);if(S.sap>=c){S.sap-=c;u.aw=1;S.evoSeen[u.type+'_aw']=1;S.stats.awak=(S.stats.awak||0)+1;sfx('bossKill');const p=slotPos(u.slot);burst(p.x,p.y,'#ffe680',40);FX.push({k:'ring',x:p.x,y:p.y,r:8,R:60,c:'#ffe680',t:0,T:0.6});toast('Eveil : '+A.name+' !');save()}else toast('Il faut '+fmtN(c)+' seve');return}if(u&&y>530&&y<604){const k=x<180?0:1,c=evoCost();if(S.sap>=c&&u.evo==null){S.sap-=c;u.evo=k;S.evoSeen[u.type+'_'+k]=1;sfx('up');burst(slotPos(u.slot).x,slotPos(u.slot).y,'#f2d649',20);toast(B.evolution.paths[u.type][k].name+' !');save()}else if(u.evo==null)toast('Il faut '+fmtI(c)+' seve')}return}
 if(!S.menu&&!S.over&&S.tutDone&&x<(S.qOpen?352:236)&&y>64&&y<(S.qOpen?166+wqs().length*13+(favT()?13:0):88)){S.qOpen=!S.qOpen;return}
 if(!S.menu&&x>232&&x<354&&y<38){S.menu=true;S.pick=null;return}
 if(S.grow&&wlOk()&&y>506&&y<533&&x>188){if(WL&&WL.t<1.4)return;if(!wlGo())toast('Il faut '+fmtN(offCost())+' seve');return}
 if(S.grow){const i=Math.floor((x-6)/88);if(y>534&&y<604&&i>=0&&i<4&&B.growth[i]){const q=B.growth[i],c=grCost(q);if(grL(q.key)>=q.max)toast('Maximum atteint');else if(S.sap>=c){S.sap-=c;S.gr[q.key]=grL(q.key)+1;if(q.key==='hp'){const a=S.maxhp/(1+q.per*(grL('hp')-1))*q.per;S.maxhp+=a;S.hp+=a}sfx('up');burst(CX,CY-30,'#8cc76a',6)}else toast('Il faut '+fmtN(c)+' seve');return}S.grow=false;return}
 if(S.pick===null&&!S.over&&!S.menu&&S.tutDone&&B.growth&&S.chal!=='calme'&&y>66&&Math.hypot(wx-CX,wy-(CY-30))<38){S.grow=true;return}
 if(S.pick!==null){let bh=false;Object.keys(B.guardians).forEach((k,i)=>{const b=btn(i),G=B.guardians[k];if(x>b.x&&x<b.x+b.w&&y>b.y&&y<b.y+b.h)bh=true;
  if(x>b.x&&x<b.x+b.w&&y>b.y&&y<b.y+b.h&&!glk(G)&&OPT.conf!==0&&S.prev!==k){S.prev=k;sfx('ui');return}
  if(x>b.x&&x<b.x+b.w&&y>b.y&&y<b.y+b.h&&S.sap>=G.cost&&!glk(G)){S.prev=null;S.sap-=G.cost;{const sp=synPick(S.pick,k);S.guards.push({slot:S.pick,type:k,lv:1+rtL('racines'),cd:0});if(sp.length){S.synShow={t:4,s:[S.pick,...nbSlots(S.pick)]};S.seenSyn=S.seenSyn||{};sp.forEach(r=>S.seenSyn[r.name]=1);toast('Synergie avec le voisin : '+sp.map(r=>r.name+' '+r.txt).join(', '));sfx('up')}}qEv('place');S.pick=null;sfx('place')}});if(bh){if(S.pick!==null){const k=Object.keys(B.guardians).find((q,i)=>{const b=btn(i);return x>b.x&&x<b.x+b.w&&y>b.y&&y<b.y+b.h}),G=k&&B.guardians[k];if(G&&glk(G))toast('Gardien bloque');else if(G&&S.sap<G.cost&&S.prev===k)toast('Il faut '+G.cost+' seve')}return}}
 if(S.mig&&S.mig.length&&!S.over){const c=S.mig.find(c=>Math.abs(c.x-wx)<24&&Math.abs(c.y-wy)<22);if(c){c.got=1;S.stats.deer=(S.stats.deer||0)+1;const n=Math.max(1,Math.round(seedGainN(Math.max(S.wave,10))*B.migration.seeds)),sp=Math.round(B.migration.sap*(1+stage())*sapM());S.seeds+=n;S.sap+=sp;S.total+=sp;S.texts.push({x:c.x,y:c.y-14,t:1.5,s:'+'+n+' graines'});burst(c.x,c.y,'#ffe680',14);sfx('up');return}}
 const st=stage();let hit=false;
 for(let i=0;i<B.stages[st].slots;i++){const p=slotPos(i);if(Math.abs(wx-p.x)<18&&Math.abs(wy-p.y)<18){hit=true;
  const u=S.guards.find(q=>q.slot==i);
  if(!u){S.pick=S.pick===i?null:i;S.prev=null}
  else{const c=guCost(u);if(u.lv>=5&&u.evo==null&&B.evolution){if((S.best||0)>=B.evolution.minBest)S.evo=i;else toast('Evolution debloquee au record vague '+B.evolution.minBest)}else if(u.evo!=null&&!u.aw&&awOk()&&awT(u.type)&&u.lv>=B.evolution.awaken.lv){S.evo=i}else if(u.lv<5||(u.evo!=null&&u.lv<lvMax())){if(S.sap>=c){S.sap-=c;u.lv++;qEv('up');sfx('up');if(u.lv>5){const p=slotPos(u.slot);S.texts.push({x:p.x,y:p.y-22,t:1.2,s:'niv '+u.lv})}}else if(u.lv>=5)toast('Niveau '+(u.lv+1)+' : '+fmtN(c)+' seve')}else if(u.lv>=lvMax())toast(u.lv<(B.lvPost2?B.lvPost2.max:0)?'Niveaux 26 a '+B.lvPost2.max+' au record vague '+B.lvPost2.from:'Niveau maximum');S.pick=null}
  break}}
 if(!hit&&y<540)S.pick=null;
}
let LP=null,INFO=null;
function fieldHit(x,y){if(!S||S.title||S.menu||S.over||S.away||S.news||S.gift||S.qd||S.bnP||S.cfP||S.rm||S.pick!==null||S.grow||S.evo!=null||ERR)return null;for(let i=0;i<B.stages[stage()].slots;i++){const p=slotPos(i);if(Math.abs(x-p.x)<18&&Math.abs(y-p.y)<18){const u=S.guards.find(q=>q.slot==i);return u?{u}:null}}const m=S.mons.find(m=>m.hp>0&&Math.hypot(m.x-x,m.y-y)<16);return m?{m}:null}
function infoOf(h){if(h.u){const u=h.u,G=gEff(u),P=evoP(u),d=G.damage*lvM(u.lv)*dmgM()*auraM()*synD(u)*(1+geV('dmg')),L=[(P?P.name:G.label)+'  niv '+u.lv];if(G.support)L.push('Aura +'+Math.round(G.support*lvM(u.lv)*100)+'% degats a tous'+(G.heal?', soin '+G.heal.toFixed(1)+' PV/s':''));if(G.zone)L.push('Ralentit de '+Math.round((1-G.slow)*100)+'% dans un rayon de '+Math.round(G.range*(1+0.05*(u.lv-1))));if(!G.support){L.push('Degats '+fmtN(d)+'   cadence '+(1/G.rate).toFixed(1)+'/s');L.push('Portee '+Math.round(G.range)+(G.multi?'   cibles '+G.multi:'')+(G.aoe?'   zone '+Math.round(G.aoe):''))}const sp=synPick(u.slot,u.type);if(sp.length)L.push('Synergie : '+sp.map(r=>r.name).join(', '));if(mnBad(u.type))L.push('Gene par la menace '+mnO().name+' ('+(mnO().res?'degats -'+Math.round((1-mnO().res)*100)+'%':'hors d atteinte')+')','Glisse-le vers le bas : retrait rembourse a '+Math.round(rrRate(u)*100)+' %');else if(mnSoon()&&mnBad(u.type,1))L.push('Gene au monde suivant ('+mnT(S.mnN).name+') : retrait a '+Math.round(rrRate(u)*100)+' %');if(S.run&&S.run.dmg[u.type])L.push('Degats cette partie : '+fmtN(S.run.dmg[u.type]));return{L,c:G.color}}
 const m=h.m,T=B.monsters[m.k],nm=(T.label||m.k).split(' (')[0],L=[nm[0].toUpperCase()+nm.slice(1)+(m.gold?' (dore)':m.el?' (elite)':m.dr?' (enrage)':''),'PV '+fmtN(Math.max(0,m.hp))+' / '+fmtN(m.max)];const ab=[];if(T.armor)ab.push('armure '+Math.round(T.armor*100)+'%');if(T.plate)ab.push('carapace : les petits coups ricochent, les gros passent');if(T.fly)ab.push('vole');if(T.split)ab.push('se divise');if(T.blink)ab.push('se teleporte');if(T.shield)ab.push('bouclier');if(T.revive)ab.push('renait');if(T.summon)ab.push('invoque');if(T.noSlow)ab.push('insensible au ralenti');if(T.desc)ab.push(T.desc);if(T.p2)ab.push('sous 50 % : '+T.p2.desc2);if(ab.length)L.push(ab.join(', '));L.push('Degats a l arbre : '+fmtN(T.damage*(m.el?1.5:1)*(1+(B.dmgPerWave||0)*S.wave)));L.push(FOC===m?'CIBLE : tes gardiens le visent en premier':'Touche-le encore pour le viser');return{L,c:T.color}}
function drawInfo(){if(!INFO)return;const r=INFO.h.m&&INFO.h.m.hp<=0?null:infoOf(INFO.h);if(!r){INFO=null;return}const L=r.L,h=14+L.length*16;ppanel(14,70,332,h,'#1c1a2c');g.fillStyle=r.c||'#fff';g.fillRect(24,80,6,6);g.font='13px Pix,monospace';g.fillStyle='#f2d649';g.fillText(L[0],36,88);g.font='11px Pix,monospace';g.fillStyle='#ddd';L.slice(1).forEach((t,i)=>g.fillText(t,24,104+i*16))}
let PTS={},PIN=null;
// Infobulles (js/icones.js) : vrai si le toucher est pour une icone. Un toucher ferme la bulle ouverte, sans rien faire d'autre sur la carte ; dans un menu ou un choix, il suit son cours
function fldFree(){return !S.title&&!S.menu&&!S.over&&!S.away&&!S.news&&!S.gift&&!S.qd&&!S.bnP&&!S.cfP&&!S.rm&&S.pick===null&&!S.grow&&S.evo==null}
function bulDown(e,x,y){if(!S||ERR||S.bi&&!S.menu&&!S.title){BUL=null;return false}const o=BUL;BUL=null;if(o&&o.r&&x>o.r.x&&x<o.r.x+o.r.w&&y>o.r.y&&y<o.r.y+o.r.h)return true;const q=hotAt(x,y);if(!q)return !!o&&fldFree();auInit();if(!q.act){if(!(o&&o.q===q.x+'_'+q.y))if(bulOpen(q))BUL.q=q.x+'_'+q.y;return true}
 HP={e:{clientX:e.clientX,clientY:e.clientY},done:0};const h=HP;h.to=setTimeout(()=>{h.done=1;bulOpen(q)},380);return true}
cv.addEventListener('pointerdown',e=>{if(e.isPrimary)PTS={};PTS[e.pointerId]={x:e.clientX,y:e.clientY};const ids=Object.keys(PTS);
 if(ids.length>1){if(HP){clearTimeout(HP.to);HP=null}if(LP){clearTimeout(LP.to);LP=null}INFO=null;DRG=null;if(ids.length===2&&zOk()){const a=PTS[ids[0]],b=PTS[ids[1]];PIN={d:Math.max(20,Math.hypot(a.x-b.x,a.y-b.y)),z:ZM}}return}
 const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)*W/r.width,y=(e.clientY-r.top)*H/r.height;INFO=null;if(bulDown(e,x,y))return;const fld=y>66&&y<604&&!(x>256&&y<87),q=zw(x,y),h=fld?fieldHit(q.x,q.y):null;if(h){LP={e:{clientX:e.clientX,clientY:e.clientY},h,t:performance.now(),done:0,sx:x,sy:y};LP.to=setTimeout(()=>{if(LP){LP.done=1;INFO={h:LP.h};sfx('ui')}},420);if(h.m){clearTimeout(LP.to);LP.done=1;FOC=FOC===h.m?null:h.m;INFO={h};auInit();sfx('ui')}return}
 if(fld&&e.pointerType==='touch'&&zOk()){LP={e:{clientX:e.clientX,clientY:e.clientY},h:null,t:performance.now(),done:0,to:0};return}tap(e)});
cv.addEventListener('pointermove',e=>{if(!PTS[e.pointerId])return;if(PIN){PTS[e.pointerId]={x:e.clientX,y:e.clientY};const k=Object.keys(PTS);if(k.length<2)return;const a=PTS[k[0]],b=PTS[k[1]];zSet(PIN.z*Math.hypot(a.x-b.x,a.y-b.y)/PIN.d);return}
 const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)*W/r.width,y=(e.clientY-r.top)*H/r.height;if(DRG){DRG.x=x;DRG.y=y;return}
 if(LP&&LP.h&&LP.h.u&&rrOk()&&Math.hypot(x-LP.sx,y-LP.sy)>12){clearTimeout(LP.to);LP.done=2;INFO=null;DRG={u:LP.h.u,x,y};sfx('ui')}});
cv.addEventListener('pointerup',e=>{delete PTS[e.pointerId];if(HP){const h=HP;HP=null;clearTimeout(h.to);if(!h.done)tap(h.e);return}if(PIN){if(Object.keys(PTS).length<2){PIN=null;zSet(ZM,1)}return}if(DRG){const r=cv.getBoundingClientRect();rrDrop((e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height);if(LP){clearTimeout(LP.to);LP=null}return}if(!LP)return;clearTimeout(LP.to);const l=LP;LP=null;if(l.done){if(l.h.u)setTimeout(()=>{INFO=null},1800);else setTimeout(()=>{if(INFO&&INFO.h===l.h)INFO=null},2500);return}tap(l.e)});
cv.addEventListener('pointercancel',e=>{delete PTS[e.pointerId];if(HP){clearTimeout(HP.to);HP=null}if(PIN&&Object.keys(PTS).length<2){PIN=null;zSet(ZM,1)}if(LP){clearTimeout(LP.to);LP=null}INFO=null;DRG=null});
cv.addEventListener('wheel',e=>{if(!zOk())return;e.preventDefault();zSet(ZM*(e.deltaY<0?1.08:1/1.08),1)},{passive:false});
document.addEventListener('gesturestart',e=>e.preventDefault());
document.addEventListener('visibilitychange',()=>{if(document.hidden&&S)save()});window.addEventListener('pagehide',()=>{if(S)save()});
fetch('data/balance.json?v='+BUILD,{cache:'no-store'}).then(r=>r.json()).then(b=>{B=b;pubInit();
 if(B.build!==BUILD){if(!sessionStorage.getItem('rl')){sessionStorage.setItem('rl','1');location.reload();return}ERR='Version incoherente (jeu '+BUILD+', donnees '+B.build+'). Vide le cache Safari.'}
 let raw=null;try{raw=localStorage.getItem(SAVE)}catch(e){}
 S=loadSave(SAVE);if(!S&&raw){S=loadSave(SAVE+'b');if(S)RESTORED=1}
 if(S){try{sanitize()}catch(e){S=loadSave(SAVE+'b');RESTORED=1;if(S)sanitize()}}
 if(S&&!S.up)S.up=UP0();if(S&&!Array.isArray(S.relics))S.relics=[];
 if(S&&!S.texts)S.texts=[];
 if(S&&!S.stats&&S.over){S=Object.assign(fresh(S),{best:S.wave||0});S.tutDone=true}
 if(S&&!S.stats){const o=S;S=Object.assign(fresh(o),{sap:o.sap,total:o.total,hp:Math.min(o.hp,o.maxhp||B.treeHp),wave:o.wave,guards:(o.guards||[]).map(u=>({...u,type:u.type||'archer'})),best:o.wave});S.tutDone=true}
 if(S&&!S.maxhp)S.maxhp=B.treeHp;
 if(!S)S=fresh(null);else if(S.over)S=fresh(S);
 else{S.pick=null;S.menu=false;const O=B.offline,away=Math.min(offCap()*3600,Math.max(0,(Date.now()-(S.t||Date.now()))/1000)),lv=S.guards.reduce((a,u)=>a+u.lv,0),gain=Math.floor((1+snV('cloche'))*(1+relSum('offline'))*(1+hbV('reveil'))*(1+rtV('memoire'))*away*O.rate*(1+stage())*(1+O.perLevel*lv)*sapM());S.sap+=gain;S.total+=gain;S.mons=[];if(away>=O.minSeconds&&gain>0)S.away={s:Math.round(away),sap:gain,capped:away>=offCap()*3600-1}}
 S.title=true;S.gift=null;if(RESTORED)toast('Sauvegarde abîmée : copie de secours chargée');
 let last=performance.now(),acc=0,fc=0;
 // v1.78 : le premier dessin attend la police pixel (2 s au plus) : Safari peut garder la police de secours pour un texte dessine avant son chargement (le 2e lancement, police en cache, etait juste)
 const go=()=>{if(go.d)return;go.d=1;g.font='10px monospace';last=performance.now();(function loop(n){if(++fc%30===0)cvFit();const dt=Math.min(0.1,(n-last)/1000);{const ft=n-last;if(ft>0&&ft<200){PERF.avg=PERF.avg*0.97+ft*0.03;if(PERF.avg>24)PERF.low=1;else if(PERF.avg<15)PERF.low=0}}last=n;
  try{if(!ERR){let ud=dt;if(SLO){SLO.t-=dt;if(SLO.t<=0||S.over||S.menu)SLO=null;else ud=dt*(0.25+0.75*(1-sloK()))}for(let k=0;k<(S.speed||1);k++)update(ud);draw();drawBI();acc+=dt;if(acc>5){save();acc=0}}else drawErr()}catch(e){ERR=String(e&&e.message||e)+' @'+String((e&&e.stack||'').split('\n')[0]).slice(-60);drawErr()}
  requestAnimationFrame(loop)})(last)};
 try{if(document.fonts&&document.fonts.load){Promise.race([document.fonts.load('12px Pix'),new Promise(r=>setTimeout(r,2000))]).then(go,go)}else go()}catch(e){go()}
});
