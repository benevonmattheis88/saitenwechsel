// Eine nachgebaute Spielerin spielt Echos nach: mit kleinen Ungenauigkeiten, Anschlaggeräusch, Rauschen, Brummen, Handymikrofon und dem Rest vom Vorspielen.
import test from 'node:test';
import assert from 'node:assert/strict';
import { gitarrenton, tick } from '../js/klang.js';
import { MIDI } from '../js/saiten.js';
import { ECHOS, echoAufgabe } from '../js/echo.js';
import { hoereAb, vergleiche, rueckmeldung } from '../js/nachhoeren.js';

const SCHLAG = 60 / 66, VOR = 0.3, lager = new Map();
let z = 1;
const zuf = () => (z = z * 48271 % 2147483647) / 2147483647, norm = () => Math.sqrt(-2 * Math.log(zuf() + 1e-9)) * Math.cos(2 * Math.PI * zuf());
const saiteFuer = m => MIDI.findLastIndex(x => x <= m);
const probe = (R, m, dumpf) => { const k = `${R}-${m}-${dumpf}`; if (!lager.has(k)) lager.set(k, gitarrenton(saiteFuer(m), m - MIDI[saiteFuer(m)], dumpf ? 0.7 : 3, R, 0, dumpf)); return lager.get(k); };
function aufnahme(noten, { R = 48000, latenz = 0.12, streu = 0.035, rauschen = 0.0015, laut = 0.1, dumpf = false, klingt = 0.5, brumm = 0.02 } = {}) {
  const x = new Float32Array(Math.round((VOR + 4 * SCHLAG + 0.55) * R)), n = x.length, start = noten.map(k => Math.round((VOR + latenz + k.ab * SCHLAG + norm() * streu) * R)), takt = tick(R), rest = probe(R, 45, false);
  noten.forEach((k, i) => {
    const w = probe(R, k.m, dumpf), g = 0.55 + 0.45 * zuf(), kurz = zuf() > klingt, j = noten.findIndex((q, j) => j > i && (kurz || q.saite === k.saite)), ende = j < 0 ? n : start[j];
    for (let q = 0; q < w.length && start[i] + q < n; q++) x[start[i] + q] += g * w[q] * (start[i] + q > ende ? Math.exp(-(start[i] + q - ende) / R / 0.006) : 1);
    for (let q = 0; q < 500 && start[i] + q < n; q++) x[start[i] + q] += 0.2 * (zuf() - 0.5) * Math.exp(-q / 150);
  });
  const a = Math.exp(-2 * Math.PI * 180 / R);
  let tief = 0;
  for (let i = 0; i < n; i++) { const t = i / R; tief = a * tief + (1 - a) * x[i]; x[i] = laut * (x[i] - tief + brumm * (Math.sin(628.3 * t) + 0.6 * Math.sin(942.5 * t)) + 0.15 * Math.max(0, Math.min(1, (VOR + latenz - 0.12 - t) / 0.03)) * (rest[Math.round((t + 0.45) * R)] ?? 0)) + rauschen * norm(); }
  for (let k = 0; k < 4; k++) takt.forEach((v, i) => { x[Math.round((VOR + latenz * 0.8 + k * SCHLAG) * R) + i] += 0.05 * v; });
  return x;
}
const noten = toene => toene.map(([ab, , s, b]) => ({ ab, saite: s, m: MIDI[s] + b }));
const pruefe = (n, toene, o = {}) => { const R = o.R ?? 48000, nurRhythmus = new Set(toene.map(t => `${t[2]}-${t[3]}`)).size < 2; return vergleiche(hoereAb(aufnahme(n, o), R, { nurRhythmus }).map(p => ({ ...p, t: p.t - VOR })), toene, { schlag: SCHLAG, nurRhythmus }); };
const aufgaben = (mal, f) => { for (const e of ECHOS) for (let i = 0; i < mal; i++) { z = 7919 * i + 17; f(e, echoAufgabe(e.id, i % 5, '', zuf)); } };

for (const [name, o] of Object.entries({ normal: {}, 'leise Saiten ohne Verstärker': { laut: 0.012, rauschen: 0.0004 }, 'viel Verzögerung und 44,1 kHz': { latenz: 0.26, R: 44100 }, 'alles klingt nach': { klingt: 1 }, 'etwas ungenau': { streu: 0.06 } }))
  test(`Zuhören: richtig gespielt wird anerkannt (${name})`, () => { let gut = 0, alle = 0; aufgaben(5, (e, t) => { alle++; if (pruefe(noten(t), t, o).gut) gut++; }); assert.ok(gut >= 0.95 * alle, `${gut} von ${alle}`); });
test('Zuhören: gedämpfte Töne im Rhythmus-Echo', () => { for (let i = 0; i < 8; i++) { z = i * 31 + 5; const t = echoAufgabe('rhythmus', i % 5, '', zuf); assert.ok(pruefe(noten(t), t, { dumpf: true }).gut); } });
test('Zuhören: falscher Ton, falscher Bund, fehlender Ton und falscher Rhythmus fallen auf', () => {
  aufgaben(4, (e, t) => {
    const k = 1 + Math.floor(zuf() * (t.length - 1));
    if (e.toene.length > 1) for (const d of [1, -1]) { const n = noten(t); if (n[k].m + d < 40) continue; n[k].m += d; n[k].saite = saiteFuer(n[k].m); const v = pruefe(n, t); assert.ok(!v.gut); assert.equal(v.toene[k].art, 'ton'); assert.equal(v.toene[k].richtung, d); }
    if (t.length > 2) { const n = noten(t); n.splice(k, 1); assert.ok(!pruefe(n, t).gut); }
  });
  const t = [[0, 1, 0, 0, 0], [1, 1, 0, 0, 0], [2, 2, 0, 0, 0]], n = noten(t);
  n[1].ab = 1.5; assert.deepEqual(pruefe(n, t).toene.map(q => q.art), ['gut', 'zeit', 'gut']);
});
test('Zuhören: Stille, Rauschen und Brummen sind keine Töne', () => {
  for (const o of [{ rauschen: 0 }, { rauschen: 0.003 }, { brumm: 1 }, { rauschen: 0, brumm: 0, laut: 0 }]) for (const id of ['leer', 'rhythmus']) assert.equal(pruefe([], echoAufgabe(id), o).gehoert, false);
});
test('Zuhören: Rückmeldungen nennen das erste Problem', () => {
  const g = { art: 'gut' }, r = (toene, o = {}) => rueckmeldung({ gehoert: true, gut: false, zuviel: 0, schief: 0, toene, ...o });
  assert.deepEqual(r([g, g], { gut: true }), ['Genau so!', 'Beide Töne stimmen.']); assert.equal(r([g, g, g], { gut: true })[1], 'Alle 3 Töne stimmen.');
  assert.match(r([g, g], { gut: true, schief: -45 })[1], /zu tief/);
  assert.deepEqual(r([g, { art: 'ton', richtung: 1 }, g]), ['2 von 3 stimmen', 'Dein zweiter Ton war höher als meiner.']);
  assert.deepEqual(r([g, { art: 'zeit', richtung: -1 }]), ['1 von 2 stimmen', 'Der zweite Ton kam etwas zu früh.']);
  assert.deepEqual(r([{ art: 'fehlt' }, { art: 'fehlt' }]), ['Noch nicht ganz', 'Den ersten Ton habe ich nicht gehört.']);
  assert.match(r([g, g], { zuviel: 1 })[1], /einer war zu viel/); assert.match(rueckmeldung({ gehoert: false })[0], /nichts gehört/);
});
