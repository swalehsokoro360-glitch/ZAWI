// Always fetch from the network so updates show at once; keep one copy of the page for offline use.
const CACHE='zawi-v2';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  if(e.request.mode!=='navigate')return;
  e.respondWith(fetch(e.request).then(res=>{
    if(res.ok){const copy=res.clone();caches.open(CACHE).then(c=>c.put('./',copy));}
    return res;
  }).catch(()=>caches.match('./').then(r=>r||new Response('You are offline.',{headers:{'Content-Type':'text/plain'}}))));
});
