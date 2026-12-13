// Sylve - service worker : reseau d'abord (mises a jour immediates), cache en secours (hors-ligne).
const V='22';const CACHE='sylve-'+V;
const FILES=['./','index.html','audio.js?v='+V,'sprites.js?v='+V,'sprites_ai.js?v='+V,'art.js?v='+V,'artload.js?v='+V,'game.js?v='+V,'data/balance.json?v='+V,'manifest.json','icons/icon-192.png','icons/icon-512.png','icons/icon-180.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
 e.respondWith(fetch(e.request).then(r=>{if(r&&r.ok){const cp=r.clone();caches.open(CACHE).then(c=>c.put(e.request,cp))}return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match('index.html'))))});
