// Metronom, Stimmhilfe, Riff-Spieler und Tab-Quiz. Jedes Werkzeug ist { bild, ende } und räumt mit ende() auf.
import { el, zeichen } from './html.js';
import { stand, merke } from './speicher.js';
import { NAMEN, LANG, FARBEN, frequenz } from './saiten.js';
import { audio, gitarre, klicke, trommle, Taktgeber } from './ton.js';
import { tonhoehe, cent, naechsteSaite } from './tonhoehe.js';
import { griffbrett, tab } from './griffbrett.js';
import { RIFFS } from './riffs.js';

// Nur ein Werkzeug macht gleichzeitig Musik
let laufend = null;
function nurIch(ich) { if (laufend && laufend !== ich) laufend(); laufend = ich; document.querySelector('video')?.pause(); }
export const allesAus = () => { laufend?.(); laufend = null; };

function regler({ name, wert, min, max, beiWert }) {
  const zahl = el('output.tempozahl', wert), schieber = el('input', { type: 'range', min, max, value: wert, 'aria-label': name });
  const setze = v => { v = Math.max(min, Math.min(max, Math.round(v))); schieber.value = v; zahl.textContent = v; beiWert(v); };
  schieber.addEventListener('input', () => setze(+schieber.value));
  return { bild: el('div.regler', el('button.rund', { onclick: () => setze(+schieber.value - 5), 'aria-label': 'fünf langsamer' }, '−5'), el('div.reglermitte', el('div.reglerkopf', name, zahl), schieber), el('button.rund', { onclick: () => setze(+schieber.value + 5), 'aria-label': 'fünf schneller' }, '+5')), setze };
}
function startknopf(an, aus) {
  let laeuft = false;
  const k = el('button.start', { onclick: () => laeuft ? aus() : an() }), zeige = ja => { laeuft = ja; k.replaceChildren(zeichen(ja ? 'halt' : 'start'), ja ? 'Stopp' : 'Start'); k.classList.toggle('an', ja); };
  zeige(false);
  return { k, zeige };
}

// ------------------------------------------------------------------ Metronom
export function metronom({ tempo, trommel = false } = {}) {
  let schlaege = 4, tipps = [];
  const punkte = el('div.schlagpunkte');
  const baue = () => punkte.replaceChildren(...Array.from({ length: schlaege }, (_, i) => el('span.schlagpunkt', i + 1)));
  const takt = new Taktgeber({
    tempo: tempo ?? stand.tempo.metronom ?? 60,
    beiSchlag(n, t, dauer) {
      const k = n % schlaege;
      if (!trommel) return klicke(k === 0, t, k === 0 ? 0.6 : 0.4);
      if (schlaege === 3 ? k === 0 : k % 2 === 0) trommle('kick', t, 0.75); else trommle('snare', t, 0.5);
      trommle('hihat', t, 0.22); trommle('hihat', t + dauer / 2, 0.14);
    },
    beiBild: n => [...punkte.children].forEach((p, i) => p.classList.toggle('an', i === n % schlaege)),
  });
  const aus = () => { takt.stop(); s.zeige(false); for (const p of punkte.children) p.classList.remove('an'); if (laufend === aus) laufend = null; };
  const s = startknopf(() => { nurIch(aus); takt.start(); s.zeige(true); }, aus);
  const r = regler({ name: 'Schläge pro Minute', wert: takt.tempo, min: 40, max: 180, beiWert: v => { takt.tempo = v; merke({ tempo: { ...stand.tempo, metronom: v } }); } });
  const tippen = el('button.neben', { onclick: () => {
    const t = performance.now();
    tipps = tipps.filter(x => t - x < 2500).concat(t).slice(-5);
    if (tipps.length > 2) r.setze(60000 * (tipps.length - 1) / (t - tipps[0]));
  } }, 'Tempo tippen');
  const art = el('div.wahl', { role: 'group', 'aria-label': 'Schläge im Takt' }, [2, 3, 4, 6].map(n => el('button', { 'aria-pressed': n === schlaege, onclick: e => { schlaege = n; for (const b of art.children) b.setAttribute('aria-pressed', b === e.currentTarget); baue(); if (takt.laeuft) { takt.stop(); takt.start(); } } }, n)));
  baue();
  const schlagzeug = el('label.schalter', el('input', { type: 'checkbox', checked: trommel, onchange: e => { trommel = e.target.checked; } }), el('span', 'Schlagzeug statt Klick'));
  return { bild: el('div.instrument', punkte, r.bild, s.k, schlagzeug, el('div.zeile', el('span.beschriftung', 'Schläge im Takt'), art), tippen), ende: aus };
}

