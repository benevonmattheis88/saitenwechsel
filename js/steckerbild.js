// Zeichnung für „Klang und Kopfhörer“: welcher Stecker wohin gehört. Links das Gitarrenkabel, rechts das Kopfhörerkabel.
import { el, svg } from './html.js';
const METALL = '#c9ced8', GRIFF = '#4b5468', KABEL_G = '#e8b04a', KABEL_K = '#7fb4e6', RAND = '#8b94a8';
const text = (x, y, t, groesse = 14, farbe = 'var(--hell)') => svg('text', { x, y, style: { 'font-size': `${groesse}px`, 'font-weight': 600, fill: farbe } }, t);
// Klinkenstecker, Spitze bei (x, y). hoch: Spitze zeigt nach oben. gross: 6,35 statt 3,5 Millimeter
function stecker(x, y, { gross, hoch, farbe }) {
  const b = gross ? 9 : 5, l = gross ? 34 : 22, g = gross ? 17 : 11, h = gross ? 26 : 20;
  return svg('g', { transform: `translate(${x} ${y})${hoch ? '' : ' scale(1 -1)'}` },
    svg('path', { d: `M0 0L${b / 2} ${b * 0.7}V${l}H${-b / 2}V${b * 0.7}Z`, fill: METALL }), svg('line', { x1: -b / 2, x2: b / 2, y1: l * 0.42, y2: l * 0.42, stroke: '#171a21', 'stroke-width': 1.6 }),
    svg('rect', { x: -g / 2, y: l, width: g, height: h, rx: 3, fill: GRIFF, stroke: farbe, 'stroke-width': 2 }));
}
const buchse = (x, y, r) => [svg('circle', { cx: x, cy: y, r: r + 6, fill: RAND }), svg('circle', { cx: x, cy: y, r, fill: '#0d0f14' })];
const pfeil = (x, y, hoch) => svg('path', { d: hoch ? `M${x} ${y + 14}V${y}M${x - 5} ${y + 5}L${x} ${y}L${x + 5} ${y + 5}` : `M${x} ${y}V${y + 14}M${x - 5} ${y + 9}L${x} ${y + 14}L${x + 5} ${y + 9}`, fill: 'none', stroke: 'var(--hell)', 'stroke-width': 2.4, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
export function steckerbild() {
  const G = 82, K = 238;
  return el('div.instrument', svg('svg', { viewBox: '0 0 320 372', role: 'img', 'aria-label': 'Das Gitarrenkabel hat zwei große Stecker und verbindet Verstärker und Gitarre. Das Kopfhörerkabel steckt mit dem kleinen Stecker im Verstärker und mit dem großen im Kopfhörer.' },
    svg('rect', { x: 6, y: 6, width: 308, height: 92, rx: 10, fill: '#2a303d', stroke: '#59627a', 'stroke-width': 2 }), text(160, 27, 'Verstärker', 15),
    buchse(G, 56, 11), buchse(K, 56, 6), text(G, 91, 'große Buchse', 13, 'var(--hellleise)'), text(K, 91, 'kleine Buchse', 13, 'var(--hellleise)'),
    [[G, KABEL_G, true], [K, KABEL_K, false]].map(([x, farbe, gross]) => [
      svg('line', { x1: x, x2: x, y1: gross ? 167 : 149, y2: 246, stroke: farbe, 'stroke-width': 5 }), pfeil(x - 26, 122, true), stecker(x, 108, { gross, hoch: true, farbe }), pfeil(x - 26, 288, false), stecker(x, 304, { gross: true, hoch: false, farbe })]),
    svg('rect', { x: G - 62, y: 194, width: 124, height: 28, rx: 14, fill: KABEL_G }), text(G, 213, 'Gitarrenkabel', 14, '#171a21'),
    svg('rect', { x: K - 70, y: 194, width: 140, height: 28, rx: 14, fill: KABEL_K }), text(K, 213, 'Kopfhörerkabel', 14, '#171a21'),
    svg('rect', { x: G - 62, y: 314, width: 124, height: 50, rx: 10, fill: '#2a303d', stroke: KABEL_G, 'stroke-width': 2 }), text(G, 345, 'Gitarre', 16),
    svg('rect', { x: K - 70, y: 314, width: 140, height: 50, rx: 10, fill: '#2a303d', stroke: KABEL_K, 'stroke-width': 2 }), text(K, 345, 'Kopfhörer', 16)));
}
