const CACHE_NAME='jamb350-v2.7.0';
const CORE=['./','./index.html','./styles.css','./official.js','./more.js','./lessons-math.js','./lessons-phys.js','./lessons-chem-eng.js','./generated-2.6.js','./legacy-slots.js','./identity.js','./progress.js','./app.js','./calc.js','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png'];
// Installation is atomic: a missing or failed core asset prevents activation of this worker.
self.addEventListener('install',event=>{event.waitUntil((async()=>{const cache=await caches.open(CACHE_NAME);
  // Install only when every core asset is cached. A partial cache must not be
  // activated as an offline-ready release; the previous worker remains active.
  await cache.addAll(CORE);
  await self.skipWaiting();
})());});
self.addEventListener('activate',event=>{event.waitUntil((async()=>{const keys=await caches.keys();await Promise.all(keys.filter(k=>k!==CACHE_NAME).map(k=>caches.delete(k)));await self.clients.claim();})());});
self.addEventListener('fetch',event=>{
  if(event.request.method!=='GET')return;
  const url=new URL(event.request.url);
  if(url.origin!==self.location.origin)return;
  event.respondWith((async()=>{
    const cached=await caches.match(event.request,{ignoreSearch:true});
    if(cached)return cached;
    try{
      const response=await fetch(event.request);
      if(response&&response.ok){const cache=await caches.open(CACHE_NAME);cache.put(event.request,response.clone());}
      return response;
    }catch{
      if(event.request.mode==='navigate')return (await caches.match('./index.html'))||new Response('Open this app online once before using it offline.',{headers:{'Content-Type':'text/plain; charset=utf-8'}});
      return new Response('',{status:503,statusText:'Offline'});
    }
  })());
});
