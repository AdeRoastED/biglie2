/* keeps the game playable without internet */
const CACHE="flick-splash-1";
const FILES=["./","index.html","manifest.webmanifest","privacy.html","icon-180.png","icon-192.png","icon-512.png","icon-maskable.png"];
self.addEventListener("install",e=>{ e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())); });
self.addEventListener("activate",e=>{ e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith("flick-splash-")&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())); });
/* newest version when online, the saved one when not */
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET"||new URL(e.request.url).origin!==location.origin) return;
  e.respondWith(fetch(e.request).then(r=>{ if(r.ok){ const copy=r.clone(); caches.open(CACHE).then(c=>c.put(e.request,copy)); } return r; })
    .catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match("index.html"))));
});
