// Hört einen nachgespielten Takt ab: Wann kam ein Ton, welcher war es, passt das zur Aufgabe? Reine Rechnung, ohne Browser testbar.
// Alles bleibt im Arbeitsspeicher und wird nach dem Vergleich verworfen.
import { frequenz } from './saiten.js';
import { tonhoehe, cent } from './tonhoehe.js';

// Auf etwa 8 kHz verkleinern. Übrig bleibt der Bereich der tiefen Saiten, der leise Takt aus dem Handy liegt weit darüber und fällt weg.
export function verkleinere(x, rate) {
  const teil = Math.max(1, Math.round(rate / 8000)), n = 16 * teil + 1, m = n >> 1, h = new Float32Array(n), g = 1500 / rate;
  let s = 0;
  for (let i = 0; i < n; i++) { const k = i - m; h[i] = (k ? Math.sin(2 * Math.PI * g * k) / (Math.PI * k) : 2 * g) * (0.42 - 0.5 * Math.cos(2 * Math.PI * i / (n - 1)) + 0.08 * Math.cos(4 * Math.PI * i / (n - 1))); s += h[i]; }
  const y = new Float32Array(Math.floor(x.length / teil));
  for (let i = 0; i < y.length; i++) { let v = 0; for (let k = 0; k < n; k++) v += h[k] * (x[i * teil + k - m] ?? 0); y[i] = v / s; }
  return { y, r: rate / teil };
}
// Beträge des Spektrums, n = Zweierpotenz
function spektrum(y, ab, n) {
  const a = new Float32Array(n), b = new Float32Array(n), bits = Math.log2(n), aus = new Float32Array(n / 2);
  for (let i = 0; i < n; i++) { let q = 0; for (let k = 0; k < bits; k++) q |= (i >> k & 1) << (bits - 1 - k); a[q] = (y[ab + i] ?? 0) * (0.5 - 0.5 * Math.cos(2 * Math.PI * i / n)); }
  for (let l = 2; l <= n; l *= 2) for (let k = 0; k < l / 2; k++) {
    const c = Math.cos(2 * Math.PI * k / l), d = -Math.sin(2 * Math.PI * k / l);
    for (let i = k; i < n; i += l) { const j = i + l / 2, u = a[j] * c - b[j] * d, v = a[j] * d + b[j] * c; a[j] = a[i] - u; b[j] = b[i] - v; a[i] += u; b[i] += v; }
  }
  for (let i = 0; i < n / 2; i++) aus[i] = Math.hypot(a[i], b[i]) / n;
  return aus;
}
// Anschläge: Stellen, an denen es in vielen Tonlagen plötzlich lauter wird. Findet auch dieselbe Saite, wenn sie noch klingt.
export function anschlagszeiten({ y, r }, { leise = 0.00004, stufe = 0.08, mindest = 12, ton = 5 } = {}) {
  const N = 512, H = 64, von = Math.ceil(70 * N / r), bis = Math.floor(1500 * N / r), F = [];
  for (let i = 0; i + N <= y.length; i += H) F.push(spektrum(y, i, N));
  let max = 0, spitz = 0;
  for (const f of F) { let m = 0, q = 0; for (let k = von; k < bis; k++) { m = Math.max(m, f[k]); q += f[k]; } if (m > max) { max = m; spitz = m * (bis - von) / q; } }
  if (max < leise || spitz < ton) return [];                 // zu leise, oder an der lautesten Stelle ist kein Ton zu erkennen
  const L = F.map(f => Float32Array.from(f, v => Math.log(1 + 40 * v / max))), fluss = L.map((f, i) => {
    let s = 0;
    if (i >= 3) for (let k = von; k < bis; k++) s += Math.max(0, f[k] - Math.max(L[i - 3][k - 1], L[i - 3][k], L[i - 3][k + 1]));
    return s;
  });
  const spitze = Math.max(...fluss), aus = [];
  if (spitze < mindest) return [];                           // nur Rauschen oder Brummen
  for (let i = 1; i < fluss.length - 1; i++) {
    const um = fluss.slice(Math.max(0, i - 25), i + 26), mitte = [...um].sort((a, b) => a - b)[um.length >> 1];
    if (fluss[i] < mitte + stufe * spitze || fluss[i] < Math.max(...fluss.slice(Math.max(0, i - 7), i + 8))) continue;
    const t = (i * H + N / 2) / r - 0.012;
    if (aus.length && t - aus.at(-1).t < 0.09) continue;
    aus.push({ t, staerke: fluss[i] / spitze });
  }
  return aus;
}
// Welcher Ton kam neu dazu? Vergleicht das Spektrum vor und nach dem Anschlag, so stören Saiten nicht, die noch nachklingen. Ergebnis in Halbtönen (MIDI) oder null.
function neuerTon({ y, r }, t) {
  const N = 2048, a = spektrum(y, Math.round((t + 0.03) * r), N), v = spektrum(y, Math.round((t - 0.01) * r) - N, N), D = a.map((q, i) => Math.max(0, q - 0.8 * v[i]));
  let best = null, wert = 0, summe = 0;
  for (const q of D) summe += q;
  for (let m = 38; m <= 57; m += 0.25) {
    const f = 440 * 2 ** ((m - 69) / 12);
    let s = 0;
    for (let k = 1; k <= 8; k++) {
      const p = f * k * N / r, u = Math.floor(p);
      s += Math.sqrt((D[u] ?? 0) * (1 - p + u) + (D[u + 1] ?? 0) * (p - u)) / (1 + 0.12 * k);
    }
    if (s > wert) { wert = s; best = m; }
  }
  return summe ? best : null;
}
const midi = f => 69 + 12 * Math.log2(f / 440);
// Tonhöhe eines Anschlags, gemessen bis kurz vor dem nächsten. klar: eindeutig gemessen, neu: aus dem Vergleich vorher und nachher
export function tonAb(a, t, bis) {
  const werte = [], N = 1024;
  for (let s = t + 0.045; s + N / a.r <= Math.min(bis, t + 0.45); s += 0.03) { const i = Math.round(s * a.r), f = tonhoehe(a.y.subarray(i, i + N), a.r, 62, 420, 0.00008); if (f) werte.push(midi(f)); }
  werte.sort((p, q) => p - q);
  return { klar: werte.length > 1 ? werte[werte.length >> 1] : null, neu: neuerTon(a, t) };
}
// x: Aufnahme als Zahlenreihe, null: Stelle in x (Sekunden), an der der Takt begann
export function hoereAb(x, rate, { nurRhythmus = false, ...feinheit } = {}) {
  const a = verkleinere(x, rate), an = anschlagszeiten(a, feinheit);
  return an.map((p, i) => ({ ...p, ...(nurRhythmus ? {} : tonAb(a, p.t, an[i + 1]?.t ?? a.y.length / a.r)) }));
}

