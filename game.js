// Sylve - prototype v2 : 3 gardiens, 3 monstres, graines. Equilibrage: data/balance.json
const cv=document.getElementById('c'),g=cv.getContext('2d'),W=360,H=640,CX=180,CY=300;
let TSH=1,REPAIRED=0,NEWSV=112,FONTK=1.05,TSZ=[1,1.1,0.92];const RES=Math.min(3,Math.max(1,Math.round(window.devicePixelRatio||1)));cv.width=W*RES;cv.height=H*RES;g.setTransform(RES,0,0,RES,0,0);try{document.fonts&&document.fonts.load('12px Pix')}catch(e){}
{const FT=g.fillText.bind(g),MT=g.measureText.bind(g),LUM={},FC={},cf=()=>{const z=TSZ[OPT.tsz|0]||1;if(!OPT.font&&z===1)return;const f=g.font;if(f.indexOf('Pix')<0)return;const key=f+'|'+(OPT.font|0)+'|'+z;let r=FC[key];if(!r){const k=/([\d.]+)px/.exec(f),px=(k?+k[1]:12)*z;r=FC[key]=OPT.font?'600 '+Math.round(px*FONTK)+'px -apple-system,system-ui,"Segoe UI",Arial,sans-serif':px.toFixed(1)+'px Pix,monospace'}g.font=r};g.measureText=function(t){const f=g.font;cf();const v=MT(t);g.font=f;return v};g.fillText=function(t,x,y,m){const F0=g.font;cf();const c=g.fillStyle;let L=LUM[c];if(L==null){L=0.6;if(typeof c==='string'&&c[0]==='#'&&c.length===7){const v=parseInt(c.slice(1),16);L=((v>>16&255)*0.3+(v>>8&255)*0.59+(v&255)*0.11)/255}LUM[c]=L}
 if(L>0.35&&TSH){g.fillStyle='rgba(24,14,28,.85)';m!=null?FT(t,x+1,y+1,m):FT(t,x+1,y+1);g.fillStyle=c}const v=m!=null?FT(t,x,y,m):FT(t,x,y);g.font=F0;return v}}
const BUILD=122,VERSION=(BUILD/100).toFixed(2);let OPT=(()=>{try{return Object.assign({nums:1,fx:1},JSON.parse(localStorage.getItem('sylveOpt')||'{}'))}catch(e){return{nums:1,fx:1}}})();
let B,S,ERR=null,PART=[],DEAD=[],WHT={},PROJ=[],FX=[],NUM=[],HEALACC=0,SHAKE=0,FLASH=0,AMB=[],lastDraw=0;
function anim(im,t){return im&&im.f2&&(Math.floor(t)&1)?im.f2:im}
function spark(x,y,c,n,sp,gr,z,life){if(PART.length>partCap()||!OPT.fx)return;if(busy())n=Math.ceil(n/2);for(let i=0;i<n;i++){const a=Math.random()*6.283,v=sp*(0.4+Math.random()*0.6);PART.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,t:life*(0.6+Math.random()*0.4),c,gr,z})}}
function burst(x,y,c,n){if(PART.length>partCap())return;if(busy())n=Math.ceil(n/2);for(let i=0;i<n;i++){const a=Math.random()*6.283,s=20+Math.random()*50;PART.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-20,t:0.5+Math.random()*0.3,c})}}
window.onerror=(m,s,l,c)=>{ERR=String(m)+' ('+l+':'+c+')'};
const SAVE='sylve2';
const UP0=()=>({dmg:0,sap:0,start:0,hp:0,crit:0,haste:0,seedb:0});
function fresh(p){p=p||{};PROJ.length=0;FX.length=0;NUM.length=0;const up=Object.assign(UP0(),p.up||{}),mh=Math.round((B.treeHp+20*up.hp+relSum('hp',p.relics))*(1+hbV('ecorce',p))*(1+snV('rempart',p))*(1+fV('ecorce_f',p))*(1+clV('hp',p))*(p.chalNext==='fragile'?0.5:1));return{wrathCd:0,sap:Math.round((20+15*up.start)*(1+rtV('pousse',p))),total:0,hp:mh,maxhp:mh,wave:0,timer:3,guards:[],mons:[],shots:[],texts:[],over:false,menu:false,view:null,confirm:false,gained:0,pick:null,
 seeds:p.seeds||0,up,best:p.best||0,stats:Object.assign({kills:0,bosses:0,time:0,rebirths:0,maxStage:0,transc:0},p.stats||{}),rings:p.rings||0,confirmT:false,ach:p.ach||{},speed:p.speed||1,tut:p.tut||0,tutDone:!!p.tutDone,daily:p.daily||null,quests:p.quests||null,relics:p.relics||[],rt:p.rt||{},gr:{},off:0,seen:p.seen||{},gifts:p.gifts||0,miles:p.miles||0,weekly:p.weekly||null,tips:p.tips||{},run:{dmg:{},k:0,b:0,t:0,sap:0},evoSeen:p.evoSeen||{},herb:p.herb||{lv:{},cur:null},pStart:0,recent:p.recent||[],wRec:p.wRec||{},xp:p.xp||null,newsV:p.newsV||0,wTime:p.wTime||{},fix79:p.fix79||0,charms:p.charms||{},chEq:p.chEq||{},auto:p.auto||0,portal:p.portal||0,sanct:p.sanct||{},gold:p.gold||0,ft:p.ft||{},troop:p.troop||null,chB:p.chB||{},chal:p.chalNext||null,chalNext:null,rec0:p.best||0,t:Date.now()}}
let TOAST={s:'',until:0},LORE=null;function toast(s){TOAST={s,until:performance.now()+3500}}
function achVal(a){const st=S.stats;return a.type=='kills'?st.kills:a.type=='wave'?S.best:a.type=='boss'?st.bosses:a.type=='stage'?st.maxStage:a.type=='rebirth'?st.rebirths:a.type=='transc'?st.transc:a.type=='time'?st.time/60:a.type=='bestiary'?Object.keys(S.seen||{}).length:a.type=='bossTypes'?Object.keys(S.seen||{}).filter(k=>B.monsters[k]&&B.monsters[k].boss&&S.seen[k]>0).length:a.type=='rtMax'?(B.ringTalents||[]).filter(t=>rtL(t.key)>=t.max).length:a.type=='relics'?(S.relics||[]).length:a.type=='evo'?Object.keys(S.evoSeen||{}).length:a.type=='gifts'?(S.gifts||0):a.type=='xps'?(st.xps||0):a.type=='deer'?(st.deer||0):a.type=='wx'?(st.wx||0):a.type=='charmLv'?Object.values(S.charms||{}).reduce((x,v)=>x+(v|0),0):0}
let TIP=null,TIPL=0;const TIPS=[
 ['seeds',()=>S.seeds>0&&B.seedUpgrades.some(u=>S.seeds>=upCost(u)&&S.up[u.key]<u.max),'Tu as des graines ! Touche le cadre Graines en haut a droite pour acheter des ameliorations.'],
 ['grow',()=>B.growth&&S.wave>=4&&S.sap>=grCost(B.growth[0])*2,"Trop de seve ? Touche l'arbre : Croissance (degats, cadence, PV, portee) sans limite pour cette partie."],
 ['wrath',()=>wrathOk()&&!(S.wrathCd>0)&&S.mons.length>6,'Bouton en bas a gauche : Colere de la foret. Blesse et ralentit tous les monstres. Recharge en 45 s.'],
 ['gold',()=>S.mons.some(m=>m.gold),"Un monstre DORE ! Il court vite : tue-le pour gagner des graines et beaucoup de seve."],
 ['herb',()=>hbOk()&&!S.herb.cur&&S.seeds>=hbCost(B.herb.list[0]),"Herbier debloque (menu Graines) : lance une recherche, elle avance meme quand tu ne joues pas."],
 ['auto',()=>autoOk()&&!S.auto,"Esprit de la foret debloque ! Menu Graines > Options > Mode Auto : ameliorations et Colere se font toutes seules."],
 ['syn',()=>B.synergies&&S.guards.length>=2&&stage()>=1&&!S.guards.some(u=>synFor(u).length),"Synergies : certains gardiens VOISINS se renforcent. Un + vert sur le choix du gardien l'indique."],
 ['portal',()=>portalOk()&&!S.portal&&(S.over||S.menu),"Portail de depart debloque : renais directement a la moitie de ton record, avec la seve correspondante (bouton Portail)."],
 ['charm',()=>chOk()&&Object.keys(S.charms).length>0&&!Object.keys(S.chEq).length,"Tu as un charme ! Menu Graines > Charmes : donne-le a un type de gardien."],
 ['lvpost',()=>B.maxLv&&S.guards.some(u=>u.evo!=null&&u.lv<B.maxLv&&S.sap>=guCost(u)),'Un gardien evolue peut monter jusqu au niveau 25 : touche-le encore.'],
 ['goals',()=>S.wave>=3,'Touche le bandeau Objectifs (en haut a gauche) : defi du jour et quetes donnent des graines.'],
 ['evo',()=>B.evolution&&S.best>=B.evolution.minBest&&S.guards.some(u=>u.lv>=5&&u.evo==null),'Un gardien niveau 5 peut evoluer : touche-le et choisis sa specialisation.'],
 ['trans',()=>transGain()>0,'Tu peux Transcender (menu Graines) : tout repart a 0 mais tu gagnes des Anneaux, bonus permanents.'],
 ['rings',()=>S.rings>0,'Anneaux : depense-les dans menu > Anneaux. Le Herisson est debloque !'],
 ['col',()=>S.stats.bosses>0,'Nouveau : la Collection (menu) liste monstres, formes evoluees et reliques.'],
 ['relic',()=>(S.relics||[]).length>0,'Relique trouvee ! Bonus permanent, voir menu > Collection.']];
function checkTips(){if(TIP||!S.tutDone||S.over||S.menu)return;for(const [k,f,t] of TIPS){if(!S.tips[k]&&f()){S.tips[k]=1;TIP={s:t,t:0};sfx('up');return}}}
function wrapT(s,n){const w=s.split(' '),L=[];let c='';w.forEach(x=>{if((c+' '+x).trim().length>n){L.push(c);c=x}else c=(c+' '+x).trim()});if(c)L.push(c);return L}
function drawTip(dt){if(!TIP)return;if(S.pick!==null||S.grow||S.evo!=null)return;TIP.t+=dt;if(TIP.t>9){TIP=null;return}const L=wrapT(TIP.s,40),h=22+L.length*14,y=H-140-h,a=Math.min(1,TIP.t*4,(9-TIP.t)*2);g.globalAlpha=a;
 ppanel(12,y-2,336,h+4,'#221a2e');g.fillStyle='#f2d649';g.font='11px Pix,monospace';g.fillText('Astuce',24,y+14);g.fillStyle='#8a8a7a';g.textAlign='right';g.fillText('x',338,y+14);g.textAlign='left';
 g.fillStyle='#fff';g.font='11px Pix,monospace';L.forEach((l,i)=>g.fillText(l,24,y+30+i*14));g.globalAlpha=1}
function checkAch(){B.achievements.forEach(a=>{if(!S.ach[a.id]&&achVal(a)>=a.val){S.ach[a.id]=1;S.seeds+=a.seeds;toast('Succes : '+a.label+' (+'+a.seeds+' graine'+(a.seeds>1?'s':'')+')');sfx('up')}})}
const TUT=[["Touche une dalle de pierre vide","puis choisis un gardien (15 seve)."],["Touche un gardien pour l'ameliorer,","ou pose-en un deuxieme."],["Les monstres tues donnent de la seve :","elle fait grandir l'arbre."],["Si l'arbre tombe, tes graines (en haut","a droite) te rendent plus fort."]];
function tutStep(dt){if(S.tutDone)return;const t=S.tut||0;
 if(t==0&&S.guards.length>0)S.tut=1;
 else if(t==1&&(S.guards.some(u=>u.lv>=2)||S.total>=40))S.tut=2;
 else if(t==2&&stage()>=1){S.tut=3;S.tutT=0}
 else if(t==3){S.tutT=(S.tutT||0)+dt;if(S.tutT>9)S.tutDone=true}}
function exportSave(){const code=btoa(unescape(encodeURIComponent(JSON.stringify(S))));
 try{navigator.clipboard.writeText(code).then(()=>toast('Sauvegarde copiee'),()=>window.prompt('Copie ta sauvegarde :',code))}catch(e){window.prompt('Copie ta sauvegarde :',code)}}
function importSave(){const c=window.prompt('Colle ta sauvegarde :');if(!c)return;
 try{const p=JSON.parse(decodeURIComponent(escape(atob(c.trim()))));if(typeof p.seeds!=='number'||!p.up)throw 0;S=fresh(p);S.title=false;save();toast('Sauvegarde chargee')}catch(e){toast('Sauvegarde invalide')}}
function stage(){let s=0;B.stages.forEach((x,i)=>{if(S.total>=x.sap)s=i});return s}
function rtL(k,p){p=p||S;return (p&&p.rt&&p.rt[k])||0}
function rtT(k){return (B.ringTalents||[]).find(t=>t.key===k)}
function rtV(k,p){const t=rtT(k);return t?t.per*rtL(k,p):0}
function rtLv1(){return (B.ringTalents||[]).filter(t=>(t.row||1)===1).reduce((a,t)=>a+rtL(t.key),0)}
function rtOpen(t){return (t.row||1)===1||rtLv1()>=(B.ringRow2||0)}
function rtCost(t){return t.base*(rtL(t.key)+1)}
function ringFree(){return S.rings-(B.ringTalents||[]).reduce((a,t)=>{let c=0;for(let i=0;i<rtL(t.key);i++)c+=t.base*(i+1);return a+c},0)}
function offCap(){const t=rtT('memoire');return B.offline.capHours+(t?t.hours*rtL('memoire'):0)}
function ringM(){return Math.pow(1+B.ringAdd*S.rings,B.ringPow||1)}
function dayKey(o){const d=new Date(Date.now()+(o||0)*864e5);return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()}
function daily(){if(window.NODAILY||!B.daily)return null;const k=dayKey();if(!S.daily||S.daily.day!==k){const o=S.daily||{};let h=0;for(const c of k)h=(h*31+c.charCodeAt(0))>>>0;
 S.daily={day:k,mod:h%B.daily.mods.length,target:Math.max(B.daily.minTarget,Math.round((S.best||0)*B.daily.targetFrac)),done:false,streak:o.streak||0,last:o.last||''}}const d=S.daily;if(!d.t){const T=B.daily.tiers||[];d.t=[d.target];for(let i=1;i<T.length;i++)d.t.push(Math.max(d.t[i-1]+3,Math.round((S.best||0)*T[i].frac)));d.lv=d.done?1:0}return d}
function weekKey(){return Math.floor((Date.now()/864e5+3)/7)}
function weekly(){if(window.NODAILY||!B.weekly)return null;const k=weekKey();if(!S.weekly||S.weekly.wk!==k){const W=B.weekly;S.weekly={wk:k,kind:(k*7+3)%W.kinds.length,target:Math.max(W.minTarget,Math.round((S.best||0)*W.targetFrac)),done:false}}return S.weekly}
function wOk(){const w=weekly();if(!w)return false;const K=B.weekly.kinds[w.kind];return K.id==='maxG'?S.guards.length<=K.n:K.id==='lowLv'?S.guards.every(u=>u.lv<=K.n):K.id==='mono'?new Set(S.guards.map(u=>u.type)).size<=K.n:K.id==='fast'?(S.run?S.run.t:0)<=K.n*60:false}
function weeklyCheck(){const w=weekly();if(!w||w.done||S.wave<w.target||!wOk())return;w.done=true;const W=B.weekly;S.rings+=W.rings;let msg='+'+W.rings+' Anneau';if(B.relics){const free=B.relics.list.filter(r=>!S.relics.includes(r.id));if(free.length){const R=free[Math.floor(Math.random()*free.length)];S.relics.push(R.id);if(R.hp){S.maxhp+=R.hp;S.hp+=R.hp}msg+=' + relique '+R.name}else{S.seeds+=W.seeds;msg+=' + '+W.seeds+' graines'}}
 toast('Defi de la semaine reussi ! '+msg);S.texts.push({x:180,y:170,t:3.5,s:'DEFI DE LA SEMAINE !'});sfx('bossKill');save()}
function mileV(k){return B.milestones?(S.miles||0)*B.milestones[k]:0}
function mileCheck(){const M=B.milestones;if(!M)return;while((S.best||0)>=((S.miles||0)+1)*M.every){S.miles=(S.miles||0)+1;sfx('mile');const w=S.miles*M.every,sd=M.seedsPer*S.miles;S.seeds+=sd;
 toast('Palier vague '+w+' : +'+Math.round(M.dmg*100)+'% degats et seve pour toujours, +'+sd+' graines');S.texts.push({x:180,y:190,t:4,s:'PALIER '+w+' !'});burst(CX,CY-40,'#ffe680',40);burst(CX,CY-40,'#ffffff',16);SHAKE=0.3;sfx('bossKill');save()}}
function winter(){if(window.EVENT!=null)return !!window.EVENT;const d=new Date();return d.getMonth()===11||(d.getMonth()===0&&d.getDate()<=7)}
const ORN={},SNOW=[];function ornaments(bi,st){const k=bi+'_'+st;if(ORN[k])return ORN[k];const L=[];if(window.treeImg&&st>0){const im=treeImg(bi,st),x=im.getContext('2d'),D=x.getImageData(0,0,im.width,im.height).data;let s=7+st*13;const R=()=>(s=(s*16807)%2147483647)/2147483647;
 for(let n=0;n<400&&L.length<4+st*3;n++){const i=Math.floor(R()*im.width),j=Math.floor(R()*im.height*0.62);const a=D[(j*im.width+i)*4+3];if(a>200&&!L.some(o=>Math.abs(o.i-i)+Math.abs(o.j-j)<8))L.push({i,j,c:['#e04040','#f2d649','#8ccbf0','#f0a8c0'][L.length%4]})}L.w=im.width;L.h=im.height}return ORN[k]=L}
function drawWinter(bi,st,T,dt){const L=ornaments(bi,st);L.forEach((o,n)=>{const x=Math.round(CX-L.w/2+o.i),y=Math.round(CY+11-L.h+o.j),on=Math.sin(T*3+n*1.7)>-0.3;g.fillStyle='#2b1d2a';g.fillRect(x-1,y-1,4,4);g.fillStyle=on?o.c:'#3a2a3a';g.fillRect(x,y,2,2);if(on){g.globalAlpha=0.3;g.fillStyle=o.c;g.fillRect(x-2,y-2,6,6);g.globalAlpha=1}});
 if(st>0&&L.w){const x=CX,y=CY+11-L.h-2;g.fillStyle='#2b1d2a';g.fillRect(x-4,y-3,8,7);g.fillStyle='#f2d649';g.fillRect(x-3,y-2,6,5);g.fillStyle='#fff6b0';g.fillRect(x-1,y-4,2,9);g.fillRect(x-5,y,10,1)}
 if(bi===2)return;if(SNOW.length<35)for(let i=SNOW.length;i<35;i++)SNOW.push({x:Math.random()*W,y:Math.random()*H,v:14+Math.random()*16,ph:Math.random()*6.283});
 g.fillStyle='#ffffff';SNOW.forEach(f=>{f.y+=f.v*dt;f.x+=Math.sin(T+f.ph)*8*dt;if(f.y>H)f.y=-3;if(f.x<0)f.x=W;if(f.x>W)f.x=0;g.globalAlpha=0.75;g.fillRect(f.x|0,f.y|0,f.v>24?3:2,f.v>24?3:2)});g.globalAlpha=1}
function hat(x,y){x=Math.round(x);y=Math.round(y);g.fillStyle='#2b1d2a';g.fillRect(x-6,y-2,12,4);g.fillRect(x-4,y-7,8,6);g.fillRect(x+2,y-10,6,4);g.fillStyle='#c0504a';g.fillRect(x-3,y-6,6,5);g.fillRect(x+3,y-9,3,3);g.fillStyle='#f4ecd8';g.fillRect(x-5,y-1,10,2);g.fillRect(x+5,y-9,2,2)}
function dmod(f){const d=daily();return d?(B.daily.mods[d.mod][f]||1):1}
function dailyCheck(){const d=daily();if(!d)return;if(d.done){const T=B.daily.tiers;while(T&&d.lv<d.t.length&&S.wave>=d.t[d.lv]){const q=T[d.lv];d.lv++;const r=(q.seeds||0)+Math.min(d.streak,B.daily.streakCap);S.seeds+=r;if(q.charm)chDrop(1,true);toast('Defi du jour : medaille '+q.name+' ! +'+r+' graines'+(q.charm?' + 1 charme':''));S.texts.push({x:180,y:150,t:3,s:'MEDAILLE '+q.name.toUpperCase()});sfx(q.charm?'record':'up');save()}return}if(S.wave<d.target)return;d.lv=1;d.streak=d.last===dayKey(-1)?d.streak+1:1;d.last=d.day;d.done=true;const r=B.daily.baseReward+Math.min(d.streak,B.daily.streakCap);S.seeds+=r;toast('Defi du jour : medaille Bronze ! +'+r+' graines (serie '+d.streak+')');S.texts.push({x:180,y:150,t:3,s:'MEDAILLE BRONZE'});sfx('up');save();dailyCheck()}
function newQuest(){const Q=B.quests,b=S.best||0,ty=['kill','wave','up','place'];if(b>=10)ty.push('boss');const have=(S.quests||[]).filter(q=>q).map(q=>q.t),free=ty.filter(x=>!have.includes(x)),pool=free.length?free:ty,t=pool[Math.floor(Math.random()*pool.length)];
 const n=t=='kill'?Q.killBase+Q.killPerBest*b:t=='wave'?Math.max(5,b-2+Math.floor(Math.random()*5)):t=='up'?Q.upBase+Math.floor(b/8):t=='place'?Q.placeBase:1+Math.floor(b/30);
 return{t,n,p:0,r:Q.rewardBase+Math.floor(b/Q.rewardPerBest)}}