// ------------------------------------------------------------------ Stimmhilfe
export function stimmen() {
  let fest = null, ton = null, wieder = null, strom = null, raf = 0, werte = [], zuletzt = 0, hoeren = null;
  const nadel = el('div.nadel'), skala = el('div.skala', el('div.mitte'), nadel), saite = el('div.erkannt', 'Tippe auf eine Saite.'), rat = el('p.rat', { 'aria-live': 'polite' }, 'Du hörst dann ihren richtigen Ton.');
  const knoepfe = NAMEN.map((n, s) => el('button.saitenknopf', { style: { '--f': FARBEN[s] }, 'aria-label': `${LANG[s]}, Ton abspielen`, 'aria-pressed': 'false', onclick: () => tippe(s) }, el('b', n), el('small', s === 0 ? 'tief' : s === 5 ? 'hoch' : ' ')));
  const tonAus = () => { clearInterval(wieder); ton?.stop(); ton = wieder = hoeren = null; };
  const markiere = s => knoepfe.forEach((k, i) => k.setAttribute('aria-pressed', i === s));
  function tippe(s) {
    nurIch(ende);
    if (strom) {                                             // Stimmgerät läuft: nur auf diese Saite hören, noch ein Tipp hebt das auf
      fest = fest === s ? null : s; werte = []; markiere(fest);
      saite.textContent = fest == null ? 'Schlag eine Saite an.' : `Ich höre nur auf: ${LANG[fest]}`;
      return;
    }
    if (hoeren === s) { tonAus(); markiere(null); saite.textContent = 'Tippe auf eine Saite.'; return; }
    tonAus(); hoeren = s; markiere(s);
    saite.textContent = LANG[s];
    rat.textContent = 'Dreh am Wirbel, bis deine Saite genauso klingt. Noch mal tippen beendet den Ton.';
    const spiele = () => { ton = gitarre(s, 0, { pegel: 0.6 }); };
    spiele(); wieder = setInterval(spiele, 2600);
  }
  async function mikroAn() {
    tonAus(); markiere(null); nurIch(ende);
    if (!navigator.mediaDevices?.getUserMedia) { rat.textContent = 'Dieser Browser gibt das Mikrofon nicht frei. Stimm mit den Tönen oben.'; return; }
    const c = audio();
    try { strom = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } }); } catch {
      saite.textContent = 'Kein Mikrofon'; rat.textContent = 'Erlaube das Mikrofon in den Einstellungen des Browsers für diese Seite. Oder stimm nach Gehör mit den Tönen.'; return;
    }
    const a = c.createAnalyser(), x = new Float32Array(4096);
    a.fftSize = 4096;
    c.createMediaStreamSource(strom).connect(a);
    mikro.replaceChildren(zeichen('halt'), 'Stimmgerät aus'); wurzel.classList.add('hoert');
    saite.textContent = 'Schlag eine Saite an.'; rat.textContent = 'Es wird nichts aufgenommen oder verschickt.';
    const lies = t => {
      raf = requestAnimationFrame(lies);
      if (t - zuletzt < 70) return;
      zuletzt = t;
      a.getFloatTimeDomainData(x);
      const f = tonhoehe(x, c.sampleRate);
      if (!f) return;
      const s = fest ?? naechsteSaite(f), d = cent(f, frequenz(s));
      if (Math.abs(d) > 700) return;                         // andere Saite oder Geräusch
      if (werte.length && werte[0].s !== s) werte = [];
      werte = werte.concat({ s, d }).slice(-5);
      if (werte.length < 3) return;
      zeige(s, werte.map(w => w.d).sort((a, b) => a - b)[werte.length >> 1]);
    };
    raf = requestAnimationFrame(lies);
  }
  function zeige(s, d) {
    const gut = Math.abs(d) <= 5;
    if (fest == null) markiere(s);
    saite.textContent = LANG[s];
    nadel.style.transform = `translateX(-50%) rotate(${Math.max(-50, Math.min(50, d)) * 0.9}deg)`;
    skala.classList.toggle('gut', gut);
    rat.textContent = gut ? 'Stimmt!' : d < 0 ? (d < -40 ? 'Viel zu tief. Dreh, bis der Ton steigt.' : 'Etwas zu tief. Dreh ein kleines Stück höher.') : (d > 40 ? 'Viel zu hoch. Dreh vorsichtig tiefer.' : 'Etwas zu hoch. Dreh erst tiefer, dann von unten wieder hoch.');
  }
  function mikroAus() {
    cancelAnimationFrame(raf); strom?.getTracks().forEach(t => t.stop()); strom = null; fest = null; werte = [];
    mikro.replaceChildren(zeichen('mikro'), 'Stimmgerät an'); wurzel.classList.remove('hoert'); skala.classList.remove('gut'); nadel.style.transform = '';
  }
  function ende() { tonAus(); if (strom) mikroAus(); markiere(null); if (laufend === ende) laufend = null; }
  const mikro = el('button.start', { onclick: () => { if (strom) { mikroAus(); markiere(null); saite.textContent = 'Tippe auf eine Saite.'; rat.textContent = 'Du hörst dann ihren richtigen Ton.'; } else mikroAn(); } }, zeichen('mikro'), 'Stimmgerät an');
  const wurzel = el('div.instrument.stimmen', skala, saite, rat, el('div.saitenknoepfe', knoepfe), mikro);
  return { bild: wurzel, ende, probe: zeige };
}

