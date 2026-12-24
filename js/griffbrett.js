// Griffbrett und Tab als SVG. Gespiegelt werden nur Orte, nie die Schrift. Tabs werden nie gespiegelt.
import { svg } from './html.js';
import { FARBEN, DICKE, NAMEN, LANG } from './saiten.js';

const B = 360, SATTEL = 50, ENDE = 352, OBEN = 20, ABSTAND = 26, HOLZ_H = ABSTAND * 5 + 28;
export const bundX = (n, buende = 5) => SATTEL + (ENDE - 6 - SATTEL) * (1 - 2 ** (-n / 12)) / (1 - 2 ** (-buende / 12));
export const saiteY = s => OBEN + (5 - s) * ABSTAND;
export const fingerX = (bund, buende = 5) => bund === 0 ? SATTEL - 14 : bundX(bund, buende) - Math.min(16, (bundX(bund, buende) - bundX(bund - 1, buende)) / 2);

export function griffbrett({ seite, buende = 5, beiTipp } = {}) {
  const X = x => seite === 'links' ? B - x : x;
  const band = (a, b) => ({ x: Math.min(X(a), X(b)), width: Math.abs(b - a) });
  const saiten = [], ebene = svg('g');
  const bild = svg('svg.griffbrett', { viewBox: `0 0 ${B} 188`, role: 'img', 'aria-label': `Griffbrett, ${seite === 'links' ? 'Linkshänder-Gitarre, Sattel rechts' : 'rechtsherum, Sattel links'}` },
    svg('rect', { ...band(SATTEL, ENDE), y: OBEN - 14, height: HOLZ_H, fill: 'var(--holz)' }),
    [3, 5, 7, 9].filter(n => n <= buende).map(n => svg('circle', { cx: X((bundX(n - 1, buende) + bundX(n, buende)) / 2), cy: OBEN + 2.5 * ABSTAND, r: 5, fill: 'var(--perle)' })),
    Array.from({ length: buende }, (_, i) => svg('line', { x1: X(bundX(i + 1, buende)), x2: X(bundX(i + 1, buende)), y1: OBEN - 14, y2: OBEN - 14 + HOLZ_H, stroke: 'var(--draht)', 'stroke-width': 3 })),
    svg('line', { x1: X(SATTEL), x2: X(SATTEL), y1: OBEN - 14, y2: OBEN - 14 + HOLZ_H, stroke: 'var(--perle)', 'stroke-width': 7 }),
    FARBEN.map((f, s) => saiten[s] = svg('line.saite', { x1: X(28), x2: X(ENDE), y1: saiteY(s), y2: saiteY(s), stroke: f, 'stroke-width': DICKE[s] })),
    FARBEN.map((f, s) => svg('text.saitenname', { x: X(13), y: saiteY(s) + 5, fill: f }, NAMEN[s])),
    Array.from({ length: buende }, (_, i) => svg('text.bundzahl', { x: X((bundX(i, buende) + bundX(i + 1, buende)) / 2), y: OBEN + HOLZ_H + 6 }, i + 1)),
    ebene);
  if (beiTipp) bild.append(...FARBEN.flatMap((_, s) => Array.from({ length: buende + 1 }, (_, b) => {
    const a = b ? bundX(b - 1, buende) + (b === 1 ? 4 : 0) : 0, e = b ? bundX(b, buende) : SATTEL + 4;
    return svg('rect.feld', { ...band(a, e), y: saiteY(s) - ABSTAND / 2, height: ABSTAND, fill: 'transparent', role: 'button', tabindex: 0, 'aria-label': `${LANG[s]}, ${b ? `Bund ${b}` : 'nicht greifen'}`,
      onclick: () => beiTipp(s, b), onkeydown: e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); beiTipp(s, b); } } });
  })));
  return {
    bild,
    // punkte: [{ s, b, zeichen, blass, farbe }]
    zeige(punkte) {
      ebene.replaceChildren(...punkte.map(({ s, b, zeichen, blass, farbe }) => {
        const x = X(fingerX(b, buende)), y = saiteY(s), f = farbe ?? FARBEN[s];
        return b === 0 ? svg('circle', { cx: x, cy: y, r: 8.5, fill: 'var(--buehne)', stroke: f, 'stroke-width': 3.5, opacity: blass ? 0.35 : 1 })
          : svg('g', { opacity: blass ? 0.35 : 1 }, svg('circle', { cx: x, cy: y, r: 12.5, fill: f, stroke: 'var(--buehne)', 'stroke-width': 2.5 }), zeichen ? svg('text.finger', { x, y: y + 5 }, zeichen) : null);
      }));
    },
    schwinge(s) { const l = saiten[s]; l.classList.remove('schwingt'); l.getBoundingClientRect(); l.classList.add('schwingt'); },
  };
}

