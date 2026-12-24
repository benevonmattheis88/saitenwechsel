// Lehrfilme: laden, merken (offline), bei Bedarf entschlüsseln, abspielen
import { el, zeichen } from './html.js';
import { stand, merke } from './speicher.js';
import { MEDIEN } from './medien.js';
import { oeffne, ausLink } from './krypto.js';
import { allesAus } from './werkzeuge.js';

const LAGER = 'saitenwechsel-filme';
const adresse = n => new URL(MEDIEN[n].datei, document.baseURI).href;
async function hole(name) {
  const url = adresse(name);
  if (!('caches' in window)) return fetch(url);
  const c = await caches.open(LAGER), da = await c.match(url);
  if (da) return da;
  const a = await fetch(url, { cache: 'no-cache' });
  if (!a.ok) throw new Error(`HTTP ${a.status}`);
  await c.put(url, a.clone()).catch(() => {});               // kein Platz: der Film läuft trotzdem
  return a;
}
// Lädt alle Filme der gewählten Spielrichtung nacheinander im Hintergrund. Veraltete Fassungen kommen weg, die andere Richtung bleibt, falls sie schon da ist.
const meine = () => Object.keys(MEDIEN).filter(n => n.endsWith(`-${stand.seite}`));
export async function ladeAlle() {
  if (!('caches' in window)) return;
  const c = await caches.open(LAGER), namen = meine(), gut = new Set(Object.keys(MEDIEN).map(adresse));
  for (const r of await c.keys()) if (!gut.has(r.url)) await c.delete(r);
  let da = 0;
  for (const n of namen) { try { await hole(n); da++; } catch { /* kein Netz: beim nächsten Start geht es weiter */ } dispatchEvent(new CustomEvent('filmstand', { detail: [da, namen.length] })); }
  return [da, namen.length];
}
export async function wieViele() {
  if (!('caches' in window)) return [0, meine().length];
  const c = await caches.open(LAGER), da = await Promise.all(meine().map(n => c.match(adresse(n))));
  return [da.filter(Boolean).length, da.length];
}

export function film(thema, titel) {
  const name = `${thema}-${stand.seite}`, m = MEDIEN[name];
  let url = null;
  const wurzel = el('div.film');
  const bild = () => el('img', { src: m.bild, alt: '', width: 1080, height: 1350 });
  function vorschau(hinweis) {
    wurzel.replaceChildren(bild(), el('button.filmstart', { onclick: spiele, 'aria-label': `Film abspielen: ${titel}` }, el('span.knopf', zeichen('start', 34)), el('span.laenge', `${m.sekunden} Sekunden`)), hinweis ? el('p.filmhinweis', { role: 'alert' }, hinweis) : '');
  }
  async function spiele() {
    allesAus();
    if (m.geheim && !stand.schluessel) return frage();
    wurzel.querySelector('.filmstart')?.classList.add('laedt');
    try {
      const daten = await (await hole(name)).arrayBuffer();
      url = URL.createObjectURL(new Blob([m.geheim ? await oeffne(daten, stand.schluessel) : daten], { type: 'video/mp4' }));
    } catch (e) {
      if (e.name === 'OperationError') { merke({ schluessel: '' }); return frage('Dieser Link passt nicht mehr. Lass dir den neuen schicken.'); }
      return vorschau('Der Film ist noch nicht geladen. Geh kurz ins Internet und tippe noch mal.');
    }
    const v = el('video', { src: url, controls: true, playsinline: true, autoplay: true, controlslist: 'nodownload noremoteplayback', disablepictureinpicture: true, poster: m.bild });
    v.addEventListener('play', allesAus);
    wurzel.replaceChildren(v);
    v.play().catch(() => {});
  }
  function frage(hinweis) {
    const feld = el('input', { type: 'text', placeholder: 'Link einfügen', 'aria-label': 'Privater Link', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false' }), meldung = el('p.klein', { 'aria-live': 'polite' }, hinweis ?? '');
    wurzel.replaceChildren(el('form.schloss', { onsubmit: e => { e.preventDefault(); const k = ausLink(feld.value); if (!k) { meldung.textContent = 'Das ist nicht der ganze Link. Kopier ihn noch einmal vollständig.'; return; } merke({ schluessel: k }); vorschau(); spiele(); } },
      el('b', 'Dieser Film ist privat.'), el('p', 'Öffne einmal den Link, den du von deiner Familie bekommen hast. Oder füge ihn hier ein.'), feld, el('button.haupt', 'Film freischalten'), meldung));
  }
  vorschau();
  return { bild: wurzel, ende() { wurzel.querySelector('video')?.pause(); if (url) URL.revokeObjectURL(url); } };
}