// ------------------------------------------------------------------ Riff-Spieler: Tab, Griffbrett, Schlagzeug
export function riffspieler({ id, seite, mitGitarre = true, mitTrommel = true }) {
  const riff = RIFFS.find(r => r.id === id), merk = `riff-${id}`;
  let von = 0, bis = riff.schlaege, aktiv = -1;
  const g = griffbrett({ seite, buende: Math.max(5, ...riff.toene.map(q => q[3])) }), t = tab({ toene: riff.toene, schlaege: riff.schlaege, beschreibung: riff.name });
  const greift = riff.toene.some(q => q[3] > 0);
  const ruhe = () => { const gesehen = new Map(riff.toene.map(q => [`${q[2]}-${q[3]}`, { s: q[2], b: q[3], zeichen: q[4] || '' }])); g.zeige([...gesehen.values()]); };
  const zahl = el('div.vorzaehlen', { 'aria-hidden': 'true' });
  const stelle = n => n < 4 ? null : von + (n - 4) % (bis - von);
  const takt = new Taktgeber({
    tempo: stand.tempo[merk] ?? riff.tempo,
    beiSchlag(n, wann, dauer) {
      const k = stelle(n);
      if (k == null) return klicke(n === 0, wann, 0.5);
      if (mitTrommel) {
        if (k % 2 === 0) trommle('kick', wann, 0.75); else trommle('snare', wann, 0.5);
        trommle('hihat', wann, 0.22); trommle('hihat', wann + dauer / 2, 0.14);
      } else klicke(k % 4 === 0, wann, 0.45);
      if (mitGitarre) for (const q of riff.toene) if (Math.floor(q[0]) === k) gitarre(q[2], q[3], { wann: wann + (q[0] - k) * dauer, dauer: q[1] * dauer + 0.02, pegel: 0.55 });
    },
    beiBild(n, q) {
      const k = stelle(n);
      zahl.textContent = k == null ? n + 1 : '';
      zahl.classList.toggle('da', k == null);
      t.zeige(k == null ? null : k + q);
      const i = k == null ? -1 : riff.toene.findIndex(x => k + q >= x[0] && k + q < x[0] + x[1]);
      if (i === aktiv) return;
      aktiv = i;
      if (i < 0) return ruhe();
      const jetzt = riff.toene[i], kommt = riff.toene.find(x => x[0] > jetzt[0] && x[0] < bis) ?? riff.toene.find(x => x[0] >= von);
      g.zeige([kommt && kommt[3] && (kommt[3] !== jetzt[3] || kommt[2] !== jetzt[2]) ? { s: kommt[2], b: kommt[3], zeichen: kommt[4] || '', blass: true } : null, { s: jetzt[2], b: jetzt[3], zeichen: jetzt[4] || '' }].filter(Boolean));
      g.schwinge(jetzt[2]);
    },
  });
  const aus = () => { takt.stop(); s.zeige(false); t.zeige(null); zahl.classList.remove('da'); aktiv = -1; ruhe(); if (laufend === aus) laufend = null; };
  const an = () => { nurIch(aus); takt.start(); s.zeige(true); };
  const s = startknopf(an, aus), neu = () => { if (takt.laeuft) { takt.stop(); aktiv = -1; takt.start(); } };
  const r = regler({ name: 'Tempo', wert: takt.tempo, min: 40, max: 130, beiWert: v => { takt.tempo = v; merke({ tempo: { ...stand.tempo, [merk]: v } }); } });
  const schalter = (name, ja, f) => el('label.schalter', el('input', { type: 'checkbox', checked: ja, onchange: e => f(e.target.checked) }), el('span', name));
  const teile = el('div.wahl', { role: 'group', 'aria-label': 'Welche Takte?' }, [['Takt 1–2', 0, 8], ['Takt 3–4', 8, 16], ['Alles', 0, 16]].map(([n, a, b]) => el('button', { 'aria-pressed': b - a === 16, onclick: e => { von = a; bis = b; for (const k of teile.children) k.setAttribute('aria-pressed', k === e.currentTarget); neu(); } }, n)));
  ruhe();
  return { bild: el('div.instrument.riff', el('div.tabs', t.bild, zahl), greift ? g.bild : null, r.bild, s.k, greift ? teile : null, el('div.schalterzeile', schalter('Schlagzeug', mitTrommel, v => { mitTrommel = v; }), schalter('Gitarre aus dem Handy', mitGitarre, v => { mitGitarre = v; }))), ende: aus };
}