// Tab mit zwei Takten je Zeile. toene wie in riffs.js
export function tab({ toene, schlaege, zaehler = true, beschreibung = 'Tab' }) {
  const D = 15, Y0 = 14, zeilen = [], marken = [], laeufer = [], halb = toene.some(t => t[0] % 1), gross = halb ? 8.8 : 9.5;
  const y = s => Y0 + (5 - s) * D;
  for (let z = 0; z * 8 < schlaege; z++) {
    const n = Math.min(8, schlaege), schritt = (B - 58) / n, x = k => 44 + schritt * k;
    const lauf = svg('line.laeufer', { y1: 4, y2: Y0 + 5 * D + 10, x1: 0, x2: 0 });
    laeufer.push({ lauf, x });
    zeilen.push(svg('svg.tab', { viewBox: `0 0 ${B} ${zaehler ? 114 : 98}`, role: 'img', 'aria-label': `${beschreibung}, Takt ${z * 2 + 1} und ${z * 2 + 2}` },
      NAMEN.map((n, s) => [svg('line', { x1: 24, x2: B - 6, y1: y(s), y2: y(s), stroke: 'var(--linie)', 'stroke-width': 1.6 }), svg('text.saitenname.klein', { x: 11, y: y(s) + 4.5, fill: FARBEN[s] }, n)]),
      n > 4 ? svg('line', { x1: x(halb ? 3.75 : 3.5), x2: x(halb ? 3.75 : 3.5), y1: y(5), y2: y(0), stroke: 'var(--linie)', 'stroke-width': 2 }) : null, svg('line', { x1: B - 6, x2: B - 6, y1: y(5), y2: y(0), stroke: 'var(--linie)', 'stroke-width': 2 }), lauf,
      toene.filter(t => Math.floor(t[0] / 8) === z).map(t => {
        const g = svg('g.zahl', { style: { '--f': FARBEN[t[2]] } }, svg('circle', { cx: x(t[0] % 8), cy: y(t[2]), r: gross }), svg('text', { x: x(t[0] % 8), y: y(t[2]) + 5.5 }, t[3]));
        marken.push({ t, g });
        return g;
      }),
      zaehler ? Array.from({ length: n }, (_, k) => [svg('text.zaehler', { x: x(k), y: 110 }, k % 4 + 1), halb ? svg('text.zaehler.und', { x: x(k + 0.5), y: 109 }, '+') : null]) : null));
  }
  return {
    bild: zeilen,
    // zeit in Schlägen, negativ oder null = steht
    zeige(zeit) {
      for (const m of marken) m.g.classList.toggle('an', zeit != null && zeit >= m.t[0] && zeit < m.t[0] + m.t[1]);
      laeufer.forEach(({ lauf, x }, z) => {
        const an = zeit != null && zeit >= z * 8 && zeit < z * 8 + 8;
        lauf.style.opacity = an ? 1 : 0;
        if (an) { const q = x(Math.min(zeit - z * 8, 7.6)); lauf.setAttribute('x1', q); lauf.setAttribute('x2', q); }
      });
    },
  };
}
