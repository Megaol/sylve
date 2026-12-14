// Style unique : une palette, une grille de CELL px, sol en tuiles. Utilise ART (art.js) pour les sprites.
const PXP='1b1a24 2d2a3a 3c2a50 6a4a80 9a7ab0 1f3b2a 234a45 2f5a35 4a8040 76a64a a8c85a 3b2a22 5c3d2e 85583a b07d50 d8a86c efe3c0 f7f1dc 7a2a32 c04a3c e8825a f0c850 fff0a0 2e4a78 5a86b8 a0c8e8 dff0ff 4a4a52 8a8a90 c4c4c8 e89aa8 2a3a2a 3a4a3a 566a48 8a9a70'.split(' ').map(h=>[parseInt(h.substr(0,2),16),parseInt(h.substr(2,2),16),parseInt(h.substr(4,2),16)]);
const CELL=3;
function pxNear(r,g,b){let bi=0,bd=1e9;for(let i=0;i<PXP.length;i++){const p=PXP[i],d=(p[0]-r)**2*.3+(p[1]-g)**2*.59+(p[2]-b)**2*.11;if(d<bd){bd=d;bi=i}}return PXP[bi]}
function pxSprite(im,cells){const ch=cells,cw=Math.max(2,Math.round(im.width*cells/im.height));const h=document.createElement('canvas');h.width=cw;h.height=ch;const hg=h.getContext('2d');hg.imageSmoothingQuality='high';hg.drawImage(im,0,0,cw,ch);
 const d=hg.getImageData(0,0,cw,ch),p=d.data;for(let i=0;i<p.length;i+=4){if(p[i+3]<120){p[i+3]=0;continue}p[i+3]=255;const c=pxNear(p[i],p[i+1],p[i+2]);p[i]=c[0];p[i+1]=c[1];p[i+2]=c[2]}hg.putImageData(d,0,0);
 const o=document.createElement('canvas');o.width=cw*CELL;o.height=ch*CELL;const og=o.getContext('2d');og.imageSmoothingEnabled=false;og.drawImage(h,0,0,o.width,o.height);return o}
// sol en tuiles : bi = biome
function pxGround(bi){const W=120,H=214,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');let s=7+bi*13;const R=()=>(s=(s*1664525+1013904223)>>>0)/4294967296;
 const T=[['#2f5a35','#2a5130','#356336','#4a8040'],['#2a3a2a','#263626','#304230','#3a4a3a'],['#a0c8e8','#94bcdc','#b4d4ec','#dff0ff'],['#1b1a24','#211f2c','#2d2a3a','#3c2a50']][bi];
 const ring=['#85583a','#76503a','#5c3d2e','#b07d50'];
 for(let j=0;j<H;j+=2)for(let i=0;i<W;i+=2){const r=R();x.fillStyle=T[r<.55?0:r<.8?1:r<.93?2:3];x.fillRect(i,j,2,2)}
 for(let k=0;k<260;k++){const i=(R()*W)|0,j=(R()*H)|0;x.fillStyle=T[3];x.fillRect(i,j,1,2);x.fillRect(i-1,j+1,1,1)}
 const cx=60,cy=102;for(let j=0;j<H;j++)for(let i=0;i<W;i++){const dx=(i-cx)/46,dy=(j-cy)/40,d=dx*dx+dy*dy;if(d<1){const r=R();x.fillStyle=d<.9?ring[r<.6?0:r<.85?1:3]:ring[2];x.fillRect(i,j,1,1)}}
 const fl=bi==0?['#f7f1dc','#f0c850','#e89aa8']:bi==1?['#a0c8e8','#8a9a70','#c4c4c8']:bi==2?['#ffffff','#a0c8e8','#5a86b8']:['#9a7ab0','#6a4a80','#e8825a'];
 for(let k=0;k<40;k++){const i=(R()*W)|0,j=(R()*H)|0,dx=(i-cx)/46,dy=(j-cy)/40;if(dx*dx+dy*dy<1.05)continue;x.fillStyle=fl[k%3];x.fillRect(i,j,1,1);x.fillStyle=fl[(k+1)%3];x.fillRect(i+1,j,1,1)}
 const g=x.createRadialGradient(60,107,50,60,107,125);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(10,8,20,.55)');x.fillStyle=g;x.fillRect(0,0,W,H);
 const o=document.createElement('canvas');o.width=360;o.height=642;const og=o.getContext('2d');og.imageSmoothingEnabled=false;og.drawImage(c,0,0,360,642);return o}
