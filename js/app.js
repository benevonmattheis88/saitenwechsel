import { el, svg, zeichen } from './html.js';
import { stand, merke, istFertig, vonVorn, festhalten } from './speicher.js';
import { ETAPPEN, LEKTIONEN, lektion, RICHTUNG, RICHTUNG_HINWEIS, RICHTUNG_FINDEN, ELTERN, KLANG } from './inhalt.js';
import { FARBEN, DICKE, LANG } from './saiten.js';
import { gitarre } from './ton.js';
import { TOENE, VIER, ALLE } from './solo.js';
import { metronom, stimmen, riffspieler, riffwahl, mischer, echo, quiz, griffbilder, tonkarte, begleitband, frage, ideen, allesAus } from './werkzeuge.js';
import { riffsZumAufwaermen } from './aufwaermen.js';
import { RIFFS } from './riffs.js';
import { film, ladeAlle, wieViele } from './film.js';
import { ausLink } from './krypto.js';
import { steckerbild } from './steckerbild.js';

const wurzel = document.getElementById('app');
const etappeVon = l => ETAPPEN.find(w => w.lektionen?.includes(l));
let offen = [];                                              // was beim Verlassen der Seite aufgeräumt werden muss
const nutze = t => (offen.push(t), t.bild);

// ------------------------------------------------------------------ Bausteine
const kopf = (titel, zurueck) => el('header.kopf', zurueck ? el('a.zurueck', { href: zurueck, 'aria-label': 'Zurück' }, zeichen('zurueck')) : null, el('span.kopftitel', titel ?? ''), el('button.richtung', { onclick: waehleRichtung, 'aria-label': `Spielrichtung ändern, jetzt: ${RICHTUNG[stand.seite].name}` }, zeichen('wechsel', 20), RICHTUNG[stand.seite].name));
const leiste = hier => el('nav.leiste', { 'aria-label': 'Hauptmenü' }, [['#/', 'weg', 'Weg'], ['#/werkzeuge', 'werkzeug', 'Werkzeuge'], ['#/einstellungen', 'einstellung', 'Einstellungen']].map(([h, z, n]) => el('a', { href: h, 'aria-current': h === hier ? 'page' : null }, zeichen(z), n)));
const liste = (schritte, art = 'ol') => el(art, schritte.map(s => el('li', s)));
const etappenname = w => w.length === 1 ? `Etappe ${w[0]}` : `Etappe ${w[0]} bis ${w.at(-1)}`;
// Riffs in der Reihenfolge, in der sie im Lernweg vorkommen
const RIFFLISTE = LEKTIONEN.filter((l, i) => l.spielen.riff && LEKTIONEN.findIndex(m => m.spielen.riff === l.spielen.riff) === i).map(l => [l.spielen.riff, etappenname(etappeVon(l).etappen)]);
// Der Schalter für den Kapodaster erscheint in den Werkzeugen erst, wenn der Kapodaster dran ist oder war
const kenntKapo = () => LEKTIONEN.some((l, i) => l.kapo && (istFertig(l.id) || istFertig(LEKTIONEN[i - 1].id)));
const alleRiffs = zuerst => riffwahl({ riffe: RIFFLISTE, seite: stand.seite, zuerst, mitKapo: kenntKapo() });

