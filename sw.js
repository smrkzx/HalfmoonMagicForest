// Venue deck service worker: saves the whole deck on the first visit so it opens without internet.
// Its scope is this folder only. Bump CACHE whenever a file listed in ASSETS changes.
const CACHE = "venue-deck-v51";
const ASSETS = [
  "./",
  "site.css",
  "site.js",
  "rays.js",
  "manifest.webmanifest",
  "fonts/inter-latin.woff2",
  "fonts/inter-cyrillic.woff2",
  "fonts/noto-sans-thai.woff2",
  "fonts/noto-sans-hebrew.woff2",
  "lang/zh.json",
  "lang/hi.json",
  "lang/es.json",
  "lang/fr.json",
  "lang/ar.json",
  "lang/pt.json",
  "lang/ru.json",
  "lang/de.json",
  "lang/ja.json",
  "lang/ko.json",
  "lang/it.json",
  "lang/id.json",
  "lang/he.json",
  "img/beach_day_party.jpg",
  "img/beach_dj_live.jpg",
  "img/beach_drone_map.jpg",
  "img/beach_fire_show.jpg",
  "img/beach_pool_night.jpg",
  "img/drone_center.jpg",
  "img/drone_parking.jpg",
  "img/drone_wide.jpg",
  "img/founder.jpg",
  "img/gfloor_bamboo.jpg",
  "img/gfloor_lasers.jpg",
  "img/halfmoon-mark-white.png",
  "img/halfmoon-festival-logo.png",
  "img/halfmoon-seal.png",
  "img/icon-192.png",
  "img/icon-512.png",
  "img/forest_aerial_day.jpg",
  "img/poster_2027.jpg",
  "img/prime_canopy.jpg",
  "img/prime_vip.jpg",
  "img/security.jpg",
  "img/the_cave.jpg"
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS.map((a) => new Request(a, { cache: "reload" })))).then(() => self.skipWaiting()));
});

async function tellPages() {
  const pages = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
  for (const p of pages) p.postMessage("offline-ready");
}

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) if (key.startsWith("venue-deck-") && key !== CACHE) await caches.delete(key);
    await self.clients.claim();
    await tellPages();
  })());
});

self.addEventListener("message", (event) => {
  if (event.data !== "status") return;
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    if ((await cache.keys()).length >= ASSETS.length) event.source.postMessage("offline-ready");
  })());
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  const url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== self.location.origin || !url.pathname.startsWith(new URL("./", self.location).pathname)) return;
  const fresh = req.mode === "navigate" || /\.(css|js|webmanifest)$/.test(url.pathname);
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    if (!fresh) {
      const hit = await cache.match(req, { ignoreSearch: true });
      if (hit) return hit;
    }
    try {
      const res = await fetch(req.mode === "navigate" ? req : new Request(req.url, { cache: "no-cache" }));   // always ask the server whether a newer file exists
      if (res.ok) cache.put(req.mode === "navigate" ? "./" : req, res.clone());
      return res;
    } catch (err) {
      const hit = await cache.match(req.mode === "navigate" ? "./" : req, { ignoreSearch: true });
      if (hit) return hit;
      throw err;
    }
  })());
});
