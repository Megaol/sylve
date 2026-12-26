// Sylve - Benedictions (v1.57, chantier profondeur etape 1) : toutes les 5 vagues, choix 1 parmi 3, valable pour la partie.
// Donnees : B.boons (balance.json). Etat de partie : S.bn {cle:rang}, S.bnP (choix en attente), S.bnQ (choix en file, portail), S.bnW (derniere vague servie)
function bnT(k){const X=B.boons;return X?(k===X.generic.key?X.generic:X.list.find(q=>q.key===k)):null}
function bnL(k){return (S&&S.bn&&S.bn[k])||0}
// Resonance : chaque autre benediction portee de la meme famille renforce celle-ci (B.boons.reson). plus=1 : calcule comme si k etait deja portee
function bnFamN(k,plus){const X=B.boons,t=bnT(k);if(!t||!t.fam)return 0;return X.list.filter(q=>q.fam===t.fam&&(bnL(q.key)||(plus&&q.key===k))).length}
function bnRes(k,plus){const X=B.boons;return 1+(X.reson||0)*Math.max(0,bnFamN(k,plus)-1)}
function bnRaw(t,l){return Array.isArray(t.v)?t.v[Math.min(Math.max(l,1),t.v.length)-1]:t.v*l}
function bnV(k){const t=bnT(k),l=bnL(k);if(!t||!l)return 0;const v=bnRaw(t,l);return t.int?v:Math.min(t.cap||1e9,v*bnRes(k))}
function bnCol(k){const t=bnT(k),f=t&&B.boons.fams[t.fam];return f?f.color:'#8cc76a'}
function bnRom(n){return ['','I','II','III','IV','V'][n]||String(n)}
function bnPct(v){const p=v*100;return p>=10||Math.abs(p-Math.round(p))<0.01?String(Math.round(p)):p.toFixed(1)}
function bnDesc(t,l){const r=bnRes(t.key,1),v0=Array.isArray(t.v)?bnRaw(t,l):t.v,v=t.int?v0:Math.min(t.cap||1e9,v0*r);return t.desc.replace('{v}',bnPct(v)).replace('{n}',String(Math.round(v*10)/10)).replace('{c}',bnPct(t.cost||0)).replace('{p}',bnPct(Math.min(1,(t.pct||0)*(t.int?r:1)))).replace('{m}',String(t.mul||0))}
// Effets lus par le combat
function bnD(u){if(!S.bn)return 1;let m=1+bnV('bourgeon');const t=u.type,b=S.bn;
 if(b.meute){const n=S.guards.filter(q=>q.type===t).length-1;m*=n>0?1+bnV('meute')*n:1-bnT('meute').cost}
 if(b.canopee)m*=1+bnV('canopee')*new Set(S.guards.map(q=>q.type)).size;
 if(b.rempart){const R=bnT('rempart');m*=S.hp<S.maxhp*R.hp?1+bnV('rempart'):1-R.cost}
 if(b.venin&&bnT('venin').g.includes(t))m*=1-bnT('venin').cost;
 if(b.gel&&bnT('gel').g.includes(t))m*=1-bnT('gel').cost;
 return m}
