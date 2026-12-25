// Griffbrett und Tab als SVG. Gespiegelt werden nur Orte, nie die Schrift. Tabs werden nie gespiegelt.
import { svg } from './html.js';
import { FARBEN, DICKE, NAMEN, LANG } from './saiten.js';
import { anschlaege, griffe } from './akkorde.js';
import { handbild, lageVon, PLATZ } from './hand.js';

const B = 360, SATTEL = 50, ENDE = 352, OBEN = 20, ABSTAND = 26, HOLZ_H = ABSTAND * 5 + 28;
export const bundX = (n, buende = 5) => SATTEL + (ENDE - 6 - SATTEL) * (1 - 2 ** (-n / 12)) / (1 - 2 ** (-buende / 12));
export const saiteY = s => OBEN + (5 - s) * ABSTAND;
export const fingerX = (bund, buende = 5) => bund === 0 ? SATTEL - 14 : bundX(bund, buende) - Math.min(16, (bundX(bund, buende) - bundX(bund - 1, buende)) / 2);

// hand: true zeichnet die Greifhand mit, dann gibt es greife(). blass: Saiten, die gerade keine Rolle spielen
export function griffbrett({ seite, buende = 5, beiTipp, hand = false, blass = [] } = {}) {
  const X = x => seite === 'links' ? B - x : x;
  const band = (a, b) => ({ x: Math.min(X(a), X(b)), width: Math.abs(b - a) });
  const saiten = [], ebene = svg('g'), handebene = svg('g'), zahlen = [];
  let lage = 1;
  // Mit Kapodaster im dritten Bund zählen die Bünde ab der Klemme neu. Die Punkte auf dem Holz bleiben, wo sie sind, und liegen darum in anderen Bünden.
  const perlen = L => svg('g', L.filter(n => n <= buende).map(n => svg('circle', { cx: X((bundX(n - 1, buende) + bundX(n, buende)) / 2), cy: OBEN + 2.5 * ABSTAND, r: 5, fill: 'var(--perle)' })));
  const ohne = perlen([3, 5, 7, 9]), mit = perlen([2, 4, 6]), klemme = svg('rect', { x: X(SATTEL) - 7, y: OBEN - 19, width: 14, height: HOLZ_H + 10, rx: 7, fill: 'var(--lack)', stroke: 'var(--buehne)', 'stroke-width': 2 });
  const kapo = ja => { ohne.style.display = ja ? 'none' : ''; mit.style.display = klemme.style.display = ja ? '' : 'none'; };
  const bild = svg('svg.griffbrett', { viewBox: hand ? `0 ${-PLATZ} ${B} ${188 + PLATZ}` : `0 0 ${B} 188`, role: 'img', 'aria-label': `Griffbrett, ${seite === 'links' ? 'Linkshänder-Gitarre, Sattel rechts' : 'rechtsherum, Sattel links'}` },
    svg('rect', { ...band(SATTEL, ENDE), y: OBEN - 14, height: HOLZ_H, fill: 'var(--holz)' }),
    ohne, mit,
    Array.from({ length: buende }, (_, i) => svg('line', { x1: X(bundX(i + 1, buende)), x2: X(bundX(i + 1, buende)), y1: OBEN - 14, y2: OBEN - 14 + HOLZ_H, stroke: 'var(--draht)', 'stroke-width': 3 })),
    svg('line', { x1: X(SATTEL), x2: X(SATTEL), y1: OBEN - 14, y2: OBEN - 14 + HOLZ_H, stroke: 'var(--perle)', 'stroke-width': 7 }),
    FARBEN.map((f, s) => saiten[s] = svg('line.saite', { x1: X(28), x2: X(ENDE), y1: saiteY(s), y2: saiteY(s), stroke: f, 'stroke-width': DICKE[s], opacity: blass.includes(s) ? 0.3 : 1 })),
    FARBEN.map((f, s) => svg('text.saitenname', { x: X(13), y: saiteY(s) + 5, fill: f, opacity: blass.includes(s) ? 0.45 : 1 }, NAMEN[s])),
    Array.from({ length: buende }, (_, i) => zahlen[i + 1] = svg('text.bundzahl', { x: X((bundX(i, buende) + bundX(i + 1, buende)) / 2), y: OBEN + HOLZ_H + 6 }, i + 1)),
    klemme, handebene, ebene);
  kapo(false);
  if (beiTipp) bild.append(...FARBEN.flatMap((_, s) => Array.from({ length: buende + 1 }, (_, b) => {
    const a = b ? bundX(b - 1, buende) + (b === 1 ? 4 : 0) : 0, e = b ? bundX(b, buende) : SATTEL + 4;
    return svg('rect.feld', { ...band(a, e), y: saiteY(s) - ABSTAND / 2, height: ABSTAND, fill: 'transparent', role: 'button', tabindex: 0, 'aria-label': `${LANG[s]}, ${b ? `Bund ${b}` : 'nicht greifen'}`,
      onclick: () => beiTipp(s, b), onkeydown: e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); beiTipp(s, b); } } });
  })));
  return {
    bild, kapo,
    // punkte: [{ s, b, zeichen, blass, farbe, ziel, an }]. ziel: heller Ring um den Zielton, an: klingt gerade
    zeige(punkte) {
      // Drei Finger in einem Bund stehen schräg, wie in echt: je dünner die Saite, desto dichter am Bundstäbchen
      const schraeg = p => { const L = punkte.filter(q => q.b && q.b === p.b && q.zeichen && !q.blass === !p.blass); return L.length === 3 ? 8 * (L.filter(q => q.s > p.s).length) : 0; };
      ebene.replaceChildren(...punkte.map(p => {
        const { s, b, zeichen, blass, farbe, ziel, an } = p, x = X(fingerX(b, buende) - schraeg(p)), y = saiteY(s), f = farbe ?? FARBEN[s];
        if (ziel && b) return svg('g', { opacity: blass ? 0.55 : 1 }, svg('circle.zielring', { cx: x, cy: y, r: 13, fill: 'var(--buehne)', stroke: 'var(--hell)', 'stroke-width': 2.6 }), svg('circle', { cx: x, cy: y, r: 10, fill: f }), zeichen ? svg('text.finger', { x, y: y + 5 }, zeichen) : null);
        if (ziel) return svg('g', { opacity: blass ? 0.55 : 1 }, svg('circle.zielring', { cx: x, cy: y, r: 12, fill: 'var(--buehne)', stroke: 'var(--hell)', 'stroke-width': 2.6 }), svg('circle', { cx: x, cy: y, r: 6.8, fill: f }));
        return b === 0 ? svg('circle', { cx: x, cy: y, r: 8.5, fill: an ? f : 'var(--buehne)', stroke: f, 'stroke-width': 3.5, opacity: blass ? 0.35 : 1 })
          : svg('g', { opacity: blass ? 0.35 : 1 }, svg('circle', { cx: x, cy: y, r: hand ? 9 : 12.5, fill: f, stroke: 'var(--buehne)', 'stroke-width': 2.5 }), zeichen ? svg('text.finger', { x, y: y + 5 }, zeichen) : null);
      }));
    },
    // Die Hand greift griff: [[Saite, Bund, Finger]], leer = Finger schweben. name steht auf dem Handrücken. neueLage: nur nötig, solange noch nichts gegriffen wurde
    greife(griff, name = '', neueLage) {
      lage = lageVon(griff, neueLage ?? lage);
      const orte = griff.map(([s, b, f]) => { const L = griff.filter(q => q[1] === b); return [s, b, f, L.length === 3 ? -8 * L.filter(q => q[0] > s).length : 0]; });
      handebene.replaceChildren(handbild({ X, name, griff: orte, lage, fx: b => fingerX(b, buende), sy: saiteY, kante: OBEN - 14 }));
      zahlen.forEach((z, b) => z.classList.toggle('an', griff.some(q => q[1] === b)));
    },
    schwinge(s) { const l = saiten[s]; l.classList.remove('schwingt'); l.getBoundingClientRect(); l.classList.add('schwingt'); },
  };
}