// Halbtöne daneben. Eine Oktave zu hoch oder zu tief ist fast immer ein Messfehler und zählt nicht.
const daneben = (m, soll) => { const d = m - soll; return d - 12 * Math.round(d / 12); };
const istTon = (p, soll) => [p.klar, p.neu].some(m => m != null && Math.abs(daneben(m, soll)) <= 0.7);

// gespielt: [{ t, staerke, klar, neu }] mit t in Sekunden ab Taktbeginn, toene wie in echo.js, schlag: Sekunden je Schlag, spaet: erwartete Verzögerung des Handys
export function vergleiche(gespielt, toene, { schlag, spaet = 0.08, nurRhythmus = false, zu = 0.3 }) {
  const soll = toene.map(([ab, , s, b]) => ({ t: ab * schlag, m: midi(frequenz(s, b)) })), n = soll.length, zahl = gespielt.length;
  const leer = { gehoert: false, gut: false, toene: soll.map(() => ({ art: 'fehlt' })), zuviel: 0, schief: 0 };
  if (!zahl) return leer;
  let best = null;
  // Alle spielen etwas versetzt, dazu kommt die Verzögerung des Handys. Gesucht ist die Verschiebung, bei der am meisten passt.
  for (let v = spaet - 0.16; v <= spaet + 0.3; v += 0.02) {
    const K = Array.from({ length: n + 1 }, () => new Float64Array(zahl + 1)), W = Array.from({ length: n + 1 }, () => new Uint8Array(zahl + 1));
    for (let i = 0; i <= n; i++) for (let j = 0; j <= zahl; j++) {
      if (!i && !j) continue;
      let k = Infinity, w = 0;
      if (i) { k = K[i - 1][j] + 1.6; w = 1; }
      if (j) { const q = K[i][j - 1] + 0.3 + gespielt[j - 1].staerke; if (q < k) { k = q; w = 2; } }
      if (i && j) {
        const d = Math.abs(gespielt[j - 1].t - v - soll[i - 1].t), q = K[i - 1][j - 1] + (d < 0.75 * schlag ? (d / 0.22) ** 2 * 0.6 + (nurRhythmus || istTon(gespielt[j - 1], soll[i - 1].m) ? 0 : 0.5) : Infinity);
        if (q <= k) { k = q; w = 3; }
      }
      K[i][j] = k; W[i][j] = w;
    }
    const k = K[n][zahl] + 0.6 * Math.abs(v - spaet - 0.04);
    if (!best || k < best.k) best = { k, v, W };
  }
  const paare = Array(n).fill(-1), uebrig = [];
  for (let i = n, j = zahl; i || j;) { const w = best.W[i][j]; if (w === 3) paare[--i] = --j; else if (w === 1) i--; else uebrig.push(--j); }
  if (paare.every(j => j < 0)) return { ...leer, zuviel: zahl };
  const erster = gespielt[paare.find(j => j >= 0)].t, stark = Math.max(...paare.map(j => gespielt[j]?.staerke ?? 0)), abstand = [];
  const aus = paare.map((j, i) => {
    if (j < 0) return { art: 'fehlt' };
    const p = gespielt[j], d = p.t - best.v - soll[i].t;
    if (!nurRhythmus && !istTon(p, soll[i].m)) { const m = daneben(p.klar ?? p.neu ?? soll[i].m, soll[i].m); return { art: 'ton', richtung: Math.sign(m) }; }
    if (!nurRhythmus && p.klar != null) { const q = daneben(p.klar, soll[i].m); if (Math.abs(q) <= 0.7) abstand.push(q); }
    return Math.abs(d) > 0.24 * schlag ? { art: 'zeit', richtung: Math.sign(d) } : { art: 'gut' };
  });
  // Leises Klappern zählt nicht als Ton, und was deutlich vor dem ersten Ton kam, war noch der Rest vom Vorspielen.
  const zuviel = uebrig.filter(j => gespielt[j].staerke > zu * stark && gespielt[j].t > erster - 0.2).length;
  abstand.sort((p, q) => p - q);
  return { gehoert: true, gut: !zuviel && aus.every(t => t.art === 'gut'), toene: aus, zuviel, schief: abstand.length ? Math.round(100 * abstand[abstand.length >> 1]) : 0 };
}

