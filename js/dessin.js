// Sylve - Dessin : draw(), HUD, bandeaux, ecrans de menu (decoupe de game.js, v1.23 ; ordre de chargement dans index.html)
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
const NEWS=[['Boss a 2 phases','Sous 50 % de vie, chaque boss gagne un nouveau pouvoir. Entree en scene !','#e04040'],['Le Saule','10e gardien (5 Anneaux) : ralentit autour de lui et soigne l\'arbre.','#8cdc8c'],['Chamane','Vague 80+ : soigne les monstres proches. Tes gardiens le visent en premier.','#8cc76a'],['Defi du jour','3 medailles par jour : Bronze, Argent, Or (+1 charme).','#f2d649'],['Plus vivant','Arbre au vent, morts animees, nouvelles formes evoluees.','#d8b8ff'],['Icone','Nouvelle icone et ecran de lancement : re-ajoute Sylve a l\'ecran d\'accueil.','#ffffff']];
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
 const mm=Math.floor(R.t/60),ss=String(Math.floor(R.t%60)).padStart(2,'0'),L=[['Vague atteinte',S.wave+(S.wave>=S.best?' (record !)':'  (record '+S.best+')')],['Duree',mm+' min '+ss+' s'],['Monstres tues',R.k],['Boss vaincus',R.b],['Graines gagnees','+'+S.gained+(endurM()>1.005?' (endurance +'+Math.round((endurM()-1)*100)+'%)':'')],['Seve recoltee',fmtN(R.sap||0)],['Synergies / charmes',Math.round(S.guards.reduce((a,u)=>a+synPick(u.slot,u.type).length,0)/2)+' / '+Object.values(S.chEq||{}).filter(v=>v).length]];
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