// Griffbild wie im Liederbuch: Der Hals steht aufrecht, der Sattel ist oben. Bei der Linkshänder-Gitarre liegt das tiefe E rechts.
export function griffbild({ akkord, seite }) {
  const { name, lang, toene } = akkord, buende = toene.map(t => t[1]).filter(Boolean), ab = Math.max(...buende) <= 4 ? 1 : Math.min(...buende);
  const X0 = 38, DX = 20, Y0 = 34, DY = 32, x = s => X0 + DX * (seite === 'links' ? 5 - s : s), y = n => Y0 + DY * n;
  const text = `${lang}: ${FARBEN.map((_, s) => { const t = toene.find(q => q[0] === s); return `${LANG[s]} ${!t ? 'nicht anschlagen' : t[1] ? `Bund ${t[1]} mit Finger ${t[2]}` : 'leer'}`; }).join(', ')}`;
  return svg('svg.griffbild', { viewBox: '0 0 176 176', role: 'img', 'aria-label': text },
    svg('rect', { x: X0 - 8, y: Y0, width: DX * 5 + 16, height: DY * 4, fill: 'var(--holz)' }),
    [0, 1, 2, 3, 4].map(n => svg('line', { x1: X0 - 8, x2: X0 + DX * 5 + 8, y1: y(n), y2: y(n), stroke: n || ab > 1 ? 'var(--draht)' : 'var(--perle)', 'stroke-width': n || ab > 1 ? 2.5 : 7 })),
    FARBEN.map((f, s) => svg('line', { x1: x(s), x2: x(s), y1: Y0, y2: y(4), stroke: f, 'stroke-width': DICKE[s] * 0.75, opacity: toene.some(t => t[0] === s) ? 1 : 0.35 })),
    FARBEN.map((f, s) => { const t = toene.find(q => q[0] === s); return t ? (t[1] ? null : svg('circle', { cx: x(s), cy: 19, r: 5.5, fill: 'none', stroke: f, 'stroke-width': 2.8 })) : svg('path', { d: `M${x(s) - 5} 14l10 10m0-10l-10 10`, stroke: 'var(--hellleise)', 'stroke-width': 2.8, 'stroke-linecap': 'round' }); }),
    toene.filter(t => t[1]).map(([s, b, f]) => svg('g', svg('circle', { cx: x(s), cy: y(b - ab + 0.5), r: 9.6, fill: FARBEN[s], stroke: 'var(--buehne)', 'stroke-width': 2 }), svg('text.finger', { x: x(s), y: y(b - ab + 0.5) + 5 }, f))),
    [0, 1, 2, 3].map(n => svg('text.bundzahl', { x: X0 + DX * 5 + 22, y: y(n + 0.5) + 5 }, ab + n)));
}

