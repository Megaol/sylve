// Style "jaquette" : images Recraft reduites (art.js). ARTON=false pour revenir aux sprites dessines en code.
const ARTON=true;
(function(){if(!ARTON||typeof ART==='undefined')return;
const pix=(im,sc)=>{const h=document.createElement('canvas');h.width=Math.max(1,Math.round(im.width/2));h.height=Math.max(1,Math.round(im.height/2));const hg=h.getContext('2d');hg.imageSmoothingQuality='high';hg.drawImage(im,0,0,h.width,h.height);
 const o=document.createElement('canvas');o.width=h.width*2*sc;o.height=h.height*2*sc;const og=o.getContext('2d');og.imageSmoothingEnabled=false;og.drawImage(h,0,0,o.width,o.height);return o};
const TREES=[];const od=drawTree;
for(const k in ART){const im=new Image();im.onload=()=>{try{
 if(k.startsWith('bg')){const o=document.createElement('canvas');o.width=360;o.height=640;const og=o.getContext('2d');og.imageSmoothingEnabled=false;og.drawImage(im,0,0,360,640);BGS[+k[2]]=o}
 else if(k[0]=='t'&&k.length==2){TREES[+k[1]]=pix(im,1.5)}
 else SPR[k]=pix(im,1)}catch(e){}};im.src=ART[k]}
drawTree=function(g,cx,cy,st,bi){const t=TREES[Math.min(st,4)];if(!t)return od(g,cx,cy,st,bi);
 shadow(g,cx+4,cy+14,t.width*0.35,t.height*0.06);g.drawImage(t,Math.round(cx-t.width/2),Math.round(cy+16-t.height))};
})();
