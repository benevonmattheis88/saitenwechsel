// Berechnete Töne, keine Aufnahmen. Reine Rechnung, läuft auch in den Tests ohne Browser.
import { frequenz } from './saiten.js';
// Gezupfte E-Gitarrensaite aus Teiltönen, dieselbe Formel wie video/gitarre.py. cent: absichtlich verstimmt (für Tests)
// gedaempft: Handballen am Steg, der Ton ist kurz und dunkel. hammer: Der Finger schlägt auf die Saite, der Ton setzt weicher ein und ist etwas dunkler
export function gitarrenton(saite, bund, dauer, rate, cent = 0, gedaempft = false, hammer = false) {
  const f0 = frequenz(saite, bund) * 2 ** (cent / 1200), n = Math.floor(dauer * rate), x = new Float32Array(n);
  for (let k = 1; k < 40; k++) {
    const f = f0 * k;
    if (f > 7000 || f > rate * 0.45) break;
    const a = Math.sin(Math.PI * k * 0.13) * Math.sin(Math.PI * k * 0.21 + 0.35) / k / Math.sqrt(1 + (f / 2600) ** 4) * (hammer ? Math.exp(-0.14 * (k - 1)) : 1);
    const d = 0.9 + 0.012 * f0 / 80 * k ** 1.6 + f / 2600 + (gedaempft ? 9 + f / 90 : 0), w = 2 * Math.PI * f / rate, r = Math.exp(-d / rate);
    // schwingende Reihe statt sin() für jeden Punkt: auf dem Handy viel schneller
    const c = 2 * r * Math.cos(w), rr = r * r;
    let y1 = 0, y2 = -a * Math.sin(w) / r;
    for (let i = 0; i < n; i++) { const y = i ? c * y1 - rr * y2 : 0; x[i] += y; y2 = y1; y1 = y; if (!i) y2 = y2 = -a * Math.sin(w) / r; }
  }
  const an = rate * (hammer ? 0.004 : 0.0015), aus = Math.min(n, Math.floor(rate * 0.05));
  let max = 0;
  for (let i = 0; i < n; i++) { x[i] *= 1 - Math.exp(-i / an); if (i >= n - aus) x[i] *= (n - 1 - i) / aus; max = Math.max(max, Math.abs(x[i])); }
  for (let i = 0; i < n; i++) x[i] /= max;
  return x;
}
const zufall = s => () => { s = (s * 16807) % 2147483647; return s / 1073741823.5 - 1; };
export function klick(hoch, rate) {
  const n = Math.floor(0.07 * rate), f = hoch ? 1760 : 1175;
  return Float32Array.from({ length: n }, (_, i) => Math.sin(2 * Math.PI * f * i / rate) * Math.exp(-i / rate / 0.012));
}
// Sehr hoher, weicher Takt. Er liegt weit über den Gitarrentönen, deshalb stört er nicht, wenn das Handy zuhört.
export function tick(rate) {
  return Float32Array.from({ length: Math.floor(0.04 * rate) }, (_, i) => { const t = i / rate - 0.02; return Math.sin(2 * Math.PI * 6000 * t) * Math.exp(-((t / 0.006) ** 2)); });
}
export function trommel(art, rate) {
  const dauer = { kick: 0.32, snare: 0.24, hihat: 0.07 }[art], n = Math.floor(dauer * rate), z = zufall(art.length * 977 + 13), x = new Float32Array(n);
  let alt = 0, ph = 0;
  for (let i = 0; i < n; i++) {
    const t = i / rate, r = z(), hell = r - alt;
    alt = r;
    if (art === 'kick') { ph += 2 * Math.PI * (52 + 130 * Math.exp(-t / 0.028)) / rate; x[i] = Math.sin(ph) * Math.exp(-t / 0.1) + 0.25 * r * Math.exp(-t / 0.004); }
    else if (art === 'snare') x[i] = 0.5 * Math.sin(2 * Math.PI * 190 * t) * Math.exp(-t / 0.05) + 0.55 * hell * Math.exp(-t / 0.07);
    else x[i] = 0.6 * hell * Math.exp(-t / 0.018);
    x[i] *= Math.min(1, (n - i) / (0.01 * rate));
  }
  return x;
}