function fenster(titel, ...inhalt) {
  const d = el('dialog.fenster', { 'aria-label': titel }, el('div.fensterkopf', el('h2', titel), el('button.schliessen', { onclick: () => d.close(), 'aria-label': 'Schließen' }, zeichen('zu'))), inhalt);
  d.addEventListener('close', () => d.remove());
  d.addEventListener('click', e => { if (e.target === d) d.close(); });
  document.body.append(d); d.showModal();
  return d;
}
function richtungswahl(beiWahl) {
  const w = el('div.richtungswahl', { role: 'radiogroup', 'aria-label': 'Spielrichtung' }, Object.entries(RICHTUNG).map(([k, r]) => el('button', { role: 'radio', 'aria-checked': k === stand.seite, onclick: () => { for (const b of w.children) b.setAttribute('aria-checked', b.dataset.seite === k); beiWahl(k); }, 'data-seite': k }, kleineGitarre(k), el('b', r.name), el('span', r.text))));
  return w;
}
// Hals mit Kopf: zeigt rechtsherum nach links, bei der Linkshänder-Gitarre nach rechts
function kleineGitarre(seite) {
  const X = x => seite === 'links' ? 120 - x : x, p = L => L.map(([x, y]) => `${X(x)},${y}`).join(' ');
  return svg('svg.kleinegitarre', { viewBox: '0 0 120 44', 'aria-hidden': 'true' }, svg('polygon', { points: p([[4, 12], [20, 16], [20, 27], [6, 30]]), fill: '#c99a63' }), svg('rect', { x: Math.min(X(20), X(78)), y: 17, width: 58, height: 10, fill: 'var(--holz)' }),
    svg('path', { d: `M${X(68)} 22 Q${X(64)} 4 ${X(80)} 9 Q${X(92)} 14 ${X(104)} 6 Q${X(118)} 8 ${X(117)} 22 Q${X(118)} 38 ${X(104)} 39 Q${X(92)} 32 ${X(80)} 37 Q${X(62)} 42 ${X(68)} 22Z`, fill: 'var(--lackdunkel)' }), svg('rect', { x: Math.min(X(20), X(104)), y: 21, width: 84, height: 2, fill: 'var(--perle)' }));
}
function waehleRichtung() {
  let neu = stand.seite;
  const d = fenster('Wie herum spielst du?', richtungswahl(k => { neu = k; }), el('div.hinweis', RICHTUNG_HINWEIS.map(t => el('p', t))), el('button.haupt', { onclick: () => { d.close(); if (neu !== stand.seite) { merke({ seite: neu }); zeige(true); imHintergrund(); } } }, 'Übernehmen'));
}

