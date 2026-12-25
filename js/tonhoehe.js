// Tonhöhe erkennen (YIN-Verfahren) und der nächsten Saite zuordnen. Reine Rechnung, ohne Browser testbar.
import { frequenz } from './saiten.js';
export function tonhoehe(x, rate, von = 62, bis = 420, leise = 0.004) {
  let e = 0;
  for (const v of x) e += v * v;
  if (Math.sqrt(e / x.length) < leise) return null;          // zu leise
  const max = Math.min(Math.floor(rate / von), x.length >> 1), min = Math.floor(rate / bis), w = x.length - max, d = new Float32Array(max + 1);
  let summe = 0;
  d[0] = 1;
  for (let k = 1; k <= max; k++) {
    let s = 0;
    for (let i = 0; i < w; i++) { const q = x[i] - x[i + k]; s += q * q; }
    summe += s;
    d[k] = summe ? s * k / summe : 1;
  }
  let k = min;
  while (k < max && d[k] >= 0.14) k++;
  if (k >= max) return null;                                 // kein klarer Ton
  while (k + 1 < max && d[k + 1] < d[k]) k++;
  const a = d[k - 1], b = d[k], c = d[k + 1], q = a + c - 2 * b;
  return rate / (k + (q > 0 ? (a - c) / (2 * q) : 0));
}
export const cent = (f, ziel) => 1200 * Math.log2(f / ziel);
// kapo: so viele Halbtöne höher klingen die leeren Saiten mit Kapodaster
export function naechsteSaite(f, kapo = 0) {
  let best = 0;
  for (let s = 1; s < 6; s++) if (Math.abs(cent(f, frequenz(s, kapo))) < Math.abs(cent(f, frequenz(best, kapo)))) best = s;
  return best;
}