function bnR(u){if(!S||!S.bn)return 1;return (S.bn.lianes&&u.type==='ronce'?1+bnV('lianes'):1)*(S.bn.brume?1-bnT('brume').cost:1)}
function bnRt(u){return S.bn&&S.bn.lianes&&u.type==='ronce'?1+bnT('lianes').cost:1}
function bnFog(m,T,d){const v=bnV('brume');if(!v||T.noSlow||d>bnT('brume').r)return;const f=1-v;m.slowF=m.slow>0?Math.min(m.slowF||1,f):f;m.slow=Math.max(m.slow,0.25)}
function drawBnFx(T){if(!bnL('brume')||!OPT.fx)return;const r=bnT('brume').r;g.globalAlpha=0.07+0.02*Math.sin(T*1.3);g.fillStyle='#9fdcff';g.beginPath();g.ellipse(CX,CY,r,r,0,0,6.283);g.fill();g.globalAlpha=0.35;g.strokeStyle='#9fdcff';g.setLineDash([2,7]);g.lineDashOffset=T*5;g.stroke();g.setLineDash([]);g.globalAlpha=1}
function bnMark(m){if(!S.bn||!S.bn.marque)return 1;return m.slow>0||m.stun>0?1+bnV('marque'):1-bnT('marque').cost}
function bnPierce(u,m,dmg,cr){const n=bnV('percant');if(!n)return;const t=bnT('percant');if(!t.g.includes(u.type))return;const L=S.mons.filter(q=>q!==m&&q.hp>0&&!(q.bur>0)&&Math.hypot(q.x-m.x,q.y-m.y)<t.r).sort((a,c)=>Math.hypot(a.x-m.x,a.y-m.y)-Math.hypot(c.x-m.x,c.y-m.y)).slice(0,n);let px=m.x,py=m.y;const pc=Math.min(1,t.pct*bnRes('percant'));L.forEach(o=>{hurt(o,dmg*pc,u,cr);if(OPT.fx)S.shots.push({x1:px,y1:py,x2:o.x,y2:o.y,t:0.12,c:'#f4ecd8'});px=o.x;py=o.y})}
// Budget commun : venin, ecorce et eclats ne retirent pas plus de B.boons.pctMax des PV max d'un monstre a eux tous (sinon les vagues ne comptent plus)
function bnBud(m,fr){const c=(B.boons.pctMax||0.5)*m.max,d=Math.max(0,Math.min(fr*m.max,c-(m.bp||0)));m.bp=(m.bp||0)+d;return d}
function bnPo(m,u){const v=bnV('venin');if(!v)return;const t=bnT('venin');if(!t.g.includes(u.type)||m.hp<=0)return;if(m.vn)return;m.vn=1;m.vr=bnBud(m,v*((B.monsters[m.k].boss||m.mb)?t.boss:1))/t.dur;m.vu=u;m.vt=t.dur}
function bnBark(){const v=bnV('ecorce');if(!v)return;const t=bnT('ecorce');S.mons.forEach(o=>{if(o.hp<=0||o.ec||Math.hypot(o.x-CX,o.y-CY)>t.r)return;o.ec=1;const h0=o.hp;hurt(o,bnBud(o,v*((B.monsters[o.k].boss||o.mb)?t.boss:1)),null,false);if(h0>o.hp)num(o.x,o.y-12,h0-o.hp,'#c080e0',true)});FX.push({k:'thorn',x:CX,y:CY-10,r:t.r,t:0,T:0.4})}
function bnShard(m){const v=bnV('eclats');if(!v||!(m.slow>0))return;const t=bnT('eclats');S.mons.forEach(o=>{if(o===m||o.hp<=0||o.bsh||Math.hypot(o.x-m.x,o.y-m.y)>t.r)return;o.bsh=1;hurt(o,bnBud(o,v*Math.min(1,m.max/o.max)*((B.monsters[o.k].boss||o.mb)?t.boss:1)),null,false)});if(OPT.fx)FX.push({k:'ring',x:m.x,y:m.y,r:6,R:t.r,c:'#9fdcff',t:0,T:0.35})}
function bnCr(u){const v=bnV('elite');return v&&bnT('elite').g.includes(u.type)?v:0}
function bnCrM(u){return bnL('elite')&&bnT('elite').g.includes(u.type)?bnT('elite').mul:2}
function bnKill(m){bnShard(m);const v=bnV('colere');if(v&&S.wrathCd>0)S.wrathCd=Math.max(0,S.wrathCd-v)}
function bnSlow(f){return S.bn&&S.bn.gel?Math.max(Math.min(f,B.boons.slowMin||0.2),f*(1-bnV('gel'))):f}
function bnGelT(){return S.bn&&S.bn.gel?0.5:1}
// Tirage, ouverture et prise
function bnAvail(t){return !t.need||t.need.some(k=>S.guards.some(u=>u.type===k)||!glk(B.guardians[k]))}
// Echange (v1.72, main pleine) : 'sw:ancienne:nouvelle', la nouvelle prend le rang de l'ancienne (aucun gain de puissance maximale). Le Pacte (PV max) n'entre ni ne sort par echange
function bnSw(k){if(typeof k!=='string'||k.slice(0,3)!=='sw:')return null;const a=k.split(':');return{o:a[1],n:a[2]}}
function bnNm(k){const w=bnSw(k);return w?'Echange : '+bnT(w.o).name+' > '+bnT(w.n).name:bnT(k).name}
function bnSwaps(own,ex){const X=B.boons,bn=S.bn,free=X.list.filter(t=>!bn[t.key]&&bnAvail(t)&&t.key!=='pacte').map(t=>t.key),sh=a=>a.map(v=>[Math.random(),v]).sort((a,b)=>a[0]-b[0]).map(v=>v[1]),O=sh(own.filter(t=>t.key!=='pacte').map(t=>t.key)),F=sh(free),r=[];
 O.forEach((o,i)=>{if(r.length<2&&F.length){const n=F[(i+r.length)%F.length];const k='sw:'+o+':'+n;if(!(ex&&ex.includes(k)))r.push(k)}});return r}
