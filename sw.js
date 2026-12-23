const CORE=['./','./index.html','./styles.css','./official.js','./more.js','./lessons-math.js','./lessons-phys.js','./lessons-chem-eng.js','./generated-2.6.js','./legacy-slots.js','./identity.js','./progress.js','./app.js','./calc.js','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png'];
const REVISION='66dff325ac2e3e50';
const INTEGRITY={"./":"sha256-mgApgRe0oUVe7ZINIeKad7k6Z0MYeCbwv9+SNRHr/80=","./index.html":"sha256-mgApgRe0oUVe7ZINIeKad7k6Z0MYeCbwv9+SNRHr/80=","./styles.css":"sha256-mlLY+6zxlBf5K0XIsQuvD1VV5NMR83IKEjfP5LXLvRw=","./official.js":"sha256-LwnwveY4t1Y5vPwSWvW3Ydbmu7U4aIk0jw0pbeH7D9I=","./more.js":"sha256-+JT4Zi0f/Wi+PR9FZCZHj/sX2O+ku3Fj494ksZFQJzY=","./lessons-math.js":"sha256-pngc5PTISRw6FGzUx+2GlAnaA24LC+T+vP7Viz2+3CQ=","./lessons-phys.js":"sha256-xvf+S+FmmgCxJlPuZFxosei3AG9MLkEmTVU5oKWVaHw=","./lessons-chem-eng.js":"sha256-v0C2LEm/K7PnldDD9fk9+K2ig9uX2UVBFcdk5Ed1RuI=","./generated-2.6.js":"sha256-BvQxhp21htSfUVxVzpjjgYLCqbZSmxSLeEMwYGXfGyU=","./legacy-slots.js":"sha256-eYdxZU0wJK6pn53644GAlcvSJwKboypVodQQLDPmHZc=","./identity.js":"sha256-ww1DUNU0es6knXON5kwP3ocvHOkU6MpUOP+/nXbRfyk=","./progress.js":"sha256-gr3e2bbBzkJtetho+ZIlq/TOBGX4CZQGWcB8F5M1A44=","./app.js":"sha256-nQGA8aqodmvkI4jJXsgq2UlXufqG+ZIUKDSeaXDZhpU=","./calc.js":"sha256-0YMZYM+C74/JF1FC39xW2jdvQGnpt1rOH5Qy3KSgd9Q=","./manifest.webmanifest":"sha256-ZeOVWKRcxCHElhHDt76OjaTaYpqPvvSBL124NycdndQ=","./icon-192.png":"sha256-x7WWn9eKBCDQXplXJt+0nfwdPjwT1ZZ4SEeWK7FUmK8=","./icon-512.png":"sha256-Gj5taMDaSMQQ6rcyqzkc9MQPAAtdtkuBopHt7yuwtv4=","./icon-maskable-512.png":"sha256-C6xKFP7OIhgDZhTGOUkIrxJSTNXxqntpH1qZQJy/Uig="};
// Each scope has its own cache namespace. Never remove another site's caches.
const PREFIX='jamb350:'+self.registration.scope+':';
const CACHE_NAME=PREFIX+'jamb350-v2.8.0-'+REVISION;
const urls=new Set(CORE.map(path=>new URL(path,self.registration.scope).href));
async function fillCache(){
    const cache=await caches.open(CACHE_NAME);
    // The browser checks every response digest before committing the batch.
    const requests=CORE.map(path=>new Request(new URL(path,self.registration.scope),
      {cache:'reload',integrity:INTEGRITY[path]}));
    await cache.addAll(requests);
    // Intentionally wait for old clients to close before retiring their cache.
}
self.addEventListener('install',event=>event.waitUntil(fillCache()));
self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{
    for(const key of await caches.keys()){
      if(key.startsWith(PREFIX)&&key!==CACHE_NAME) await caches.delete(key);
    }
    await self.clients.claim();
  })());
});
async function ready(){
  const cache=await caches.open(CACHE_NAME);
  const responses=await cache.matchAll();
  const found=new Set(responses.filter(r=>r.ok).map(r=>r.url));
  return [...urls].every(url=>found.has(url));
}
self.addEventListener('message',event=>{
  if(['offline-status','repair'].includes(event.data)&&event.ports[0]){
    const result=event.data==='repair'?fillCache().then(ready):ready();
    event.waitUntil(result.catch(()=>false).then(ok=>event.ports[0].postMessage({ok,cache:CACHE_NAME})));
  }
});
self.addEventListener('fetch',event=>{
  const request=event.request;
  if(request.method!=='GET')return;
  const url=new URL(request.url);
  url.search='';
  if(!url.href.startsWith(self.registration.scope))return;
  if(!urls.has(url.href)&&request.mode!=='navigate')return;
  event.respondWith((async()=>{
    const cache=await caches.open(CACHE_NAME);
    const cached=await cache.match(url.href);
    if(cached)return cached;
    try{return await fetch(request);}
    catch{
      if(request.mode==='navigate'){
        const fallback=await cache.match('./index.html');
        if(fallback)return fallback;
      }
      return new Response('Reconnect to finish downloading this app.',{status:503});
    }
  })());
});
