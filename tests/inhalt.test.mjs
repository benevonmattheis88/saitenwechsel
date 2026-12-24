import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { ETAPPEN, LEKTIONEN, ELTERN, RICHTUNG_FINDEN } from '../js/inhalt.js';
import { RIFFS } from '../js/riffs.js';
import { MEDIEN } from '../js/medien.js';
import { ECHOS, echoAufgabe } from '../js/echo.js';
import { riffsZumAufwaermen } from '../js/aufwaermen.js';
import { packe, oeffne, ausLink, alsText } from '../js/krypto.js';
const ort = p => new URL(`../${p}`, import.meta.url);

test('Zwölf Etappen, lückenlos', () => assert.deepEqual(ETAPPEN.flatMap(e => e.etappen), [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]));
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
test('Die App spricht von Etappen, nicht von nummerierten Wochen', () => {
  for (const d of ['index.html', 'manifest.webmanifest', 'js/app.js', 'js/inhalt.js']) assert.doesNotMatch(readFileSync(ort(d), 'utf8'), /Woche \d|zwölf Wochen|dieser Woche/i, d);
});
test('Aufwärmen: zwei bis drei verschiedene, schon bekannte Riffs', () => {
  const alle = Object.fromEntries(LEKTIONEN.map(l => [l.id, { zeit: 1 }]));
  for (const [i, l] of LEKTIONEN.entries()) for (const fertig of [{}, alle]) for (let tag = 0; tag < 12; tag++) {
    const w = riffsZumAufwaermen(l, fertig, tag), davor = LEKTIONEN.slice(0, i).map(x => x.spielen.riff);
    assert.equal(new Set(w).size, w.length); assert.ok(w.length <= 3 && w.every(r => davor.includes(r) && r !== l.spielen.riff), l.id);
    if (i >= 4) assert.ok(w.length >= 2, l.id);
    if (i >= 6) assert.equal(w.length, 3, l.id);
  }
  const l = LEKTIONEN.find(x => x.id === '3-1');
  assert.ok(riffsZumAufwaermen(l, { ...alle, '1-5': { gefuehl: 'wackelig' } }, 3).includes('nebelmaschine'));   // Wackeliges kommt immer dran
  assert.ok(new Set(Array.from({ length: 9 }, (_, t) => riffsZumAufwaermen(l, alle, t).join())).size > 3);        // und jeden Tag etwas anderes
  assert.equal(riffsZumAufwaermen(null, alle, 1).length, 3); assert.equal(riffsZumAufwaermen(null, {}, 1).length, 2);
});
test('Hör-Echo: genau ein Takt, beginnt mit dem Startton, höchstens vier verschiedene Töne', () => {
  for (const l of LEKTIONEN) if (l.echo) assert.ok(ECHOS.some(e => e.id === l.echo.id) && l.echo.text, l.id);
  for (const e of ECHOS) { let vorher = ''; for (let i = 0; i < 400; i++) {
    const t = echoAufgabe(e.id, i % 7, vorher);
    let z = 0;
    for (const [a, d, s, b, f] of t) { assert.equal(a, z); z += d; assert.ok(e.toene.some(x => x[0] === s && x[1] === b && x[2] === f)); }
    assert.equal(z, 4, e.id); assert.deepEqual(t[0].slice(2), e.toene[0]);
    assert.notEqual(JSON.stringify(t), vorher); vorher = JSON.stringify(t);
    if (e.toene.length > 1) assert.ok(t.length <= 4 && new Set(t.map(x => `${x[2]}-${x[3]}`)).size > 1, e.id);
  } }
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
