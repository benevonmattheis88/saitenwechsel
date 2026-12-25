// Kleine Helfer zum Bauen von Seiten. el('button.gross', { onclick }, 'Text', kind)
const SVG = 'http://www.w3.org/2000/svg';
function setze(e, args) {
  for (const a of args.flat(9)) {
    if (a == null || a === false) continue;
    if (a instanceof Node) e.append(a);
    else if (typeof a === 'object') {
      for (const [k, v] of Object.entries(a)) {
        if (k.startsWith('aria-') && typeof v === 'boolean') { e.setAttribute(k, v); continue; }   // hier zählen "true" und "false"
        if (v == null || v === false) continue;
        if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
        else if (k === 'style' && typeof v === 'object') for (const [n, w] of Object.entries(v)) e.style.setProperty(n, w);
        else e.setAttribute(k, v === true ? '' : v);
      }
    } else e.append(String(a).replace(/\b([A-H])-(Saite|Dur|Moll)\b/g, '$1\u2011$2'));      // „E-Saite“ und „G-Dur“ nicht am Zeilenende trennen
  }
  return e;
}
function teile(name) {
  const [, tag, rest] = /^([a-z0-9]*)(.*)$/i.exec(name);
  return [tag || 'div', rest.split('.').filter(Boolean).join(' ')];
}
export function el(name, ...args) {
  const [tag, klasse] = teile(name);
  const e = document.createElement(tag);
  if (klasse) e.className = klasse;
  return setze(e, args);
}
export function svg(name, ...args) {
  const [tag, klasse] = teile(name);
  const e = document.createElementNS(SVG, tag);
  if (klasse) e.setAttribute('class', klasse);
  return setze(e, args);
}
// Zeichen für Navigation und Knöpfe, 24 x 24
const PFADE = {
  weg: 'M8 3v18M16 3v18M5 8h14M5 14h14', werkzeug: 'M12 3v9M12 12a4 4 0 1 0 .01 0M7 5l-2 3M17 5l2 3', einstellung: 'M4 7h9M17 7h3M4 17h3M11 17h9M15 4.5v5M9 14.5v5',
  zurueck: 'M15 5l-7 7 7 7', start: 'M8 5l11 7-11 7z', halt: 'M8 5v14M16 5v14', haken: 'M5 12.5l4.5 4.5L19 7.5', weiter: 'M9 5l7 7-7 7', nochmal: 'M5 12a7 7 0 1 0 2.2-5.1M5 4v4h4',
  wechsel: 'M4 8h14M14 4l4 4-4 4M20 16H6M10 12l-4 4 4 4', raus: 'M13 5h6v6M19 5l-9 9M17 14v5H5V7h5', zu: 'M6 6l12 12M18 6L6 18', haus: 'M4 11.5l8-7 8 7M6.5 9.5V20h11V9.5', mikro: 'M12 3a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zM6 11a6 6 0 0 0 12 0M12 17v4',
};
export function zeichen(n, groesse = 24) {
  return svg('svg.zeichen', { viewBox: '0 0 24 24', width: groesse, height: groesse, 'aria-hidden': 'true' }, svg('path', { d: PFADE[n], fill: n === 'start' ? 'currentColor' : 'none', stroke: 'currentColor', 'stroke-width': 2.4, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
}
