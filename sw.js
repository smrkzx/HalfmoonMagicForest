// Venue deck service worker: saves the whole deck on the first visit so it opens without internet.
// Its scope is this folder only. Bump CACHE whenever a file listed in ASSETS changes.
const CACHE = "venue-deck-v65";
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
  "img/beach_performers.jpg",
  "img/beach_guests_cheer.jpg",
  "img/beach_dj_crowd.jpg",
  "img/beach_drone_map.jpg",
  "img/beach_fire_show.jpg",
  "img/beach_pool_moon.jpg",
  "img/drone_center.jpg",
  "img/drone_parking.jpg",
  "img/drone_wide.jpg",
  "img/founder.jpg",
  "img/gfloor_bamboo.jpg",
  "img/green_room.jpg",
  "img/sunrise_food_pool.jpg",
  "img/sunrise_drinks_pizza.jpg",
  "img/sunrise_sea_view.jpg",
  "img/sunrise_bamboo_shade.jpg",
  "img/sunrise_palms_tables.jpg",
  "img/sunrise_night_guests.jpg",
  "img/sunrise_sunset_seats.jpg",
  "img/sunrise_loungers.jpg",
  "img/past_bamboo_towers.jpg",
  "img/past_fire_crowd.jpg",
  "img/beach_table_game.jpg",
  "img/beach_dj_booth.jpg",
  "img/beach_night_group.jpg",
  "img/beach_night_crowd.jpg",
  "img/sunrise_moon_couple.jpg",
  "img/sunrise_moon_dusk.jpg",
  "img/beach_aerial_map.jpg",
  "img/green_room_sunset.jpg",
  "img/green_room_dinner.jpg",
  "img/gfloor_dj_view.jpg",
  "img/gfloor_cave_stages.jpg",
  "img/gfloor_lasers.jpg",
  "img/halfmoon-mark-white.png",
  "img/halfmoon-festival-logo.png",
  "img/halfmoon-seal.png",
  "img/icon-192.png",
  "img/icon-512.png",
  "img/forest_aerial_day.jpg",
  "img/poster_2027.jpg",
  "img/poster_2027_wide.jpg",
  "img/prime_canopy.jpg",
  "img/prime_canopy_crowd.jpg",
  "img/prime_vip.jpg",
  "img/security.jpg",
  "img/the_cave.jpg",
  "img/cave_guests.jpg"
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
  const home = req.mode === "navigate" && url.pathname === new URL("./", self.location).pathname;   // the main page is kept under "./"
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    if (!fresh) {
      const hit = await cache.match(req, { ignoreSearch: true });
      if (hit) return hit;
    }
    try {
      // always ask the server whether a newer file exists, the page itself included, so a new release shows on the next visit
      let res = await fetch(req.mode === "navigate" ? req.url : new Request(req.url, { cache: "no-cache" }), req.mode === "navigate" ? { cache: "no-cache" } : undefined);
      if (req.mode === "navigate" && res.redirected) res = await fetch(req);   // a page that redirects must be answered by the browser's own request
      if (res.ok) cache.put(home ? "./" : req, res.clone());
      return res;
    } catch (err) {
      const hit = await cache.match(home ? "./" : req, { ignoreSearch: true });
      if (hit) return hit;
      throw err;
    }
  })());
});
