// Die Greifhand über dem Griffbrett, von vorn gesehen wie das Griffbrett selbst: Der Arm kommt von oben, die Fingerkuppen drücken auf die Saiten,
// der Daumen liegt unsichtbar hinter dem Hals. Zeigefinger zum Sattel hin. video/hand.py rechnet mit denselben Maßen.
import { svg } from './html.js';
export const FINGER = ['', 'Zeigefinger', 'Mittelfinger', 'Ringfinger', 'Kleiner Finger'];
export const PLATZ = 84;                                     // so viel Höhe braucht die Hand über dem Hals
const KNOECHEL = [0, -17, -22, -19, -9], ABSTAND = 27;      // Höhe der Knöchel über der Halskante, Abstand der Finger

// In welchem Bund liegt der Zeigefinger? griff: [[Saite, Bund, Finger]], sonst bleibt die Hand, wo sie war
export const lageVon = (griff, vorher = 1) => { const L = griff.filter(q => q[2]).map(q => q[1] - q[2] + 1); return L.length ? Math.max(1, Math.min(...L)) : vorher; };

// Orte ohne Spiegelung. fx(Bund), sy(Saite): Lage im Bild. rand: linkeste und rechteste Stelle der Hand
export function handform({ griff, lage, fx, sy, kante, rand = [62, 336] }) {
  const mitte = Math.min(rand[1] - 1.5 * ABSTAND, Math.max(rand[0] + 1.5 * ABSTAND, fx(lage) + 6 + 1.5 * ABSTAND));
  return [1, 2, 3, 4].map(f => {
    const k = [mitte + (f - 2.5) * ABSTAND, kante + KNOECHEL[f]], z = griff.find(q => q[2] === f);
    const spitze = z ? [fx(z[1]) + (z[3] ?? 0), sy(z[0])] : [Math.min(rand[1], k[0] + (fx(Math.max(1, lage + f - 1)) - k[0]) * 0.35), sy(4) + (f === 4 ? -8 : 2)];
    return { f, k, spitze, knick: [k[0] + (spitze[0] - k[0]) * 0.32, k[1] + (spitze[1] - k[1]) * 0.55], greift: Boolean(z) };
  });
}
// Fertiges Bild als SVG-Gruppe. X spiegelt nur Orte
export function handbild({ X, name, ...rest }) {
  const F = handform(rest), h = rest.kante, m = (F[0].k[0] + F[3].k[0]) / 2, p = (x, y) => `${X(x).toFixed(1)} ${y.toFixed(1)}`, d = q => `M${p(...q.k)}Q${p(...q.knick)} ${p(...q.spitze)}`;
  // Handrücken: an den Knöcheln breit, zum Handgelenk hin schmaler
  const flaeche = `M${p(m - 26, h - 110)}C${p(m - 28, h - 80)} ${p(m - 45, h - 70)} ${p(F[0].k[0] - 1, h - 24)}Q${p(m, h - 38)} ${p(F[3].k[0] + 1, h - 15)}C${p(m + 45, h - 66)} ${p(m + 30, h - 80)} ${p(m + 28, h - 110)}Z`;
  // Der Nagel liegt kurz vor der Fingerkuppe, in Richtung des Fingers
  const nagel = q => { const [x, y] = q.spitze, w = Math.atan2(y - q.knick[1], X(x) - X(q.knick[0])) * 180 / Math.PI; return svg('rect.nagel', { x: -8, y: -6, width: 15, height: 12, rx: 5.5, transform: `translate(${p(x, y)}) rotate(${w.toFixed(1)})` }); };
  const finger = q => [svg('path', { d: d(q), class: 'fingerrand' }), svg('path', { d: d(q), class: q.greift ? 'fingerform greift' : 'fingerform' }), q.greift ? null : nagel(q)];
  return svg('g.hand', svg('path', { d: flaeche, class: 'flaecherand' }), F.filter(q => !q.greift).map(finger), svg('path', { d: flaeche, class: 'handflaeche' }), F.filter(q => q.greift).map(finger),
    name ? svg('text.handname', { x: X(m), y: h - 53 }, name) : null);
}
