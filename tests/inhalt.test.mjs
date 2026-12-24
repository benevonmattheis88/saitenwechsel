import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { WOCHEN, LEKTIONEN, ELTERN, RICHTUNG_FINDEN } from '../js/inhalt.js';
import { RIFFS } from '../js/riffs.js';
import { MEDIEN } from '../js/medien.js';
import { packe, oeffne, ausLink, alsText } from '../js/krypto.js';
const ort = p => new URL(`../${p}`, import.meta.url);

test('Zwölf Wochen, lückenlos', () => assert.deepEqual(WOCHEN.flatMap(w => w.wochen), [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]));
test('Jede Lektion ist vollständig, 15 bis 20 Minuten, Film in beiden Spielrichtungen', () => {
  assert.equal(LEKTIONEN.length, 15); assert.equal(new Set(LEKTIONEN.map(l => l.id)).size, 15);
  for (const l of LEKTIONEN) {
    for (const k of ['id', 'titel', 'kurz', 'ziel']) assert.ok(l[k], `${l.id} ${k}`);
    assert.ok(l.minuten >= 15 && l.minuten <= 20);
    assert.ok(l.neu.length && l.hilfe.length >= 3 && l.youtube.length >= 1);
    assert.ok(RIFFS.some(r => r.id === l.spielen.riff) || l.spielen.trommel || l.spielen.auswahl, l.id);
    if (l.warm) assert.ok(LEKTIONEN.findIndex(m => m.id === l.warm) < LEKTIONEN.indexOf(l));
    for (const s of ['rechts', 'links']) { const m = MEDIEN[`${l.film}-${s}`]; assert.ok(m.sekunden >= 20 && m.sekunden <= 60, `${l.film} ${m.sekunden} s`); assert.ok(existsSync(ort(m.datei.split('?')[0])) && existsSync(ort(m.bild))); }
  }
});
test('Lektionen sprechen von Greifhand und Schlaghand, nicht von linker und rechter Hand', () => {
  const s = JSON.stringify([LEKTIONEN, RICHTUNG_FINDEN]);
  assert.doesNotMatch(s, /(linke|rechte)[nrs]? Hand/i);
});
// Die gesuchten Wörter stehen in geheim/namen.txt (eine Zeile je Wort), damit sie nicht über den Test ins Netz kommen
test('Keine persönlichen Angaben in öffentlichen Dateien', { skip: !existsSync(ort('geheim/namen.txt')) }, () => {
  const wort = new RegExp(`\\b(${readFileSync(ort('geheim/namen.txt'), 'utf8').trim().split('\n').join('|')})\\b`, 'i');
  const texte = [...readdirSync(ort('tests')).map(d => `tests/${d}`), '.gitignore', 'index.html', 'manifest.webmanifest', 'sw.js', ...readdirSync(ort('js')).map(d => `js/${d}`), ...readdirSync(ort('werkzeuge')).map(d => `werkzeuge/${d}`), 'css/app.css'];
  for (const d of texte) assert.doesNotMatch(readFileSync(ort(d), 'utf8'), wort, d);
});
test('Riffs: Töne lückenlos, im Takt, passende Finger', () => {
  for (const r of RIFFS) {
    let z = 0;
    for (const [a, d, s, b, f] of r.toene) { assert.equal(a, z, r.id); z += d; assert.ok(s >= 0 && s < 6 && b >= 0 && b <= 9 && (b === 0) === (f === 0)); }
    assert.equal(z, r.schlaege, r.id);
  }
});
test('Jedes Riff kommt im Lernweg vor', () => {
  for (const r of RIFFS) assert.ok(LEKTIONEN.some(l => l.spielen.riff === r.id), r.id);
});
test('Verschlüsselung: nur mit dem richtigen Schlüssel lesbar', async () => {
  const k = alsText(crypto.getRandomValues(new Uint8Array(32))), falsch = alsText(crypto.getRandomValues(new Uint8Array(32))), d = new TextEncoder().encode('Hallo');
  const p = await packe(d, k);
  assert.deepEqual(await oeffne(p, k), d);
  await assert.rejects(oeffne(p, falsch));
  assert.equal(ausLink(`https://beispiel.de/app/#schluessel=${k}`), k); assert.equal(ausLink(` ${k} `), k); assert.equal(ausLink('Quatsch'), null);
});
test('Filme mit Stimme liegen nur verschlüsselt im öffentlichen Teil', () => {
  for (const s of ['rechts', 'links']) {
    for (const n of ['tabs', 'greifen', 'saitenwechsel', 'lage', 'ueben']) {
      assert.ok(MEDIEN[`${n}-${s}`].geheim, n); assert.ok(!existsSync(ort(`medien/${n}-${s}.mp4`)), n);
      assert.ok(!readFileSync(ort(`medien/${n}-${s}.bin`)).subarray(0, 4000).includes('ftyp'), n);
    }
  }
  const g = readFileSync(ort('.gitignore'), 'utf8');
  assert.ok(g.includes('geheim/') && g.includes('video/'));
});
test('Offline-Liste nennt jede Datei der App', () => {
  const sw = readFileSync(ort('sw.js'), 'utf8');
  for (const d of readdirSync(ort('js'))) assert.ok(sw.includes(`"js/${d}"`), d);
  for (const [, d] of sw.matchAll(/"([^"]+\.\w+)"/g)) assert.ok(existsSync(ort(d)), d);
});
