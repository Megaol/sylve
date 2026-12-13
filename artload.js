// Style "jaquette" : images Recraft reduites (art.js). ARTON=false pour revenir aux sprites dessines en code.
const ARTON=true;
(function(){if(!ARTON||typeof ART==='undefined')return;
const px=(im,s,cell)=>{const cw=Math.max(2,Math.round(im.width*s/cell)),ch=Math.max(2,Math.round(im.height*s/cell));const h=document.createElement('canvas');h.width=cw;h.height=ch;const hg=h.getContext('2d');hg.imageSmoothingQuality='high';hg.drawImage(im,0,0,cw,ch);
 const d=hg.getImageData(0,0,cw,ch),p=d.data;for(let i=0;i<p.length;i+=4){p[i+3]=p[i+3]>110?255:0;for(let j=0;j<3;j++)p[i+j]=Math.min(255,Math.round(p[i+j]/40)*40)}hg.putImageData(d,0,0);
 const o=document.createElement('canvas');o.width=cw*cell;o.height=ch*cell;const og=o.getContext('2d');og.imageSmoothingEnabled=false;og.drawImage(h,0,0,o.width,o.height);return o};
const TREES=[];const od=drawTree;
for(const k in ART){const im=new Image();im.onload=()=>{try{
 if(k.startsWith('bg')){BGS[+k[2]]=px(im,2,4)}
 else if(k[0]=='t'&&k.length==2){TREES[+k[1]]=px(im,1.5,3)}
 else SPR[k]=px(im,1,3)}catch(e){}};im.src=ART[k]}
drawTree=function(g,cx,cy,st,bi){const t=TREES[Math.min(st,4)];if(!t)return od(g,cx,cy,st,bi);
 shadow(g,cx+4,cy+14,t.width*0.35,t.height*0.06);g.drawImage(t,Math.round(cx-t.width/2),Math.round(cy+16-t.height))};
})();
