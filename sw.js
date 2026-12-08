// Service worker: network-first، يعني كل تحديث بترفعه على GitHub بيوصل للكل أول ما يفتحو اللعبة
const CACHE='pilot-sim';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  e.respondWith(fetch(r,{cache:'no-cache'}).then(res=>{
    if(res&&(res.ok||res.type==='opaque')){const c=res.clone();caches.open(CACHE).then(ca=>ca.put(r,c))}
    return res;
  }).catch(()=>caches.match(r).then(m=>m||caches.match('./index.html'))));
});
