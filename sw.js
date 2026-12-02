// Planet Guardians — Network-First Service Worker with Full Offline Play Fallback
const CACHE_NAME = 'planet-guardians-v2';
const PRECACHE_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './offline.html',
  './privacy.html',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './species/hawksbill_turtle.webp',
  './species/staghorn_coral.webp',
  './species/giant_otter.webp',
  './species/hyacinth_macaw.webp',
  './species/polar_bear.webp',
  './species/walrus.webp',
  './species/savanna_elephant.webp',
  './species/grevys_zebra.webp',
  './species/bengal_tiger.webp',
  './species/irrawaddy_dolphin.webp',
  './species/atlantic_salmon.webp',
  './species/bearded_vulture.webp',
  './species/grizzly_bear.webp',
  './species/spotted_frog.webp',
  './species/emperor_penguin.webp',
  './species/blue_whale.webp'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

// Network-first strategy: always pull the latest version from GitHub Pages when online
// and refresh the cache; if Wi-Fi/data drops, serve the cached game so players can keep playing!
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  const requestUrl = new URL(event.request.url);
  if (requestUrl.origin !== self.location.origin) return;

  if (event.request.mode === 'navigate') {
    event.respondWith(
      fetch(event.request)
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy)).catch(() => {});
          }
          return res;
        })
        .catch(async () => {
          const cachedPage = await caches.match(event.request);
          if (cachedPage) return cachedPage;
          const cachedIndex = await caches.match('./index.html');
          if (cachedIndex) return cachedIndex;
          return caches.match('./offline.html');
        })
    );
    return;
  }

  event.respondWith(
    fetch(event.request)
      .then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy)).catch(() => {});
        }
        return res;
      })
      .catch(async () => {
        const cached = await caches.match(event.request);
        return cached || Response.error();
      })
  );
});