function bnSwap(k){const w=bnSw(k);if(!w)return false;const l=bnL(w.o);if(!l||bnL(w.n))return false;if(w.o==='pacte'||w.n==='pacte')return false;delete S.bn[w.o];S.bn[w.n]=l;S.stats.bnSw=(S.stats.bnSw||0)+1;return true}
function bnRoll(ex){const X=B.boons,bn=S.bn||{},own=X.list.filter(t=>bn[t.key]),sh=a=>a.map(v=>[Math.random()+(ex&&ex.includes(v)?1:0),v]).sort((a,b)=>a[0]-b[0]).map(v=>v[1]);
 const U=sh(own.filter(t=>bn[t.key]<X.ranks).map(t=>t.key)),N=own.length<X.max?sh(X.list.filter(t=>!bn[t.key]&&bnAvail(t)).map(t=>t.key)):[],o=[];
 if(U.length)o.push(U.shift());while(o.length<3&&N.length)o.push(N.shift());
 if(own.length>=X.max&&X.swap){const sw=bnSwaps(own,ex);while(o.length<2&&U.length)o.push(U.shift());if(sw.length)o.push(sw.shift());if(o.length<3)o.push(X.generic.key);if(o.length<3&&sw.length)o.push(sw.shift())}
 while(o.length<3&&U.length)o.push(U.shift());
 if(!o.length)return null;if(o.length<3)o.push(X.generic.key);return o.map(v=>[Math.random(),v]).sort((a,b)=>a[0]-b[0]).map(v=>v[1])}
