// Von werkzeuge/bauen.mjs erzeugt. Hält die App ohne Netz verfügbar. Filme verwaltet js/film.js in einem eigenen Lager.
const LAGER = 'saitenwechsel-app-423509405d';
const DATEIEN = ["./","css/app.css","index.html","js/app.js","js/aufwaermen.js","js/echo.js","js/film.js","js/griffbrett.js","js/html.js","js/inhalt.js","js/klang.js","js/krypto.js","js/medien.js","js/riffs.js","js/saiten.js","js/speicher.js","js/ton.js","js/tonhoehe.js","js/werkzeuge.js","manifest.webmanifest","medien/anschlag-links.jpg","medien/anschlag-rechts.jpg","medien/greifen-links.jpg","medien/greifen-rechts.jpg","medien/icon-192.png","medien/icon-512-rund.png","medien/icon-512.png","medien/lage-links.jpg","medien/lage-rechts.jpg","medien/puls-links.jpg","medien/puls-rechts.jpg","medien/punktiert-links.jpg","medien/punktiert-rechts.jpg","medien/riff-links.jpg","medien/riff-rechts.jpg","medien/riff2-links.jpg","medien/riff2-rechts.jpg","medien/riff3-links.jpg","medien/riff3-rechts.jpg","medien/saitenwechsel-links.jpg","medien/saitenwechsel-rechts.jpg","medien/schluss-links.jpg","medien/schluss-rechts.jpg","medien/stimmen-links.jpg","medien/stimmen-rechts.jpg","medien/tabs-links.jpg","medien/tabs-rechts.jpg","medien/teile-links.jpg","medien/teile-rechts.jpg","medien/ueben-links.jpg","medien/ueben-rechts.jpg","medien/vierfinger-links.jpg","medien/vierfinger-rechts.jpg","schrift/InterVariable.ttf"];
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
