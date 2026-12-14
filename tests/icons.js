// Genere les icones et les ecrans de lancement iPhone a partir des sprites du jeu
// Usage : node tests/icons.js  (ecrit icons/*.png ; les balises sont dans index.html)
const {chromium}=require('playwright');const http=require('http'),fs=require('fs'),path=require('path');const ROOT=path.join(__dirname,'..');
const srv=http.createServer((q,r)=>{const f=path.join(ROOT,decodeURIComponent(q.url.split('?')[0]).replace(/\/$/,'/index.html'));fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end();return}r.writeHead(200,{'content-type':f.endsWith('.js')?'text/javascript':f.endsWith('.json')?'application/json':f.endsWith('.woff2')?'font/woff2':'text/html'});r.end(d)})}).listen(0);
// [largeur, hauteur, echelle] des ecrans d'iPhone (portrait)
const SPLASH=[[750,1334,2],[828,1792,2],[1125,2436,3],[1170,2532,3],[1179,2556,3],[1206,2622,3],[1242,2688,3],[1284,2778,3],[1290,2796,3],[1320,2868,3]];
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:360,height:640}});
 await p.goto(`http://localhost:${srv.address().port}/index.html`);await p.waitForTimeout(1500);
 const out=await p.evaluate(async(SPLASH)=>{await document.fonts.ready;const R={};
  const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.imageSmoothingEnabled=false;return [c,x]};
  const sky=(x,w,h)=>{const gr=x.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#14201a');gr.addColorStop(0.6,'#1b2a1f');gr.addColorStop(1,'#24361f');x.fillStyle=gr;x.fillRect(0,0,w,h)};
  const stars=(x,w,h,n,s)=>{let r=7;const rnd=()=>(r=(r*16807)%2147483647)/2147483647;for(let i=0;i<n;i++){x.fillStyle=rnd()<0.3?'#f2d649':'#9ad06e';x.globalAlpha=0.3+rnd()*0.5;x.fillRect(Math.round(rnd()*w/s)*s,Math.round(rnd()*h*0.7/s)*s,s,s)}x.globalAlpha=1};
  const mound=(x,cx,cy,rw,rh,s)=>{for(let y=-rh;y<=rh;y+=s){const k=Math.sqrt(1-(y/rh)**2),hw=Math.round(rw*k/s)*s;x.fillStyle=y<-rh*0.3?'#8a5a3a':'#5e3b28';x.fillRect(cx-hw,cy+y,hw*2,s)}};
  // Icone 512 : ciel, buttes de terre, grand arbre
  const icon=(mask)=>{const [c,x]=mk(512,512);sky(x,512,512);stars(x,512,512,40,8);const t=treeImg(0,4),sc=mask?2:3,tw=t.width*sc,th=t.height*sc,cy=mask?380:440;
   mound(x,256,cy,mask?150:210,mask?26:40,8);x.drawImage(t,Math.round(256-tw/2),Math.round(cy+10*sc/3-th+ (mask?0:8)),tw,th);return c};
  const c512=icon(false);R['icon-512.png']=c512.toDataURL();R['icon-maskable-512.png']=icon(true).toDataURL();
  for(const s of [180,192]){const [c,x]=mk(s,s);x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';x.drawImage(c512,0,0,s,s);R['icon-'+s+'.png']=c.toDataURL()}
  // Ecrans de lancement : meme ambiance que l'ecran titre
  for(const [W,H,s] of SPLASH){const [c,x]=mk(W,H);const w=W/s,h=H/s;x.scale(s,s);sky(x,w,h);stars(x,w,h,60,2);const t=treeImg(0,4),cy=Math.round(h*0.62);
   mound(x,Math.round(w/2),cy,150,26,2);x.drawImage(t,Math.round(w/2-t.width),cy+10-t.height*2,t.width*2,t.height*2);
   x.textAlign='center';x.font='64px Pix,monospace';x.fillStyle='#2b1d2a';for(const [dx,dy] of [[-3,0],[3,0],[0,-3],[0,4],[3,4]])x.fillText('SYLVE',w/2+dx,h*0.25+dy);x.fillStyle='#9ad06e';x.fillText('SYLVE',w/2,h*0.25);
   x.font='16px Pix,monospace';x.fillStyle='#e8d9a0';x.fillText("Defends l'arbre. Fais-le grandir.",w/2,h*0.25+30);x.fillStyle='#8a8a98';x.font='13px Pix,monospace';x.fillText('Chargement...',w/2,h*0.82);
   R['splash-'+W+'x'+H+'.png']=c.toDataURL()}
  return R},SPLASH);
 for(const [k,v] of Object.entries(out))fs.writeFileSync(path.join(ROOT,'icons',k),Buffer.from(v.split(',')[1],'base64'));
 // balises a coller dans index.html
 console.log(SPLASH.map(([W,H,s])=>`<link rel="apple-touch-startup-image" media="(device-width: ${W/s}px) and (device-height: ${H/s}px) and (-webkit-device-pixel-ratio: ${s}) and (orientation: portrait)" href="icons/splash-${W}x${H}.png">`).join('\n'));
 await b.close();srv.close()})();