function quests(){if(!B.quests)return[];if(!Array.isArray(S.quests))S.quests=[];while(S.quests.length<B.quests.active)S.quests.push(newQuest());return S.quests}
function qText(q){return(q.t=='kill'?'Vaincre '+q.n+' monstres':q.t=='wave'?'Atteindre la vague '+q.n:q.t=='up'?'Ameliorer '+q.n+' fois':q.t=='place'?'Poser '+q.n+' gardiens':'Vaincre '+q.n+' boss')}
function qEv(t,v){if((t=='place'||t=='up'||t=='kill')&&S.wave<(S.pStart||1)+2)return;const qs=quests();qs.forEach((q,i)=>{if(q.t!==t)return;q.p=t=='wave'?Math.max(q.p,v):q.p+1;if(q.p>=q.n){S.seeds+=q.r;toast('Quete : '+qText(q)+' (+'+q.r+' graines)');sfx('up');qs[i]=null;qs[i]=newQuest()}})}
function evoP(u){const E=B.evolution;return E&&(u.evo===0||u.evo===1)?E.paths[u.type][u.evo]:null}
function grL(k){return (S&&S.gr&&S.gr[k])||0}
function grT(k){return (B.growth||[]).find(q=>q.key===k)}
function grV(k){const q=grT(k);return q?q.per*grL(k):0}
function grCost(q){return Math.ceil(q.base*Math.pow(q.growth,grL(q.key))*(1+stage()*0.5)*costM())}
function guCost(u){return u.lv<5?Math.floor(B.upgradeBase*Math.pow(B.upgradeGrowth,u.lv-1)):Math.floor(B.upgradeBase*Math.pow(B.upgradeGrowth,4)*4*Math.pow(B.lvGrowthPost||1.22,u.lv-5)*costM())}
function gEff(u){const G=gEff0(u),r=(1+grV('range'))*(1+chV(u.type,'range'))*wxV('range')-1;return r?Object.assign({},G,{range:G.range*(1+r)}):G}
function gEff0(u){const G=B.guardians[u.type],P=evoP(u);if(!P)return G;const m=k=>P[k]||1;return Object.assign({},G,{damage:G.damage*m('damage'),rate:G.rate*m('rate'),range:G.range*m('range'),aoe:G.aoe*m('aoe'),slow:(G.slow||0.5)*m('slow'),support:(G.support||0)*m('support'),heal:(P.heal||0)*(1+0.5*(u.lv-1)),multi:Math.round((G.multi||0)*m('multi')),stun:Math.min(0.8,(G.stun||0)*m('stun')),poison:(G.poison||0)*m('poison'),pmax:(G.pmax||0)*m('pmax'),pdur:(G.pdur||0)*m('pdur')})}
function evoCost(){return Math.floor(B.upgradeBase*Math.pow(B.upgradeGrowth,4)*B.evolution.costMul*(1-rtV('metamorph')))}
function relSum(k,L){L=L||(S&&S.relics)||[];if(!B.relics)return 0;return B.relics.list.filter(x=>L.includes(x.id)).reduce((a,x)=>a+(x[k]||0),0)}
function dropRelic(x,y,force){if(!B.relics||(!force&&(S.wave<(B.relics.minWave||0)||Math.random()>B.relics.dropChance*(1+rtV('chasse'))/(1+S.relics.length))))return;const free=B.relics.list.filter(r=>!S.relics.includes(r.id));if(!free.length)return;const R=free[Math.floor(Math.random()*free.length)];S.relics.push(R.id);if(R.hp){S.maxhp+=R.hp;S.hp+=R.hp}S.texts.push({x:180,y:170,t:3.5,s:'RELIQUE : '+R.name});toast(R.desc+' (permanent)');burst(x,y,'#ffe680',30);sfx('up');save()}
const PSP={archer:520,luciole:360,abeille:520,chouette:600,givre:380,herisson:460,morille:340};
function shoot(u,G,p,m,dmg,fn){u.fire=1;u.fa=Math.atan2(m.y-p.y,m.x-p.x);PROJ.push({k:u.type,x:p.x,y:p.y-6,m,tx:m.x,ty:m.y,sp:PSP[u.type]||400,fn,a:0,t:0})}
function impact(k,x,y){if(!OPT.fx)return;if(k==='archer'){FX.push({k:'flash',x,y,r:12,t:0,T:0.12,c:'#f4ecd8'});spark(x,y,'#c98d4a',6,80,80,3,0.4);spark(x,y,'#f4ecd8',3,50,0,2,0.25)}
 else if(k==='luciole'){FX.push({k:'ring',x,y,r:6,R:34,t:0,T:0.35,c:'#f2d649',f:'rgba(242,214,73,.25)'});spark(x,y,'#fff6b0',10,90,-30,3,0.5)}
 else if(k==='abeille'){spark(x,y,'#f2d649',4,60,50,3,0.25)}
 else if(k==='chouette'){FX.push({k:'flash',x,y,r:22,t:0,T:0.18,c:'#ffffff'});spark(x,y,'#8a5a3a',7,50,30,4,0.9);spark(x,y,'#e0b070',4,40,25,3,0.8)}
 else if(k==='givre'){FX.push({k:'ring',x,y,r:8,R:44,t:0,T:0.4,c:'#d8f4ff',f:'rgba(140,203,240,.25)'});spark(x,y,'#8ccbf0',10,110,0,4,0.45);spark(x,y,'#ffffff',5,70,0,3,0.35)}
 else if(k==='heal'){spark(x,y,'#7dff7d',6,40,-30,3,0.5);spark(x,y,'#ffffff',2,20,-20,2,0.4)}
 else spark(x,y,'#5e3b28',6,90,70,3,0.3)}
function updFX(dt){for(const f of FX)f.t+=dt;if(FX.some(f=>f.t>=f.T))FX=FX.filter(f=>f.t<f.T)}
function drawFX(){for(const f of FX){const a=f.t/f.T;g.globalAlpha=1-a;
 if(f.k==='ring'){const rr=f.r+(f.R-f.r)*a;if(f.f){g.fillStyle=f.f;g.beginPath();g.arc(f.x,f.y,rr,0,6.283);g.fill()}g.strokeStyle=f.c;g.lineWidth=3;g.beginPath();g.arc(f.x,f.y,rr,0,6.283);g.stroke();g.lineWidth=1}
 else if(f.k==='flash'){g.fillStyle=f.c;const r=f.r*(1-a*0.5);g.fillRect(f.x-r/2,f.y-1.5,r,3);g.fillRect(f.x-1.5,f.y-r/2,3,r);g.fillRect(f.x-r/4,f.y-r/4,r/2,r/2)}
 else if(f.k==='pulse'){g.strokeStyle='#8cc76a';g.lineWidth=3;g.beginPath();g.ellipse(f.x,f.y,f.r*a,f.r*a*0.8,0,0,6.283);g.stroke();g.lineWidth=1;g.globalAlpha=(1-a)*0.18;g.fillStyle='#8cc76a';g.fill()}else if(f.k==='thorn'){const n=14,h=a<0.4?a/0.4:1;for(let i=0;i<n;i++){const an=i/n*6.283+f.x,px=f.x+Math.cos(an)*f.r*0.9,py=f.y+Math.sin(an)*f.r*0.8;const hh=12*h;g.fillStyle='#2b1d2a';g.fillRect(px-3,py-hh+2,6,hh);g.fillRect(px-1,py-hh-1,2,3);g.fillStyle='#7a4aa0';g.fillRect(px-2,py-hh+3,4,hh-2);g.fillStyle='#b89ad8';g.fillRect(px-1,py-hh+1,1,hh-3);g.fillStyle='#4a2a6a';g.fillRect(px+1,py-hh+3,1,hh-3)}}
 g.globalAlpha=1}}
function drawSupport(T){S.guards.forEach(u=>{const G=gEff(u);if(!G.zone)return;const p=slotPos(u.slot),R=G.range*(1+0.05*(u.lv-1));g.globalAlpha=0.2+0.06*Math.sin(T*2);g.fillStyle='#5fa05a';g.beginPath();g.ellipse(p.x,p.y,R,R*0.85,0,0,6.283);g.fill();g.globalAlpha=0.85;g.strokeStyle='#3f7a45';g.lineWidth=2;g.setLineDash([3,5]);g.lineDashOffset=-T*6;g.stroke();g.setLineDash([]);g.lineWidth=1;g.globalAlpha=1;for(let i=0;i<6;i++){const a=i/6*6.283+T*0.3,r=R*(0.4+0.5*((T*0.4+i*0.37)%1));g.fillStyle='#9ad06e';g.fillRect(Math.round(p.x+Math.cos(a)*r),Math.round(p.y+Math.sin(a)*r*0.85),2,2)}});const F=S.guards.filter(u=>gEff(u).support);if(!F.length)return;
 F.forEach((f,fi)=>{const p=slotPos(f.slot),G=gEff(f);S.guards.forEach((q,qi)=>{if(q===f||gEff(q).support)return;const o=slotPos(q.slot);
  g.globalAlpha=0.38;g.strokeStyle='#f0a0d0';g.setLineDash([3,4]);g.lineDashOffset=-T*14;g.beginPath();g.moveTo(p.x,p.y-4);g.lineTo(o.x,o.y-4);g.stroke();g.setLineDash([]);g.globalAlpha=1;
  const k=(T*0.7+qi*0.23+fi*0.5)%1,x=p.x+(o.x-p.x)*k,y=p.y-4+(o.y-p.y)*k;g.fillStyle='#ffd0ec';g.fillRect(Math.round(x)-1,Math.round(y)-1,3,3);g.fillStyle='#f0a0d0';g.fillRect(Math.round(x)-2,Math.round(y),1,1);g.fillRect(Math.round(x)+2,Math.round(y),1,1);
  const a=0.5+0.5*Math.sin(T*4+qi);g.globalAlpha=a*0.8;g.fillStyle='#ffd0ec';g.fillRect(Math.round(o.x+11),Math.round(o.y-18),2,2);g.globalAlpha=1});
  if(G.heal){const a=0.4+0.2*Math.sin(T*3);g.globalAlpha=a;g.strokeStyle='#7dff7d';g.lineWidth=2;g.beginPath();g.ellipse(CX,CY+8,40+Math.sin(T*2)*3,12,0,0,6.283);g.stroke();g.lineWidth=1;g.globalAlpha=1}})}
function healShots(dt){S.guards.forEach(u=>{const G=gEff(u);if(!G.heal)return;u.hc=(u.hc||0)+dt;if(u.hc>0.9&&S.hp<S.maxhp){u.hc=0;const p=slotPos(u.slot);PROJ.push({k:'heal',x:p.x,y:p.y-8,m:null,tx:CX+(Math.random()*20-10),ty:CY-40,sp:150,fn:()=>{},a:0,t:0})}})}
function updProj(dt){for(const q of PROJ){(q.h=q.h||[]).push(q.x,q.y);if(q.h.length>8)q.h.splice(0,2);if(q.k==='heal'){}else if(q.m&&q.m.hp>0&&S.mons.includes(q.m)){q.tx=q.m.x;q.ty=q.m.y}else q.m=null;const dx=q.tx-q.x,dy=q.ty-q.y,d=Math.hypot(dx,dy),st=q.sp*dt;q.t+=dt;q.a=Math.atan2(dy,dx);
 if(d<=st+6||q.t>2){q.x=q.tx;q.y=q.ty;if(!q.m&&q.k!=='heal'){let b=null,bd=22;S.mons.forEach(o=>{const e=Math.hypot(o.x-q.x,o.y-q.y);if(o.hp>0&&e<bd){bd=e;b=o}});q.m=b}impact(q.k,q.x,q.y);q.fn({x:q.x,y:q.y,m:q.m});q.done=1}else{q.x+=dx/d*st;q.y+=dy/d*st}}
 if(PROJ.some(q=>q.done))PROJ=PROJ.filter(q=>!q.done)}
function drawProj(){for(const q of PROJ){if(OPT.fx&&q.h&&q.h.length>2){const c={luciole:'#f2d649',givre:'#d8f4ff',chouette:'#e0b070',archer:'#f4ecd8'}[q.k];if(c){g.fillStyle=c;for(let i=0;i<q.h.length;i+=2){g.globalAlpha=0.15+0.4*i/q.h.length;g.fillRect(Math.round(q.h[i])-1,Math.round(q.h[i+1])-1,2,2)}g.globalAlpha=1}}g.save();g.translate(Math.round(q.x),Math.round(q.y));g.rotate(q.a);const k=q.k;
 if(k==='archer'){g.fillStyle='#2b1d2a';g.fillRect(-7,-1.5,13,3);g.fillStyle='#c98d4a';g.fillRect(-6,-0.5,10,1);g.fillStyle='#d0d0d8';g.fillRect(4,-1.5,3,3);g.fillStyle='#f4ecd8';g.fillRect(-8,-2.5,3,2);g.fillRect(-8,0.5,3,2)}
 else if(k==='luciole'){const f=0.6+0.4*Math.sin(performance.now()/60);g.globalAlpha=0.35*f;g.fillStyle='#f2d649';g.fillRect(-5,-5,10,10);g.globalAlpha=1;g.fillStyle='#fff6b0';g.fillRect(-2,-2,4,4);g.fillStyle='#f2d649';g.fillRect(-3,-1,1,2);g.fillRect(2,-1,1,2)}
 else if(k==='abeille'){g.fillStyle='#2b1d2a';g.fillRect(-3,-1.5,7,3);g.fillStyle='#f2d649';g.fillRect(-2,-0.5,2,1);g.fillRect(1,-0.5,1,1);g.fillStyle='#d0d0d8';g.fillRect(4,-0.5,2,1)}
 else if(k==='chouette'){g.fillStyle='#2b1d2a';g.fillRect(-7,-2,14,4);g.fillStyle='#8a5a3a';g.fillRect(-6,-1,12,2);g.fillStyle='#e0b070';g.fillRect(-4,-1,7,1);g.fillStyle='#f4ecd8';g.fillRect(5,-1,2,2)}
 else if(k==='givre'){g.fillStyle='#2b1d2a';g.fillRect(-5,-3,10,6);g.fillStyle='#8ccbf0';g.fillRect(-4,-2,8,4);g.fillStyle='#d8f4ff';g.fillRect(-2,-1,5,2);g.fillStyle='#fff';g.fillRect(2,-1,2,1)}
 else if(k==='heal'){g.rotate(-q.a);g.globalAlpha=0.4;g.fillStyle='#7dff7d';g.fillRect(-5,-5,10,10);g.globalAlpha=1;g.fillStyle='#2b1d2a';g.fillRect(-1.5-1,-4,5,8);g.fillRect(-4,-1.5-1,8,5);g.fillStyle='#7dff7d';g.fillRect(-1.5,-3,3,6);g.fillRect(-3,-1.5,6,3)}
 else{g.fillStyle='#2b1d2a';g.fillRect(-5,-1,10,2);g.fillStyle='#e0b070';g.fillRect(2,-0.5,3,1)}
 g.restore()}}
