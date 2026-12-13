// Sylve - pixel art dessine en code (aucun asset externe, aucune licence). Chaque sprite = grille de lettres.
const PAL={r:'#c0504a',w:'#f4ecd8',s:'#e8d9a0',k:'#1e1e24',y:'#f2d649',o:'#e08a2a',p:'#7a4aa0',g:'#3f7a3a',t:'#e8d9a0',b:'#5a5a8a',n:'#8a5a2a',l:'#d9b98a',x:'#9aa0a8'};
function hx(c){return[1,3,5].map(i=>parseInt(c.substr(i,2),16))}
function adj(c,d){return'rgb('+hx(c).map(v=>Math.max(0,Math.min(255,v+d))).join(',')+')'}
// Sprite avec relief : lumiere haut-gauche, ombre bas-droite, contour sombre
function mk(rows,sc){const h=rows.length,w=rows[0].length,c=document.createElement('canvas');c.width=(w+2)*sc;c.height=(h+2)*sc;const x=c.getContext('2d');
 const on=(i,j)=>i>=0&&j>=0&&i<w&&j<h&&rows[j][i]!=='.';
 for(let j=-1;j<=h;j++)for(let i=-1;i<=w;i++){let col=null;
  if(on(i,j)){col=PAL[rows[j][i]];if(!on(i,j-1)||!on(i-1,j))col=adj(col,45);else if(!on(i,j+1)||!on(i+1,j))col=adj(col,-55)}
  else if(on(i+1,j)||on(i-1,j)||on(i,j+1)||on(i,j-1))col='#14101c';
  if(col){x.fillStyle=col;x.fillRect((i+1)*sc,(j+1)*sc,sc,sc)}}
 return c}
const SPR={
 archer:mk(["....rrrr....","..rrrrrrrr..",".rrwwrrrwwr.","rrwwwrrrrwwr","rrrrrrrrrrrr","rrrrrrrrrrrr","..ssssssss..","..ssksssks..","..ssssssss..","..ssssssss..","...ssssss...","............"],2),
 luciole:mk(["............","..ww....ww..",".wwww..wwww.",".wwww..wwww.","..ww.yy.ww..","....yyyy....","...yyyyyy...","...yykkyy...","...yyyyyy...","....oooo....",".....oo.....","............"],2),
 ronce:mk(["t....t...t..","pt..ptt.pt..","ppt.ppppppt.",".pppppgpppp.","tpppgggpppt.","pppgggggpppp","tppgggggpppt",".pppgggpppp.","..pppppppp..","...g.gg.g...","..gg.gg.gg..","............"],2),
 ronceMonstre:mk(["..k..k..",".kkkkkk.","kkwkkwkk","kkkkkkkk","kkrrrrkk",".kkkkkk.",".k.kk.k.","........"],2),
 corbeau:mk(["b......b","bb.bb.bb","bbbbbbbb",".bbwbwb.","..bbbb..","...yy...","........","........"],2),
 limace:mk(["......k.k.","......n.n.",".nnnnnnnnn","nnllnnnnnn","nnnnnnnnnn",".llllllll."],2),
 abeille:mk(["............","...ww..ww...","..wwww.www..","...ww...ww..","...yyyyyy...","..yykyykyy..","..yyyyyyyy..","..kkkkkkkk..","..yyyyyyyy..","...yykkyy...","....kyyk....","............"],2),
 chouette:mk(["..n......n..","..nn....nn..","..nnnnnnnn..",".nwwwnnwwwn.",".nwkwyywkwn.",".nnwwnnwwnn.",".nnllllllnn.","nnnllllllnnn","nnnllnnllnnn",".nnllllllnn.","..nn.yy.nn..","............"],2),
 bucheron:mk(["...kkkk...","..kkkkkk..","..llllll..","..lkllkl..","..nnnnnn..",".rrrrrrr.x","rrrrrrrrxx",".rrrrrrr.x","..kk..kk..","..kk..kk.."],2),
 boss:mk(["...kkkk...","..kkkkkk..","..llllll..","..lkllkl..","..nnnnnn..",".rrrrrrr.x","rrrrrrrrxx",".rrrrrrr.x","..kk..kk..","..kk..kk.."],4)
};
// Fond : herbe, clairiere de terre autour de l'arbre, touffes, bords assombris
const BG=(()=>{const c=document.createElement('canvas');c.width=360;c.height=640;const x=c.getContext('2d'),G=['#4a8a50','#448450','#509656','#3f7a48'],D=['#7a5a38','#70522f','#84633f','#6a4c2c'];let s=7;
 const rnd=()=>(s=(s*16807)%2147483647)/2147483647;
 for(let j=0;j<160;j++)for(let i=0;i<90;i++){const px=i*4+2,py=j*4+2,d=Math.hypot((px-180)/150,(py-315)/130);
  x.fillStyle=d<1?D[Math.floor(rnd()*4)]:G[Math.floor(rnd()*4)];x.fillRect(i*4,j*4,4,4);
  if(d>=1&&d<1.07){x.fillStyle='#2f5f38';x.fillRect(i*4,j*4,4,4)}
  if(d<0.55&&rnd()<0.08){x.fillStyle='#8f6e48';x.fillRect(i*4,j*4,4,4)}}
 for(let k=0;k<90;k++){const px=Math.floor(rnd()*88)*4,py=Math.floor(rnd()*156)*4;if(Math.hypot((px-180)/150,(py-315)/130)<1.1)continue;
  x.fillStyle='#2f6a3a';x.fillRect(px,py+4,4,4);x.fillRect(px+8,py+4,4,4);x.fillStyle='#5aaa62';x.fillRect(px+4,py,4,8)}
 for(let k=0;k<34;k++){const px=Math.floor(rnd()*88)*4,py=Math.floor(rnd()*156)*4;if(Math.hypot((px-180)/150,(py-315)/130)<1.1)continue;
  x.fillStyle=rnd()<0.5?'#f4ecd8':'#f2d649';x.fillRect(px,py,4,4);x.fillStyle='#d98ac0';if(rnd()<0.3)x.fillRect(px+4,py,4,4)}
 const gr=x.createRadialGradient(180,320,180,180,320,460);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(0,10,0,.55)');x.fillStyle=gr;x.fillRect(0,0,360,640);
 return c})();
