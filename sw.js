// Sylve - service worker : reseau d'abord (mises a jour immediates), cache en secours (hors-ligne).
const V='196';const CACHE='sylve-'+V;
const FILES=['./','index.html','audio.js?v='+V,'sprites.js?v='+V,'sprites_ai.js?v='+V,'pixel.js?v='+V,'game.js?v='+V,'js/effets.js?v='+V,'js/regles.js?v='+V,'js/benedictions.js?v='+V,'js/double.js?v='+V,'js/deplacer.js?v='+V,'js/offrir.js?v='+V,'js/assauts.js?v='+V,'js/carrefour.js?v='+V,'js/menaces.js?v='+V,'js/proie.js?v='+V,'js/defi.js?v='+V,'js/appel.js?v='+V,'js/pub.js?v='+V,'js/icones.js?v='+V,'js/butin_ico.js?v='+V,'js/butin.js?v='+V,'js/menus.js?v='+V,'js/vague.js?v=','js/combat.js?v='+V,'js/dessin.js?v='+V,'js/entrees.js?v='+V,'data/balance.json?v='+V,'fonts/jersey10.woff2?v='+V,'manifest.json','icons/icon-192.png','icons/icon-512.png','icons/icon-180.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
 e.respondWith(fetch(e.request).then(r=>{if(r&&r.ok){const cp=r.clone();caches.open(CACHE).then(c=>c.put(e.request,cp))}return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match('index.html'))))});