// ------------------------------------------------------------------ Der Weg: ein Gitarrenhals mit zwölf Bünden für zwölf Etappen, auf dem man spielen kann
function weg() {
  const naechste = LEKTIONEN.find(l => !istFertig(l.id)), anzahl = LEKTIONEN.filter(l => istFertig(l.id)).length;
  const wackelig = LEKTIONEN.filter(l => stand.fertig[l.id]?.gefuehl === 'wackelig' && l !== naechste);
  const dran = naechste ? el('a.dran', { href: `#/lektion/${naechste.id}` }, el('span', anzahl ? 'Als Nächstes' : 'Los geht es mit'), el('strong', naechste.titel), el('small', `${naechste.minuten} Minuten`), zeichen('weiter', 28))
    : el('div.dran.geschafft', el('strong', `${etappenname(etappeVon(LEKTIONEN.at(-1)).etappen)} ist geschafft!`), el('small', 'Die nächste Etappe kommt mit einem Update. Bis dahin findest du unter „Werkzeuge“ gemischte Riffs und das Hör-Echo.'));
  const x = s => { const p = 24 + s * 14.5; return stand.seite === 'links' ? 114 - p : p; };
  const bunde = ETAPPEN.map(w => {
    const n = w.etappen.length, zelle = el('li.stufe', { class: `stufe${w.lektionen ? '' : ' spaeter'}`, style: { '--n': n } });
    const spur = svg('svg.spur', { 'aria-hidden': 'true', preserveAspectRatio: 'none' });
    w.etappen.forEach((k, i) => {
      const mitte = `${(i + 0.5) / n * 100}%`;
      if ([3, 5, 7, 9].includes(k)) spur.append(svg('circle', { cx: 57, cy: mitte, r: 6, fill: 'var(--perle)' }));
      if (k === 12) spur.append(svg('circle', { cx: 41, cy: mitte, r: 6, fill: 'var(--perle)' }), svg('circle', { cx: 73, cy: mitte, r: 6, fill: 'var(--perle)' }));
      if (i) spur.append(svg('line', { x1: 0, x2: 114, y1: `${i / n * 100}%`, y2: `${i / n * 100}%`, stroke: 'var(--draht)', 'stroke-width': 3 }));
    });
    const linien = FARBEN.map((f, s) => svg('line.halssaite', { x1: x(s), x2: x(s), y1: 0, y2: '100%', stroke: f, 'stroke-width': DICKE[s], 'data-s': s }));
    spur.append(...linien);
    const griff = el('div.griffspur', { 'aria-hidden': 'true', onclick: e => {
      const r = griff.getBoundingClientRect(), px = (e.clientX - r.left) / r.width * 114, s = [0, 1, 2, 3, 4, 5].sort((a, b) => Math.abs(x(a) - px) - Math.abs(x(b) - px))[0];
      const bund = w.etappen[Math.min(n - 1, Math.floor((e.clientY - r.top) / r.height * n))];
      gitarre(s, bund, { pegel: 0.55 });
      for (const l of document.querySelectorAll(`.halssaite[data-s="${s}"]`)) { l.classList.remove('schwingt'); l.getBoundingClientRect(); l.classList.add('schwingt'); }
    } }, spur);
    const text = el('div.stufentext', el('h2', w.titel, el('small', etappenname(w.etappen))), el('p', w.lektionen ? `Ziel: ${w.ziel}` : `${w.inhalt}. Ziel: ${w.ziel}`));
    zelle.append(griff, text);
    if (w.lektionen) text.append(el('ol.lektionen', w.lektionen.map((l, i) => {
      const f = istFertig(l.id), jetzt = l === naechste;
      return el('li', { style: { '--f': FARBEN[i], '--x': `${x(i)}px` } }, el('span.marke', { class: `marke${f ? ' fertig' : ''}${jetzt ? ' jetzt' : ''}` }, f ? zeichen('haken', 14) : i + 1), el('a', { href: `#/lektion/${l.id}` }, el('b', l.titel), el('span', f ? (stand.fertig[l.id].gefuehl === 'wackelig' ? 'Geschafft, noch wackelig' : 'Geschafft') : `${l.minuten} Minuten`)));
    })));
    return zelle;
  });
  return el('main.weg', { class: `weg ${stand.seite}` },
    el('header.titelblatt', el('div.titelzeile', el('h1.marke-gross', 'Saitenwechsel'), el('button.richtung', { onclick: waehleRichtung, 'aria-label': `Spielrichtung ändern, jetzt: ${RICHTUNG[stand.seite].name}` }, zeichen('wechsel', 20), RICHTUNG[stand.seite].name)),
      el('p.gruss', stand.name ? `Hi ${stand.name}! ` : 'Hi! ', anzahl ? 'Schön, dass du wieder da bist. Jede Etappe dauert so lange, wie du brauchst.' : 'Zwölf Bünde, zwölf Etappen. Der Hals hier unten ist dein Weg, und du kannst auf ihm spielen.'), dran,
      wackelig.length ? el('p.auffrischen', 'Zum Aufwärmen: ', wackelig.map((l, i) => [i ? ', ' : '', el('a', { href: `#/lektion/${l.id}` }, l.titel)])) : null),
    el('div.sattel', { 'aria-hidden': 'true' }), el('ol.hals', bunde), leiste('#/'));
}