// Relances : B.boons.rerolls par partie (S.bnR ; absent d'une vieille sauvegarde = plein)
function bnRr(){const X=B.boons;return S.bnR==null?(X&&X.rerolls)||0:S.bnR}
function bnReroll(){const P=S.bnP;if(!P||bnRr()<=0)return false;const o=bnRoll(P.o);if(!o)return false;S.bnR=bnRr()-1;if(P.tw&&!twCan())P.tw=0;P.o=o;P.sel=-1;P.t=0;P.s=0;sfx('ui');save();return true}
function bnDue(){const X=B.boons;return !!(X&&S.tutDone&&S.wave>=X.first&&S.wave%X.every===0&&(S.bnW||0)<S.wave)}
function bnOpen(){const X=B.boons;if(!X)return false;if(!S.bn)S.bn={};const o=bnRoll();if(!o){bnGive(X.generic.key);return false}S.bnP={o,sel:-1,t:0};S.pick=null;S.grow=false;S.evo=null;S.bnS=0;if(typeof INFO!=='undefined')INFO=null;if(typeof DRG!=='undefined')DRG=null;sfx('world');return true}
function bnGive(k){const t=bnT(k);if(!t)return;if(!S.bn)S.bn={};const first=!S.bn[k];S.bn[k]=(S.bn[k]||0)+1;if(k==='pacte'&&first){S.maxhp=Math.max(1,Math.round(S.maxhp*(1-t.cost)));S.hp=Math.min(S.hp,S.maxhp)}S.stats.boons=(S.stats.boons||0)+1}
// Double benediction (js/double.js) : P.tw = une 2e carte suit, contre des PV max
function bnTake(k){const P=S.bnP;bnTake1(k);if(P&&P.tw&&!S.bnP)twNext(P,k)}
function bnTake1(k){const w=bnSw(k);if(w){bnSwap(k);S.bnP=null;S.timer=Math.max(S.timer||0,1.2);const c=bnCol(w.n);burst(CX,CY-30,c,24);FX.push({k:'ring',x:CX,y:CY-20,r:10,R:90,c,t:0,T:0.6});toast(bnNm(k)+' '+bnRom(bnL(w.n)));sfx('up');save();return}const t=bnT(k);if(!t)return;bnGive(k);S.bnP=null;S.timer=Math.max(S.timer||0,1.2);const c=bnCol(k);burst(CX,CY-30,c,24);FX.push({k:'ring',x:CX,y:CY-20,r:10,R:90,c,t:0,T:0.6});toast('Benediction : '+t.name+(Array.isArray(t.v)?' '+bnRom(bnL(k)):' x'+bnL(k)));sfx('up');save()}
function bnTick(dt){const P=S.bnP,X=B.boons,d=dt/(S.speed||1);P.t+=d;P.a=(P.a||0)+d;P.s=(P.s||0)+d;const w=window.BNWAIT!=null?window.BNWAIT:X.autoWait;if(S.auto&&autoOk()&&P.t>=w){const A=P.o.filter(q=>!bnSw(q)),k=A.length?A[Math.floor(Math.random()*A.length)]:B.boons.generic.key;P.tw=0;bnTake(k);S.texts.push({x:180,y:0,t:3,s:"L'Esprit a choisi : "+bnNm(k)})}}
function bnPortal(W){const X=B.boons;if(!X)return;S.bnW=S.wave;S.bnQ=(S.bnQ||0)+Math.min(X.portalMax,Math.floor(W/X.portalPer))}
// Ecran de choix : 3 cartes, toucher une carte puis la retoucher pour confirmer
function bnRects(n){return Array.from({length:n},(_,i)=>({x:16,y:146+i*122,w:328,h:112}))}
function bnCard(r,k,sel,own){if(bnSw(k))return bnSwCard(r,k,sel);const t=bnT(k),X=B.boons,f=X.fams[t.fam],l=bnL(k),c=f?f.color:'#8cc76a',gen=!Array.isArray(t.v);
 ppanel(r.x,r.y,r.w,r.h,sel?'#2c3a26':'#221a2e');g.fillStyle=c;g.fillRect(r.x+5,r.y+5,6,r.h-10);if(sel){g.strokeStyle='#f2d649';g.lineWidth=2;g.strokeRect(r.x+1,r.y+1,r.w-2,r.h-2);g.lineWidth=1}
 g.textAlign='left';g.font='16px Pix,monospace';g.fillStyle='#f4ecd8';g.fillText(t.name,r.x+20,r.y+25);
 g.font='11px Pix,monospace';g.textAlign='right';g.fillStyle=c;g.fillText(own?(gen?'x'+l:'Rang '+bnRom(l)):gen?(l?'x'+l+' > x'+(l+1):'Bonus'):l?'Rang '+bnRom(l)+' > '+bnRom(l+1):'Nouveau',r.x+r.w-12,r.y+24);g.textAlign='left';
 g.font='10px Pix,monospace';g.fillStyle=c;{const n=bnFamN(k,1);g.fillText(f?'Famille '+f.name+(n>1?' x'+n+' : resonance +'+bnPct((n-1)*(X.reson||0))+' %':''):'Toujours utile',r.x+20,r.y+40)}
 g.fillStyle='#ddd';if(own){g.font='10px Pix,monospace';wrapT(bnDesc(t,l),56).slice(0,Math.max(1,Math.floor((r.h-46)/13))).forEach((s,i)=>g.fillText(s,r.x+20,r.y+55+i*13))}else{g.font='11px Pix,monospace';wrapT(bnDesc(t,l+1),48).slice(0,3).forEach((s,i)=>g.fillText(s,r.x+20,r.y+58+i*15))}
 if(sel){g.textAlign='center';g.font='12px Pix,monospace';g.fillStyle='#f2d649';g.fillText(S.bnP&&S.bnP.tw?'Touche encore : 1re carte (la 2e ensuite)':'Touche encore pour confirmer',r.x+r.w/2,r.y+r.h-8);g.textAlign='left'}}
