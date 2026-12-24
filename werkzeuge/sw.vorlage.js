// Von werkzeuge/bauen.mjs erzeugt. Hält die App ohne Netz verfügbar. Filme verwaltet js/film.js in einem eigenen Lager.
const LAGER = 'saitenwechsel-app-__STAND__';
const DATEIEN = __DATEIEN__;
self.addEventListener('install', e => e.waitUntil(caches.open(LAGER).then(c => c.addAll(DATEIEN.map(d => new Request(d, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('saitenwechsel-app-') && n !== LAGER).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith((async () => {
    const c = await caches.open(LAGER);
    return (e.request.mode === 'navigate' && u.pathname.endsWith('/') ? await c.match('./') : await c.match(e.request)) ?? fetch(e.request);
  })());
});