// Alle Riffs zur Auswahl. riffe: [[id, Zusatz]]
export function riffwahl({ riffe, seite, zuerst }) {
  let spieler = null;
  const platz = el('div'), wahl = el('select', { onchange: () => lade(wahl.value) }, riffe.map(([id, zusatz]) => el('option', { value: id }, `${RIFFS.find(r => r.id === id).name} (${zusatz})`)));
  function lade(id) { spieler?.ende(); spieler = riffspieler({ id, seite }); platz.replaceChildren(spieler.bild); merke({ riff: id }); }
  wahl.value = riffe.some(r => r[0] === stand.riff) ? stand.riff : zuerst; lade(wahl.value);
  return { bild: el('div.riffwahl', el('label', el('span', 'Welches Riff?'), wahl), platz), ende: () => spieler.ende() };
}

// ------------------------------------------------------------------ Tab-Quiz: Zahl lesen, richtige Stelle antippen
export function quiz({ seite, noetig = 5, beiFertig }) {
  let richtig = 0, aufgabe = null, gesperrt = false, vorher = '';
  const frage = el('div.tabs'), rat = el('p.rat', { 'aria-live': 'polite' }), zaehl = el('div.quizpunkte');
  const g = griffbrett({ seite, beiTipp: tippe });
  const punkte = () => zaehl.replaceChildren(...Array.from({ length: noetig }, (_, i) => el('span', { class: i < richtig ? 'voll' : '' })), el('span.sr', `${Math.min(richtig, noetig)} von ${noetig} richtig`));
  function neu() {
    let s, b;
    do { s = Math.floor(Math.random() * 6); b = Math.floor(Math.random() * 6); if (richtig < 2) s = Math.random() < 0.5 ? 0 : 5; } while (`${s}-${b}` === vorher);
    vorher = `${s}-${b}`; aufgabe = { s, b }; gesperrt = false;
    frage.replaceChildren(...tab({ toene: [[1.5, 1, s, b, 0]], schlaege: 4, zaehler: false, beschreibung: `Aufgabe: ${LANG[s]}, Zahl ${b}` }).bild);
    g.zeige([]); rat.textContent = 'Wo ist dieser Ton? Tippe auf das Griffbrett.';
  }
  function tippe(s, b) {
    if (gesperrt) return;
    gitarre(s, b, { pegel: 0.6 }); g.schwinge(s);
    if (s === aufgabe.s && b === aufgabe.b) {
      gesperrt = true; richtig++; g.zeige([{ s, b }]); punkte();
      rat.textContent = richtig === noetig ? 'Fünf richtig. Du kannst Tabs lesen!' : `Genau: ${LANG[s]}, ${b ? `Bund ${b}` : 'nicht greifen'}.`;
      if (richtig === noetig) beiFertig?.();
      setTimeout(() => { if (g.bild.isConnected) neu(); }, richtig === noetig ? 2600 : 1300);
    } else {
      g.zeige([{ s, b, blass: true }]);
      rat.textContent = s !== aufgabe.s && b !== aufgabe.b ? 'Fast. Schau erst auf die Linie: Welche Saite ist es?' : s !== aufgabe.s ? 'Der Bund stimmt. Zähl die Linien von unten: Welche Saite ist es?' : aufgabe.b === 0 ? 'Die Saite stimmt. Null heißt: nicht greifen. Tippe neben den Sattel.' : 'Die Saite stimmt. Zähl die Bünde vom Sattel aus.';
    }
  }
  punkte(); neu();
  return { bild: el('div.instrument.quiz', frage, rat, g.bild, zaehl), ende() {}, aufgabe: () => aufgabe };
}
