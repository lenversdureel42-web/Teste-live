const C='essai-moteur-1',P='essai-moteur.html';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.add(new Request(P,{cache:'reload'}))))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);
 if(u.pathname.endsWith('/'+P))e.respondWith(fetch(e.request).catch(()=>caches.match(P,{ignoreSearch:true})))});