function fmtI(v){v=Math.floor(v||0);return v<10000?String(v):fmtN(v)}
function offCost(){const O=B.offering;return Math.ceil(O.base*Math.pow(O.growth,S.off||0)*(1+stage())*costM())}
function offGain(){return Math.max(1,Math.round(seedGainN(Math.max(S.wave,5))*B.offering.frac))}
function fmtN(v){return v>=1e9?(v/1e9).toFixed(1)+'G':v>=1e6?(v/1e6).toFixed(1)+'M':v>=1e4?Math.round(v/1e3)+'k':v>=1e3?(v/1e3).toFixed(1)+'k':v>=10?String(Math.round(v)):v.toFixed(1)}
const PERF={avg:16,low:0};function busy(){return PERF.low||(S&&S.mons&&S.mons.length>18)}function partCap(){return PERF.low?150:busy()?250:400}
function num(x,y,v,c,big){if(!OPT.nums)return {};if(busy()&&!big&&NUM.length>20)return {};if(NUM.length>(PERF.low?25:60))NUM.shift();const n={x,y,v,c,big,t:0};NUM.push(n);return n}
function updNum(dt){for(const n of NUM){n.t+=dt;n.y-=(n.big?26:20)*dt}if(NUM.some(n=>n.t>0.9))NUM=NUM.filter(n=>n.t<=0.9)}
function drawNum(){g.textAlign='center';for(const n of NUM){const a=n.t<0.6?1:1-(n.t-0.6)/0.3,s=typeof n.v==='number'?(n.pre||'')+fmtN(n.v):n.v,z=n.z||(n.big?14:10),k=n.big&&n.t<0.12?1.4-n.t*3:1;g.globalAlpha=Math.max(0,a);g.font=''+Math.round(z*k)+'px Pix,monospace';g.fillStyle='#2b1d2a';g.fillText(s+(n.big?'!':''),n.x+1,n.y+1);g.fillStyle=n.c;g.fillText(s+(n.big?'!':''),n.x,n.y)}g.globalAlpha=1;g.textAlign='left'}
function hurt(m,d,u,cr){if(m.gh>0){if(u)num(m.x,m.y-10,'esquive','#b89ad8');return}if(u&&B.monsters[m.k].boss)d*=(1+chV(u.type,'boss'))*(1+fV('boss_f'));if(u&&B.charms){if(m.slow>0||m.stun>0)d*=1+chV(u.type,'slowed');if(m.gold||m.el)d*=1+chV(u.type,'gold');if(Math.hypot(m.x-CX,m.y-CY)<95)d*=1+chV(u.type,'near')}let e=d*(1-(B.monsters[m.k].armor||0));if(m.sh>0){const a=Math.min(m.sh,e);m.sh-=a;e-=a;if(e<=0){if(u&&Math.random()<0.15)num(m.x,m.y-10,'bouclier','#9ae8c8');return}}if(u){const L=m.nm&&NUM.includes(m.nm)&&m.nm.t<0.3&&!cr&&!m.nm.cr?m.nm:null;if(L){L.v+=e;L.t=0}else{m.nm=num(m.x+(Math.random()*10-5),m.y-12,e,cr?'#ffe680':'#ffffff',cr)}}if(u&&S.run&&m.hp>0){const R=S.run.dmg;R[u.type]=(R[u.type]||0)+Math.min(m.hp,e)}m.hp-=e}
function dmgM(){return (1+relSum('dmg'))*Math.pow(B.seedUpgrades[0].mult,S.up.dmg)*ringM()*(1+rtV('force'))*(1+rtV('ancien'))*(1+mileV('dmg'))*(1+grV('dmg'))*(1+snV('autel'))*(1+fV('force_f'))*(1+clV('dmg'))*dmod('dmgMul')}
function costM(){return ringM()*(1+rtV('ancien'))*(1+mileV('sap'))}
const ICOS={sap:['..o..','.oGo.','oGGGo','oGHGo','oGGGo','.ooo.'],seed:['.oo..','oWVo.','oWWVo','oBWWo','.oBBo','..oo.']};
function ICO(k,x,y){const P=ICOS[k];if(!P)return;P.forEach((r,j)=>{for(let i=0;i<r.length;i++){const c=r[i];if(c!=='.'){g.fillStyle=PXPAL[c]||'#2b1d2a';g.fillRect(x+i*3,y+j*3,3,3)}}})}
function menuDot(){return !!((S.xp&&xpLeft()<=0)||(S.herb&&S.herb.cur&&Date.now()>=S.herb.cur.end))}
function wxO(){return S.wx&&B.weather?B.weather.list.find(q=>q.key===S.wx):null}
function wxV(f){const w=wxO();return w&&w[f]||1}
function sapM(){return (1+relSum('sap'))*Math.pow(B.seedUpgrades[1].mult,S.up.sap)*ringM()*(1+rtV('ancien'))*(1+mileV('sap'))*dmod('sapMul')*wxV('sap')*(1+snV('source'))*(1+fV('sap_f'))*(1+clV('sap'))}
function seedGainN(w){return Math.max(0,Math.floor((w-2)*B.seedGain*(1+0.1*S.up.seedb)*(1+relSum('seeds'))*(1+rtV('or'))*(1+hbV('germe'))*(1+snV('grenier'))*(1+fV('seeds_f'))*(1+clV('seeds'))))}
function biomeIdx(w){let b=0;B.biomes.forEach((x,i)=>{if(w>=x.from)b=i});return b}
function auraM(){let a=1;S.guards.forEach(u=>{const G=gEff(u);if(G.support)a+=G.support*(1+0.5*(u.lv-1))});return a}
function transGain(){if(S.pStart&&B.portal&&S.wave-S.pStart<B.portal.minPlay)return 0;return S.wave>=B.transcendWave?Math.floor((Math.floor((S.wave-10)/5)+rtL('halo'))*(1+fV('rings_f'))):0}
function upCost(u){return Math.ceil(u.cost*Math.pow(u.growth,S.up[u.key]))}
const ANG=[0,180,60,120,-60,-120];
function slotPos(i){const a=ANG[i]*Math.PI/180;return{x:CX+Math.cos(a)*118,y:CY+15+Math.sin(a)*105}}
function wrathOk(){return !!(B.wrath&&S.tutDone&&S.wave>=B.wrath.from&&S.chal!=='calme')}
function wrath(){const Q=B.wrath;S.wrathCd=Q.cd*(1-hbV('colere'));S.mons.forEach(m=>{const bo=B.monsters[m.k].boss,h0=m.hp;hurt(m,m.max*(bo?Q.boss:Q.pct)*(1+grV('dmg')),null,false);if(h0>m.hp)num(m.x,m.y-12,h0-m.hp,'#b8f080',true);if(!bo||!B.monsters[m.k].noSlow){m.slowF=Q.slowF;m.slow=Q.slow}burst(m.x,m.y,'#8cc76a',6)});FX.push({k:'thorn',x:CX,y:CY-10,r:150,t:0,T:0.6});SHAKE=0.4;S.texts.push({x:180,y:0,t:1.5,s:'Colere de la foret !'});sfx('ronce');sfx('up');S.stats.wrath=(S.stats.wrath||0)+1}
function drawWrath(){if(!wrathOk()||S.over||S.menu)return;const r=S.wrathCd>0,f=r?1-S.wrathCd/B.wrath.cd:1;pbtn(6,612,164,20,r?'#33402c':'#4f8a32');if(r){g.fillStyle='#4f7a32';g.fillRect(8,614,160*f,15)}g.fillStyle=r?'#aaa':'#fff';g.font='11px Pix,monospace';g.textAlign='center';g.fillText(r?'Colere : '+Math.ceil(S.wrathCd)+' s':'COLERE DE LA FORET',88,626);g.textAlign='left'}
function auraM2(m,T,im){const r=im.width/2+8,c=m.gold?'#ffe680':'#ff3050',a0=g.globalAlpha;g.globalAlpha=a0*(0.3+0.15*Math.sin(T*6));g.fillStyle=c;g.beginPath();g.ellipse(m.x,m.y,r,r*0.85,0,0,6.283);g.fill();g.globalAlpha=a0*0.9;g.strokeStyle=c;g.lineWidth=2;g.stroke();g.lineWidth=1;g.globalAlpha=a0;if(m.gold&&OPT.fx&&Math.random()<0.15)PART.push({x:m.x+(Math.random()-.5)*im.width,y:m.y-im.height/2,vx:0,vy:-20,gr:0,t:0.6,c:'#fff6c0',z:2})}
function hbT(k){return B.herb&&B.herb.list.find(t=>t.key===k)}
function hbL(k,p){p=p||S;return (p&&p.herb&&p.herb.lv&&p.herb.lv[k])||0}
function hbV(k,p){const t=hbT(k);return t?t.per*hbL(k,p):0}
function hbCost(t){return Math.round(t.cost*Math.pow(B.herb.costG,hbL(t.key)))}
function hbTime(t){return Math.round(t.min*60*Math.pow(B.herb.timeG,hbL(t.key)))}
function hbOk(){return B.herb&&(S.best||0)>=B.herb.from}
function fmtT(s){s=Math.max(0,Math.ceil(s));return s>=3600?Math.floor(s/3600)+'h'+String(Math.floor(s%3600/60)).padStart(2,'0'):s>=60?Math.floor(s/60)+'min'+String(s%60).padStart(2,'0'):s+' s'}
function hbLeft(){const c=S.herb&&S.herb.cur;return c?(c.end-Date.now())/1000:0}
function hbRush(){return Math.ceil(B.herb.rush*costM()*Math.max(1,hbLeft()/60))}
function hbDone(){const c=S.herb.cur,t=hbT(c.k);S.herb.cur=null;if(!t)return;S.herb.lv[t.key]=hbL(t.key)+1;if(t.key==='ecorce'&&!S.over){const a=Math.round(S.maxhp*t.per/(1+t.per*(hbL('ecorce')-1)));S.maxhp+=a;S.hp+=a}toast('Herbier : '+t.name+' niveau '+hbL(t.key)+' !');sfx('up');save()}
function hbCheck(){if(S.herb&&S.herb.cur&&Date.now()>=S.herb.cur.end)hbDone()}
function snOk(){return B.sanct&&(S.best||0)>=B.sanct.from}
function snL(k,p){p=p||S;return (p&&p.sanct&&p.sanct[k])||0}
function snV(k,p){const t=B.sanct&&B.sanct.list.find(q=>q.key===k);return t?t.per*snL(k,p):0}
function snCost(t){return Math.round(t.base*Math.pow(t.growth,snL(t.key)))}
function snRects(){return B.sanct.list.map((t,i)=>({t,x:14,y:84+i*64,w:332,h:58}))}
function drawSanct(){pbg('#1a1410');g.textAlign='center';g.font='20px Pix,monospace';pbanner('Sanctuaire',180,34);g.font='11px Pix,monospace';g.fillStyle='#e8d8b0';g.fillText('Batiments permanents, payes avec la seve de la partie',180,52);g.fillStyle='#9fe8a8';g.fillText('Seve : '+fmtI(S.sap),180,70);g.textAlign='left';
 snRects().forEach(r=>{const t=r.t,L=snL(t.key),mx=L>=t.max,c=snCost(t),ok=!mx&&S.sap>=c;pbtn(r.x,r.y,r.w,r.h,ok?'#4a3a20':'#2a2218');g.fillStyle='#fff';g.font='12px Pix,monospace';g.fillText(t.name+'  niv. '+L+'/'+t.max,r.x+8,r.y+16);g.fillStyle='#e8d8b0';g.font='11px Pix,monospace';g.fillText(t.desc.replace('#',Math.round(t.per*100*L))+(mx?'':'   (+'+Math.round(t.per*100)+' par niveau)'),r.x+8,r.y+32);g.fillStyle=mx?'#9fe8a8':ok?'#f2d649':'#888';g.fillText(mx?'Maximum':fmtI(c)+' seve',r.x+8,r.y+50)});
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
function hbRects(){return B.herb.list.map((t,i)=>({t,x:14,y:84+i*64,w:332,h:58}))}
function drawHerb(){pbg('#0f1a12');g.textAlign='center';g.fillStyle='#b8f080';g.font='20px Pix,monospace';pbanner('Herbier',180,34);g.font='11px Pix,monospace';g.fillStyle='#cfd8c0';g.fillText('Recherches permanentes, continuent hors-ligne',180,52);g.fillStyle='#f2d649';g.fillText('Graines : '+fmtI(S.seeds),180,70);g.textAlign='left';
 const c=S.herb.cur;hbRects().forEach(r=>{const t=r.t,L=hbL(t.key),mx=L>=t.max,run=c&&c.k===t.key,cost=hbCost(t),ok=!c&&!mx&&S.seeds>=cost;g.fillStyle=run?'#2a4a26':ok?'#25351f':'#1c221a';pbtn(r.x,r.y,r.w,r.h);g.strokeStyle=run?'#b8f080':ok?'#6a8a50':'#333';0;
  g.fillStyle='#fff';g.font='12px Pix,monospace';g.fillText(t.name+'  '+L+'/'+t.max,r.x+8,r.y+16);g.fillStyle='#cfd8c0';g.font='11px Pix,monospace';g.fillText(t.desc.replace('#',Math.round(t.per*100*Math.min(L+1,t.max))+''),r.x+8,r.y+32);
  if(run){const T0=hbTime(t),f=1-hbLeft()/T0;g.fillStyle='#3a2a20';g.fillRect(r.x+8,r.y+40,220,8);g.fillStyle='#8cc76a';g.fillRect(r.x+8,r.y+40,220*Math.max(0,Math.min(1,f)),8);g.fillStyle='#fff';g.fillText(fmtT(hbLeft()),r.x+236,r.y+48)}
  else if(!mx){g.fillStyle=ok?'#f2d649':'#888';g.fillText(fmtI(cost)+' graines  -  '+fmtT(hbTime(t)),r.x+8,r.y+50)}else{g.fillStyle='#b8f080';g.fillText('Maximum',r.x+8,r.y+50)}});
 g.textAlign='center';if(c&&!S.over){const k=hbRush(),ok=S.sap>=k;g.fillStyle=ok?'#6a4a20':'#333';g.fillRect(40,476,280,30);g.fillStyle=ok?'#ffe680':'#999';g.font='12px Pix,monospace';g.fillText('Finir avec la seve : '+fmtI(k),180,496)}
 g.fillStyle='#8a8a8a';g.fillRect(90,520,180,28);g.fillStyle='#fff';g.font='13px Pix,monospace';g.fillText('Fermer',180,539);g.textAlign='left'}
function tapHerb(x,y){const c=S.herb.cur;if(c&&!S.over&&y>476&&y<506&&x>40&&x<320){const k=hbRush();if(S.sap>=k){S.sap-=k;hbDone()}else toast('Il faut '+fmtI(k)+' seve');return}
 const h=hbRects().find(q=>x>q.x&&x<q.x+q.w&&y>q.y&&y<q.y+q.h);if(!h){S.view=null;return}const t=h.t,cost=hbCost(t);
 if(c){if(c.k!==t.key)toast('Une seule recherche a la fois');return}if(hbL(t.key)>=t.max)return;if(S.seeds<cost){toast('Il faut '+fmtI(cost)+' graines');return}
 S.seeds-=cost;S.herb.cur={k:t.key,end:Date.now()+hbTime(t)*1000};sfx('place');save()}
function autoOk(){return B.auto&&((S.best||0)>=B.auto.from||S.rings>0)}
function autoTick(){if(!S.auto||!autoOk()||S.over)return;{const n=B.stages[stage()].slots,GK=Object.keys(B.guardians);for(let i=0;i<n;i++){if(S.guards.some(q=>q.slot==i))continue;const ok=GK.filter(k=>!glk(B.guardians[k])&&S.sap>=B.guardians[k].cost);if(!ok.length)break;const used=S.guards.map(q=>q.type);
 const sc=k=>synPick(i,k).filter(r=>r.a!==r.b).length*2+synPick(i,k).length+(used.includes(k)?0:3)+B.guardians[k].cost/100-(B.guardians[k].damage?0:(used.some(t=>!B.guardians[t].damage)?5:1)),k=ok.sort((a,b)=>sc(b)-sc(a))[0];S.sap-=B.guardians[k].cost;S.guards.push({slot:i,type:k,lv:1+rtL('racines'),cd:0});const p=slotPos(i);burst(p.x,p.y,'#8cc76a',8);sfx('place')}}for(let n=0;n<B.auto.buys;n++){const C=[];S.guards.forEach(u=>{if(u.lv<5||(u.evo!=null&&u.lv<(B.maxLv||5)))C.push({c:guCost(u),f:()=>{u.lv++}})});
 if(B.growth&&S.tutDone&&S.chal!=='calme')B.growth.forEach(q=>{if(grL(q.key)<q.max)C.push({c:grCost(q),f:()=>{S.gr[q.key]=grL(q.key)+1;if(q.key==='hp'){const a=S.maxhp/(1+q.per*(grL('hp')-1))*q.per;S.maxhp+=a;S.hp+=a}}})});
 const o=C.sort((a,b)=>a.c-b.c)[0];if(!o||S.sap<o.c)break;S.sap-=o.c;o.f();S.stats.autoBuys=(S.stats.autoBuys||0)+1}
 if(fL('auto_evo')&&B.evolution&&S.best>=B.evolution.minBest){const e=S.guards.find(u=>u.lv>=5&&u.evo==null);if(e&&S.sap>=evoCost()){S.sap-=evoCost();e.evo=Math.random()<.5?0:1;S.evoSeen[e.type+'_'+e.evo]=1}}
 if(fL('auto_off')&&B.offering&&S.guards.length&&S.guards.every(u=>u.lv>=5)&&S.sap>=offCost()*2){S.sap-=offCost();S.off=(S.off||0)+1;S.seeds+=offGain()}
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
function runSeeds(){const s=seedGainN(S.wave);if(!S.pStart)return s;const sk=seedGainN(S.pStart),pl=Math.max(0,s-sk);const played=S.wave-S.pStart;return Math.floor(pl+(played>=B.portal.minPlay?Math.min(sk*B.portal.seedKeep,pl*(B.portal.keepCap||1)):0))}
function rebirth(){endRun();S=fresh(S);if(S.portal&&portalOk()&&!S.chal){const W=portalW(),v=portalSap(W);S.wave=W-1;S.pStart=W;S.sap+=v;S.total+=v;S.timer=B.portal.delay;S.texts.push({x:180,y:0,t:3,s:'Portail : vague '+W});toast('Portail : depart vague '+W+' avec '+fmtI(v)+' seve')}}
function xpOk(){return B.expeditions&&(S.best||0)>=B.expeditions.from}
function xpT(k){return B.expeditions.list.find(q=>q.key===k)}
function trT(){return B.expeditions.troop}function trL(){return (S.troop&&S.troop.lv)||0}function trNeed(){const T=trT();return Math.round(T.base*Math.pow(T.growth,trL()))}
function trS(){const T=trT();return T?Math.max(T.speedMin,1-T.speed*trL()):1}function trCh(t){const T=trT();return (t.charm||0)+(T?T.charm*trL():0)}
function xpSeeds(t){return Math.max(1,Math.round(seedGainN(Math.max(S.best||0,10))*t.seeds*(1+(trT()?trT().seeds*trL():0))))}
function xpLeft(){return S.xp?Math.max(0,(S.xp.end-Date.now())/1000):0}
function xpDone(){const c=S.xp,t=c&&xpT(c.k);S.xp=null;if(!t)return;const n=c.n||xpSeeds(t);S.seeds+=n;S.stats.xps=(S.stats.xps||0)+1;toast('Expedition '+t.name+' : +'+n+' graines');sfx('up');if(B.charms)chDrop(trCh(t),1);{const T=trT();if(T&&trL()<T.max){S.troop=S.troop||{lv:0,xp:0};S.troop.xp+=Math.max(1,Math.round(t.min/30));while(trL()<T.max&&S.troop.xp>=trNeed()){S.troop.xp-=trNeed();S.troop.lv++;S.texts.push({x:180,y:0,t:3,s:'Troupe niveau '+S.troop.lv+' !'})}}}if(t.relic&&Math.random()<t.relic)dropRelic(180,320,1);save()}
function drawXp(){pbg('#10161c');g.textAlign='center';g.fillStyle='#bfe0ff';g.font='20px Pix,monospace';pbanner('Expeditions',180,34);g.font='11px Pix,monospace';g.fillStyle='#c8d4e0';g.fillText('Tes gardiens explorent la foret, meme hors du jeu.',180,58);{const T=trT(),L=trL();g.fillStyle='#f2d649';g.fillText(T?'Troupe niv. '+L+(L<T.max?' ('+((S.troop&&S.troop.xp)||0)+'/'+trNeed()+')':' (max)')+' : +'+Math.round(T.seeds*L*100)+'% graines, -'+Math.round((1-trS())*100)+'% duree':'Une expedition a la fois.',180,74)}
 const c=S.xp;B.expeditions.list.forEach((t,i)=>{const y=90+i*112,on=c&&c.k===t.key;ppanel(20,y,320,100,on?'#24384a':'#1a2230');g.textAlign='left';g.fillStyle='#f2d649';g.font='15px Pix,monospace';g.fillText(t.name,34,y+24);g.textAlign='right';g.fillStyle='#bfe0ff';g.font='12px Pix,monospace';g.fillText(fmtT(t.min*60*trS()),326,y+24);g.textAlign='left';g.fillStyle='#ddd';g.font='11px Pix,monospace';g.fillText(t.desc,34,y+42);
  g.fillStyle='#9fe8a8';g.fillText('+'+xpSeeds(t)+' graines'+(t.charm?'   charme '+Math.round(trCh(t)*100)+'%':'')+(t.relic?'   relique '+Math.round(t.relic*100)+'%':''),34,y+60);
  if(on){const L=xpLeft(),f=1-L/(c.dur||t.min*60);g.fillStyle='#0c1218';g.fillRect(34,y+70,292,18);g.fillStyle=L<=0?'#4f8a32':'#4a80b8';g.fillRect(34,y+70,292*Math.min(1,f),18);g.fillStyle='#fff';g.textAlign='center';g.font='12px Pix,monospace';g.fillText(L<=0?'Touche pour recolter !':'En route... '+fmtT(L),180,y+84);g.textAlign='left'}
  else if(!c){g.fillStyle='#3a6a8a';pbtn(110,y+68,140,24);g.fillStyle='#fff';g.textAlign='center';g.font='12px Pix,monospace';g.fillText('Partir',180,y+85);g.textAlign='left'}});
 g.textAlign='center';g.fillStyle='#8a8a7a';g.font='12px Pix,monospace';g.fillText('Touche ailleurs pour revenir',180,H-16);g.textAlign='left'}
function tapXp(x,y){const i=Math.floor((y-90)/112),t=B.expeditions.list[i];if(t&&y>90&&y<90+i*112+100){const c=S.xp;if(c&&c.k===t.key){if(xpLeft()<=0)xpDone();return}if(!c){S.xp={k:t.key,end:Date.now()+t.min*60000*trS(),dur:t.min*60*trS(),n:xpSeeds(t)};sfx('place');toast('Expedition lancee : '+t.name);save()}else toast('Une expedition est deja en cours');return}S.view=null}
function chOk(){return B.charms&&(Object.keys(S.charms||{}).length>0||(S.best||0)>=B.charms.from)}
function chLv(k){return (S.charms&&S.charms[k])||0}
function chV(type,stat){if(!B.charms||!S.chEq)return 0;let v=0;for(const k in S.chEq){if(S.chEq[k]!==type)continue;const C=B.charms.list.find(q=>q.key===k);if(C&&C.stat===stat&&chLv(k))v+=C.per*(1+B.charms.lvAdd*(chLv(k)-1))}return v}
function chDrop(p,force){if(!p||(!force&&S.wave<B.charms.from)||Math.random()>p)return;const C=B.charms.list[Math.floor(Math.random()*B.charms.list.length)];if(chLv(C.key)>=B.charms.max){const gs=B.charms.dupSeeds;S.seeds+=gs;S.texts.push({x:180,y:0,t:2,s:C.name+' au max : +'+gs+' graines'});return}S.charms[C.key]=chLv(C.key)+1;S.stats.charms=(S.stats.charms||0)+1;toast('Charme trouve : '+C.name+(chLv(C.key)>1?' (niv '+chLv(C.key)+')':'')+' - menu Charmes');S.texts.push({x:180,y:0,t:2.5,s:'CHARME : '+C.name.toUpperCase()});sfx('bossKill')}
function chRects(){const o=[],GK=Object.keys(B.guardians);B.charms.list.forEach((C,i)=>{const y=80+i*62;o.push({C,y});GK.forEach((k,j)=>o.push({C,k,x:14+j*37,y:y+20,w:34,h:36}))});return o}
function drawCharm(){pbg('#160f1a');g.textAlign='center';g.fillStyle='#ffb0e0';g.font='20px Pix,monospace';pbanner('Charmes',180,34);g.font='11px Pix,monospace';g.fillStyle='#d8c8e0';g.fillText('Trouves sur les boss et vagues d elite.',180,52);g.fillText('Touche un gardien pour lui donner le charme.',180,67);g.textAlign='left';
 chRects().forEach(r=>{const C=r.C,L=chLv(C.key);if(!r.k){g.fillStyle=L?'#2a1e30':'#1a161c';g.fillRect(10,r.y,340,58);g.fillStyle=C.color;g.fillRect(16,r.y+5,8,8);g.fillStyle=L?'#fff':'#777';g.font='12px Pix,monospace';g.fillText(C.name+(L?" "+L+"/"+B.charms.max:''),28,r.y+14);g.textAlign='right';g.font='11px Pix,monospace';g.fillStyle=L?'#d8c8e0':'#666';g.fillText(C.desc.replace('#',Math.round(C.per*100*(1+B.charms.lvAdd*(Math.max(1,L)-1)))),344,r.y+14);g.textAlign='left';return}
  const on=S.chEq[C.key]===r.k;g.fillStyle=on?C.color:'#2b2430';pbtn(r.x,r.y,r.w,r.h);if(!L)g.globalAlpha=0.3;fitImg(SPR[r.k],r.x+r.w/2,r.y+r.h/2,32,32);g.globalAlpha=1});
 g.fillStyle='#8a8a8a';pbtn(90,604,180,26);g.fillStyle='#fff';g.font='13px Pix,monospace';g.textAlign='center';g.fillText('Fermer',180,622);g.textAlign='left'}
function tapCharm(x,y){const h=chRects().find(q=>q.k&&x>q.x&&x<q.x+q.w&&y>q.y&&y<q.y+q.h);if(!h){if(y>600||y<80)S.view=null;return}const C=h.C;if(!chLv(C.key)){toast('Pas encore trouve');return}S.chEq[C.key]=S.chEq[C.key]===h.k?undefined:h.k;if(!S.chEq[C.key])delete S.chEq[C.key];sfx('place');save()}
const ROLE={archer:'Tir simple, bonne portee',luciole:'Boule de feu : degats de zone + ralentit',ronce:'Piege : frappe tout autour d elle (pas les volants)',abeille:'Tir tres rapide, petits degats',chouette:'Tireur d elite : lent, enorme portee',fee:'Soutien : augmente les degats de TOUS',givre:'Zone glacee : gros ralentissement',herisson:'Pique plusieurs cibles, peut etourdir',morille:'Empoisonne : degats continus, % des PV max'};
function wrapT2(t,n){const w=t.split(' '),o=[];let l='';w.forEach(x=>{if((l+' '+x).trim().length>n){o.push(l.trim());l=x}else l+=' '+x});if(l.trim())o.push(l.trim());return o}
function drawGard(){const GK=Object.keys(B.guardians),k=S.gSel&&B.guardians[S.gSel]?S.gSel:GK[0],G=B.guardians[k];pbg('#0c1412');g.textAlign='center';g.fillStyle='#bfe8c8';g.font='18px Pix,monospace';pbanner('Fiches des gardiens',180,28);g.textAlign='left';
 GK.forEach((q,i)=>{const x=14+i*37,on=q===k;g.fillStyle=on?'#3a6a4a':'#1e2a26';g.fillRect(x,40,34,38);if(on){g.strokeStyle='#f2d649';g.strokeRect(x,40,34,38)}fitImg(SPR[q],x+17,59,30,32)});
 let y=100;const L=(t,c,f)=>{g.fillStyle=c||'#ddd';g.font=f||'11px Pix,monospace';wrapT2(t,48).forEach(l=>{g.fillText(l,14,y);y+=14})},H2=t=>{y+=6;g.fillStyle='#e8c8a0';g.font='12px Pix,monospace';g.fillText(t,14,y);y+=16};
 g.fillStyle='#fff';g.font='16px Pix,monospace';g.fillText(G.label,14,y);y+=18;L(ROLE[k]||G.desc||'','#bfe8c8');
 L('Deblocage : '+(G.rings?G.rings+' Anneau':G.unlock?'arbre '+B.stages[G.unlock].name:'des le debut')+'   Pose : '+G.cost+' seve','#aaa');
 H2('Statistiques (niveau 1)');
 if(G.support)L('Aura : +'+Math.round(G.support*100)+'% degats a tous les gardiens');else{L('Degats : '+G.damage+' par tir   Cadence : '+(1/G.rate).toFixed(1)+' tirs/s');L('Portee : '+G.range+(G.aoe?'   Zone : '+G.aoe:'')+(G.slow?'   Ralenti : -'+Math.round((1-G.slow)*100)+'% vitesse':''));if(G.multi)L('Cibles : '+G.multi+(G.stun?'   Etourdit : '+Math.round(G.stun*100)+'% des coups':''));if(G.poison)L('Poison '+G.pdur+' s : '+Math.round(G.poison*100)+'% des degats/s + '+(G.pmax*100).toFixed(1)+'% PV max/s (boss x0.4, max = degats du tir)')}
 L('Chaque niveau : +50% '+(G.support?'d aura (et de soin si evoluee)':'de degats')+'. Niv. 5 : evolution (record '+B.evolution.minBest+'), puis niveaux 6 a '+(B.maxLv||5)+'.','#aaa');
 const u=S.guards.find(q=>q.type===k);if(u&&!G.support){const d=gEff(u).damage*(1+0.5*(u.lv-1))*dmgM()*auraM()*synD(u)*(1+chV(k,'dmg'));L('En jeu (niv '+u.lv+') : '+fmtN(d)+' degats par tir','#f2d649')}else if(u)L('En jeu (niv '+u.lv+') : aura +'+Math.round(gEff(u).support*(1+0.5*(u.lv-1))*100)+'%'+(gEff(u).heal?', soin '+gEff(u).heal.toFixed(1)+' PV/s':''),'#f2d649');
 H2('Evolutions (choix au niveau 5)');B.evolution.paths[k].forEach(P=>L(P.name+' : '+P.desc));
 H2('Synergies (socles voisins)');const SY=(B.synergies||[]).filter(r=>r.a===k||r.b===k);if(!SY.length)L('aucune','#888');SY.forEach(r=>{const o=r.a===k?r.b:r.a;L((o===k?'avec une autre '+G.label:'avec '+B.guardians[o].label)+' : '+r.name+', '+r.txt,r.color)});
 const ck=B.charms&&Object.keys(S.chEq||{}).find(c=>S.chEq[c]===k);if(B.charms){H2('Charme');L(ck?B.charms.list.find(q=>q.key===ck).name+' (niv '+chLv(ck)+')':'aucun (menu Graines > Charmes)',ck?'#ffb0e0':'#888')}
 g.fillStyle='#8a8a8a';pbtn(90,606,180,26);g.fillStyle='#fff';g.font='13px Pix,monospace';g.textAlign='center';g.fillText('Retour',180,624);g.textAlign='left'}
function tapGard(x,y){const GK=Object.keys(B.guardians);if(y>38&&y<80){const i=Math.floor((x-14)/37);if(i>=0&&i<GK.length){S.gSel=GK[i];return}}if(y>600)S.view='col'}
function shade(c,f){if(typeof c!=='string'||c[0]!=='#'||c.length!==7)return f>1?'#4a4050':'#151018';const v=parseInt(c.slice(1),16),m=x=>Math.max(0,Math.min(255,Math.round(f>1?x+(255-x)*(f-1):x*f)));return '#'+((1<<24)+(m(v>>16&255)<<16)+(m(v>>8&255)<<8)+m(v&255)).toString(16).slice(1)}
function pbtn(x,y,w,h,c){c=c||g.fillStyle;if(typeof c!=='string'||c[0]!=='#'||c.length!==7)c='#2a2230';x=Math.round(x);y=Math.round(y);w=Math.round(w);h=Math.round(h);
 g.fillStyle='rgba(10,6,14,.45)';g.fillRect(x+2,y+h,w-2,2);g.fillStyle='#2b1d2a';g.fillRect(x+1,y,w-2,h);g.fillRect(x,y+1,w,h-2);
 g.fillStyle=shade(c,0.6);g.fillRect(x+1,y+1,w-2,h-2);g.fillStyle=shade(c,1.3);g.fillRect(x+1,y+1,w-2,h-4);g.fillStyle=c;g.fillRect(x+2,y+2,w-4,h-5);
 g.fillStyle=shade(c,1.12);g.fillRect(x+2,y+2,w-4,Math.max(1,Math.floor((h-5)/3)));g.fillStyle=c}
const PBG={};function pbg(c){if(!PBG[c]){const k=document.createElement('canvas');k.width=W*RES;k.height=H*RES;const x=k.getContext('2d');x.scale(RES,RES);x.fillStyle=c;x.fillRect(0,0,W,H);
 let sd=7;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;x.fillStyle=shade(c,1.6);x.globalAlpha=0.18;for(let i=0;i<90;i++){const px=Math.floor(rnd()*178)*2,py=Math.floor(rnd()*318)*2;x.fillRect(px,py,2,2);if(rnd()<.5){x.fillRect(px+2,py-2,2,2);x.fillRect(px-2,py+2,2,2)}}
 x.globalAlpha=1;for(let i=0;i<6;i++){x.fillStyle='rgba(0,0,0,'+(0.07*(6-i)/6).toFixed(3)+')';x.fillRect(0,i*4,W,4);x.fillRect(0,H-i*4-4,W,4);x.fillRect(i*4,0,4,H);x.fillRect(W-i*4-4,0,4,H)}
 x.fillStyle='#2b1d2a';x.fillRect(0,0,W,4);x.fillRect(0,H-4,W,4);x.fillRect(0,0,4,H);x.fillRect(W-4,0,4,H);x.fillStyle='#6a4a2a';x.fillRect(4,4,W-8,2);x.fillRect(4,H-6,W-8,2);x.fillRect(4,4,2,H-8);x.fillRect(W-6,4,2,H-8);
 [[6,6],[W-14,6],[6,H-14],[W-14,H-14]].forEach(([a,b])=>{x.fillStyle='#2b1d2a';x.fillRect(a,b,8,8);x.fillStyle='#8cc76a';x.fillRect(a+2,b+2,4,4);x.fillStyle='#5a8a3a';x.fillRect(a+4,b+4,2,2)});PBG[c]=k}
 g.drawImage(PBG[c],0,0,W,H)}
function pbanner(t,cx,y,col){col=col||'#7a4a2a';const TA=g.textAlign;g.font='18px Pix,monospace';const w=Math.round(g.measureText(t).width)+28,x=Math.round(cx-w/2),top=y-17,h=24;
 const tail=(tx,dir)=>{g.fillStyle='#2b1d2a';g.fillRect(tx,top+6,14,h);g.fillStyle=shade(col,0.6);g.fillRect(tx+1,top+7,12,h-2);g.fillStyle='#15121c';if(dir<0)g.fillRect(tx,top+6+h/2-3,4,6);else g.fillRect(tx+10,top+6+h/2-3,4,6)};
 tail(x-10,-1);tail(x+w-4,1);pbtn(x,top,w,h,col);g.fillStyle='#fff6d8';g.textAlign='center';g.fillText(t,cx,y+2);g.textAlign=TA}
function ppanel(x,y,w,h,c){x=Math.round(x);y=Math.round(y);g.fillStyle='rgba(10,6,14,.5)';g.fillRect(x+3,y+h,w-3,3);g.fillStyle='#2b1d2a';g.fillRect(x+1,y,w-2,h);g.fillRect(x,y+1,w,h-2);g.fillStyle='#6a4a2a';g.fillRect(x+1,y+1,w-2,h-2);g.fillStyle='#8a6a3a';g.fillRect(x+1,y+1,w-2,1);g.fillStyle='#2b1d2a';g.fillRect(x+3,y+3,w-6,h-6);g.fillStyle=c||'#221a2e';g.fillRect(x+4,y+4,w-8,h-8)}
const CODEX=[
 ['Les bases',"Pose des gardiens sur les dalles autour de l'arbre (seve). Touche un gardien pour l'ameliorer. Chaque monstre tue donne de la seve. Si l'arbre tombe, tu renais avec des graines. La seve gagnee fait grandir l'arbre : plus de dalles et de nouveaux gardiens."],
 ['Graines',"Gagnees a chaque renaissance (plus tu vas loin, plus tu en as), sur les boss, les succes et les quetes. Elles achetent des ameliorations permanentes dans le menu Graines."],
 ['Croissance',"Touche l'arbre en jeu : degats, cadence, PV et portee pour la partie en cours. Ca repart a 0 a la renaissance. C'est la ou depenser ta seve en trop."],
 ['Offrande',"Dans le panneau Croissance : transforme beaucoup de seve en graines. Le prix double a chaque offrande dans la partie."],
 ['Colere de la foret',"Bouton en bas a gauche (vague 5+) : blesse tous les monstres (25 % de leurs PV, 5 % pour les boss) et les ralentit. Recharge 45 s."],
 ['Evolution',"Au niveau 5, un gardien peut evoluer (record vague 30) : 2 choix differents. Ensuite il monte jusqu'au niveau 25. Detail dans Collection > Gardiens."],
 ['Synergies',"Deux gardiens poses sur des dalles VOISINES (cote a cote sur l'anneau) peuvent se renforcer. Un + vert dans le choix du gardien te le signale. Liste dans les fiches des gardiens."],
 ['Anneaux',"Des la vague 25 : Transcender remet graines et ameliorations a 0 mais donne des Anneaux (x degats et seve pour toujours) et des talents d'Anneaux permanents."],
 ['Herbier',"Recherches permanentes payees en graines (record 10). Elles avancent en temps reel, meme hors du jeu. Tu peux finir la recherche en cours avec de la seve."],
 ['Charmes',"Trouves rarement sur les boss et les vagues d'elite. Donne chaque charme a un type de gardien (menu Graines > Charmes). Un doublon le fait monter de niveau."],
 ['Dores et elites',"Un monstre DORE court vite : tue-le pour des graines et beaucoup de seve. Une vague d'ELITE a des monstres plus solides mais rapporte plus, et des graines si tu la vaincs."],
 ['Portail',"Des le record vague 40 : renais a la moitie de ta meilleure vague des 5 dernieres parties, avec la seve des vagues sautees. Les graines comptent surtout les vagues jouees, et il faut jouer 15 vagues apres le portail pour pouvoir transcender."],
 ['Mode Auto',"Record 25 ou 1 Anneau : menu Graines > Options > Mode Auto. Pose tout seul les gardiens sur les dalles vides (en cherchant les synergies), achete les ameliorations les moins cheres et lance la Colere."],
 ['Epreuves',"Record vague 40 : menu Graines > Progression > Epreuves. Choisis une epreuve (sans Ronce, 3 gardiens, un seul type, arbre fragile, sans Colere ni Croissance) : elle s'applique a ta prochaine partie, sans portail. Atteindre les vagues 20, 40, 60, 80, 100 et 125 donne des bonus pour toujours."],
 ['Forets',"Record vague 100 : planter une nouvelle foret remet a 0 anneaux, talents d'anneaux, graines et Sanctuaire, contre des Graines d'or. Elles achetent des talents de foret permanents : attaque, economie et automatisation (Auto fait evoluer, offre, construit)."],
 ['Sanctuaire',"Record vague 50 : menu Graines > Progression > Sanctuaire. Des batiments payes avec la seve de la partie en cours, qui restent pour toujours (degats, seve, graines, PV, hors-ligne). Le bon endroit pour depenser une grosse reserve de seve."],
 ['Hors-ligne',"Quand tu reviens, l'arbre a recolte de la seve pendant ton absence (limite de temps, augmentee par les talents et l'Herbier)."],
 ['Meteo',"Des la vague 10, une vague sur 5 environ a une meteo (jamais les boss) : Pluie fine (monstres lents), Vent du nord (cadence +20%), Lune rousse (monstres rapides mais +60% seve), Brume (portee -15%, +30% seve). Rare : Pluie d'etoiles (3x plus de monstres dores). Son nom s'affiche en haut a droite. Parfois, une MIGRATION de cerfs de lumiere traverse l'ecran : touche-les pour des graines et de la seve !"],
 ['Expeditions',"Chaque expedition finie fait monter la troupe (plus de graines et de charmes, trajets plus courts). Record vague 30 : menu Graines > Expeditions. Envoie tes gardiens explorer (30 min, 2 h ou 8 h, en temps reel, meme jeu ferme). Au retour : graines, et parfois un charme ou une relique. Une seule a la fois : lance la longue avant de dormir !"]];
function cdxRects(){return CODEX.map((c,i)=>({i,x:20+(i%2)*164,y:84+Math.floor(i/2)*44,w:156,h:36}))}
function drawCodex(){pbg('#141a12');pbanner('Aide',180,36);g.textAlign='center';g.font='11px Pix,monospace';g.fillStyle='#cfd8c0';g.fillText('Touche un sujet',180,62);g.textAlign='left';
 if(S.cdx==null){cdxRects().forEach(r=>{pbtn(r.x,r.y,r.w,r.h,'#3a4a2a');g.fillStyle='#fff';g.font='11px Pix,monospace';g.textAlign='center';g.fillText(CODEX[r.i][0],r.x+r.w/2,r.y+22);g.textAlign='left'})}
 else{const c=CODEX[S.cdx],L=wrapT(c[1],44);ppanel(14,80,332,60+L.length*16,'#1e2618');g.fillStyle='#f2d649';g.font='14px Pix,monospace';g.fillText(c[0],28,106);g.fillStyle='#fff';g.font='12px Pix,monospace';L.forEach((l,i)=>g.fillText(l,28,130+i*16))}
 pbtn(90,600,180,28,'#6a6a6a');g.fillStyle='#fff';g.font='13px Pix,monospace';g.textAlign='center';g.fillText(S.cdx==null?'Retour':'Sujets',180,619);g.textAlign='left'}
function tapCodex(x,y){if(y>596&&x>86&&x<274){if(S.cdx==null)S.view=null;else S.cdx=null;return}if(S.cdx==null){const h=cdxRects().find(q=>x>q.x&&x<q.x+q.w&&y>q.y&&y<q.y+q.h);if(h)S.cdx=h.i}}
function drawRecords(){const st=S.stats,fm=t=>t>=3600?Math.floor(t/3600)+' h '+String(Math.floor(t%3600/60)).padStart(2,'0'):Math.floor(t/60)+' min';
 ppanel(14,88,332,118,'#1a1a26');g.font='12px Pix,monospace';const L=[['Meilleure vague',S.best||0],['Monstres tues',fmtI(st.kills)],['Boss vaincus',st.bosses],['Renaissances',st.rebirths],['Transcendances',st.transc||0],['Temps de jeu',fm(st.time)]];
 L.forEach(([a,b],i)=>{g.fillStyle='#cfd8e8';g.fillText(a,28,110+i*16);g.textAlign='right';g.fillStyle='#f2d649';g.fillText(String(b),332,110+i*16);g.textAlign='left'});
 ppanel(14,216,332,40+B.biomes.length*30,'#1a1a26');g.fillStyle='#e8c8a0';g.font='12px Pix,monospace';g.fillText('Monde',28,238);g.textAlign='right';g.fillText('Record',236,238);g.fillText('Plus rapide',332,238);g.textAlign='left';
 B.biomes.forEach((b,i)=>{const y=264+i*30,r=(S.wRec||{})[i],t=(S.wTime||{})[i];g.fillStyle=r?'#2a3a2a':'#222';g.fillRect(22,y-16,316,24);g.fillStyle=r?'#fff':'#666';g.font='12px Pix,monospace';g.fillText(r?b.name:'???',30,y);g.textAlign='right';g.fillStyle=r?'#f2d649':'#666';g.fillText(r?'vague '+r:'-',236,y);g.fillStyle=r?'#8cc76a':'#666';g.fillText(i===0?'-':t?fm(t):'-',332,y);g.textAlign='left'});
 g.fillStyle='#8a8a7a';g.font='10px Pix,monospace';g.fillText('Plus rapide : partie sans portail',20,290+B.biomes.length*30);
 g.textAlign='center';g.fillStyle='#8a8a7a';g.font='12px Pix,monospace';g.fillText('Touche pour revenir',180,H-12);g.textAlign='left'}
function sanitize(){const num=(o,k,d)=>{if(typeof o[k]!=='number'||!isFinite(o[k]))o[k]=d};
 num(S,'sap',20);num(S,'total',0);num(S,'wave',0);num(S,'seeds',0);num(S,'timer',3);num(S,'hp',100);num(S,'maxhp',Math.max(100,S.hp));num(S,'best',S.wave||0);
 if(S.up&&typeof S.up==='object')B.seedUpgrades.forEach(u=>num(S.up,u.key,0));num(S,'rings',0);if(!S.gr||typeof S.gr!=='object')S.gr={};if(!S.herb||typeof S.herb!=='object')S.herb={lv:{},cur:null};if(!S.herb.lv||typeof S.herb.lv!=='object')S.herb.lv={};if(S.herb.cur&&!(S.herb.cur.end>0))S.herb.cur=null;num(S,'miles',0);num(S,'auto',0);num(S,'portal',0);num(S,'pStart',0);if(!Array.isArray(S.recent))S.recent=[];S.recent=S.recent.filter(v=>typeof v==='number'&&isFinite(v));if(!S.fix79){S.fix79=1;const cap=B.portal&&B.portal.repairCap;if(cap&&S.best>cap){S.best=cap;if(B.milestones)S.miles=Math.min(S.miles||0,Math.floor(cap/B.milestones.every));S.recent=[];REPAIRED=1}}if(!S.charms||typeof S.charms!=='object')S.charms={};if(!S.chEq||typeof S.chEq!=='object')S.chEq={};if(B.milestones&&S.miles===0&&S.best>=B.milestones.every)S.miles=Math.floor(S.best/B.milestones.every);if(!S.tips||typeof S.tips!=='object')S.tips={};if(!S.run||typeof S.run!=='object'||typeof S.run.dmg!=='object')S.run={dmg:{},k:0,b:0,t:0};if(!S.seen||typeof S.seen!=='object'){S.seen={};Object.entries(B.monsters).forEach(([k,m])=>{if(!m.boss&&m.from<=(S.best||0))S.seen[k]=0})}if(!S.evoSeen||typeof S.evoSeen!=='object')S.evoSeen={};(S.guards||[]).forEach(u=>{if(u&&(u.evo===0||u.evo===1))S.evoSeen[u.type+'_'+u.evo]=1});if(!S.rt||typeof S.rt!=='object')S.rt={};(B.ringTalents||[]).forEach(t=>{S.rt[t.key]=Math.max(0,Math.min(t.max,S.rt[t.key]|0))});
 if(S.stats&&typeof S.stats==='object')['kills','bosses','time','rebirths','maxStage','transc'].forEach(k=>num(S.stats,k,0));
 if(!Array.isArray(S.guards))S.guards=[];S.guards=S.guards.filter(u=>u&&typeof u.slot==='number'&&B.guardians[u.type||'archer']).map(u=>({slot:u.slot,type:u.type||'archer',lv:Math.max(1,Math.min(B.maxLv||5,u.lv|0||1)),cd:0,evo:(u.evo===0||u.evo===1)?u.evo:undefined}));
 if(!Array.isArray(S.mons))S.mons=[];S.mons=S.mons.filter(m=>m&&B.monsters[m.k||'ronceMonstre']&&isFinite(m.hp));S.mons.forEach(m=>{if(!m.k)m.k='ronceMonstre'});
 if(S.hp>S.maxhp)S.hp=S.maxhp}
let BKT=0,RESTORED=0,RLY=0;function save(){try{S.t=Date.now();const j=JSON.stringify(S);localStorage.setItem(SAVE,j);if(!S.over&&S.wave>0&&Date.now()-BKT>60000){localStorage.setItem(SAVE+'b',j);BKT=Date.now()}}catch(e){}}
function loadSave(k){try{const o=JSON.parse(localStorage.getItem(k));return o&&typeof o==='object'&&('sap' in o)?o:null}catch(e){return null}}
function pickType(bi){const bm=B.biomes[bi],ok=Object.entries(B.monsters).filter(([k,m])=>!m.boss&&S.wave>=m.from&&(m.minBiome||0)<=bi);const wt=([k,m])=>m.weight*((bm.weights&&bm.weights[k]!=null)?bm.weights[k]:1);
 let w=ok.reduce((a,e)=>a+wt(e),0),r=Math.random()*w;for(const e of ok){r-=wt(e);if(r<=0)return e[0]}return ok[0][0]}
function spawn(){S.wave++;S.best=Math.max(S.best||0,S.wave);if(S.rec0>=5&&S.wave===S.rec0+1){S.rec0=-1;toast('Nouveau record !');sfx('record')}dailyCheck();weeklyCheck();mileCheck();qEv('wave',S.wave);sfx('wave');const bi=biomeIdx(S.wave),bm=B.biomes[bi];
 Object.values(B.monsters).forEach(m=>{if(m.label&&m.from===S.wave)toast('Nouveau : '+m.label)});
 S.wRec=S.wRec||{};S.wRec[bi]=Math.max(S.wRec[bi]||0,S.wave);if(bi!==biomeIdx(S.wave-1)&&!S.pStart&&S.run){S.wTime=S.wTime||{};if(!S.wTime[bi]||S.run.t<S.wTime[bi])S.wTime[bi]=Math.round(S.run.t)}
 if(bi!==biomeIdx(S.wave-1)){toast('Nouveau monde : '+bm.name);sfx('world');if(bm.lore)LORE={s:bm.lore,t:6};S.texts.push({x:180,y:140,t:3,s:bm.name.toUpperCase()})}
 {const X=B.weather;S.wx=null;if(X&&S.wave>=X.from&&S.wave%10!==0&&Math.random()<X.chance){let rr=Math.random()*X.list.reduce((a,q)=>a+(q.w||1),0),w=X.list[0];for(const q of X.list){rr-=(q.w||1);if(rr<=0){w=q;break}}S.wx=w.key;S.stats.wx=(S.stats.wx||0)+1;S.texts.push({x:180,y:170,t:3,s:w.name.toUpperCase()});toast(w.name+' : '+w.desc)}}
 {const M=B.migration;if(M&&S.wave>=M.from&&S.wave%10!==0&&Math.random()<M.chance){const dir=Math.random()<.5?1:-1,y0=120+Math.random()*360;S.mig=[];for(let i=0;i<M.n;i++)S.mig.push({x:dir>0?-20-i*34:W+20+i*34,y:y0+(Math.random()-.5)*60,v:dir*(M.speed+Math.random()*10),ph:Math.random()*6});S.stats.migs=(S.stats.migs||0)+1;S.texts.push({x:180,y:200,t:3,s:'MIGRATION !'});toast('Des cerfs de lumiere passent : touche-les !');sfx('up')}}
 const X=B.special;if(X&&S.eliteW===S.wave-1&&S.wave>1){const es=X.eliteSeeds+Math.floor(S.wave/50)+hbL('elite');S.seeds+=es;S.stats.elites=(S.stats.elites||0)+1;chDrop(B.charms&&B.charms.elite);S.texts.push({x:180,y:0,t:2,s:'Elite vaincue ! +'+es+' graines'});sfx('bossKill')}S.eliteW=0;
 const EL=X&&S.wave>=X.eliteFrom&&S.wave%B.bossEvery!=0&&Math.random()<X.eliteP;if(EL){S.eliteW=S.wave;S.texts.push({x:180,y:0,t:2.5,s:"VAGUE D'ELITE"});SHAKE=0.3}
 const n=Math.min(B.maxPerWave,B.perWave+S.wave),cnt0=S.wave%B.bossEvery==0?Math.ceil(n/2):n,cnt=EL?Math.ceil(cnt0*X.eliteCount):cnt0;
 for(let i=0;i<cnt;i++){const a=Math.random()*6.283,d=260+Math.random()*60,k=pickType(bi),t=B.monsters[k];
  const hp=B.monsterBaseHp*Math.pow(B.monsterHpGrowth,S.wave)*Math.pow(B.lateHpGrowth||1,Math.max(0,S.wave-(B.lateFrom||0)))*t.hp*(bm.hpMul||1)*dmod('hpMul');
  const X=B.special,gd=X&&!t.boss&&S.wave>=X.goldFrom&&Math.random()<X.goldP*(1+hbV('or'))*wxV('gold'),el=EL&&!t.boss,hp2=hp*(el?X.eliteHp:1);
  S.mons.push({k,x:CX+Math.cos(a)*d,y:CY+Math.sin(a)*d*0.9,hp:hp2,max:hp2,slow:0,sm:(bm.speedMul||1)*dmod('speedMul')*(gd?X.goldSpeed:1),gold:gd?1:0,el:el?1:0})}
 if(S.wave%B.bossEvery==0){const bk=(B.monsters[bm.boss]&&bm.boss)||'boss',t=B.monsters[bk],hp=B.monsterBaseHp*Math.pow(B.monsterHpGrowth,S.wave)*t.hp*(bm.hpMul||1);S.mons.push({k:bk,x:CX,y:CY-330,hp,max:hp,slow:0,sm:bm.speedMul||1});S.texts.push({x:180,y:120,t:2.5,s:'BOSS : '+(t.label||'')});sfx(bk);{const R=S.run||(S._bs=S._bs||{});R.bs=R.bs||{};S.bi={k:bk,t:0,T:R.bs[bk]?1.3:2.6};R.bs[bk]=1}}}
// Entree de boss : bandes noires, portrait geant, nom ; toucher pour passer
function drawBI(){const b=S.bi;if(!b||S.menu||S.title||S.over)return;const t=b.t,T=b.T,inA=Math.min(1,t/0.35),out=Math.min(1,(T-t)/0.3),k=Math.min(inA,out),M=B.monsters[b.k],im=SPR[b.k]||SPR.boss;
 g.fillStyle='rgba(10,4,16,'+(0.45*k).toFixed(2)+')';g.fillRect(0,0,W,H);g.fillStyle='#000';const bh=Math.round(70*k);g.fillRect(0,0,W,bh);g.fillRect(0,H-bh,W,bh);
 const z=(4+0.6*Math.min(1,t/T))*k,cy=270;if(im&&z>0.2){g.globalAlpha=0.35*k;g.fillStyle='#e04040';g.beginPath();g.ellipse(CX,cy+im.height*z/2-4,im.width*z/2.2,10*k,0,0,6.283);g.fill();g.globalAlpha=k;g.drawImage(im,Math.round(CX-im.width*z/2),Math.round(cy-im.height*z/2+Math.sin(t*6)*2),Math.round(im.width*z),Math.round(im.height*z))}
 g.globalAlpha=k;g.textAlign='center';const sl=Math.round((1-inA)*60);g.font='13px Pix,monospace';g.fillStyle='#e04040';g.fillText('BOSS  -  VAGUE '+S.wave,CX-sl,cy+94);
 g.font='26px Pix,monospace';g.fillStyle='#f4ecd8';g.fillText((M.label||'Boss').toUpperCase(),CX+sl,cy+122);if(M.desc){g.font='12px Pix,monospace';g.fillStyle='#e0b070';g.fillText(M.desc,CX,cy+142)}
 g.font='10px Pix,monospace';g.fillStyle='#8a8a98';g.fillText('toucher pour passer',CX,H-bh+bh/2+4);g.globalAlpha=1;g.textAlign='left'}
// Mort des monstres en 3 temps : eclair blanc, ecrasement, eclats qui retombent
function whiteOf(k,im){if(WHT[k])return WHT[k];const c=document.createElement('canvas');c.width=im.width;c.height=im.height;const x=c.getContext('2d');x.drawImage(im,0,0);x.globalCompositeOperation='source-in';x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);return WHT[k]=c}
function drawDead(dt){for(const d of DEAD){d.t+=dt;const T=d.b?0.9:0.45,a=d.t/T,im=SPR[d.k]||SPR.boss;if(!im||a>=1)continue;const w=im.width,h=im.height,X=Math.round(d.x),Y=Math.round(d.y);
 if(a<0.2){const s=1+a;g.drawImage(whiteOf(d.k,im),Math.round(X-w*s/2),Math.round(Y-h*s/2),Math.round(w*s),Math.round(h*s))}
 else if(a<0.42){const q=(a-0.2)/0.22;g.drawImage(im,Math.round(X-w*0.65),Math.round(Y+h/2-h*(0.6-0.2*q)),Math.round(w*1.3),Math.round(h*(0.6-0.2*q)))}
 else{const q=(a-0.42)/0.58,hw=w/2,hh=h/2;g.globalAlpha=1-q;for(let i=0;i<4;i++){const sx=i&1,sy=i>>1,dx=(sx?1:-1)*(10+18*q)*q*2+d.v*6*q,dy=(sy?4:-14)*q+40*q*q;g.drawImage(im,sx*hw,sy*hh,hw,hh,Math.round(X-hw+sx*hw+dx),Math.round(Y-hh+sy*hh+dy),Math.round(hw*(1-q*0.4)),Math.round(hh*(1-q*0.4)))}g.globalAlpha=1}}
 DEAD=DEAD.filter(d=>d.t<(d.b?0.9:0.45))}
function update(dt){
 if(S.over||S.menu||S.title)return;
 if(S.bi){S.bi.t+=dt;if(S.bi.t>=S.bi.T)S.bi=null;else return}
 PART.forEach(p=>{p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=(p.gr!=null?p.gr:120)*dt;p.t-=dt});PART=PART.filter(p=>p.t>0);SHAKE=Math.max(0,SHAKE-dt);FLASH=Math.max(0,FLASH-dt*2);
 S.stats.time+=dt;if(S.wrathCd>0)S.wrathCd-=dt;{const q=grT('hp');if(q&&grL('hp')&&S.hp<S.maxhp)S.hp=Math.min(S.maxhp,S.hp+S.maxhp*q.regen*grL('hp')*dt)}if(S.run)S.run.t+=dt;if(S.mig&&S.mig.length){S.mig.forEach(c=>{c.x+=c.v*dt;c.ph+=dt});S.mig=S.mig.filter(c=>!c.got&&(c.v>0?c.x<W+40:c.x>-40)&&Math.abs(c.x)<2000)}S.stats.maxStage=Math.max(S.stats.maxStage,stage());S.achT=(S.achT||0)+dt;if(S.achT>1){S.achT=0;autoTick();hbCheck();if(S.xp&&!S.xp.told&&xpLeft()<=0){S.xp.told=1;toast('Expedition terminee : menu Graines > Recolter')}checkAch();checkTips()}tutStep(dt);
 S.timer-=dt;if(S.timer<=0&&S.mons.length==0){spawn();S.timer=B.waveDelay}
 const aura=auraM();
 S.guards.forEach(u=>{const G=gEff(u);if(G.heal){const h0=S.hp;S.hp=Math.min(S.maxhp,S.hp+G.heal*dt);HEALACC+=S.hp-h0}if(G.zone){const p=slotPos(u.slot),R=G.range*(1+0.05*(u.lv-1));S.mons.forEach(m=>{if(!B.monsters[m.k].noSlow&&Math.hypot(m.x-p.x,m.y-p.y)<R){m.slowF=m.slow>0?Math.min(m.slowF||1,G.slow):G.slow;m.slow=Math.max(m.slow,0.25)}})}if(G.support)return;u.cd-=dt;if(u.cd>0)return;const p=slotPos(u.slot);let best=null,bd=G.range;
  let pr=null,pd=G.range;S.mons.forEach(m=>{const d=Math.hypot(m.x-p.x,m.y-p.y);if(d<bd){bd=d;best=m}if(d<pd&&B.monsters[m.k].prio){pd=d;pr=m}});if(pr)best=pr;
  if(!best)return;u.cd=G.rate*Math.pow(0.94,S.up.haste)/(1+grV('rate'))/wxV('rate')/synR(u)/(1+chV(u.type,'rate'));let dmg=G.damage*(1+0.5*(u.lv-1))*dmgM()*aura*synD(u)*(1+chV(u.type,'dmg'));let cr=false;const cc=0.04*S.up.crit+chV(u.type,'crit');if(cc>0&&Math.random()<cc){dmg*=2;cr=true}
  if(G.all){u.fire=1;u.fa=null;S.mons.forEach(m=>{if(!B.monsters[m.k].fly&&Math.hypot(m.x-p.x,m.y-p.y)<G.range)hurt(m,dmg,u,cr)});FX.push({k:'thorn',x:p.x,y:p.y,r:G.range,t:0,T:0.35});sfx('ronce')}
  else if(G.aoe){shoot(u,G,p,best,dmg,hit=>{S.mons.forEach(m=>{if(Math.hypot(m.x-hit.x,m.y-hit.y)<G.aoe){hurt(m,dmg,u,cr);m.slowF=m.slow>0?Math.min(m.slowF||1,G.slow||0.5):(G.slow||0.5);m.slow=1.5}});S.shots.push({x1:hit.x,y1:hit.y,r:G.aoe,t:0.15,c:G.color})});sfx('luciole')}
  else if(G.multi){const L=S.mons.filter(m=>m.hp>0&&Math.hypot(m.x-p.x,m.y-p.y)<G.range).sort((a,c)=>Math.hypot(a.x-p.x,a.y-p.y)-Math.hypot(c.x-p.x,c.y-p.y)).slice(0,G.multi);L.forEach(m=>shoot(u,G,p,m,dmg,hit=>{if(hit.m){hurt(hit.m,dmg,u,cr);if(G.stun&&!B.monsters[hit.m.k].boss&&Math.random()<G.stun)hit.m.stun=0.7}}));sfx('shoot_'+u.type)}
  else{shoot(u,G,p,best,dmg,hit=>{if(hit.m){hurt(hit.m,dmg,u,cr);if(G.poison){const q=hit.m,bo=B.monsters[q.k].boss,ps=dmg*G.poison+Math.min(q.max*(G.pmax||0)*(bo?0.4:1),dmg*(B.poisonCap||1));q.ps=Math.max(q.ps||0,ps);q.pt=G.pdur||3;q.pu=u}}});sfx('shoot_'+u.type)}});
 healShots(dt);updProj(dt);updFX(dt);updNum(dt);if(HEALACC>=1&&(S.healT=(S.healT||0)+dt)>1){S.healT=0;const n=num(CX,CY-60,HEALACC,'#7dff7d',false);n.pre='+';n.z=13;HEALACC=0}
 S.mons.forEach(m=>{const T0=B.monsters[m.k];if(T0.p2&&!m.p2&&m.hp>0&&m.hp<m.max*0.5){m.p2=1;m.T2=Object.assign({},T0,T0.p2);S.texts.push({x:180,y:150,t:2.5,s:'PHASE 2 : '+T0.p2.desc2});SHAKE=0.6;FLASH=0.4;burst(m.x,m.y,'#e04040',30);FX.push({k:'ring',x:m.x,y:m.y,r:10,R:120,c:'#e04040',t:0,T:0.6});sfx(m.k)}const T=m.T2||T0,d=Math.hypot(CX-m.x,CY-m.y);m.slow=Math.max(0,m.slow-dt);if(m.stun>0){m.stun-=dt}if(T.shield){m.shc=(m.shc||0)+dt;if(m.shc>T.shield.every){m.shc=0;m.sh=m.max*T.shield.frac;burst(m.x,m.y,'#9ae8c8',16);sfx('shield')}}if(T.blink){m.bc=(m.bc||0)+dt;if(m.bc>T.blink.every){m.bc=0;const dx=CX-m.x,dy=CY-m.y,dd=Math.hypot(dx,dy)||1,st=Math.min(T.blink.dist,dd-40);if(st>0){burst(m.x,m.y,'#d8f4ff',6);m.x+=dx/dd*st;m.y+=dy/dd*st;burst(m.x,m.y,'#9ae8c8',6)}}}if(m.pt>0&&m.hp>0){m.pt-=dt;hurt(m,m.ps*Math.min(dt,m.pt+dt),m.pu);if(m.pt<=0)m.ps=0}if(T.summon){m.sc=(m.sc||0)+dt;if(m.sc>T.summon.every){m.sc=0;const q=B.monsters[T.summon.k];for(let i=0;i<T.summon.n;i++){const hp=m.max/T.hp*q.hp*T.summon.hp;S.mons.push({k:T.summon.k,x:m.x+(i?14:-14),y:m.y+6,hp,max:hp,slow:0,sm:m.sm})}burst(m.x,m.y,'#6a9a40',8);sfx('summon')}}
  if(T.phase){m.pc=(m.pc||0)+dt;if(m.gh>0)m.gh-=dt;if(m.pc>T.phase.every){m.pc=0;m.gh=T.phase.dur;burst(m.x,m.y,'#9a7ac0',6);sfx('ghost')}}
  if(T.devour){m.dc=(m.dc||0)+dt;if(m.dc>T.devour.every){m.dc=0;let v=null,vd=T.devour.range;S.mons.forEach(o=>{if(o===m||o.hp<=0||B.monsters[o.k].boss)return;const e=Math.hypot(o.x-m.x,o.y-m.y);if(e<vd){vd=e;v=o}});if(v){m.hp+=v.hp;m.max+=v.hp;v.hp=-1;v.hit=1;burst(v.x,v.y,'#8ccbf0',10);S.texts.push({x:m.x,y:m.y-24,t:1.2,s:'DEVORE !'});sfx('summon')}}}
  if(T.pulse){m.pq=(m.pq||0)+dt;if(m.pq>T.pulse.every){m.pq=0;FX.push({k:'pulse',x:m.x,y:m.y,r:T.pulse.r,t:0,T:0.7});sfx('heal');S.mons.forEach(o=>{if(o!==m&&o.hp>0&&o.hp<o.max&&Math.hypot(o.x-m.x,o.y-m.y)<T.pulse.r){const h0=o.hp;o.hp=Math.min(o.max,o.hp+o.max*T.pulse.frac);const n=num(o.x,o.y-14,o.hp-h0,'#8cc76a');n.pre='+'}})}}
  if(T.heal){m.hc=(m.hc||0)+dt;if(m.hc>1){m.hc=0;FX.push({k:'pulse',x:m.x,y:m.y,r:70,t:0,T:0.5});S.mons.forEach(o=>{if(o!==m&&o.hp>0&&o.hp<o.max&&Math.hypot(o.x-m.x,o.y-m.y)<70){{const h0=o.hp;o.hp=Math.min(o.max,o.hp+o.max*T.heal);if(o.hp-h0>0){const n=num(o.x,o.y-14,o.hp-h0,'#8cc76a');n.pre='+'}}burst(o.x,o.y,'#8cc76a',3)}})}}
  if(d<26&&m.gold){m.hp=-1;m.hit=1;S.texts.push({x:m.x,y:m.y-16,t:1.5,s:'Envole...'});burst(m.x,m.y,'#ffe680',10)}else if(d<26){S.hp-=T.damage*(m.el?1.5:1)*(1+(B.dmgPerWave||0)*S.wave);m.hp=-1;m.hit=1;sfx('hurt');burst(CX,CY-20,'#e04040',10);SHAKE=T.boss?0.5:0.25;FLASH=0.5}else{const sp=(m.stun>0?0:1)*wxV('speed')*T.speed*(m.sm||1)*(m.slow>0&&!T.noSlow?(m.slowF||0.5):1);const hd=T.hold&&d<T.hold&&S.mons.some(o=>o.hp>0&&!B.monsters[o.k].hold)?0:1;m.x+=(CX-m.x)/d*sp*hd*dt;m.y+=(CY-m.y)/d*sp*hd*dt}});
 const NEW=[];S.mons=S.mons.filter(m=>{if(m.hp<=0&&!m.hit&&B.monsters[m.k].revive&&!m.rev){m.rev=1;m.hp=m.max*B.monsters[m.k].revive;burst(m.x,m.y,'#f2d649',24);S.texts.push({x:m.x,y:m.y-20,t:1.5,s:'RENAIT !'});sfx('revive');return true}if(m.hp<=0&&!m.hit&&B.monsters[m.k].split){const P=B.monsters[m.k].split,q=B.monsters[P.k];for(let i=0;i<P.n;i++){const hp=m.max/B.monsters[m.k].hp*q.hp*P.hp;NEW.push({k:P.k,x:m.x+(i?10:-10),y:m.y+(i?4:-4),hp,max:hp,slow:0,sm:m.sm})}}if(m.hp<=0){if(!m.hit){const X=B.special,s=B.monsters[m.k].sap*sapM()*(m.gold?X.goldSap:1)*(m.el?X.eliteSap:1);if(m.gold){const gs=Math.max(1,Math.round(seedGainN(Math.max(S.wave,5))*X.goldSeeds));S.seeds+=gs;S.stats.golds=(S.stats.golds||0)+1;S.texts.push({x:m.x,y:m.y-16,t:2,s:'Or ! +'+gs+' graines'});burst(m.x,m.y,'#ffe680',22);sfx('up')}S.sap+=s;S.total+=s;S.stats.kills++;if(S.run){S.run.k++;S.run.sap=(S.run.sap||0)+s;if(B.monsters[m.k].boss)S.run.b++}S.seen[m.k]=(S.seen[m.k]||0)+1;qEv('kill');sfx('kill');if(OPT.fx&&DEAD.length<(busy()?10:28))DEAD.push({k:m.k,x:m.x,y:m.y,t:0,b:B.monsters[m.k].boss?1:0,v:Math.random()*2-1});burst(m.x,m.y,B.monsters[m.k].color,B.monsters[m.k].boss?30:7);if(B.monsters[m.k].boss){S.stats.bosses++;qEv('boss');dropRelic(m.x,m.y);chDrop(B.charms&&B.charms.boss);const bs=Math.max(1,Math.round(B.bossSeeds*(1+0.1*S.up.seedb)))+rtL('trophee');S.seeds+=bs;S.texts.push({x:m.x,y:m.y,t:2,s:'+'+bs+' graines'});sfx('bossKill');if(winter()){const gs=B.winter.giftSeeds;S.gifts=(S.gifts||0)+1;S.seeds+=gs;S.texts.push({x:m.x,y:m.y-18,t:2.5,s:'Cadeau ! +'+gs});burst(m.x,m.y,'#e04040',12);burst(m.x,m.y,'#ffffff',8)}}}return false}return true});if(NEW.length)S.mons.push(...NEW);
 S.texts.forEach(s=>{s.t-=dt;s.y-=12*dt});S.texts=S.texts.filter(s=>s.t>0);S.shots.forEach(s=>s.t-=dt);S.shots=S.shots.filter(s=>s.t>0);
 if(S.hp<=0){S.over=true;S.view=S.run?'run':null;S.gained=Math.max(1,runSeeds());S.seeds+=S.gained;S.confirm=false;sfx('over');save()}
}
function glk(G){return stage()<G.unlock||(G.rings&&S.rings<G.rings)||clBan(G)}
function btn(i){return{x:6+(i%4)*88,y:496+Math.floor(i/4)*38,w:84,h:35}}
function draw(){
 const st=stage(),bi=biomeIdx(S.wave),dark=[0,0.12,0.06,0.3,0.22,0.18][bi]||0;
 g.imageSmoothingEnabled=false;const T=performance.now()/1000,ddt=Math.min(0.1,T-lastDraw);lastDraw=T;AU.bi=bi;AU.boss=!S.title&&!S.over&&S.mons.some(m=>B.monsters[m.k].boss);
 g.fillStyle='#000';g.fillRect(0,0,W,H);g.save();if(SHAKE>0)g.translate((Math.random()-.5)*SHAKE*24,(Math.random()-.5)*SHAKE*24);g.drawImage(BGS[bi]||BGS[BGS.length-1],0,0);g.fillStyle=`rgba(20,0,40,${dark.toFixed(2)})`;g.fillRect(0,0,W,H);
 drawTree(g,CX,CY,st,bi);const WIN=winter();if(WIN)drawWinter(bi,st,T,Math.min(0.1,Math.max(0,T-(S._wt||T))));S._wt=T;
 if(FLASH>0){g.fillStyle='rgba(255,40,40,'+(FLASH*0.5).toFixed(2)+')';g.beginPath();g.arc(CX,CY-30,50,0,6.283);g.fill()}
 drawSupport(T);drawSyn(T);if(S.synShow)S.synShow.t-=1/60;
 for(let i=0;i<B.stages[st].slots;i++){const p=slotPos(i),u=S.guards.find(x=>x.slot==i);
  if(SPR.slot){const si=SPR.slot;g.drawImage(si,Math.round(p.x-si.width/2),Math.round(p.y+14-si.height));if(S.pick===i){g.strokeStyle='#f2d649';g.lineWidth=2;g.beginPath();g.ellipse(p.x,p.y+5,22,12,0,0,6.283);g.stroke();g.lineWidth=1}}else{g.fillStyle='#8a8a8a';g.fillRect(p.x-14,p.y-14,28,28);g.fillStyle='#b8b8b0';g.fillRect(p.x-14,p.y-14,28,3);g.fillRect(p.x-14,p.y-14,3,28);g.fillStyle='#5a5a5a';g.fillRect(p.x-14,p.y+11,28,3);g.fillRect(p.x+11,p.y-14,3,28);g.fillStyle='#6f6f68';g.fillRect(p.x-11,p.y-11,22,22);
  if(S.pick===i){g.strokeStyle='#fff';g.strokeRect(p.x-15,p.y-15,30,30)}}
  if(u){const im=anim((u.evo!=null&&SPR[u.type+'_'+u.evo])||SPR[u.type],T*2.5+i*0.7);shadow(g,p.x,p.y+11,10,4);{const f=u.fire>0?u.fire:0;if(f)u.fire=Math.max(0,f-ddt*7);const ox=f&&u.fa!=null?-Math.cos(u.fa)*2.5*f:0,oy=f&&u.fa!=null?-Math.sin(u.fa)*2*f:0,sx=u.fa==null?1+0.15*f:1,sy=u.fa==null?1-0.12*f:1,w=Math.round(im.width*sx),h=Math.round(im.height*sy);g.drawImage(im,Math.round(p.x-w/2+ox),Math.round(p.y+im.height/2-h-2+Math.sin(T*3+i)*1.2+oy),w,h);
 if(f>0.35&&u.fa!=null&&OPT.fx){const fx=Math.round(p.x+Math.cos(u.fa)*13),fy=Math.round(p.y-6+Math.sin(u.fa)*11),G0=B.guardians[u.type];g.fillStyle=G0.color||'#f2d649';g.fillRect(fx-3,fy-1,6,2);g.fillRect(fx-1,fy-3,2,6);g.fillStyle='#fff6c0';g.fillRect(fx-1,fy-1,2,2)}}{const ck=S.chEq&&Object.keys(S.chEq).find(c=>S.chEq[c]===u.type);if(ck){const C=B.charms.list.find(q=>q.key===ck);if(C){g.fillStyle='#2b1d2a';g.fillRect(p.x-15,p.y-17,7,7);g.fillStyle=C.color;g.fillRect(p.x-14,p.y-16,5,5)}}}{const L=u.evo!=null?'★'+(u.lv>5?u.lv:''):u.lv;g.font='11px Pix,monospace';g.fillStyle='#2b1d2a';g.fillText(L,p.x+10,p.y+15);g.fillStyle=u.evo!=null?'#ffe680':'#f2d649';g.fillText(L,p.x+9,p.y+14);if(u.evo!=null){if(!SPR[u.type+'_'+u.evo]){g.strokeStyle='rgba(255,230,128,.9)';g.lineWidth=2;g.beginPath();g.arc(p.x,p.y-2,17+Math.sin(T*4)*2,0,6.283);g.stroke();g.lineWidth=1}}}}}
 S.mons.forEach(m=>{if(m.ph==null)m.ph=Math.random()*2;const im=anim(SPR[m.k]||SPR.boss,T*5+m.ph);if(m.gh>0)g.globalAlpha=0.35;shadow(g,m.x,m.y+im.height/2-2,im.width/2.2,3);if(m.gold||m.el)auraM2(m,T,im);if(m.p2){g.globalAlpha=0.3+0.2*Math.sin(T*10);g.fillStyle='#e04040';g.beginPath();g.ellipse(m.x,m.y+im.height/2-2,im.width/1.7,6,0,0,6.283);g.fill();g.globalAlpha=m.gh>0?0.35:1}g.drawImage(im,Math.round(m.x-im.width/2),Math.round(m.y-im.height/2+Math.sin(T*8+m.x)*1.5));if(WIN&&!B.monsters[m.k].boss)hat(m.x+2,m.y-im.height/2+3+Math.sin(T*8+m.x)*1.5);g.globalAlpha=1;if(B.monsters[m.k].boss){g.fillStyle='#400';g.fillRect(m.x-24,m.y-im.height/2-8,48,5);g.fillStyle='#e04040';g.fillRect(m.x-24,m.y-im.height/2-8,48*Math.max(0,m.hp/m.max),5);if(B.monsters[m.k].p2&&!m.p2){g.fillStyle='#f4ecd8';g.fillRect(m.x-1,m.y-im.height/2-9,2,7)}if(m.sh>0){g.fillStyle='#9ae8c8';g.fillRect(m.x-24,m.y-im.height/2-12,48*Math.min(1,m.sh/(m.max*0.12)),3)}}if(m.sh>0&&OPT.fx){g.strokeStyle='rgba(154,232,200,'+(0.5+0.3*Math.sin(T*6))+')';g.beginPath();g.arc(m.x,m.y,im.width/2+4,0,6.283);g.stroke()}if(m.pt>0&&OPT.fx){g.fillStyle='#9a6ad0';for(let j=0;j<3;j++){const a=T*3+j*2.1+m.ph,yy=m.y-im.height/2-2-((T*14+j*5)%10);g.fillRect(Math.round(m.x+Math.sin(a)*6)-1,Math.round(yy),2,2)}}if(m.slow>0&&!B.monsters[m.k].noSlow){g.strokeStyle='#f2d649';g.strokeRect(m.x-im.width/2-2,m.y-im.height/2-2,im.width+4,im.height+4)}});
 if(S.mig&&S.mig.length&&SPR.cerf)S.mig.forEach(c=>{const im=anim(SPR.cerf,c.ph*4);g.save();g.translate(Math.round(c.x),Math.round(c.y+Math.sin(c.ph*6)*1.5));if(c.v<0)g.scale(-1,1);g.fillStyle='rgba(255,230,128,'+(0.18+0.1*Math.sin(c.ph*5))+')';g.beginPath();g.arc(0,0,17,0,6.283);g.fill();g.drawImage(im,-im.width*0.65,-im.height*0.65,im.width*1.3,im.height*1.3);g.restore();g.globalAlpha=1;if(OPT.fx&&Math.random()<0.2){g.fillStyle='#ffe680';g.fillRect(Math.round(c.x-c.v*0.05),Math.round(c.y+4),2,2)}});
 drawAmb(bi,ddt,T);drawWx(T);
 S.shots.forEach(s=>{g.strokeStyle=s.c;g.beginPath();if(s.r)g.arc(s.x1,s.y1,s.r,0,6.283);else{g.moveTo(s.x1,s.y1);g.lineTo(s.x2,s.y2)}g.stroke()});drawProj();drawFX();drawNum();
 let ck=0;const nC=S.texts.filter(s=>s.x===180).length;S.texts.forEach(s=>{const c=s.x===180;if(c&&nC-ck>3){ck++;return}const y=c?(performance.now()<TOAST.until||LORE?214:110)+(ck++-Math.max(0,nC-3))*20:s.y;g.globalAlpha=Math.min(1,s.t);g.font=''+(c?16:14)+'px Pix,monospace';g.textAlign='center';g.fillStyle='#2b1d2a';g.fillText(s.s,s.x+1,y+1);g.fillStyle='#f2d649';g.fillText(s.s,s.x,y);g.textAlign='left';g.globalAlpha=1});
 drawDead(ddt);
 PART.forEach(p=>{g.globalAlpha=Math.min(1,p.t*2);g.fillStyle=p.c;g.fillRect(Math.round(p.x),Math.round(p.y),p.z||3,p.z||3)});g.globalAlpha=1;g.restore();
 g.fillStyle='#fff';g.font='16px Pix,monospace';
 ppanel(4,4,352,34,'#1a1424');ICO('sap',14,12);g.fillStyle='#b8f080';g.fillText(fmtI(S.sap),32,27);g.textAlign='center';g.fillStyle='#fff';g.fillText('Vague '+S.wave,168,27);g.textAlign='left';
 g.fillStyle='#5a4a1a';pbtn(236,8,114,26,'#6a5420');ICO('seed',244,14);if(menuDot()||(S.tutDone&&S.seeds>=Math.min(...B.seedUpgrades.map(u=>S.up[u.key]<u.max?upCost(u):1e99)))){g.fillStyle='#e04040';g.fillRect(345,6,8,8);g.fillStyle='#fff';g.fillRect(348,7,2,4);g.fillRect(348,12,2,1)}g.fillStyle='#f2d649';g.textAlign='right';g.fillText(fmtI(S.seeds),342,27);g.textAlign='left';
 g.font='11px Pix,monospace';g.fillStyle='#e8d9a0';g.fillText('Arbre : '+B.stages[st].name+'   Monde : '+B.biomes[bi].name,12,50);{const w=wxO();if(w&&!S.over){g.fillStyle=w.color;g.textAlign='right';g.fillText(w.name,348,50);g.textAlign='left'}}g.font='16px Pix,monospace';g.fillStyle='#fff';
 g.fillStyle='#400';g.fillRect(12,56,336,8);g.fillStyle='#e04040';g.fillRect(12,56,336*Math.max(0,S.hp/S.maxhp),8);
 if(S.tutDone&&!S.over&&!S.menu)drawGoals();
 if(S.pick!==null){if(B.synergies&&S.guards.length){g.fillStyle='rgba(20,14,28,.75)';g.fillRect(6,475,348,18);g.fillStyle='#b8f080';g.font='10px Pix,monospace';g.fillText(OPT.conf!==0?'Touche un gardien pour voir, re-touche pour poser':'+ vert = synergie avec un gardien du socle voisin',12,488)}if(S.prev&&B.guardians[S.prev]){const G=B.guardians[S.prev],p=slotPos(S.pick),rg=G.range*(1+grV('range'))*(1+chV(S.prev,'range'));if(rg>0){g.fillStyle='rgba(242,214,73,.08)';g.beginPath();g.arc(p.x,p.y,rg,0,6.283);g.fill();g.strokeStyle='rgba(242,214,73,.7)';g.setLineDash([4,4]);g.stroke();g.setLineDash([])}synPick(S.pick,S.prev).forEach(r=>{nbSlots(S.pick).forEach(j=>{const v=S.guards.find(q=>q.slot==j);if(v&&synRule(S.prev,v.type)){const q=slotPos(j);g.strokeStyle=r.color||'#b8f080';g.lineWidth=2;g.beginPath();g.arc(q.x,q.y,16,0,6.283);g.stroke();g.lineWidth=1}})});g.fillStyle='rgba(20,14,28,.85)';g.fillRect(6,452,348,20);g.fillStyle='#f2d649';g.font='12px Pix,monospace';const sp=synPick(S.pick,S.prev);g.fillText(G.label+' : portee '+Math.round(rg)+(sp.length?'  -  '+sp.map(r=>r.name+' '+r.txt).join(', '):''),12,466)}Object.values(B.guardians).forEach((G,i)=>{const b=btn(i),lk=glk(G);if(S.prev===Object.keys(B.guardians)[i]){g.fillStyle='#f2d649';g.fillRect(b.x-2,b.y-2,b.w+4,b.h+4)}g.fillStyle=lk?'#333':S.sap>=G.cost?G.color:'#555';pbtn(b.x,b.y,b.w,b.h);{const kk=Object.keys(B.guardians)[i];if(lk)g.globalAlpha=0.35;fitImg(SPR[kk],b.x+b.w-17,b.y+b.h/2+1,26,28);g.globalAlpha=1}
  g.fillStyle=lk?'#888':'#fff';g.font='11px Pix,monospace';g.fillText(G.label,b.x+4,b.y+14);if(!lk&&synPick(S.pick,Object.keys(B.guardians)[i]).length){g.fillStyle='#1e5a1a';g.beginPath();g.arc(b.x+b.w-8,b.y+9,6,0,6.283);g.fill();g.fillStyle='#fff';g.fillRect(b.x+b.w-11,b.y+8,7,2);g.fillRect(b.x+b.w-9,b.y+6,2,6)}g.fillText(lk?(clBan(G)?'Epreuve':stage()<G.unlock?B.stages[G.unlock].name.slice(0,10):G.rings+' Anneau'):G.cost+' seve',b.x+4,b.y+29)})}
 else if(S.evo!=null)drawEvo();else if(S.grow)drawGrow();else{g.fillStyle='#e8d9a0';g.font='13px Pix,monospace';g.fillText(B.growth&&S.tutDone?"Dalle : gardien  -  Arbre : croissance":'Touche une dalle: poser / ameliorer',12,H-38);if(S.tutDone&&!S.over)drawNext();if(S.chal&&!S.menu&&!S.over&&!S.title){const c=clT(S.chal);if(c){g.textAlign='right';g.font='10px Pix,monospace';g.fillStyle='#d8b8ff';g.fillText('Epreuve : '+c.name,354,80);g.textAlign='left'}}}
 {const now=performance.now();if(!S.menu&&!S.over&&!S.title&&!S.away)drawTip(Math.min(0.1,(now-(TIPL||now))/1000));TIPL=now}
 if(!S.over&&!S.menu&&!S.title&&!S.tutDone){const m=TUT[S.tut||0];ppanel(10,70,340,44,'#221a2e');g.fillStyle='#fff';g.font='12px Pix,monospace';g.textAlign='center';g.fillText(m[0],180,89);g.fillText(m[1],180,105);g.textAlign='left'}
 if(!S.over&&!S.menu){pbtn(236,612,44,20,'#3a3046');g.fillStyle='#f2d649';g.font='11px Pix,monospace';g.textAlign='center';g.fillText('Vit. x'+(S.speed||1),258,626);g.textAlign='left';pbtn(176,612,54,20,'#3a3046');g.fillStyle='#e8d9a0';g.font='11px Pix,monospace';g.textAlign='center';g.fillText(AU.mus?'Mus.: oui':'Mus.: non',203,626);g.textAlign='left';pbtn(292,612,60,20,'#3a3046');g.fillStyle='#e8d9a0';g.font='11px Pix,monospace';g.textAlign='center';g.fillText(AU.on?'Son: oui':'Son: non',322,626);g.textAlign='left'}
 drawWrath();g.fillStyle='rgba(255,255,255,.35)';g.font='10px Pix,monospace';g.fillText('v'+VERSION,6,H-1);
 if(S.over||S.menu)drawMenu();
 if(S.title)drawTitle(T);else if(S.away)drawAway();else if(S.news)drawNews(T);
 if(LORE){LORE.t-=1/60;if(LORE.t<=0)LORE=null;else{g.globalAlpha=Math.min(1,LORE.t);g.fillStyle='rgba(10,6,20,.7)';g.fillRect(0,156,W,30);g.fillStyle='#e8d9a0';g.font='11px Pix,monospace';g.textAlign='center';g.fillText(LORE.s,180,175);g.textAlign='left';g.globalAlpha=1}}
 if(performance.now()<TOAST.until){ppanel(20,118,320,34,'#241a2c');g.fillStyle='#f2d649';let fs=13;g.font='13px Pix,monospace';while(fs>8&&g.measureText(TOAST.s).width>310){fs--;g.font=''+fs+'px Pix,monospace'}g.textAlign='center';g.fillText(TOAST.s,180,140);g.textAlign='left'}
 if(!S.menu&&!S.title&&!S.over&&!S.news&&!S.away)drawInfo();
}
function drawWx(T){const w=wxO();if(!w||!OPT.fx)return;const k=w.key;
 if(k==='pluie'){g.fillStyle='rgba(150,190,255,.55)';for(let i=0;i<46;i++){const x=(i*53+T*60)%(W+40)-20,y=(i*97+T*420)%(H+20)-10;g.fillRect(Math.round(x),Math.round(y),1,7);g.fillRect(Math.round(x)-1,Math.round(y)+7,1,3)}}
 else if(k==='vent'){g.fillStyle='rgba(255,255,255,.35)';for(let i=0;i<14;i++){const x=(i*71+T*260)%(W+80)-40,y=(i*137)%H+Math.sin(T*2+i)*6;g.fillRect(Math.round(x),Math.round(y),18+(i%3)*8,1)}for(let i=0;i<6;i++){const x=(i*91+T*150)%(W+20)-10,y=(i*211+Math.sin(T+i)*30)%H;g.fillStyle=i%2?'#c9962a':'#5fa05a';g.fillRect(Math.round(x),Math.round(y),3,2)}}
 else if(k==='etoiles'){for(let i=0;i<7;i++){const t=(T*0.6+i*0.37)%1,x=(i*97)%W+t*120-40,y=t*360+i*20;g.globalAlpha=1-t;g.fillStyle='#ffe680';g.fillRect(Math.round(x),Math.round(y),2,2);g.fillStyle='rgba(255,230,128,.5)';g.fillRect(Math.round(x)-6,Math.round(y)-3,6,1);g.globalAlpha=1}}
 else if(k==='lune'){g.fillStyle='rgba(60,10,20,.22)';g.fillRect(0,0,W,H);g.fillStyle='#e08a3a';g.beginPath();g.arc(318,112,14,0,6.283);g.fill();g.fillStyle='#c0602a';g.fillRect(312,106,4,3);g.fillRect(322,116,5,3)}
 else if(k==='brume'){for(let i=0;i<7;i++){const x=(i*83+T*12)%(W+160)-80,y=140+i*62+Math.sin(T*.5+i)*10;g.fillStyle='rgba(220,225,235,.13)';g.fillRect(Math.round(x),Math.round(y),150,22);g.fillRect(Math.round(x)+20,Math.round(y)-8,100,8)}}}
function drawAmb(bi,dt,T){if(AMB.length<40)for(let i=AMB.length;i<40;i++)AMB.push({x:Math.random()*W,y:Math.random()*H,v:8+Math.random()*14,ph:Math.random()*6.283});
 AMB.forEach(a=>{
  if(bi==0){a.y+=a.v*0.6*dt;a.x+=Math.sin(T*1.5+a.ph)*10*dt;g.fillStyle=a.ph>3?'#e8b04a':'#8fd070';g.fillRect(a.x|0,a.y|0,3,2)}
  else if(bi==1){a.x+=Math.sin(T*.7+a.ph)*8*dt;a.y+=Math.cos(T*.5+a.ph)*6*dt;g.globalAlpha=0.4+0.6*Math.abs(Math.sin(T*2+a.ph));g.fillStyle='#c8f080';g.fillRect(a.x|0,a.y|0,3,3);g.globalAlpha=1}
  else if(bi==2){a.y+=a.v*dt*1.6;a.x+=Math.sin(T+a.ph)*12*dt;g.fillStyle='#fff';const z=a.v>14?3:2;g.fillRect(a.x|0,a.y|0,z,z)}
  else if(bi==4){a.y-=a.v*0.9*dt;a.x+=Math.sin(T*2+a.ph)*6*dt;g.globalAlpha=0.5+0.5*Math.sin(T*4+a.ph);g.fillStyle=a.ph>3?'#f2d649':'#e08a3a';g.fillRect(a.x|0,a.y|0,2,2);g.globalAlpha=1}
  else if(bi==5){const dx=CX-a.x,dy=CY-a.y,dd=Math.hypot(dx,dy)||1;a.x+=dx/dd*a.v*1.2*dt;a.y+=dy/dd*a.v*1.2*dt;if(dd<30){a.x=Math.random()<.5?-2:W+2;a.y=Math.random()*H}g.globalAlpha=Math.min(1,dd/120);g.fillStyle=a.ph>3?'#8ccbf0':'#d8f4ff';g.fillRect(a.x|0,a.y|0,2,2);g.globalAlpha=1}
  else if(bi==6){a.y-=a.v*0.35*dt;a.x+=Math.sin(T*.6+a.ph)*14*dt;g.globalAlpha=0.35+0.65*Math.abs(Math.sin(T*1.5+a.ph));g.fillStyle=['#9ae8c8','#f0a8c0','#d8f4ff'][Math.floor(a.ph)%3];g.fillRect(a.x|0,a.y|0,2,2);if(a.ph>5){g.fillRect((a.x|0)-1,(a.y|0)+1,4,1)}g.globalAlpha=1}
  else{a.y-=a.v*0.5*dt;a.x+=Math.sin(T*.8+a.ph)*8*dt;g.globalAlpha=0.5+0.5*Math.sin(T*3+a.ph);g.fillStyle='#b080ff';g.fillRect(a.x|0,a.y|0,3,3);g.globalAlpha=1}
  if(a.y>H+4)a.y=-4;if(a.y<-4)a.y=H+4;if(a.x<-4)a.x=W+4;if(a.x>W+4)a.x=-4})}
function drawErr(){g.fillStyle='#200';g.fillRect(0,0,W,H);g.fillStyle='#ff8a80';g.font='16px Pix,monospace';g.textAlign='center';g.fillText('Oups, une erreur est survenue',180,120);
 g.font='11px Pix,monospace';g.fillStyle='#fff';const t=String(ERR);for(let i=0;i*42<t.length&&i<10;i++)g.fillText(t.slice(i*42,i*42+42),180,160+i*16);
 g.fillStyle='#f2d649';g.font='14px Pix,monospace';g.fillText(''+(localStorage.getItem(SAVE+'b')&&!sessionStorage.getItem('bk')?'Touche pour charger la copie de secours':'Touche pour reinitialiser'),180,400);g.fillStyle='#aaa';g.font='11px Pix,monospace';g.fillText('Version '+VERSION,180,430);g.textAlign='left'}
function nextGoal(){const st=stage(),Sg=B.stages;if(st<Sg.length-1){const a=Sg[st].sap,z=Sg[st+1].sap,gs=Object.values(B.guardians).filter(G=>G.unlock==st+1).map(G=>G.label);
  return{t:'Arbre : '+Sg[st+1].name+' (+1 socle'+(gs.length?', '+gs.join(', '):'')+')',p:(S.total-a)/(z-a),v:fmtI(S.total)+'/'+fmtI(z)+' seve'}}
 const nb=B.biomes.find(x=>x.from>S.wave);if(nb){const pb=B.biomes.filter(x=>x.from<=S.wave).pop();return{t:'Prochain monde : '+nb.name,p:(S.wave-pb.from)/(nb.from-pb.from),v:'vague '+S.wave+'/'+nb.from}}
 if(B.milestones){const M=B.milestones,nx=((S.miles||0)+1)*M.every;if(S.best<nx||S.wave>=S.best)return{t:'Prochain palier (+'+Math.round(M.dmg*100)+'% permanent)',p:S.wave/nx,v:'vague '+S.wave+'/'+nx}}
 return{t:'Record a battre',p:S.wave/Math.max(1,S.best),v:'vague '+S.wave+'/'+S.best}}
function drawNext(){const n=nextGoal(),y=H-74,w=Math.max(0,Math.min(1,n.p));g.fillStyle='rgba(20,14,28,.6)';g.fillRect(8,y-12,344,24);g.font='10px Pix,monospace';g.fillStyle='#f2d649';g.fillText(n.t,12,y-2);g.textAlign='right';g.fillStyle='#ccc';g.fillText(n.v,348,y-2);g.textAlign='left';
 g.fillStyle='#3a2a20';g.fillRect(12,y+3,336,5);g.fillStyle='#8cc76a';g.fillRect(12,y+3,336*w,5)}
function drawGrow(){ppanel(0,506,W,104,'#1e2a22');g.fillStyle='#8cc76a';g.font='11px Pix,monospace';g.fillText("Croissance (cette partie)",8,524);if(B.offering){const c=offCost(),ok=S.sap>=c;g.fillStyle=ok?'#6a4a20':'#333';pbtn(196,511,158,18);g.fillStyle=ok?'#ffe680':'#999';g.font='10px Pix,monospace';g.fillText('Offrande +'+offGain()+'g : '+fmtN(c),200,524)}
 B.growth.forEach((q,i)=>{const x=6+i*88,y=532,lv=grL(q.key),c=grCost(q),mx=lv>=q.max,ok=!mx&&S.sap>=c;g.fillStyle=ok?'#2f5a34':'#2a2a2a';pbtn(x,y,84,70);
  g.fillStyle='#fff';g.font='11px Pix,monospace';g.fillText(q.name,x+4,y+14);g.fillStyle='#f2d649';g.fillText('niv '+lv,x+4,y+28);g.fillStyle='#ccc';g.font='10px Pix,monospace';g.fillText(q.desc,x+4,y+42);g.fillStyle=mx?'#8a8':ok?'#9fe8a8':'#c08080';g.font='10px Pix,monospace';g.fillText(mx?'MAX':fmtN(c)+' seve',x+4,y+60)})}
function drawEvo(){const u=S.guards.find(q=>q.slot==S.evo);if(!u){S.evo=null;return}const ps=B.evolution.paths[u.type],c=evoCost();g.fillStyle='rgba(20,14,28,.85)';g.fillRect(4,498,352,108);g.font='11px Pix,monospace';g.fillStyle='#f2d649';g.textAlign='center';g.fillText('Evolution : '+B.guardians[u.type].label+' ('+c+' seve)',180,516);
 ps.forEach((P,k)=>{const x=6+k*176;g.fillStyle=S.sap>=c?'#3f7a45':'#4a4a52';g.fillRect(x,532,172,70);g.strokeStyle='#2b1d2a';g.strokeRect(x,532,172,70);g.fillStyle='#fff';g.font='12px Pix,monospace';g.fillText(P.name,x+86,556);g.font='10px Pix,monospace';g.fillStyle='#e8d9a0';g.fillText(P.desc,x+86,576)});g.textAlign='left'}
function drawGoals(){const qs=quests(),d=daily(),M=d&&B.daily.mods[d.mod];g.font='10px Pix,monospace';
 if(!S.qOpen){g.fillStyle='rgba(20,14,28,.6)';g.fillRect(8,68,206,16);g.fillStyle='#f2d649';g.fillText('▸ Objectifs',12,80);qs.forEach((q,i)=>{const x=92+i*26;g.fillStyle='#3a2a20';g.fillRect(x,73,22,6);g.fillStyle='#8cc76a';g.fillRect(x,73,22*Math.min(1,q.p/q.n),6)});
  if(d){const T=B.daily.tiers||[],n=d.t?d.t.length:1,lv=d.lv||0;g.fillStyle=lv>=n?'#8cc76a':'#f2d649';g.fillText(lv>=n?'Defi ✓':'Defi '+S.wave+'/'+(d.t?d.t[lv]:d.target),172,80);for(let i=0;i<n;i++){g.fillStyle='#2b1d2a';g.fillRect(244+i*9,73,7,7);g.fillStyle=i<lv?(T[i]?T[i].color:'#8cc76a'):'#4a4a52';g.fillRect(245+i*9,74,5,5)}}return}
 const wk=weekly(),h=44+qs.length*13+(wk?13:0);g.fillStyle='rgba(20,14,28,.85)';g.fillRect(8,68,344,h);g.fillStyle='#f2d649';g.fillText('▾ Objectifs',12,80);
 if(d){g.fillStyle=d.done?'#8cc76a':'#e8d9a0';const lv=d.lv||0,n=d.t?d.t.length:1;g.fillText((lv>=n?'Defi du jour : 3 medailles ! Serie '+d.streak+' j':'Defi '+(d.t||[d.target]).join('/')+' : '+M.name+' ('+M.desc+')').slice(0,62),12,93)}
 if(wk){const K=B.weekly.kinds[wk.kind],ok=wOk(),y=100+qs.length*13+6;g.font='10px Pix,monospace';g.fillStyle=wk.done?'#8cc76a':'#c8a0ff';g.fillText(wk.done?'Semaine : defi reussi ! Prochain lundi.':('Semaine : vague '+wk.target+' '+K.text+(ok?'':' (rate)')+' +1 Anneau').slice(0,62),12,y)}
 if(B.relics){g.font='10px Pix,monospace';g.fillStyle='#ffe680';const nm=B.relics.list.filter(r=>S.relics.includes(r.id)).map(r=>r.name).join(', ');g.fillText(('Reliques '+S.relics.length+'/'+B.relics.list.length+(nm?' : '+nm:'')).slice(0,62),12,100+qs.length*13+6+(wk?13:0))}
 g.font='10px Pix,monospace';qs.forEach((q,i)=>{const y=100+i*13,w=Math.min(1,q.p/q.n);g.fillStyle='#3a2a20';g.fillRect(12,y,30,6);g.fillStyle='#8cc76a';g.fillRect(12,y,30*w,6);g.fillStyle='#eee';g.fillText(qText(q)+' '+Math.min(q.p,q.n)+'/'+q.n+'  +'+q.r+' graines',46,y+6)})}
const NEWS=[['Sanctuaire','Record 50 : 5 batiments permanents payes en seve.','#f2c070'],['Forets','Record 100 : replante la foret contre des Graines d\'or et 9 talents.','#8cdc8c'],['Epreuves','Record 40 : 5 defis (sans Ronce, Trio...) pour des bonus a vie.','#d8b8ff'],['Troupe d\'expedition','Chaque expedition fait monter ta troupe : plus de graines.','#8ccbf0'],['Nouveaux sons','Jingles de record, de palier et de nouveau monde.','#ffe680'],['Confort','Tailles de texte, apercu de pose, infos au toucher, sauvegarde de secours.','#ffffff']];
function drawNews(T){g.fillStyle='rgba(10,6,20,.8)';g.fillRect(0,0,W,H);ppanel(20,70,320,500,'#1c1a2c');g.textAlign='center';g.fillStyle='#f2d649';g.font='20px Pix,monospace';pbanner('Mise a jour '+VERSION,180,96);g.fillStyle='#c8c0e0';g.font='12px Pix,monospace';g.fillText("L'arbre grandit encore...",180,126);
 NEWS.forEach((n,i)=>{const y=150+i*66;g.textAlign='left';g.fillStyle=n[2];g.fillRect(40,y+2,8,8);g.font='15px Pix,monospace';g.fillText(n[0],56,y+12);g.fillStyle='#ddd';g.font='12px Pix,monospace';const w=n[1].split(' ');let l='',yy=y+32;w.forEach(t=>{if(g.measureText(l+t).width>270){g.fillText(l,56,yy);yy+=16;l=''}l+=t+' '});g.fillText(l,56,yy)});
 g.textAlign='center';g.fillStyle=0.5+0.5*Math.sin(T*4)>0.5?'#9fe8a8':'#7fc888';g.font='14px Pix,monospace';g.fillText('Touche pour jouer',180,552);g.textAlign='left'}
function drawAway(){const a=S.away,h=Math.floor(a.s/3600),m=Math.floor(a.s%3600/60);g.fillStyle='rgba(10,6,20,.7)';g.fillRect(0,0,W,H);ppanel(36,196,288,208,'#221a2e');g.textAlign='center';
 g.fillStyle='#f2d649';g.font='16px Pix,monospace';g.fillText('Pendant ton absence',180,232);g.fillStyle='#ddd';g.font='12px Pix,monospace';g.fillText((h?h+' h ':'')+m+' min',180,256);
 g.fillStyle='#8cc76a';g.font='22px Pix,monospace';g.fillText('+'+fmtI(a.sap)+' seve',180,300);g.fillStyle='#bbb';g.font='11px Pix,monospace';g.fillText('Tes gardiens ont recolte pour toi',180,326);if(a.capped)g.fillText('(maximum '+offCap()+' h atteint)',180,344);
 g.fillStyle='#f2d649';g.font='13px Pix,monospace';g.fillText('Touche pour continuer',180,382);g.textAlign='left'}
function drawTitle(T){
 g.fillStyle='rgba(8,14,10,.7)';g.fillRect(0,0,W,H);g.fillStyle='rgba(8,14,10,.85)';g.fillRect(0,0,W,70);g.fillRect(0,H-60,W,60);g.textAlign='center';
 for(let i=0;i<14;i++){const x=(i*53+T*12*(1+i%3))%380-10,y=(i*97+T*(18+i%4*6))%(H+20)-10;g.fillStyle=i%2?'#8cc76a':'#e8b04a';g.fillRect(Math.round(x+Math.sin(T+i)*6),Math.round(y),4,2);g.fillRect(Math.round(x+Math.sin(T+i)*6)+1,Math.round(y)-1,2,4)}
 const ty=190;g.font='64px Pix,monospace';g.fillStyle='#2b1d2a';for(const [dx,dy] of [[-3,0],[3,0],[0,-3],[0,3],[-3,-3],[3,3],[-3,3],[3,-3],[0,6],[3,6],[-3,6]])g.fillText('SYLVE',180+dx,ty+dy);
 const gr=g.createLinearGradient(0,ty-48,0,ty);gr.addColorStop(0,'#d8ff9a');gr.addColorStop(0.5,'#8cd060');gr.addColorStop(1,'#3f8a32');g.fillStyle=gr;TSH=0;g.fillText('SYLVE',180,ty);TSH=1;
 for(let i=0;i<5;i++){const a=T*1.2+i*1.26,lx=180+Math.cos(a)*120,ly=ty-24+Math.sin(a)*34;g.fillStyle='#8cc76a';g.fillRect(Math.round(lx),Math.round(ly),3,3);g.fillStyle='#fff6c0';g.fillRect(Math.round(lx)+1,Math.round(ly)+1,1,1)}
 ppanel(40,206,280,30,'#2a2216');g.font='13px Pix,monospace';g.fillStyle='#e8d9a0';g.fillText("Defends l'arbre. Fais-le grandir.",180,226);
 if(winter()){g.fillStyle='#d8f4ff';g.font='12px Pix,monospace';g.fillText("* Evenement d'hiver : cadeaux sur les boss *",180,256);g.font='10px Pix,monospace';g.fillText("jusqu'au 7 janvier",180,269)}
 const GK=Object.keys(B.guardians).filter(k=>!B.guardians[k].unlock||S.stats.maxStage>=B.guardians[k].unlock||(S.best||0)>30),n=GK.length,sp=Math.min(40,300/n);g.fillStyle='#3f7a2a';g.fillRect(20,318,320,4);g.fillStyle='#2b1d2a';g.fillRect(20,322,320,2);
 GK.forEach((k,i)=>{const im=SPR[k];if(!im)return;const x=180-(n-1)*sp/2+i*sp,j=Math.abs(Math.sin(T*3+i*0.8))*6;shadow(g,x,318,9,3);fitImg(im,x,Math.round(302-j),34,34)});
 ppanel(30,346,300,56,'#221a2e');g.font='12px Pix,monospace';g.fillStyle='#f2d649';g.fillText('Record : vague '+(S.best||0),180,368);g.fillStyle='#cfd8e8';g.fillText('Graines : '+fmtI(S.seeds)+(S.rings?'   Anneaux : '+S.rings:''),180,388);
 const pu=0.5+0.5*Math.sin(T*4);pbtn(80,440,200,40,pu>0.5?'#4f8a32':'#467c2c');g.fillStyle='#fff';g.font='18px Pix,monospace';g.fillText('Toucher pour jouer',180,466);
 g.fillStyle='#8a8a7a';g.font='11px Pix,monospace';g.fillText('Ajoute a l\'ecran d\'accueil pour jouer en plein ecran',180,H-22);g.fillText('Version '+VERSION,180,H-8);g.textAlign='left'
}
function menuRects(){const r=[];
 if(S.view==='opt'){const L=['vm','va','vs','ofont','otsz','oconf','onum','ofx'];if(autoOk())L.push('oauto');L.push('exp','imp','reset','back');L.forEach((id,i)=>r.push({id,x:60,y:84+i*42,w:240,h:34}));return r}
 const tb=S.mtab|0;['tab0','tab1','tab2'].forEach((id,i)=>r.push({id,x:20+i*110,y:86,w:100,h:26}));
 if(tb){const L=tb===1?[]:['ach','col','codex','opt'];if(tb===1){if(hbOk())L.push('herb');if(snOk())L.push('sanct');if(fOk())L.push('forest');if(clOk())L.push('chal');if(S.rings>0)L.push('rt');if(chOk())L.push('charm');if(xpOk())L.push('xp')}L.forEach((id,i)=>r.push({id,x:30,y:130+i*58,w:300,h:46,big:1}));if(!S.over)r.push({id:'close',x:40,y:560,w:280,h:32});else r.push({id:'tab0',x:40,y:560,w:280,h:32,back:1});return r}
 B.seedUpgrades.forEach((u,i)=>r.push({id:u.key,x:20,y:118+i*38,w:320,h:34}));
 r.push({id:'main',x:40,y:390,w:280,h:40});let y=438;if(transGain()>0){r.push({id:'trans',x:40,y,w:280,h:30});y+=36}
 if(portalOk()){if(!S.over)r.push({id:'close',x:40,y,w:136,h:30},{id:'portal',x:184,y,w:136,h:30});else r.push({id:'portal',x:40,y,w:280,h:30})}else if(!S.over)r.push({id:'close',x:40,y,w:280,h:30});
 return r}
function drawAch(){
 pbg('#0e0e12');g.textAlign='center';g.fillStyle='#fff';g.font='20px Pix,monospace';pbanner('Succes',180,36);
 const st=S.stats;[['Succes',0],['Records',1]].forEach(([t,k])=>{const x=70+k*120,on=(S.achTab||0)===k;pbtn(x,52,100,24,on?'#4f6a8a':'#2a2a3a');g.fillStyle=on?'#fff':'#aaa';g.font='12px Pix,monospace';g.fillText(t,x+50,68)});g.textAlign='left';
 if(S.achTab===1){drawRecords();return}
 const PP=11,np=Math.ceil(B.achievements.length/PP),pg=Math.min(S.achP||0,np-1),rh=44,big=true;if(np>1){g.textAlign='center';pbtn(60,584,240,26,'#2a2a3a');g.fillStyle='#fff';g.font='13px Pix,monospace';g.fillText('<   Page '+(pg+1)+' / '+np+'   >',180,602);g.textAlign='left'}B.achievements.slice(pg*PP,pg*PP+PP).forEach((a,i)=>{const y=88+i*rh,done=S.ach[a.id];g.fillStyle=done?'#2a5a34':'#2a2a2a';g.fillRect(16,y,328,rh-3);
  g.fillStyle=done?'#9fe8a8':'#aaa';g.font='13px Pix,monospace';g.fillText((done?'+ ':'')+a.label,24,y+16);g.font='11px Pix,monospace';g.fillStyle=done?'#cfe8d4':'#999';g.fillText(a.desc,24,y+33);
  g.textAlign='right';g.fillStyle='#f2d649';g.fillText('+'+a.seeds+' gr.',336,y+16);if(!done){g.fillStyle='#999';g.fillText(Math.floor(Math.min(achVal(a),a.val))+'/'+a.val,336,y+33)}g.textAlign='left'});
 g.textAlign='center';g.fillStyle='#8a8a7a';g.font='12px Pix,monospace';g.fillText('Touche pour revenir',180,H-12);g.textAlign='left'}
function rtRects(){return (B.ringTalents||[]).map((t,i)=>({t,x:16,y:88+i*52+((t.row||1)>1?14:0),w:328,h:47}))}
function drawRT(){
 pbg('#140c20');g.textAlign='center';g.fillStyle='#e0c8ff';g.font='20px Pix,monospace';pbanner("Talents d'Anneaux",180,36);
 g.font='12px Pix,monospace';g.fillStyle='#fff';g.fillText('Anneaux libres : '+ringFree()+' / '+S.rings,180,58);g.fillStyle='#b8a8d0';g.font='11px Pix,monospace';g.fillText('Permanents : jamais remis a 0, meme en transcendant',180,76);g.textAlign='left';
 let hdr=false;rtRects().forEach(r=>{const t=r.t,lv=rtL(t.key),c=rtCost(t),mx=lv>=t.max,op=rtOpen(t),ok=op&&!mx&&ringFree()>=c;
  if((t.row||1)>1&&!hdr){hdr=true;g.textAlign='center';g.font='11px Pix,monospace';g.fillStyle=op?'#ffd27a':'#8a7aa0';g.fillText(op?'- 2e cercle -':'- 2e cercle : '+rtLv1()+'/'+B.ringRow2+' niveaux du 1er cercle -',180,r.y-4);g.textAlign='left'}
  g.globalAlpha=op?1:0.45;g.fillStyle=ok?((t.row||1)>1?'#5a3a2a':'#4a2f70'):'#2a2438';pbtn(r.x,r.y,r.w,r.h);g.strokeStyle=ok?((t.row||1)>1?'#ffd27a':'#c8a0ff'):'#555';g.strokeRect(r.x+.5,r.y+.5,r.w-1,r.h-1);
  g.fillStyle='#fff';g.font='13px Pix,monospace';g.fillText(t.name+'  '+lv+'/'+t.max,r.x+8,r.y+17);g.font='11px Pix,monospace';g.fillStyle='#cfc0e8';g.fillText(t.desc+' par niveau',r.x+8,r.y+34);
  g.textAlign='right';g.font='12px Pix,monospace';g.fillStyle=mx?'#8a8':'#e0c8ff';g.fillText(mx?'MAX':c+' anneau'+(c>1?'x':''),r.x+r.w-8,r.y+17);g.textAlign='left';g.globalAlpha=1});
 g.textAlign='center';g.fillStyle='#8a8a7a';g.font='12px Pix,monospace';g.fillText('Touche ailleurs pour revenir',180,H-12);g.textAlign='left'}
const SIL={};function sil(k){if(SIL[k])return SIL[k];const a=SPR[k];if(!a)return null;const c=document.createElement('canvas');c.width=a.width;c.height=a.height;const x=c.getContext('2d');x.drawImage(a,0,0);x.globalCompositeOperation='source-in';x.fillStyle='#070a09';x.fillRect(0,0,c.width,c.height);return SIL[k]=c}
function fitImg(im,cx,cy,mw,mh){if(!im)return;const f=Math.min(1,mw/im.width,mh/im.height),w=Math.round(im.width*f),h=Math.round(im.height*f);g.drawImage(im,Math.round(cx-w/2),Math.round(cy-h/2),w,h)}
function drawCol(){
 pbg('#0c1412');g.textAlign='center';g.fillStyle='#bfe8c8';g.font='20px Pix,monospace';pbanner('Collection',130,32);pbtn(250,14,100,26,'#2f5a4a');g.fillStyle='#fff';g.font='11px Pix,monospace';g.fillText('Gardiens >',302,29);
 const MK=Object.keys(B.monsters),nm=MK.filter(k=>S.seen[k]!=null).length,EV=[];Object.entries(B.evolution.paths).forEach(([t,p])=>p.forEach((q,i)=>EV.push({k:t+'_'+i,n:q.name})));
 const ne=EV.filter(e=>S.evoSeen[e.k]).length,nr=(S.relics||[]).length,RL=B.relics.list;
 g.font='11px Pix,monospace';g.fillStyle='#cfd8e8';g.fillText('Monstres '+nm+'/'+MK.length+'  Formes '+ne+'/'+EV.length+'  Reliques '+nr+'/'+RL.length,180,52);
 g.font='12px Pix,monospace';g.fillStyle='#e8c8a0';g.fillText('Bestiaire',180,74);
 MK.forEach((k,i)=>{const cx=30+(i%6)*60,cy=104+Math.floor(i/6)*62,ok=S.seen[k]!=null,M=B.monsters[k];g.fillStyle=M.boss?'#3a2430':'#1e2a26';g.fillRect(cx-28,cy-26,56,58);
  fitImg(ok?SPR[k]:sil(k),cx,cy-2,52,40);g.font='10px Pix,monospace';g.fillStyle=ok?'#ddd':'#666';g.fillText(ok?String(S.seen[k]):'?',cx,cy+28)});
 let y=104+Math.ceil(MK.length/6)*62-14;g.font='12px Pix,monospace';g.fillStyle='#e8c8a0';g.fillText('Formes evoluees',180,y);
 EV.forEach((e,i)=>{const cx=26+(i%7)*51,cy=y+30+Math.floor(i/7)*46,ok=S.evoSeen[e.k];g.fillStyle='#1e2a26';g.fillRect(cx-24,cy-20,48,42);fitImg(ok?SPR[e.k]:sil(e.k),cx,cy,44,38)});
 y+=30+Math.ceil(EV.length/7)*46;g.font='12px Pix,monospace';g.fillStyle='#e8c8a0';g.fillText('Reliques',180,y);g.textAlign='left';
 g.fillStyle='#8a8a7a';g.font='10px Pix,monospace';g.textAlign='right';g.fillText(nr+'/'+RL.length+' - touche pour l\'effet',346,y);g.textAlign='left';RLY=y;
 RL.forEach((r,i)=>{const ok=(S.relics||[]).includes(r.id),xx=i<5?14:186,yy=y+17+(i%5)*15;g.font='11px Pix,monospace';g.fillStyle=ok?'#ffe680':'#555';g.fillText(ok?r.name:'???',xx,yy)});
 g.textAlign='center';g.fillStyle='#8a8a7a';g.font='12px Pix,monospace';g.fillText('Touche pour revenir',180,H-10);g.textAlign='left'}
function drawRun(){const R=S.run,E=Object.entries(R.dmg).filter(e=>e[1]>0).sort((a,b)=>b[1]-a[1]),tot=E.reduce((a,e)=>a+e[1],0)||1;
 pbg('#120c16');g.textAlign='center';g.fillStyle='#f2c79b';g.font='20px Pix,monospace';pbanner('Bilan de la partie',180,36);
 const mm=Math.floor(R.t/60),ss=String(Math.floor(R.t%60)).padStart(2,'0'),L=[['Vague atteinte',S.wave+(S.wave>=S.best?' (record !)':'  (record '+S.best+')')],['Duree',mm+' min '+ss+' s'],['Monstres tues',R.k],['Boss vaincus',R.b],['Graines gagnees','+'+S.gained],['Seve recoltee',fmtN(R.sap||0)],['Synergies / charmes',Math.round(S.guards.reduce((a,u)=>a+synPick(u.slot,u.type).length,0)/2)+' / '+Object.values(S.chEq||{}).filter(v=>v).length]];
 g.font='13px Pix,monospace';L.forEach((l,i)=>{g.textAlign='left';g.fillStyle='#bbb';g.fillText(l[0],40,72+i*22);g.textAlign='right';g.fillStyle='#fff';g.fillText(String(l[1]),320,72+i*22)});
 g.textAlign='center';g.fillStyle='#e8c8a0';g.font='13px Pix,monospace';g.fillText('Degats par gardien',180,238);g.textAlign='left';
 E.slice(0,6).forEach(([k,v],i)=>{const y=252+i*40,G=B.guardians[k],f=v/tot;fitImg(SPR[k],34,y+16,32,32);g.fillStyle='#2a2230';g.fillRect(58,y+6,270,20);g.fillStyle=(G&&G.color)||'#f2d649';g.fillRect(58,y+6,Math.max(2,270*f),20);
  g.font='11px Pix,monospace';const tx=((G&&G.label)||k)+'  '+Math.round(f*100)+'%';g.fillStyle='#1a1020';g.fillText(tx,65,y+21);g.fillStyle='#fff';g.fillText(tx,64,y+20)});
 if(!E.length){g.textAlign='center';g.fillStyle='#888';g.font='12px Pix,monospace';g.fillText('Aucun degat cette partie',180,280)}
 let tip='';const pl=new Set(S.guards.map(u=>u.type));if(E.length&&E[0][1]/tot>0.6)tip='Ton '+((B.guardians[E[0][0]]||{}).label||E[0][0])+' fait presque tout : ameliore les autres.';else{const w=E.find(e=>e[1]/tot<0.05&&e[0]!=='givre');if(w)tip=((B.guardians[w[0]]||{}).label||w[0])+' aide peu : ameliore-le ou remplace-le.';else if(pl.size<3)tip='Varie tes gardiens : chacun a son role.'}
 if(S.guards.some(u=>B.guardians[u.type]&&B.guardians[u.type].support))tip=tip||'La Fee ne frappe pas : elle renforce les autres.';
 g.textAlign='center';g.fillStyle='#9fe8a8';g.font='11px Pix,monospace';if(tip){const c=tip.length>44?tip.lastIndexOf(' ',44):-1;g.fillText(c>0?tip.slice(0,c):tip,180,514);if(c>0)g.fillText(tip.slice(c+1),180,530)}
 g.fillStyle='#8a8a7a';g.font='12px Pix,monospace';g.fillText('Touche pour continuer',180,H-14);g.textAlign='left'}
function drawMenu(){
 if(S.view==='ach'){drawAch();return}
 if(S.view==='rt'){drawRT();return}
 if(S.view==='col'){drawCol();return}
 if(S.view==='gard'){drawGard();return}
 if(S.view==='herb'){drawHerb();return}
 if(S.view==='sanct'){drawSanct();return}
 if(S.view==='forest'){drawForest();return}
 if(S.view==='chal'){drawChal();return}
 if(S.view==='xp'){drawXp();return}
 if(S.view==='codex'){drawCodex();return}
 if(S.view==='charm'){drawCharm();return}
 if(S.view==='run'){drawRun();return}
 pbg('#15121c');g.fillStyle='#8a8a7a';g.font='10px Pix,monospace';g.fillText('Sylve v'+VERSION,10,H-9);g.textAlign='center';g.fillStyle='#fff';g.font='20px Pix,monospace';
 if(S.view==='opt'){pbanner('Options',180,60);g.textAlign='left'}else{
 pbanner(S.over?"L'arbre est tombe":'Graines',180,34);g.font='13px Pix,monospace';g.fillStyle='#f2d649';
 g.fillText(S.over?'+'+fmtI(S.gained)+' graine(s) gagnee(s)':'Graines : '+fmtI(S.seeds),180,56);
 g.fillStyle='#fff';g.font='12px Pix,monospace';g.fillText((S.over?'Reste: '+fmtI(S.seeds)+' graine(s)   ':'')+(S.rings?'Anneaux: '+S.rings+' (x'+ringM().toFixed(1)+' degats et seve)':''),180,76);
 g.textAlign='left'}
 menuRects().forEach(r=>{
  if(r.id.startsWith('tab')){const n=+r.id[3],on=(S.mtab|0)===n&&!r.back;pbtn(r.x,r.y,r.w,r.h,r.back?'#4a4a4a':on?'#6a5420':'#2a2430');g.fillStyle=on?'#f2d649':'#ccc';g.font='12px Pix,monospace';g.textAlign='center';g.fillText(r.back?'Retour':['Ameliorer','Progression','Plus'][n],r.x+r.w/2,r.y+r.h/2+4);if(n===1&&!r.back&&menuDot()){g.fillStyle='#e04040';g.fillRect(r.x+r.w-12,r.y+4,7,7)}g.textAlign='left';return}
  if(r.id==='close'){g.fillStyle='#8a8a8a';pbtn(r.x,r.y,r.w,r.h);g.fillStyle='#fff';g.font='13px Pix,monospace';g.textAlign='center';g.fillText('Fermer',r.x+r.w/2,r.y+19);g.textAlign='left';return}
  if(r.id==='main'){g.fillStyle='#3f9a4a';pbtn(r.x,r.y,r.w,r.h);g.fillStyle='#fff';g.font='16px Pix,monospace';g.textAlign='center';
   g.fillText(S.over?'Renaitre':'Renaitre maintenant (+'+fmtI(runSeeds())+')',180,r.y+24);g.textAlign='left';
   return}
  if(r.id==='portal'){g.fillStyle=S.portal?'#2a5a7a':'#3a3a3a';pbtn(r.x,r.y,r.w,r.h);g.strokeStyle=S.portal?'#8ccbf0':'#555';0;g.fillStyle='#fff';g.font=(r.w<200?'11':'12')+'px Pix,monospace';g.textAlign='center';g.fillText((r.w<200?'Portail ':'Portail de depart : ')+(S.portal?'vague '+portalW():'non'),r.x+r.w/2,r.y+17);g.textAlign='left';return}
  if(r.id==='trans'){g.fillStyle=S.confirmT?'#b03090':'#7a4aa0';pbtn(r.x,r.y,r.w,r.h);g.fillStyle='#fff';g.font='12px Pix,monospace';g.textAlign='center';g.fillText(S.confirmT?'Confirmer: tout remettre a 0':'Transcender (+'+transGain()+' anneaux)',180,r.y+19);g.textAlign='left';return}
  if(r.id==='rt'){g.fillStyle='#7a4aa0';pbtn(r.x,r.y,r.w,r.h);g.fillStyle='#fff';g.font=(r.w<70?'10':r.w<90?'11':'12')+'px Pix,monospace';g.textAlign='center';g.fillText('Anneaux '+ringFree(),r.x+r.w/2,r.y+r.h/2+4);g.textAlign='left';return}
  if(r.id==='xp'){const c=S.xp,L=xpLeft();g.fillStyle=c&&L<=0?'#4f8a32':'#2a5a7a';pbtn(r.x,r.y,r.w,r.h);g.fillStyle='#fff';g.font='12px Pix,monospace';g.textAlign='center';g.fillText(c?(L<=0?'Recolter !':'Exp. '+fmtT(L)):'Expeditions',r.x+r.w/2,r.y+r.h/2+4);g.textAlign='left';return}
  if(r.id==='charm'){g.fillStyle='#6a3a5a';pbtn(r.x,r.y,r.w,r.h);g.fillStyle='#fff';g.font=(r.w<70?'10':'12')+'px Pix,monospace';g.textAlign='center';g.fillText('Charmes',r.x+r.w/2,r.y+r.h/2+4);g.textAlign='left';return}
  if(r.id==='chal'){pbtn(r.x,r.y,r.w,r.h,'#5a3a7a');g.fillStyle='#fff';g.font='12px Pix,monospace';g.textAlign='center';g.fillText('Epreuves'+(S.chalNext?' (prochain : '+clT(S.chalNext).name+')':S.chal?' (en cours : '+clT(S.chal).name+')':''),r.x+r.w/2,r.y+r.h/2+4);g.textAlign='left';return}
  if(r.id==='forest'){pbtn(r.x,r.y,r.w,r.h,'#2f6a3a');g.fillStyle='#fff';g.font='12px Pix,monospace';g.textAlign='center';g.fillText('Forets'+(fGain()?'  (+'+fGain()+' or)':''),r.x+r.w/2,r.y+r.h/2+4);g.textAlign='left';return}
  if(r.id==='sanct'){pbtn(r.x,r.y,r.w,r.h,'#6a5020');g.fillStyle='#fff';g.font='12px Pix,monospace';g.textAlign='center';g.fillText('Sanctuaire',r.x+r.w/2,r.y+r.h/2+4);g.textAlign='left';return}
  if(r.id==='herb'){const c=S.herb&&S.herb.cur;g.fillStyle='#3a6a2a';pbtn(r.x,r.y,r.w,r.h);g.fillStyle='#fff';g.font=(r.w<70?'10':r.w<90?'11':'12')+'px Pix,monospace';g.textAlign='center';g.fillText(c?(r.w<70?'':'Herb ')+fmtT(hbLeft()):'Herbier',r.x+r.w/2,r.y+r.h/2+4);g.textAlign='left';return}
  if(r.id==='col'){g.fillStyle='#2f5a4a';pbtn(r.x,r.y,r.w,r.h);g.fillStyle='#fff';g.font=(r.w<70?'10':r.w<90?'11':'12')+'px Pix,monospace';g.textAlign='center';g.fillText(r.w<70?'Collec.':'Collection',r.x+r.w/2,r.y+r.h/2+4);g.textAlign='left';return}
  if(r.id==='ach'||r.id==='exp'||r.id==='imp'){g.fillStyle='#3a3a55';pbtn(r.x,r.y,r.w,r.h);g.fillStyle='#fff';g.font='12px Pix,monospace';g.textAlign='center';
   g.fillText(r.id==='ach'?'Succes':r.id==='exp'?'Exporter la sauvegarde':'Importer une sauvegarde',r.x+r.w/2,r.y+r.h/2+4);g.textAlign='left';return}
  if(r.id==='vm'||r.id==='va'||r.id==='vs'){const k=r.id[1],v=AU.vol[k];pbtn(r.x,r.y,r.w,r.h,v?'#2f4a6a':'#3a3a3a');g.fillStyle='#fff';g.font='12px Pix,monospace';g.fillText({m:'Musique',a:'Ambiance',s:'Bruitages'}[k],r.x+12,r.y+r.h/2+4);for(let i=0;i<3;i++){g.fillStyle=i<v?'#f2d649':'#1a1a24';g.fillRect(r.x+r.w-70+i*20,r.y+r.h-10-(i+1)*6,14,(i+1)*6)}return}
  if(r.id==='codex'){pbtn(r.x,r.y,r.w,r.h,'#6a5a2a');g.fillStyle='#fff';g.font='12px Pix,monospace';g.textAlign='center';g.fillText('Aide',r.x+r.w/2,r.y+r.h/2+4);g.textAlign='left';return}
  if(r.id==='opt'||r.id==='back'){g.fillStyle='#4a4a4a';pbtn(r.x,r.y,r.w,r.h);g.fillStyle='#fff';g.font='12px Pix,monospace';g.textAlign='center';g.fillText(r.id==='opt'?'Options':'Retour',r.x+r.w/2,r.y+r.h/2+4);g.textAlign='left';return}
  if(r.id==='oauto'){g.fillStyle=S.auto?'#6a4a20':'#3a3a3a';pbtn(r.x,r.y,r.w,r.h);g.fillStyle=S.auto?'#ffe680':'#fff';g.font='11px Pix,monospace';g.textAlign='center';g.fillText('Mode Auto : '+(S.auto?'oui':'non'),r.x+r.w/2,r.y+r.h/2+4);g.textAlign='left';return}
  if(r.id==='oconf'){const on=OPT.conf!==0;g.fillStyle=on?'#2f5a4a':'#3a3a3a';pbtn(r.x,r.y,r.w,r.h);g.fillStyle='#fff';g.font='12px Pix,monospace';g.textAlign='center';g.fillText('Apercu avant de poser : '+(on?'oui':'non'),r.x+r.w/2,r.y+r.h/2+4);g.textAlign='left';return}
  if(r.id==='otsz'){g.fillStyle='#4a3a6a';pbtn(r.x,r.y,r.w,r.h);g.fillStyle='#fff';g.font='12px Pix,monospace';g.textAlign='center';g.fillText('Taille du texte : '+['normale','grande','petite'][OPT.tsz|0],r.x+r.w/2,r.y+r.h/2+4);g.textAlign='left';return}
  if(r.id==='ofont'){g.fillStyle='#4a3a6a';pbtn(r.x,r.y,r.w,r.h);g.fillStyle='#fff';g.font='12px Pix,monospace';g.textAlign='center';g.fillText('Texte : '+(OPT.font?'classique (lisible)':'pixel'),r.x+r.w/2,r.y+r.h/2+4);g.textAlign='left';return}
  if(r.id==='onum'||r.id==='ofx'){const on=r.id==='onum'?OPT.nums:OPT.fx;g.fillStyle=on?'#2f5a4a':'#3a3a3a';pbtn(r.x,r.y,r.w,r.h);g.fillStyle='#fff';g.font='11px Pix,monospace';g.textAlign='center';g.fillText((r.id==='onum'?'Chiffres de degats : ':'Effets visuels : ')+(on?'oui':'non'),r.x+r.w/2,r.y+r.h/2+4);g.textAlign='left';return}
  if(r.id==='reset'){g.fillStyle=S.confirm?'#b03030':'#553';pbtn(r.x,r.y,r.w,r.h);g.fillStyle='#fff';g.font='12px Pix,monospace';g.textAlign='center';
   g.fillText(S.confirm?'Confirmer: tout effacer':'Reset complet',180,r.y+r.h/2+4);g.textAlign='left';return}
  const u=B.seedUpgrades.find(q=>q.key===r.id),lv=S.up[u.key],c=upCost(u),ok=S.seeds>=c&&lv<u.max;
  g.fillStyle=ok?'#3a5a8a':'#3a3a3a';pbtn(r.x,r.y,r.w,r.h);g.strokeStyle=ok?'#9cc0f0':'#666';0;
  g.fillStyle='#fff';g.font='12px Pix,monospace';g.fillText(u.label+'  niv. '+lv,r.x+8,r.y+15);g.font='10px Pix,monospace';g.fillStyle='#cfd8e8';g.fillText(u.desc,r.x+8,r.y+29);
  g.textAlign='right';g.fillStyle=ok?'#f2d649':'#888';g.font='12px Pix,monospace';g.fillText(lv>=u.max?'MAX':fmtI(c)+' graine'+(c>1?'s':''),r.x+r.w-8,r.y+15);g.textAlign='left'});
 menuRects().forEach(r=>{if(r.big&&((r.id==='xp'&&S.xp&&xpLeft()<=0)||(r.id==='herb'&&S.herb&&S.herb.cur&&Date.now()>=S.herb.cur.end))){g.fillStyle='#e04040';g.fillRect(r.x+r.w-16,r.y+6,10,10);g.fillStyle='#fff';g.fillRect(r.x+r.w-12,r.y+8,2,4);g.fillRect(r.x+r.w-12,r.y+13,2,2)}})
}
function tap(e){
 if(S.bi&&!S.menu&&!S.title){S.bi=null;return}
 if(ERR){try{const b=localStorage.getItem(SAVE+'b');if(b&&!sessionStorage.getItem('bk')){sessionStorage.setItem('bk','1');localStorage.setItem(SAVE,b)}else{localStorage.removeItem(SAVE);localStorage.removeItem(SAVE+'b')}}catch(x){}sessionStorage.removeItem('rl');location.reload();return}
 const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)*W/r.width,y=(e.clientY-r.top)*H/r.height;
 auInit();
 if(S.title){S.title=false;sfx('up');if((S.newsV||0)<NEWSV){if(S.tutDone)S.news=1;else S.newsV=NEWSV}if(REPAIRED){REPAIRED=0;toast('Sauvegarde reparee : record ramene a '+B.portal.repairCap+' (bug corrige)')}return}
 if(S.away){S.away=null;sfx('up');return}
 if(S.news){S.news=0;S.newsV=NEWSV;save();sfx('up');return}
 if(TIP&&S.pick===null&&!S.grow&&S.evo==null&&!S.menu&&!S.over&&y>H-140-(22+wrapT(TIP.s,40).length*14)&&y<H-140){TIP=null;return}
 if(!S.over&&!S.menu&&y>611&&x<172&&wrathOk()){if(S.wrathCd>0)toast('Colere de la foret : encore '+Math.ceil(S.wrathCd)+' s');else wrath();return}
 if(!S.over&&!S.menu&&y>606&&x>286){toggleSound();return}
 if(!S.over&&!S.menu&&y>606&&x>172&&x<=230){toggleMusic();return}
 if(!S.over&&!S.menu&&y>606&&x>232&&x<=286){S.speed=S.speed==2?1:2;return}
 if(S.view==='herb'){tapHerb(x,y);return}if(S.view==='sanct'){tapSanct(x,y);return}if(S.view==='forest'){tapForest(x,y);return}if(S.view==='chal'){tapChal(x,y);return}
 if(S.view==='xp'){tapXp(x,y);return}
 if(S.view==='codex'){tapCodex(x,y);return}
 if(S.view==='charm'){tapCharm(x,y);return}
 if(S.view==='col'&&x>246&&y<42){S.view='gard';return}
 if(S.view==='gard'){tapGard(x,y);return}
 if(S.view==='ach'&&y>48&&y<80){S.achTab=x<180?0:1;return}if(S.view==='ach'&&!S.achTab&&y>580&&y<612){{const np=Math.ceil(B.achievements.length/11);S.achP=((S.achP||0)+(x<180?-1:1)+np)%np}return}
 if(S.view==='col'&&RLY&&y>RLY+4&&y<RLY+82){const r=B.relics.list[(x<180?0:5)+Math.max(0,Math.min(4,Math.floor((y-RLY-6)/15)))];if(r)toast((S.relics||[]).includes(r.id)?r.name+' : '+r.desc:'Relique inconnue : boss, vague '+B.relics.minWave+'+');return}if(S.view==='ach'||S.view==='col'||S.view==='run'){S.view=null;return}
 if(S.view==='rt'){const h=rtRects().find(q=>x>q.x&&x<q.x+q.w&&y>q.y&&y<q.y+q.h);if(!h){S.view=null;return}const t=h.t,c=rtCost(t);if(!rtOpen(t)){toast('2e cercle : '+B.ringRow2+' niveaux du 1er cercle requis');return}if(rtL(t.key)<t.max&&ringFree()>=c){S.rt[t.key]=rtL(t.key)+1;if(t.key==='pousse'&&!S.wave)S.sap=Math.round(S.sap*(1+t.per*rtL(t.key))/(1+t.per*(rtL(t.key)-1)));sfx('up');save()}else toast(rtL(t.key)>=t.max?'Deja au maximum':'Il faut '+c+' anneaux libres');return}
 if(S.over||S.menu){const wasT=S.confirmT;S.confirmT=false;const hit=menuRects().find(q=>x>q.x&&x<q.x+q.w&&y>q.y&&y<q.y+q.h);
  if(!hit){S.confirm=false;return}
  if(hit.id==='main'){S.confirm=false;if(!S.over){S.seeds+=runSeeds()}S.stats.rebirths++;rebirth();save();return}
  if(hit.id==='trans'){const N=transGain();if(N<=0)return;if(!wasT){S.confirmT=true;toast('Touche encore: graines et talents remis a 0');return}S.rings+=N;S.stats.transc++;S.seeds=0;S.up=UP0();endRun();S=fresh(S);save();const nu=Object.values(B.guardians).filter(G=>G.rings&&S.rings>=G.rings&&S.rings-N<G.rings).map(G=>G.label);toast('+'+N+' anneaux !'+(nu.length?' Nouveau gardien : '+nu.join(', '):''));return}
  if(hit.id==='ach'){S.view='ach';return}
  if(hit.id.startsWith('tab')){S.mtab=+hit.id[3];S.confirm=false;return}
  if(hit.id==='rt'){S.view='rt';return}
  if(hit.id==='col'){S.view='col';return}
  if(hit.id==='charm'){S.view='charm';return}
  if(hit.id==='herb'){hbCheck();S.view='herb';return}if(hit.id==='chal'){S.view='chal';return}if(hit.id==='forest'){S.confirmF=false;S.view='forest';return}if(hit.id==='sanct'){if(!S.sanct)S.sanct={};S.view='sanct';return}
  if(hit.id==='xp'){S.view='xp';return}
  if(hit.id==='oauto'){S.auto=S.auto?0:1;toast(S.auto?'Esprit de la foret : pose, ameliorations et Colere automatiques':'Mode automatique coupe');return}
  if(hit.id==='oconf'){OPT.conf=OPT.conf===0?1:0;try{localStorage.setItem('sylveOpt',JSON.stringify(OPT))}catch(e){}return}
  if(hit.id==='otsz'){OPT.tsz=((OPT.tsz|0)+1)%3;try{localStorage.setItem('sylveOpt',JSON.stringify(OPT))}catch(e){}return}
  if(hit.id==='ofont'){OPT.font=OPT.font?0:1;try{localStorage.setItem('sylveOpt',JSON.stringify(OPT))}catch(e){}return}
  if(hit.id==='onum'||hit.id==='ofx'){if(hit.id==='onum')OPT.nums=OPT.nums?0:1;else OPT.fx=OPT.fx?0:1;try{localStorage.setItem('sylveOpt',JSON.stringify(OPT))}catch(e){}if(!OPT.fx){PART.length=0;FX.length=0}if(!OPT.nums)NUM.length=0;return}
  if(hit.id==='exp'){exportSave();return}
  if(hit.id==='imp'){importSave();return}
  if(hit.id==='portal'){S.portal=S.portal?0:1;toast(S.portal?'Prochaine renaissance : depart vague '+portalW()+' avec la seve correspondante':'Portail coupe : depart vague 1');return}
  if(hit.id==='vm'||hit.id==='va'||hit.id==='vs'){auVolStep(hit.id[1]);return}
  if(hit.id==='codex'){S.view='codex';S.cdx=null;return}
  if(hit.id==='opt'){S.view='opt';S.confirm=false;return}
  if(hit.id==='back'){S.view=null;S.confirm=false;return}
  if(hit.id==='close'){S.menu=false;S.confirm=false;return}
  if(hit.id==='reset'){if(S.confirm){localStorage.removeItem(SAVE);S=fresh(null)}else S.confirm=true;return}
  S.confirm=false;const u=B.seedUpgrades.find(q=>q.key===hit.id),c=upCost(u);
  if(S.seeds>=c&&S.up[u.key]<u.max){S.seeds-=c;S.up[u.key]++;sfx('up');save()}
  return}
 if(S.evo!=null){const u=S.guards.find(q=>q.slot==S.evo);S.evo=null;if(u&&y>530&&y<604){const k=x<180?0:1,c=evoCost();if(S.sap>=c&&u.evo==null){S.sap-=c;u.evo=k;S.evoSeen[u.type+'_'+k]=1;sfx('up');burst(slotPos(u.slot).x,slotPos(u.slot).y,'#f2d649',20);toast(B.evolution.paths[u.type][k].name+' !');save()}else if(u.evo==null)toast('Il faut '+fmtI(c)+' seve')}return}
 if(!S.menu&&!S.over&&S.tutDone&&x<214&&y>64&&y<(S.qOpen?166:88)){S.qOpen=!S.qOpen;return}
 if(!S.menu&&x>232&&x<354&&y<38){S.menu=true;S.pick=null;return}
 if(S.grow&&B.offering&&y>506&&y<531&&x>190){const c=offCost();if(S.sap>=c){S.sap-=c;S.off=(S.off||0)+1;const n=offGain();S.seeds+=n;S.texts.push({x:CX,y:CY-70,t:1.6,s:'+'+n+' graines'});burst(CX,CY-40,'#ffe680',14);sfx('up')}else toast('Offrande : il faut '+fmtN(c)+' seve');return}
 if(S.grow){const i=Math.floor((x-6)/88);if(y>530&&y<604&&i>=0&&i<4&&B.growth[i]){const q=B.growth[i],c=grCost(q);if(grL(q.key)>=q.max)toast('Maximum atteint');else if(S.sap>=c){S.sap-=c;S.gr[q.key]=grL(q.key)+1;if(q.key==='hp'){const a=S.maxhp/(1+q.per*(grL('hp')-1))*q.per;S.maxhp+=a;S.hp+=a}sfx('up');burst(CX,CY-30,'#8cc76a',6)}else toast('Il faut '+fmtN(c)+' seve');return}S.grow=false;return}
 if(S.pick===null&&!S.over&&!S.menu&&S.tutDone&&B.growth&&S.chal!=='calme'&&Math.hypot(x-CX,y-(CY-30))<38){S.grow=true;return}
 if(S.pick!==null){let bh=false;Object.keys(B.guardians).forEach((k,i)=>{const b=btn(i),G=B.guardians[k];if(x>b.x&&x<b.x+b.w&&y>b.y&&y<b.y+b.h)bh=true;
  if(x>b.x&&x<b.x+b.w&&y>b.y&&y<b.y+b.h&&!glk(G)&&OPT.conf!==0&&S.prev!==k){S.prev=k;sfx('ui');return}
  if(x>b.x&&x<b.x+b.w&&y>b.y&&y<b.y+b.h&&S.sap>=G.cost&&!glk(G)){S.prev=null;S.sap-=G.cost;{const sp=synPick(S.pick,k);S.guards.push({slot:S.pick,type:k,lv:1+rtL('racines'),cd:0});if(sp.length){S.synShow={t:4,s:[S.pick,...nbSlots(S.pick)]};S.seenSyn=S.seenSyn||{};sp.forEach(r=>S.seenSyn[r.name]=1);toast('Synergie avec le voisin : '+sp.map(r=>r.name+' '+r.txt).join(', '));sfx('up')}}qEv('place');S.pick=null;sfx('place')}});if(bh){if(S.pick!==null){const k=Object.keys(B.guardians).find((q,i)=>{const b=btn(i);return x>b.x&&x<b.x+b.w&&y>b.y&&y<b.y+b.h}),G=k&&B.guardians[k];if(G&&glk(G))toast('Gardien bloque');else if(G&&S.sap<G.cost&&S.prev===k)toast('Il faut '+G.cost+' seve')}return}}
 if(S.mig&&S.mig.length&&!S.over){const c=S.mig.find(c=>Math.abs(c.x-x)<24&&Math.abs(c.y-y)<22);if(c){c.got=1;S.stats.deer=(S.stats.deer||0)+1;const n=Math.max(1,Math.round(seedGainN(Math.max(S.wave,10))*B.migration.seeds)),sp=Math.round(B.migration.sap*(1+stage())*sapM());S.seeds+=n;S.sap+=sp;S.total+=sp;S.texts.push({x:c.x,y:c.y-14,t:1.5,s:'+'+n+' graines'});burst(c.x,c.y,'#ffe680',14);sfx('up');return}}
 const st=stage();let hit=false;
 for(let i=0;i<B.stages[st].slots;i++){const p=slotPos(i);if(Math.abs(x-p.x)<18&&Math.abs(y-p.y)<18){hit=true;
  const u=S.guards.find(q=>q.slot==i);
  if(!u){S.pick=S.pick===i?null:i;S.prev=null}
  else{const c=guCost(u);if(u.lv>=5&&u.evo==null&&B.evolution){if((S.best||0)>=B.evolution.minBest)S.evo=i;else toast('Evolution debloquee au record vague '+B.evolution.minBest)}else if(u.lv<5||(u.evo!=null&&u.lv<(B.maxLv||5))){if(S.sap>=c){S.sap-=c;u.lv++;qEv('up');sfx('up');if(u.lv>5){const p=slotPos(u.slot);S.texts.push({x:p.x,y:p.y-22,t:1.2,s:'niv '+u.lv})}}else if(u.lv>=5)toast('Niveau '+(u.lv+1)+' : '+fmtN(c)+' seve')}else if(u.lv>=(B.maxLv||5))toast('Niveau maximum');S.pick=null}
  break}}
 if(!hit&&y<540)S.pick=null;
}
let LP=null,INFO=null;
function fieldHit(x,y){if(!S||S.title||S.menu||S.over||S.away||S.news||S.pick!==null||S.grow||S.evo!=null||ERR)return null;for(let i=0;i<B.stages[stage()].slots;i++){const p=slotPos(i);if(Math.abs(x-p.x)<18&&Math.abs(y-p.y)<18){const u=S.guards.find(q=>q.slot==i);return u?{u}:null}}const m=S.mons.find(m=>m.hp>0&&Math.hypot(m.x-x,m.y-y)<16);return m?{m}:null}
function infoOf(h){if(h.u){const u=h.u,G=gEff(u),P=evoP(u),d=G.damage*(1+0.5*(u.lv-1))*dmgM()*auraM()*synD(u)*(1+chV(u.type,'dmg')),L=[(P?P.name:G.label)+'  niv '+u.lv];if(G.support)L.push('Aura +'+Math.round(G.support*(1+0.5*(u.lv-1))*100)+'% degats a tous'+(G.heal?', soin '+G.heal.toFixed(1)+' PV/s':''));if(G.zone)L.push('Ralentit de '+Math.round((1-G.slow)*100)+'% dans un rayon de '+Math.round(G.range*(1+0.05*(u.lv-1))));if(!G.support){L.push('Degats '+fmtN(d)+'   cadence '+(1/G.rate).toFixed(1)+'/s');L.push('Portee '+Math.round(G.range)+(G.multi?'   cibles '+G.multi:'')+(G.aoe?'   zone '+Math.round(G.aoe):''))}const sp=synPick(u.slot,u.type);if(sp.length)L.push('Synergie : '+sp.map(r=>r.name).join(', '));if(S.run&&S.run.dmg[u.type])L.push('Degats cette partie : '+fmtN(S.run.dmg[u.type]));return{L,c:G.color}}
 const m=h.m,T=B.monsters[m.k],nm=(T.label||m.k).split(' (')[0],L=[nm[0].toUpperCase()+nm.slice(1)+(m.gold?' (dore)':m.el?' (elite)':''),'PV '+fmtN(Math.max(0,m.hp))+' / '+fmtN(m.max)];const ab=[];if(T.armor)ab.push('armure '+Math.round(T.armor*100)+'%');if(T.fly)ab.push('vole');if(T.split)ab.push('se divise');if(T.blink)ab.push('se teleporte');if(T.shield)ab.push('bouclier');if(T.revive)ab.push('renait');if(T.summon)ab.push('invoque');if(T.noSlow)ab.push('insensible au ralenti');if(T.desc)ab.push(T.desc);if(T.p2)ab.push('sous 50 % : '+T.p2.desc2);if(ab.length)L.push(ab.join(', '));L.push('Degats a l arbre : '+fmtN(T.damage*(m.el?1.5:1)*(1+(B.dmgPerWave||0)*S.wave)));return{L,c:T.color}}
