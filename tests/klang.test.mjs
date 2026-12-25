import test from 'node:test';
import assert from 'node:assert/strict';
import { gitarrenton, trommel, klick } from '../js/klang.js';
import { tonhoehe, naechsteSaite, cent } from '../js/tonhoehe.js';
import { frequenz, NAMEN } from '../js/saiten.js';

test('Referenztöne: E A D G H E in Normalstimmung', () => {
  assert.deepEqual(NAMEN, ['E', 'A', 'D', 'G', 'H', 'E']);
  const soll = [82.407, 110, 146.832, 195.998, 246.942, 329.628];
  soll.forEach((f, s) => assert.ok(Math.abs(frequenz(s) - f) < 0.001, `${s}`));
});
for (const rate of [44100, 48000]) test(`Stimmgerät erkennt alle Saiten auf 2 Cent genau (${rate} Hz)`, () => {
  for (let s = 0; s < 6; s++) for (const c of [-90, -40, -7, 0, 7, 40, 90]) for (const ab of [0.1, 0.8]) {
    const x = gitarrenton(s, 0, 1.5, rate, c).subarray(Math.floor(ab * rate), Math.floor(ab * rate) + 4096), f = tonhoehe(x, rate);
    assert.ok(f, `Saite ${s}, ${c} Cent: nichts erkannt`);
    assert.equal(naechsteSaite(f), s);
    assert.ok(Math.abs(cent(f, frequenz(s)) - c) < 2, `Saite ${s}: ${cent(f, frequenz(s)).toFixed(1)} statt ${c}`);
  }
});
test('Stimmgerät: mit Rauschen und ohne tiefe Frequenzen wie am Handymikrofon', () => {
  const rate = 48000;
  for (let s = 0; s < 6; s++) {
    const x = gitarrenton(s, 0, 1.5, rate, -20).slice(9600, 9600 + 4096);
    let tief = 0;
    for (let i = 0; i < x.length; i++) { tief += (x[i] - tief) * 0.03; x[i] = (x[i] - tief) * 0.2 + (Math.random() - 0.5) * 0.01; }
    const f = tonhoehe(x, rate);
    assert.ok(f && Math.abs(cent(f, frequenz(s)) + 20) < 5, `Saite ${s}: ${f}`);
  }
});
test('Stimmgerät: Stille und Rauschen ergeben keinen Ton', () => {
  assert.equal(tonhoehe(new Float32Array(4096), 48000), null);
  assert.equal(tonhoehe(Float32Array.from({ length: 4096 }, () => (Math.random() - 0.5) * 0.3), 48000), null);
});
test('Töne sind endlich, laut genug und enden leise', () => {
  for (const x of [gitarrenton(0, 5, 2, 48000), gitarrenton(5, 12, 2, 44100), klick(true, 48000), trommel('kick', 48000), trommel('snare', 48000), trommel('hihat', 48000)]) {
    let max = 0;
    for (const v of x) { assert.ok(Number.isFinite(v)); max = Math.max(max, Math.abs(v)); }
    assert.ok(max > 0.3 && max < 1.6, `${max}`);
    assert.ok(Math.abs(x.at(-1)) < 0.02);
  }
});

test('Hammer-on: gleiche Tonhöhe, weicher Beginn, weniger Obertöne', () => {
  const rate = 48000, hell = x => { let s = 0, e = 0; for (let i = 1; i < 9600; i++) { s += (x[i] - x[i - 1]) ** 2; e += x[i] ** 2; } return s / e; };
  for (const s of [1, 2, 3]) {
    const h = gitarrenton(s, 2, 1.5, rate, 0, false, true), n = gitarrenton(s, 2, 1.5, rate), f = tonhoehe(h.subarray(9600, 9600 + 4096), rate);
    assert.ok(Math.abs(cent(f, frequenz(s, 2))) < 2); assert.ok(hell(h) < 0.8 * hell(n), `${hell(h)} ${hell(n)}`); assert.ok(h.every(Number.isFinite));
  }
});
test('Gedämpfter Ton: gleiche Tonhöhe, aber viel kürzer als der offene', () => {
  const rate = 44100, e = (x, a, b) => x.slice(a * rate, b * rate).reduce((s, v) => s + v * v, 0);
  for (const s of [0, 1]) {
    const x = gitarrenton(s, 0, 0.7, rate, 0, true), y = gitarrenton(s, 0, 0.7, rate);
    assert.ok(e(x, 0.25, 0.5) < 0.02 * e(x, 0, 0.25)); assert.ok(e(y, 0.25, 0.5) > 0.2 * e(y, 0, 0.25));
    assert.ok(x.every(Number.isFinite) && Math.max(...x.map(Math.abs)) <= 1.0001);
  }
});