function bnSwCard(r,k,sel){const w=bnSw(k),t=bnT(w.n),o=bnT(w.o),X=B.boons,f=X.fams[t.fam],l=bnL(w.o),c=f?f.color:'#8cc76a';
 ppanel(r.x,r.y,r.w,r.h,sel?'#2c3a26':'#221a2e');g.fillStyle=bnCol(w.o);g.fillRect(r.x+5,r.y+5,6,(r.h-10)/2);g.fillStyle=c;g.fillRect(r.x+5,r.y+r.h/2,6,(r.h-10)/2);if(sel){g.strokeStyle='#f2d649';g.lineWidth=2;g.strokeRect(r.x+1,r.y+1,r.w-2,r.h-2);g.lineWidth=1}
 g.textAlign='left';g.font='16px Pix,monospace';g.fillStyle='#f4ecd8';g.fillText(t.name,r.x+20,r.y+25);g.font='11px Pix,monospace';g.textAlign='right';g.fillStyle='#f2d649';g.fillText('Echange, rang '+bnRom(l),r.x+r.w-12,r.y+24);g.textAlign='left';
 g.font='10px Pix,monospace';g.fillStyle=bnCol(w.o);g.fillText('Remplace '+o.name+' '+bnRom(l)+(f?' (famille '+f.name+')':''),r.x+20,r.y+40);
 g.fillStyle='#ddd';g.font='11px Pix,monospace';wrapT(bnDesc(t,l),48).slice(0,3).forEach((s,i)=>g.fillText(s,r.x+20,r.y+58+i*15));
 if(sel){g.textAlign='center';g.font='12px Pix,monospace';g.fillStyle='#f2d649';g.fillText(S.bnP&&S.bnP.tw?'Touche encore : 1re carte (la 2e ensuite)':'Touche encore pour confirmer',r.x+r.w/2,r.y+r.h-8);g.textAlign='left'}}