// ------------------------------------------------------------------ Lektion: warm werden, Neues, Musik machen, Ziel
function lektionsseite(l) {
  const i = LEKTIONEN.indexOf(l), davor = LEKTIONEN.slice(0, i), f = nutzeFilm(l), etappe = etappeVon(l), nr = etappe.lektionen.indexOf(l);
  const wackelig = davor.filter(d => stand.fertig[d.id]?.gefuehl === 'wackelig'), auffrischen = wackelig.at(-1) ?? lektion(l.warm) ?? davor.at(-1), riffe = riffsZumAufwaermen(l, stand.fertig);
  const warm = !davor.length ? null : el('section.teil', el('h2', 'Warm werden'), el('p', i === 1 ? 'Setz dich bequem hin und zupf alle sechs Saiten einmal an.' : ['Stimm zuerst deine Gitarre. ', el('a', { href: '#/werkzeuge/stimmen' }, 'Zum Stimmgerät')]), wackelig.length || riffe.length < 2 || l.warm ? el('p', wackelig.length ? 'Beim letzten Mal noch wackelig: ' : 'Zum Auffrischen: ', el('a', { href: `#/lektion/${auffrischen.id}` }, auffrischen.titel)) : null, riffe.length > 1 ? mischkarte(riffe) : null);
  const basis = l.basis ? el('section.teil', el('h2', 'Das kannst du schon'), el('ul.basis', l.basis.map(([id, was]) => el('li', was, ' (aus „', el('a', { href: `#/lektion/${id}` }, lektion(id).titel), '“)')))) : null;
  const ziel = el('section.teil.ziel');
  function zeigeZiel() {
    const e = stand.fertig[l.id], folgt = LEKTIONEN[i + 1], letzte = nr === etappe.lektionen.length - 1, geschafft = `${etappenname(etappe.etappen)} ist geschafft. `;
    ziel.replaceChildren(el('h2', 'Dein Ziel'), el('button.zielknopf', { role: 'checkbox', 'aria-checked': Boolean(e), onclick: () => { setzeZiel(!e); } }, el('span.kaestchen', e ? zeichen('haken', 26) : null), el('span', l.ziel)),
      ...(e ? [el('p', 'Wie fühlt es sich an?'), el('div.wahl.gefuehl', { role: 'group', 'aria-label': 'Wie fühlt es sich an?' }, [['gut', 'Klappt gut'], ['wackelig', 'Noch wackelig']].map(([k, n]) => el('button', { 'aria-pressed': e.gefuehl === k, onclick: () => { merke({ fertig: { ...stand.fertig, [l.id]: { ...e, gefuehl: k } } }); zeigeZiel(); } }, n))),
        e.gefuehl === 'wackelig' ? el('p.klein', 'Völlig in Ordnung. Du findest die Lektion beim nächsten Aufwärmen wieder.') : null,
        folgt ? el('a.haupt', { href: `#/lektion/${folgt.id}` }, `Weiter: ${folgt.titel}`) : el('a.haupt', { href: '#/' }, 'Zurück zum Weg'), el('p.klein', !folgt ? `${geschafft}Spiel deine Riffs jemandem vor!` : letzte ? `${geschafft}Gönn dir einen Pausentag, bevor es weitergeht.` : 'Oder morgen. Zwei Pausentage in der Woche gehören dazu.')] : [el('p.klein', 'Hak es ab, sobald es einmal geklappt hat. Es muss nicht perfekt sein.')]).filter(Boolean));
  }
  const setzeZiel = ja => { const n = { ...stand.fertig }; if (ja) n[l.id] = { zeit: Date.now() }; else delete n[l.id]; merke({ fertig: n }); zeigeZiel(); };
  zeigeZiel();
  // Am Anfang geht es Schritt für Schritt los. Tabs erscheinen erst ab der Lektion, die sie erklärt.
  const anfang = { schritt: etappe.etappen[0] < 4 && !istFertig(l.id), mitTab: i >= LEKTIONEN.findIndex(m => m.id === '1-4') };
  const geraet = { stimmen: () => stimmen({ kapo: l.kapo ? false : undefined }), metronom: () => metronom({ tempo: l.tempo }), quiz: () => quiz({ seite: stand.seite }), riff: () => riffspieler({ id: l.spielen.riff, seite: stand.seite, ...anfang }) }[l.werkzeug];
  const spiel = l.werkzeug === 'riff' ? null : nutze(l.spielen.ideen ? ideen({ seite: stand.seite }) : l.spielen.frage ? frage({ seite: stand.seite }) : l.spielen.band === true ? begleitband({ seite: stand.seite }) : l.spielen.auswahl ? alleRiffs('kellerlicht') : l.spielen.trommel ? metronom({ tempo: l.spielen.trommel, trommel: true }) : riffspieler({ id: l.spielen.riff, seite: stand.seite, mitGitarre: l.spielen.riff !== 'einton', kapo: l.kapo, ...anfang }));
  return el('main.lektion', kopf(`${etappenname(etappe.etappen)}, Lektion ${nr + 1}`, '#/'), el('h1', l.titel), el('p.kurz', l.kurz), basis, warm,
    el('section.teil', el('h2', 'Neu'), f, l.neu.map(n => [el('h3', n.titel), liste(n.schritte, n.schritte.length > 1 ? 'ol' : 'ul.ohne')]), l.achtung ? el('p.achtung', l.achtung) : null, l.griffe ? nutze(griffbilder({ namen: l.griffe, seite: stand.seite, verzerrt: l.griffe.some(g => /5/.test(g)), kapo: l.kapo })) : null, l.toene ? nutze(tonkarte({ seite: stand.seite, toene: { 4: VIER, 5: TOENE, 12: ALLE }[l.toene], mitZiel: l.toene === 12 })) : null, geraet ? nutze(geraet()) : null, l.klang ? el('p', 'Zum Nachlesen: ', el('a', { href: '#/werkzeuge/klang' }, 'Klang und Kopfhörer')) : null),
    l.richtung ? el('section.teil', el('h2', RICHTUNG_FINDEN.titel), RICHTUNG_FINDEN.text.map(t => el('p', t)), liste(RICHTUNG_FINDEN.schritte), el('button.neben', { onclick: waehleRichtung }, 'Spielrichtung einstellen')) : null,
    l.echo ? el('section.teil', el('h2', 'Hör-Echo'), el('p', l.echo.text), nutze(echo({ id: l.echo.id, seite: stand.seite }))) : null,
    el('section.teil', el('h2', 'Musik machen'), el('p', l.spielen.text), spiel, typeof l.spielen.band === 'string' ? [el('p.zweites', l.spielen.band), nutze(begleitband({ seite: stand.seite, weit: l.spielen.weit, plan: l.spielen.weit, kapo: l.kapo }))] : null, el('p', el('b', 'Oder nach deiner Art: '), l.spielen.eigenes)),
    ziel,
    el('section.teil', el('h2', 'Klappt nicht?'), l.hilfe.map(([q, a]) => el('details', el('summary', q), el('p', a)))),
    el('section.teil', el('h2', 'Dazu auf YouTube'), el('ul.videos', l.youtube.map(v => el('li', el('a', { href: `https://www.youtube.com/watch?v=${v.id}`, target: '_blank', rel: 'noopener noreferrer' }, el('b', v.titel), el('span', `${v.kanal}, ${v.dauer.replace(' ', '\u00a0')}${v.sprache === 'en' ? ', auf Englisch' : ''}`), zeichen('raus', 20)))))),
    leiste('#/'));
}
// Erst ein Knopf, das Notenbild kommt beim Antippen. So bleibt die Lektion übersichtlich.
function mischkarte(riffe) {
  const namen = riffe.map(id => RIFFS.find(r => r.id === id).name), platz = el('div.mischkarte', el('p', `Dann ${riffe.length === 2 ? 'zwei' : 'drei'} alte Riffs im Wechsel: ${namen.slice(0, -1).join(', ')} und ${namen.at(-1)}. Das ist schwerer als immer dasselbe, aber so bleiben sie besser hängen.`),
    el('button.neben', { onclick: () => { const m = nutze(mischer({ riffe, seite: stand.seite })); platz.lastChild.replaceWith(m); m.scrollIntoView({ block: 'center' }); } }, 'Riffs mischen'));
  return platz;
}
const nutzeFilm = l => nutze(film(l.film, l.titel));

