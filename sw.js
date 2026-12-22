const CACHE_NAME='jamb350-v2.6.0';
const CORE=['./','./index.html','./styles.css','./official.js','./more.js','./lessons-math.js','./gen-math.js','./lessons-phys.js','./gen-phys.js','./lessons-chem.js','./gen-chem.js','./lessons-eng.js','./gen-eng.js','./app.js','./calc.js','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png','./icons/icon-maskable-512.png'];
// Install is tolerant: one missing file no longer blocks the whole offline cache (cache.addAll fails on a single 404).
self.addEventListener('install',event=>{event.waitUntil((async()=>{const cache=await caches.open(CACHE_NAME);await Promise.allSettled(CORE.map(async url=>{const res=await fetch(url,{cache:'reload'});if(!res.ok)throw new Error(url+' '+res.status);await cache.put(url,res);}));await self.skipWaiting();})());});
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
