/* Service worker de Curio : appli disponible hors ligne, réponses Wikipédia et images mises en cache. */
const VERSION = 'curio-v2';
const SHELL = [
  './', './index.html', './app.js', './fiches.js', './fiches-2.js', './fiches-3.js', './fiches-4.js', './fiches-5.js', './manifest.webmanifest',
  './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png',
  './fonts/cormorant-600.woff2', './fonts/cormorant-700.woff2', './fonts/cormorant-600i.woff2',
  './fonts/sourcesans-400.woff2', './fonts/sourcesans-400i.woff2', './fonts/sourcesans-600.woff2', './fonts/sourcesans-700.woff2',
];
const API_CACHE = VERSION + '-api', IMG_CACHE = VERSION + '-img';

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => !k.startsWith(VERSION)).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

async function trim(name, max) {
  const c = await caches.open(name), keys = await c.keys();
  for (let i = 0; i < keys.length - max; i++) await c.delete(keys[i]);
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Fichiers de l'appli : cache d'abord, mise à jour en arrière-plan.
  if (url.origin === self.location.origin) {
    e.respondWith(caches.open(VERSION).then(async c => {
      const hit = await c.match(req, { ignoreSearch: true });
      const net = fetch(req).then(r => { if (r.ok) c.put(req, r.clone()); return r; }).catch(() => hit);
      return hit || net;
    }));
    return;
  }

  // API Wikipédia : réseau d'abord, cache en secours (hors ligne).
  if (url.hostname.endsWith('wikipedia.org')) {
    e.respondWith(fetch(req).then(r => {
      if (r.ok) { const copy = r.clone(); caches.open(API_CACHE).then(c => c.put(req, copy)).then(() => trim(API_CACHE, 400)); }
      return r;
    }).catch(() => caches.open(API_CACHE).then(c => c.match(req)).then(r => r || Response.error())));
    return;
  }

  // Images Wikimédia : cache d'abord.
  if (url.hostname === 'upload.wikimedia.org') {
    e.respondWith(caches.open(IMG_CACHE).then(async c => {
      const hit = await c.match(req);
      if (hit) return hit;
      try {
        const r = await fetch(req);
        if (r.ok || r.type === 'opaque') { c.put(req, r.clone()).then(() => trim(IMG_CACHE, 300)); }
        return r;
      } catch (err) { return Response.error(); }
    }));
  }
});
