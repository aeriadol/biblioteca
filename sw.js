// Mi Biblio · funcionamiento sin conexión
// Estrategia: la página se pide primero a internet (así las actualizaciones llegan al instante)
// y, si no hay conexión o tarda, se usa la copia guardada.
const CACHE = 'mibiblio-v28';
const SHELL = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './icon-maskable-512.png', './apple-touch-icon.png'];
// Librerías externas con versión fija que conviene tener guardadas (escáner de códigos de barras y Excel)
const LIBS = /cdn\.jsdelivr\.net\/npm\/@zxing\/library@|cdnjs\.cloudflare\.com\/ajax\/libs\/xlsx\//;

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Página principal: red primero (máx. 4 s) y copia guardada como respaldo
  if (req.mode === 'navigate') {
    e.respondWith((async () => {
      const cache = await caches.open(CACHE);
      try {
        const res = await Promise.race([fetch(req), new Promise((_, rej) => setTimeout(() => rej(new Error('lento')), 4000))]);
        if (res && res.ok) cache.put('./index.html', res.clone());
        return res;
      } catch (err) {
        return (await cache.match('./index.html')) || (await cache.match('./')) || Response.error();
      }
    })());
    return;
  }
  // Archivos propios (iconos, manifiesto): copia guardada primero
  if (url.origin === self.location.origin) {
    e.respondWith(caches.match(req).then(r => r || fetch(req)));
    return;
  }
  // Librerías con versión fija: copia guardada primero, y se guarda la primera vez
  if (LIBS.test(req.url)) {
    e.respondWith(caches.open(CACHE).then(async c => {
      const hit = await c.match(req);
      if (hit) return hit;
      const res = await fetch(req);
      c.put(req, res.clone());
      return res;
    }));
  }
  // El resto (Google Books, Firebase, Open Library…) va siempre a internet
});