// Was die App dazu sagt: [groß, Rat]. Nennt nur das erste Problem und verrät nie die Lösung, denn suchen soll das Ohr.
const WELCHER = ['erste', 'zweite', 'dritte', 'vierte', 'fünfte'];
export function rueckmeldung({ gehoert, gut, toene, zuviel, schief }) {
  if (!gehoert) return ['Ich habe nichts gehört', 'Leg das Handy näher an die Gitarre oder den Verstärker. Hast du dort Kopfhörer angeschlossen, höre ich nur die leisen Saiten.'];
  const n = toene.length, k = toene.filter(t => t.art === 'gut').length, i = toene.findIndex(t => t.art !== 'gut'), t = toene[i], w = WELCHER[i];
  const stimmen = Math.abs(schief) >= 30 ? ` Deine Gitarre klingt etwas zu ${schief < 0 ? 'tief' : 'hoch'}. Stimm sie kurz nach.` : '';
  if (gut) return ['Genau so!', `${n === 2 ? 'Beide' : `Alle ${n}`} Töne stimmen.${stimmen}`];
  if (!t) return ['Fast!', `Alle Töne stimmen, aber ${zuviel === 1 ? 'einer war' : 'es waren welche'} zu viel.`];
  return [k ? `${k} von ${n} stimmen` : 'Noch nicht ganz', t.art === 'fehlt' ? `Den ${w}n Ton habe ich nicht gehört.` : t.art === 'zeit' ? `Der ${w} Ton kam etwas zu ${t.richtung > 0 ? 'spät' : 'früh'}.` : `Dein ${w}r Ton war ${t.richtung > 0 ? 'höher' : 'tiefer'} als meiner.`];
}
