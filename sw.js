const CACHE_NAME = "atlas-shell-v3";
const APP_FILES = ["./", "./index.html", "./styles.css", "./src/game.js", "./src/main.js", "./atlas-3d.html", "./src/atlas3d.js", "./manifest.webmanifest", "./icon.svg", "./assets/atlas-route.svg", "./assets/cities/paris.svg", "./assets/cities/rome.svg", "./assets/cities/london.svg", "./assets/cities/new-york.svg", "./assets/cities/istanbul.svg", "./assets/cities/kyoto.svg"];
const EXTERNAL_ASSETS = [
  "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js",
  "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
];
self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll(APP_FILES);
    await Promise.allSettled(EXTERNAL_ASSETS.map(url => cache.add(url)));
    await self.skipWaiting();
  })());
});
self.addEventListener("activate", event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  const isLeaflet = url.origin === "https://unpkg.com" && url.pathname.startsWith("/leaflet@1.9.4/");
  if (url.origin !== self.location.origin && !isLeaflet) return;
  if (request.mode === "navigate") {
    event.respondWith(fetch(request).then(response => {
      if (response.ok) caches.open(CACHE_NAME).then(cache => cache.put(request, response.clone()));
      return response;
    }).catch(async () => (await caches.match(request)) || caches.match("./index.html")));
    return;
  }
  event.respondWith(caches.match(request).then(cached => cached || fetch(request).then(response => {
    if (response.ok) caches.open(CACHE_NAME).then(cache => cache.put(request, response.clone()));
    return response;
  })));
});
