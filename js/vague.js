// Sylve - Vague (v1.96) : une vague = 3 sortes de monstres au plus (B.maxTypes), tirees une vague a l'avance et montrees en dessins sur le bouton de la vague suivante ;
// bandeau unique a l'entree d'un monde (nom + icones) a la place de cinq messages. Etat : S.wp (sortes de la vague en cours), S.wpN {w,l,v} (vague suivante)
function wpList(w,bi){const ok=Object.entries(B.monsters).filter(([k,m])=>!m.boss&&w>=m.from&&(m.minBiome||0)<=bi),vo=varO(),o1=vo&&vo.only?ok.filter(([k,m])=>m[vo.only]):[];return o1.length?o1:ok}
function wpWt(k,bi){const m=B.monsters[k],q=B.biomes[bi].weights;return m.weight*(q&&q[k]!=null?q[k]:1)*mnW(k)}
function wpDraw(L,bi){let r=Math.random()*L.reduce((a,k)=>a+wpWt(k,bi),0);for(const k of L){r-=wpWt(k,bi);if(r<=0)return k}return L[0]}
function wpRoll(w,bi){let L=wpList(w,bi).map(e=>e[0]);const o=[];while(L.length&&o.length<(B.maxTypes||99)){const k=wpDraw(L,bi);o.push(k);L=L.filter(q=>q!==k)}return o}
// Appele par spawn(), apres le changement de monde et de chemin
function wpTick(bi){const N=S.wpN,key=(S.var||'')+'|'+(S.mn||'');S.wp=N&&N.w===S.wave&&N.v===key?N.l:wpRoll(S.wave,bi);S.wpN=biomeIdx(S.wave+1)===bi?{w:S.wave+1,l:wpRoll(S.wave+1,bi),v:key}:null}
function pickType(bi,big){const L0=S.wp&&S.wp.length?S.wp:wpRoll(Math.max(1,S.wave),bi),L=L0.filter(k=>!lcNo(k,big));return wpDraw(L.length?L:['ronceMonstre'],bi)}
// Icone de la capacite d'un monstre (null = aucune)
function monIc(m){return m.throw?'range':m.fly?'fly':m.plate||m.armor?'carapaces':m.guard?'rempart':m.heal||m.pulse||m.regen?'mhp':m.pack?'meute':m.split?'eclats':m.burrow?'racine':m.blink?'speed':m.phase?'nuit':m.shield?'cristal':null}
function monNm(k){return ((B.monsters[k]||{}).label||k).split(' (')[0]}
// Vague suivante : {l:[sortes], boss:cle ou null, mb:mini-boss, w}
function wvNext(){const w=(S.wave||0)+1,bi=biomeIdx(w);if(bi===biomeIdx(S.wave)&&!(S.wpN&&S.wpN.w===w))S.wpN={w,l:wpRoll(w,bi),v:(S.var||'')+'|'+(S.mn||'')};const bs=w%B.bossEvery===0,bk=B.biomes[bi].boss;return{w,bi,nw:bi!==biomeIdx(S.wave),l:S.wpN&&S.wpN.w===w?S.wpN.l:[],boss:bs?(B.monsters[bk]?bk:'boss'):null,mb:!!(B.miniboss&&!bs&&w>=B.miniboss.from&&w%B.miniboss.every===0)}}
function wvTxt(){const n=wvNext(),L=n.l.map(k=>{const a=monAb(B.monsters[k]);return monNm(k)+(a.length?' ('+a[0]+')':'')});return 'Vague '+n.w+' : '+(n.boss?'BOSS '+monNm(n.boss)+(L.length?', ':''):'')+(n.nw?'nouveau monde, '+B.biomes[n.bi].name:L.join(', '))+(n.mb?', et un mini-boss':'')+'.'}
// Dessins de la vague suivante, centres dans le cadre r
function drawWv(r){const n=wvNext(),I=[];if(n.boss)I.push({im:SPR[n.boss]||SPR.boss,b:'boss'});if(n.nw)I.push({ic:bIc(n.bi)});n.l.forEach(k=>I.push({im:SPR[k],b:monIc(B.monsters[k])}));if(n.mb)I.push({ic:'elite'});const m=I.length;if(!m)return;const s=Math.min(32,r.w/m);
 I.forEach((q,i)=>{const x=r.x+r.w/2+(i-(m-1)/2)*s,y=r.y+r.h/2-1;if(q.ic)icn(q.ic,x,y,Z15);else fitImg(q.im,x-2,y,s-5,24);if(q.b)icn(q.b,x+s/2-6,y+8,1)})}
// Bandeau d'entree d'un monde : nom, chemin, menace, seuil
let WB=null;function wbOpen(bi){WB={bi,t:3.6}}
function drawWb(dt){if(!WB)return;WB.t-=dt;if(WB.t<=0){WB=null;return}const bm=B.biomes[WB.bi],v=varO(),t=mnO(),a=Math.min(1,WB.t*2,(3.6-WB.t)*4),I=[];if(v)I.push([v.key,v.color,v.name]);if(t)I.push([t.key,'#e04040',t.name]);if(B.worldEntry&&entF(S.wave)>0)I.push(['mhp','#c8a0ff','+'+Math.round(B.worldEntry.hp*100)+' %']);
 g.globalAlpha=a;g.fillStyle='rgba(10,6,20,.78)';g.fillRect(0,132,W,I.length?82:46);g.fillStyle=bm.color||'#c9962a';g.fillRect(0,132,W,2);g.fillRect(0,132+(I.length?80:44),W,2);g.textAlign='center';g.font='24px Pix,monospace';const w=g.measureText(bm.name).width;icn(bIc(WB.bi),180-w/2-18,155,2);g.fillStyle='#fff6d8';g.fillText(bm.name,186,163);
 I.forEach((q,i)=>{const x=180+(i-(I.length-1)/2)*112;icBox(q[0],x-12,172,24,q[1]||'#6a4a2a',Z15);g.font='11px Pix,monospace';g.fillStyle='#e8e4f0';g.fillText(q[2],x,208,108)});g.textAlign='left';g.globalAlpha=1}