// Zeichen über dem Tab, wie in echten Tabs: Abschlag, Aufschlag, Name des Griffs, P.M. für abgedämpft, h für Hammer-on
const HOCH = 22;
function kopfzeile(gruppen, x, wechsel, unter) {
  const g = [];
  let name = '', pm = null;
  for (const a of gruppen) {
    const X = x(a.ab % 8), n = a.griff?.name ?? '';
    if (a.hammer) g.push(svg('text.griffname', { x: X, y: 17 + unter }, 'h'));
    else if (wechsel) g.push(svg('path.schlag', { d: a.ab % 1 ? `M${X - 5} ${6 + unter}l5 11l5-11` : `M${X - 5} ${17 + unter}v-10h10v10`, 'stroke-width': 2.4 }));
    if (n && n !== name) g.push(svg('text.griffname', { x: X, y: 17 }, n));
    if (a.gedaempft) { pm ??= X; g.pm = X; }
    name = n;
  }
  if (pm != null) g.push(svg('text.pm', { x: pm - 7, y: 17 }, 'P.M.'), svg('path.schlag', { d: `M${pm + 24} 12H${g.pm + 7}v5`, 'stroke-width': 1.8, 'stroke-dasharray': '5 4' }));
  return g;
}

// Tab mit zwei Takten je Zeile. toene wie in riffs.js
export function tab({ toene, schlaege, halten, wechsel = false, zaehler = true, beschreibung = 'Tab' }) {
  const L = anschlaege(toene), G = griffe(L, halten), gruppen = L.map((a, i) => ({ ...a, griff: G[i] })), mehrere = G.some(Boolean), unter = wechsel && mehrere ? HOCH : 0;   // Namen über den Schlagzeichen
  const oben = unter + (wechsel || mehrere || gruppen.some(a => a.gedaempft || a.hammer) ? HOCH : 0);
  const D = 15, Y0 = 14 + oben, zeilen = [], marken = [], laeufer = [], halb = toene.some(t => t[0] % 1), gross = mehrere ? 7.6 : halb ? 8.8 : 9.5;
  const y = s => Y0 + (5 - s) * D;
  for (let z = 0; z * 8 < schlaege; z++) {
    const n = Math.min(8, schlaege), schritt = (B - 58) / n, x = k => 44 + schritt * k;
    const lauf = svg('line.laeufer', { y1: 4 + oben, y2: Y0 + 5 * D + 10, x1: 0, x2: 0 });
    laeufer.push({ lauf, x });
    zeilen.push(svg('svg.tab', { viewBox: `0 0 ${B} ${(zaehler ? 114 : 98) + oben}`, role: 'img', 'aria-label': `${beschreibung}, Takt ${z * 2 + 1} und ${z * 2 + 2}` },
      NAMEN.map((n, s) => [svg('line', { x1: 24, x2: B - 6, y1: y(s), y2: y(s), stroke: 'var(--linie)', 'stroke-width': 1.6 }), svg('text.saitenname.klein', { x: 11, y: y(s) + 4.5, fill: FARBEN[s] }, n)]),
      n > 4 ? svg('line', { x1: x(halb ? 3.75 : 3.5), x2: x(halb ? 3.75 : 3.5), y1: y(5), y2: y(0), stroke: 'var(--linie)', 'stroke-width': 2 }) : null, svg('line', { x1: B - 6, x2: B - 6, y1: y(5), y2: y(0), stroke: 'var(--linie)', 'stroke-width': 2 }), oben ? kopfzeile(gruppen.filter(a => Math.floor(a.ab / 8) === z), x, wechsel, unter) : null, lauf,
      // Bogen vom angeschlagenen Ton zum Hammer-on
      gruppen.map((a, i) => { if (!a.hammer || Math.floor(a.ab / 8) !== z) return null; const u = x(gruppen[i - 1].ab % 8), v = x(a.ab % 8), h = y(a.toene[0][2]) - gross; return svg('path.schlag', { d: `M${u} ${h}Q${(u + v) / 2} ${h - 9} ${v} ${h}`, 'stroke-width': 2 }); }),
      toene.filter(t => Math.floor(t[0] / 8) === z).map(t => {
        const g = svg('g.zahl', { style: { '--f': FARBEN[t[2]] } }, svg('circle', { cx: x(t[0] % 8), cy: y(t[2]), r: gross }), svg('text', { x: x(t[0] % 8), y: y(t[2]) + 5.5 }, t[3]));
        marken.push({ t, g });
        return g;
      }),
      zaehler ? Array.from({ length: n }, (_, k) => [svg('text.zaehler', { x: x(k), y: 110 + oben }, k % 4 + 1), halb ? svg('text.zaehler.und', { x: x(k + 0.5), y: 109 + oben }, '+') : null]) : null));
  }
  return {
    bild: zeilen,
    // ohne Takt: alle Zahlen von ab bis vor bis leuchten
    markiere(ab, bis) { for (const m of marken) m.g.classList.toggle('an', m.t[0] >= ab && m.t[0] < bis); },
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