function shadow(g,x,y,rx,ry){g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.ellipse(x,y,rx,ry,0,0,6.283);g.fill()}
// Arbre en volume : touffes de feuillage eclairees en haut a gauche, tronc avec ecorce
function drawTree(g,cx,cy,st,dark){
 const C=6,trunkH=2+st*1.5,tw=(st>=3?3:2)*C,Rc=2.5+st*1.2,top=cy-trunkH*C+8,base=cy+8;
 shadow(g,cx+6,base+2,Rc*C*1.1,Rc*C*0.32);
 g.fillStyle='#6b4a2b';g.fillRect(cx-tw/2,top,tw,base-top);
 g.fillStyle='#8f6638';g.fillRect(cx-tw/2,top,C/2,base-top);
 g.fillStyle='#43301c';g.fillRect(cx+tw/2-C/2,top,C/2,base-top);
 for(let y=top+C;y<base-C;y+=C*2){g.fillStyle='#4f381f';g.fillRect(cx-tw/2+C,y,C/2,C)}
 g.fillStyle='#6b4a2b';g.fillRect(cx-tw/2-C/2,base-C/2,C/2,C/2);g.fillRect(cx+tw/2,base-C/2,C/2,C/2);
 const pal=dark>0.5?['#4a8a5a','#2c5a34','#1c3a24','#12261a']:['#7ad070','#46a852','#2f8040','#1e5a2c'];
 const blobs=[[0,-0.2,1],[-0.55,0.15,0.7],[0.55,0.15,0.7],[0,-0.7,0.65],[-0.4,-0.45,0.6],[0.4,-0.45,0.6]];
 blobs.forEach(([bx,by,br])=>{const r=Rc*br,ox=cx+bx*Rc*C,oy=top-Rc*C*0.35+by*Rc*C;
  for(let j=-Math.ceil(r);j<=Math.ceil(r);j++)for(let i=-Math.ceil(r);i<=Math.ceil(r);i++){const d=Math.hypot(i,j)/r;if(d>1)continue;
   const v=(i+j)/(r*1.5)+((i*7+j*13)%3)*0.08;let k=v<-0.4?0:v<0.15?1:v<0.55?2:3;if(d>0.88&&v>0)k=3;
   g.fillStyle=pal[k];g.fillRect(Math.round(ox+i*C-C/2),Math.round(oy+j*C-C/2),C,C)}});
}