// ------------------------------------------------------------------ Werkzeuge
const GERAETE = {
  stimmen: ['Stimmen', 'Töne zum Vergleichen und ein Stimmgerät', () => stimmen({ kapo: kenntKapo() ? false : undefined })],
  metronom: ['Metronom', 'Hält den Takt, als Klick oder mit Schlagzeug', () => metronom()],
  riff: ['Riff mit Band', 'Alle Riffs aus den Lektionen, mit Schlagzeug', () => alleRiffs('nebelmaschine')],
  mischen: ['Riffs mischen', 'Alte Riffs im Wechsel, gut zum Aufwärmen', () => mischer({ riffe: riffsZumAufwaermen(null, stand.fertig), seite: stand.seite })],
  echo: ['Hör-Echo', 'Zuhören und nachspielen. Wenn du willst, hört das Handy mit.', () => echo({ id: stand.echo, seite: stand.seite, waehlbar: true })],
  frage: ['Frage und Antwort', 'Die App spielt einen Takt, du erfindest den nächsten', () => frage({ seite: stand.seite, fuenf: Boolean(stand.fertig['9-3']) })],
  ideen: ['Eine Idee, viele Gesichter', 'Fünf Karten, mit denen du eine Idee veränderst', () => ideen({ seite: stand.seite })],
  band: ['Begleitband', 'Vier Akkorde im Kreis für dein eigenes Solo', () => begleitband({ seite: stand.seite, weit: istFertig('10-1'), kapo: istFertig('10-1') && kenntKapo() ? false : undefined })],
  quiz: ['Tabs lesen üben', 'Zahl sehen, Stelle finden', () => quiz({ seite: stand.seite })],
  klang: ['Klang und Kopfhörer', 'Verstärker, Kopfhörer und Schalter erklärt', () => ({ ende() {}, bild: el('div', KLANG.map(k => el('section.teil', el('h2', k.titel), k.bild ? steckerbild() : null, k.schritte ? liste(k.schritte) : liste(k.punkte, 'ul'), k.zusatz ? el('p', k.zusatz) : null, k.achtung ? el('p.achtung', k.achtung) : null))) })],
};
const werkzeuge = () => el('main', kopf('Werkzeuge'), el('h1', 'Werkzeuge'), el('ul.geraete', Object.entries(GERAETE).map(([k, [n, t]]) => el('li', el('a', { href: `#/werkzeuge/${k}` }, el('b', n), el('span', t), zeichen('weiter'))))), leiste('#/werkzeuge'));
const werkzeug = k => el('main', kopf('Werkzeuge', '#/werkzeuge'), el('h1', GERAETE[k][0]), nutze(GERAETE[k][2]()), leiste('#/werkzeuge'));

