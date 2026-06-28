/* SHAPED service worker — offline shell with stale-while-revalidate so updated
 * app.js/db.js refresh on the next launch instead of being cached forever. */
const CACHE = 'shaped-v5';
const CORE = ['./', './index.html', './app.js', './db.js', './manifest.webmanifest'];
const OPTIONAL = ['./icons/icon-180.png', './icons/icon-192.png', './icons/icon-512.png', './icons/icon-512-maskable.png'];

self.addEventListener('install', (e) => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    await c.addAll(CORE);                       // core must succeed
    await Promise.allSettled(OPTIONAL.map((u) => c.add(u))); // icons best-effort
    self.skipWaiting();
  })());
});

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;   // never touch the Anthropic API etc.

  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const cached = await cache.match(req);
    const network = fetch(req).then((res) => {
      if (res && res.ok) cache.put(req, res.clone());
      return res;
    }).catch(() => null);
    // serve cache immediately if present, refresh in background; else wait on network
    return cached || (await network) || (await cache.match('./index.html'));
  })());
});
