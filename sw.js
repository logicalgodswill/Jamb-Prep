const CACHE_NAME = "jamb350-v05-syllabus-navfix";
const CORE_FILES = [
  "./",
  "./index.html",
  "./styles.css",
  "./app.js",
  "./manifest.webmanifest",
  "./icons/icon-192.png",
  "./icons/icon-512.png"
];

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    // Cache essential app files first. A missing optional icon must not
    // prevent the service worker from installing.
    await cache.addAll(CORE_FILES);
    await Promise.all([
      cache.add("./icons/icon-192.png").catch(() => {}),
      cache.add("./icons/icon-512.png").catch(() => {})
    ]);
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;

  const requestURL = new URL(event.request.url);
  if (requestURL.origin !== self.location.origin) return;

  event.respondWith((async () => {
    const cached = await caches.match(event.request);
    if (cached) return cached;

    try {
      const response = await fetch(event.request);
      if (response && response.ok) {
        const cache = await caches.open(CACHE_NAME);
        cache.put(event.request, response.clone());
      }
      return response;
    } catch (error) {
      if (event.request.mode === "navigate") {
        return (await caches.match("./index.html")) ||
               new Response("You are offline. Open the app once while connected to the internet, then try again.", {
                 headers: { "Content-Type": "text/plain; charset=utf-8" }
               });
      }
      return new Response("", { status: 503, statusText: "Offline" });
    }
  })());
});