function bnOwned(){const X=B.boons,L=X.list.filter(t=>bnL(t.key)).map(t=>t.name+' '+bnRom(bnL(t.key)));if(bnL(X.generic.key))L.push(X.generic.name+' x'+bnL(X.generic.key));return L}
function drawBoon(){const P=S.bnP,X=B.boons;if(!P||!X)return;g.fillStyle='rgba(10,6,20,.82)';g.fillRect(0,0,W,H);g.textAlign='center';pbanner(P.n2?'Ta 2e benediction':'Benediction de la foret',180,92,'#3a5a2a');
 g.font='11px Pix,monospace';g.fillStyle='#e8d9a0';g.fillText(P.n2?'Choisis encore une carte, payee avec une relance':S.wave>0&&S.wave%X.every===0&&S.wave!==(S.pStart||0)-1?'Vague '+S.wave+' terminee : choisis-en une pour cette partie':S.wave?'Choisis-en une pour cette partie':'Nouvelle partie : choisis ta premiere benediction',180,122);g.fillStyle='#8a8a98';g.fillText('Elle reste jusqu a ta prochaine renaissance',180,136);g.textAlign='left';
 bnRects(P.o.length).forEach((r,i)=>bnCard(r,P.o[i],P.sel===i,0));
 g.textAlign='center';g.font='10px Pix,monospace';const O=bnOwned(),n=X.list.filter(t=>bnL(t.key)).length;g.fillStyle='#b8f080';if(O.length){const L=wrapT('Tu portes ('+n+'/'+X.max+') : '+O.join(', '),64);L.slice(0,2).forEach((s,i)=>g.fillText(s,180,520+i*12))}else g.fillText('Jusqu a '+X.max+' benedictions differentes, rang '+bnRom(X.ranks)+' au plus',180,520);
 if(X.reson){g.fillStyle='#8a8a98';g.fillText('Resonance : +'+bnPct(X.reson)+' % d effet par autre carte de la meme famille',180,548)}
 if(X.rerolls&&!P.n2){const rr=bnRr(),r=bnRrRect();pbtn(r.x,r.y,r.w,r.h,rr>0?'#3a4a6a':'#33333a');g.font='12px Pix,monospace';g.fillStyle=rr>0?'#fff':'#888';g.fillText('Relancer ('+rr+')',r.x+r.w/2,r.y+17,r.w-8);g.font='10px Pix,monospace'}drawTwin();
 if(S.auto&&autoOk()){const w=window.BNWAIT!=null?window.BNWAIT:X.autoWait;g.fillStyle='#e0b070';g.fillText("Mode Auto : l'Esprit choisira au hasard dans "+Math.max(0,Math.ceil(w-P.t))+' s',180,600)}g.textAlign='left'}
function bnTap(x,y){const P=S.bnP,X=B.boons;if((P.a||0)<X.lock)return;if(twTap(x,y))return;{const r=bnRrRect();if(X.rerolls&&!P.n2&&y>r.y-4&&y<r.y+r.h+4&&x>r.x-4&&x<r.x+r.w+4){if(!bnReroll())toast('Plus de relance pour cette partie');return}}const i=bnRects(P.o.length).findIndex(r=>x>r.x&&x<r.x+r.w&&y>r.y&&y<r.y+r.h);if(i<0){P.sel=-1;return}if(P.sel===i){if((P.s||0)>=0.3)bnTake(P.o[i]);return}P.sel=i;P.s=0;P.t=0;sfx('ui')}
// Rappel en jeu : pastilles sous le bouton Zoom, toucher pour relire ses benedictions
function bnKeys(){const X=B.boons;if(!X||!S.bn)return [];const K=X.list.filter(t=>bnL(t.key)).map(t=>t.key);if(bnL(X.generic.key))K.push(X.generic.key);return K}
function drawBnHud(){const K=bnKeys();if(!K.length)return;K.forEach((k,i)=>{const x=344-i*14,y=93,l=Math.min(3,bnL(k));g.fillStyle='#2b1d2a';g.fillRect(x-1,y-1,12,12);g.fillStyle=bnCol(k);g.fillRect(x,y,10,10);g.fillStyle='#2b1d2a';for(let j=0;j<l;j++)g.fillRect(x+1+j*3,y+6,2,3);g.fillStyle='#fff';for(let j=0;j<l;j++)g.fillRect(x+1+j*3,y+6,2,2)})}
function bnHudHit(x,y){const n=bnKeys().length;return n>0&&y>88&&y<108&&x>344-n*14}
function drawBnList(){const K=bnKeys();if(!K.length){S.bnS=0;return}g.fillStyle='rgba(10,6,20,.82)';g.fillRect(0,0,W,H);g.textAlign='center';pbanner('Tes benedictions',180,58,'#3a5a2a');g.textAlign='left';const h=Math.min(92,Math.floor(500/K.length)-6);K.forEach((k,i)=>bnCard({x:16,y:80+i*(h+6),w:328,h},k,false,1));g.textAlign='center';g.font='12px Pix,monospace';g.fillStyle='#8a8a7a';g.fillText('Touche pour fermer',180,H-30);g.textAlign='left'}