function drawInfo(){if(!INFO)return;const r=INFO.h.m&&INFO.h.m.hp<=0?null:infoOf(INFO.h);if(!r){INFO=null;return}const L=r.L,h=14+L.length*16;ppanel(14,70,332,h,'#1c1a2c');g.fillStyle=r.c||'#fff';g.fillRect(24,80,6,6);g.font='13px Pix,monospace';g.fillStyle='#f2d649';g.fillText(L[0],36,88);g.font='11px Pix,monospace';g.fillStyle='#ddd';L.slice(1).forEach((t,i)=>g.fillText(t,24,104+i*16))}
cv.addEventListener('pointerdown',e=>{const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)*W/r.width,y=(e.clientY-r.top)*H/r.height;INFO=null;const h=fieldHit(x,y);if(h){LP={e:{clientX:e.clientX,clientY:e.clientY},h,t:performance.now(),done:0};LP.to=setTimeout(()=>{if(LP){LP.done=1;INFO={h:LP.h};sfx('ui')}},420);if(h.m){clearTimeout(LP.to);LP.done=1;INFO={h};auInit()}return}tap(e)});
cv.addEventListener('pointerup',()=>{if(!LP)return;clearTimeout(LP.to);const l=LP;LP=null;if(l.done){if(l.h.u)setTimeout(()=>{INFO=null},1800);else setTimeout(()=>{if(INFO&&INFO.h===l.h)INFO=null},2500);return}tap(l.e)});
cv.addEventListener('pointercancel',()=>{if(LP){clearTimeout(LP.to);LP=null}INFO=null});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&S)save()});window.addEventListener('pagehide',()=>{if(S)save()});
fetch('data/balance.json?v='+BUILD,{cache:'no-store'}).then(r=>r.json()).then(b=>{B=b;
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
 S.title=true;if(RESTORED)toast('Sauvegarde abîmée : copie de secours chargée');
 let last=performance.now(),acc=0;
 (function loop(n){const dt=Math.min(0.1,(n-last)/1000);{const ft=n-last;if(ft>0&&ft<200){PERF.avg=PERF.avg*0.97+ft*0.03;if(PERF.avg>24)PERF.low=1;else if(PERF.avg<15)PERF.low=0}}last=n;
  try{if(!ERR){for(let k=0;k<(S.speed||1);k++)update(dt);draw();drawBI();acc+=dt;if(acc>5){save();acc=0}}else drawErr()}catch(e){ERR=String(e&&e.message||e)+' @'+String((e&&e.stack||'').split('\n')[0]).slice(-60);drawErr()}
  requestAnimationFrame(loop)})(last);
});
