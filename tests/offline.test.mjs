// Führt sw.js in einer nachgebauten Umgebung aus: Dateien ablegen, Netz abschalten, alles noch einmal anfordern
import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { readFileSync, existsSync } from 'node:fs';
const ort = p => new URL(`../${p}`, import.meta.url), HEIM = 'https://beispiel.de/saitenwechsel/';
function lager() {
  const alle = new Map();
  const url = r => new URL(typeof r === 'string' ? r : r.url, HEIM).href;
  return { alle, caches: {
    open: async n => { if (!alle.has(n)) alle.set(n, new Map()); const m = alle.get(n); return { addAll: async L => { for (const r of L) { const a = await netz(r); assert.ok(a.ok, url(r)); m.set(url(r), a); } }, match: async r => m.get(url(r))?.clone() }; },
    keys: async () => [...alle.keys()], delete: async n => alle.delete(n) } };
}
let online = true;
async function netz(r) {
  if (!online) throw new TypeError('offline');
  const p = new URL(typeof r === 'string' ? r : r.url, HEIM).href.replace(HEIM, '').split('?')[0] || 'index.html';
  return existsSync(ort(p)) ? new Response(readFileSync(ort(p))) : new Response('', { status: 404 });
}
test('Nach dem ersten Besuch läuft die App ohne Netz, alte Fassungen verschwinden, Filme bleiben', async () => {
  const L = lager(), horcht = {};
  L.alle.set('saitenwechsel-app-alt', new Map()); L.alle.set('saitenwechsel-filme', new Map([['x', 1]])); L.alle.set('andere-app', new Map());
  class Anfrage { constructor(u, o = {}) { this.url = new URL(u, HEIM).href; this.method = 'GET'; this.mode = o.mode ?? 'cors'; } }
  const self = { addEventListener: (n, f) => { horcht[n] = f; }, skipWaiting: async () => {}, clients: { claim: async () => {} } };
  vm.runInNewContext(readFileSync(ort('sw.js'), 'utf8'), { self, caches: L.caches, fetch: netz, Request: Anfrage, URL, location: new URL(HEIM), Promise });
  const los = async (n, e = {}) => { let p; horcht[n]({ ...e, waitUntil: x => { p = x; }, respondWith: x => { p = x; } }); return p; };
  await los('install'); await los('activate');
  const namen = [...L.alle.keys()];
  assert.ok(!namen.includes('saitenwechsel-app-alt') && namen.includes('saitenwechsel-filme') && namen.includes('andere-app'));
  online = false;
  const hol = (u, mode) => los('fetch', { request: new Anfrage(u, { mode }) });
  assert.match(await (await hol('./', 'navigate')).text(), /<title>Saitenwechsel/);
  // alles, was die Seite nachlädt: aus index.html und den Importen der Module
  const offen = ['js/app.js', 'css/app.css', 'schrift/InterVariable.ttf', 'manifest.webmanifest'], gesehen = new Set();
  while (offen.length) {
    const d = offen.pop();
    if (gesehen.has(d)) continue;
    gesehen.add(d);
    const t = await (await hol(d)).text();
    if (d.endsWith('.js')) for (const [, m] of t.matchAll(/from '\.\/([\w.]+)'/g)) offen.push(`js/${m}`);
  }
  assert.ok(gesehen.size > 14, `${gesehen.size} Dateien`);
  await assert.rejects(hol('medien/teile-rechts.mp4'), /offline/);      // Filme holt js/film.js aus dem eigenen Lager
});