// ------------------------------------------------------------------ Einstellungen und Elternseite
function einstellungen() {
  const filme = el('p', 'Filme werden gezählt …');
  const zaehle = (da, alle) => { filme.textContent = da === alle ? `Alle ${alle} Filme für deine Spielrichtung sind auf dem Handy.${navigator.serviceWorker?.controller ? ' Die App läuft ohne Internet.' : ''}` : `${da} von ${alle} Filmen sind auf dem Handy.`; };
  const beiFilm = e => zaehle(...e.detail);
  wieViele().then(([a, b]) => zaehle(a, b));
  addEventListener('filmstand', beiFilm); offen.push({ ende: () => removeEventListener('filmstand', beiFilm) });
  const name = el('input', { type: 'text', value: stand.name, maxlength: 30, autocomplete: 'off', oninput: () => merke({ name: name.value.trim() }) });
  return el('main', kopf('Einstellungen'), el('h1', 'Einstellungen'),
    el('section.teil', el('h2', 'Spielrichtung'), el('p', RICHTUNG[stand.seite].name, '. ', RICHTUNG[stand.seite].text), el('button.neben', { onclick: waehleRichtung }, 'Ändern')),
    el('section.teil', el('label', el('h2', 'Dein Name'), name), el('p.klein', 'Der Name bleibt auf diesem Handy.')),
    el('section.teil', el('h2', 'Ohne Internet üben'), filme, el('button.neben', { onclick: e => { e.currentTarget.disabled = true; const k = e.currentTarget; ladeAlle().finally(() => { k.disabled = false; }); } }, 'Fehlende Filme laden'), el('p.klein', stand.schluessel ? 'Private Filme sind freigeschaltet.' : 'Private Filme sind noch gesperrt. Öffne dafür einmal den Link deiner Familie.')),
    el('section.teil', el('h2', 'Für Eltern'), el('p', 'Was hilft, was ihr braucht und worauf ihr achten könnt. Auch ganz ohne Vorkenntnisse.'), el('a.neben', { href: '#/eltern' }, 'Seite für Eltern öffnen')),
    el('section.teil', el('h2', 'Von vorn beginnen'), el('p', 'Alle Haken verschwinden. Name und Spielrichtung bleiben.'), el('button.neben', { onclick: () => { const d = fenster('Alle Haken löschen?', el('p', 'Das lässt sich nicht rückgängig machen.'), el('button.haupt', { onclick: () => { vonVorn(); d.close(); location.hash = '#/'; } }, 'Haken löschen'), el('button.neben', { onclick: () => d.close() }, 'Behalten')); } }, 'Von vorn beginnen')),
    el('section.teil', el('h2', 'Über die App'), el('p', 'Keine Anmeldung, keine Werbung, kein Tracking. Dein Fortschritt bleibt auf diesem Handy. Links zu YouTube öffnen YouTube, dort gibt es Werbung.'), el('p.klein', 'Alle Töne, Riffs und Filme sind selbst gemacht. Schrift: Inter, SIL Open Font License.')), leiste('#/einstellungen'));
}
const eltern = () => el('main', kopf('Für Eltern', '#/einstellungen'), el('h1', 'Für Eltern'), ELTERN.map(([t, z]) => el('section.teil', el('h2', t), z.length > 1 ? liste(z, 'ul') : el('p', z[0]))), leiste('#/einstellungen'));

function willkommen() {
  const name = el('input', { type: 'text', maxlength: 30, autocomplete: 'off', placeholder: 'Dein Vorname' });
  let seite = stand.seite;
  return el('main.willkommen', el('h1.marke-gross', 'Saitenwechsel'), el('p.kurz', 'In zwölf Etappen vom ersten Ton zum eigenen Auftritt. Jede dauert so lange, wie du brauchst.'),
    el('section.teil', el('label', el('h2', 'Wie heißt du?'), name), el('p.klein', 'Du kannst das Feld auch leer lassen. Der Name bleibt auf diesem Handy.')),
    el('section.teil', el('h2', 'Wie herum spielst du?'), richtungswahl(k => { seite = k; }), el('p.klein', 'Noch unsicher? Nimm „Rechtsherum“. Du kannst jederzeit wechseln.'), el('details', el('summary', 'Wann passt „Linkshänder-Gitarre“?'), RICHTUNG_HINWEIS.map(t => el('p', t)))),
    el('button.haupt', { onclick: () => { merke({ name: name.value.trim(), seite, begonnen: true }); festhalten(); zeige(); scrollTo(0, 0); } }, 'Los geht’s'));
}

// ------------------------------------------------------------------ Seitenwechsel
function zeige(bleib) {
  const y = scrollY, [, a, b] = location.hash.split('/');
  allesAus(); offen.forEach(t => t.ende()); offen = [];
  const l = a === 'lektion' && lektion(b);
  const seite = !stand.begonnen ? willkommen() : l ? lektionsseite(l) : a === 'werkzeuge' ? (GERAETE[b] ? werkzeug(b) : werkzeuge()) : a === 'einstellungen' ? einstellungen() : a === 'eltern' ? eltern() : weg();
  wurzel.replaceChildren(seite);
  document.title = l ? `${l.titel} – Saitenwechsel` : 'Saitenwechsel';
  scrollTo(0, bleib === true ? y : 0);
}
function lieslink() {
  if (!location.hash.includes('schluessel=')) return false;
  const k = ausLink(location.hash);
  history.replaceState(null, '', location.pathname);         // der Schlüssel soll nicht in der Adresszeile stehen bleiben
  if (k) merke({ schluessel: k });
  melde(k ? 'Private Filme sind freigeschaltet.' : 'Der Link ist unvollständig. Kopier ihn noch einmal ganz.');
  return true;
}
function melde(text, knopf, tun) {
  document.querySelector('.meldung')?.remove();
  const m = el('div.meldung', { role: 'status' }, text, knopf ? el('button', { onclick: tun }, knopf) : null);
  document.body.append(m);
  if (!knopf) setTimeout(() => m.remove(), 5000);
}
addEventListener('hashchange', () => { lieslink(); zeige(); });
document.addEventListener('visibilitychange', () => { if (document.hidden) allesAus(); });
lieslink();
zeige();

if ('serviceWorker' in navigator) {
  const hatte = Boolean(navigator.serviceWorker.controller);
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (hatte) melde('Eine neue Fassung ist da.', 'Jetzt laden', () => location.reload()); });
  navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(r => { document.addEventListener('visibilitychange', () => { if (!document.hidden) r.update().catch(() => {}); }); }).catch(() => {});
}
if (stand.begonnen) festhalten();
// Filme im Hintergrund holen, aber nicht über das Mobilfunknetz oder im Datensparmodus
function imHintergrund() { const n = navigator.connection; if (!n?.saveData && n?.type !== 'cellular') ladeAlle(); }
setTimeout(imHintergrund, 4000);
