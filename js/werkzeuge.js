// Metronom, Stimmhilfe, Riff-Spieler, Riff-Mischung, Hör-Echo, Tab-Quiz, Tonbild, Begleitband, „Frage und Antwort“ und „Eine Idee, viele Gesichter“. Jedes Werkzeug ist { bild, ende } und räumt mit ende() auf.
import { el, zeichen } from './html.js';
import { stand, merke } from './speicher.js';
import { NAMEN, LANG, FARBEN, frequenz } from './saiten.js';
import { audio, gitarre, akkord, klicke, ticke, trommle, mikrofon, Taktgeber } from './ton.js';
import { tonhoehe, cent, naechsteSaite } from './tonhoehe.js';
import { griffbrett, griffbild, tab } from './griffbrett.js';
import { AKKORDE, anschlaege, griffe, klangdauer } from './akkorde.js';
import { RIFFS } from './riffs.js';
import { schritte } from './schritte.js';
import { FINGER, lageVon } from './hand.js';
import { ECHOS, echoAufgabe } from './echo.js';
import { hoereAb, vergleiche, rueckmeldung } from './nachhoeren.js';
import { TOENE, VIER, ALLE, HEIM, KREIS, KREIS2, BAUPLAN, IDEEN, KARTEN, tiefer, mischeFragen } from './solo.js';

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

const schalter = (name, ja, f) => el('label.schalter', el('input', { type: 'checkbox', checked: ja, onchange: e => f(e.target.checked) }), el('span', name));
// Kapodaster: immer im dritten Bund, dann klingt alles drei Halbtöne höher
const hoch = kapo => kapo ? 3 : 0, kapoSchalter = (ja, f) => schalter('Kapodaster im dritten Bund', ja, f);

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
// kapo: true oder false zeigt den Schalter für den Kapodaster, ohne Angabe gibt es keinen
export function stimmen({ kapo } = {}) {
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
    const spiele = () => { ton = gitarre(s, hoch(kapo), { pegel: 0.6 }); };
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
      const f = tonhoehe(x, c.sampleRate, 62, 500);
      if (!f) return;
      const s = fest ?? naechsteSaite(f, hoch(kapo)), d = cent(f, frequenz(s, hoch(kapo)));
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
  const wurzel = el('div.instrument.stimmen', skala, saite, rat, el('div.saitenknoepfe', knoepfe), mikro, kapo == null ? null : kapoSchalter(kapo, v => { kapo = v; werte = []; if (!strom) { tonAus(); markiere(null); saite.textContent = 'Tippe auf eine Saite.'; } rat.textContent = v ? 'Jetzt zählen die Töne mit Kapodaster.' : 'Jetzt zählen die Töne ohne Kapodaster.'; }));
  return { bild: wurzel, ende, probe: zeige };
}

// ------------------------------------------------------------------ Gemeinsam für Riffs: Tab und Griffbrett laufen mit, Band spielt dazu
const buendeVon = riff => Math.max(5, ...riff.toene.map(q => q[3])), stumm = riff => [0, 1, 2, 3, 4, 5].filter(s => !riff.toene.some(q => q[2] === s));
// riff.namen: Fingernummern sind noch nicht dran, dann greift eine gezeichnete Hand und nennt den Finger. immer: Griffbrett auch bei leeren Saiten
function notenbild(riff, seite, immer = false) {
  let aktiv = -1;
  const mitHand = riff.namen, g = griffbrett({ seite, buende: buendeVon(riff), hand: mitHand, blass: mitHand || immer ? stumm(riff) : [] }), t = tab({ toene: riff.toene, schlaege: riff.schlaege, halten: riff.halten, wechsel: riff.wechsel, beschreibung: riff.name });
  const gruppen = anschlaege(riff.toene), griff = griffe(gruppen, riff.halten), erster = griff.find(Boolean);
  // gegriffen wird immer der ganze Akkord, auch wenn ein Aufschlag nur einen Teil davon trifft
  const orte = i => griff[i]?.toene ?? gruppen[i].toene.map(q => q.slice(2, 5));
  // im Stand: bei Einzeltönen alle Orte, bei Akkorden nur der erste Griff, sonst liegen mehrere übereinander
  const ruhe = () => { const gesehen = new Map((erster?.toene ?? riff.toene.map(q => q.slice(2, 5))).map(([s, b, f]) => [`${s}-${b}`, { s, b, zeichen: mitHand ? '' : f || '' }])); g.zeige([...gesehen.values()]); if (mitHand) g.greife([], 'Greifhand', lageVon(riff.toene.map(q => q.slice(2, 5)))); };
  ruhe();
  return {
    tab: t.bild, griff: immer || riff.toene.some(q => q[3] > 0) ? g.bild : null, kapo: g.kapo,
    // stelle in Schlägen oder null = steht. von und bis: welcher Teil gerade wiederholt wird
    zeige(stelle, von = 0, bis = riff.schlaege) {
      t.zeige(stelle);
      const i = stelle == null ? -1 : gruppen.findIndex(a => stelle >= a.ab && stelle < a.ab + a.dauer);
      if (i === aktiv) return;
      aktiv = i;
      if (i < 0) return ruhe();
      const folgt = gruppen[i + 1] && gruppen[i + 1].ab < bis ? i + 1 : gruppen.findIndex(a => a.ab >= von), jetzt = orte(i), kommt = orte(folgt);
      const punkt = blass => ([s, b, f]) => ({ s, b, zeichen: mitHand ? '' : f || '', blass });
      if (mitHand) { const d = jetzt.filter(q => q[1]); g.greife(d, d.length ? FINGER[d[0][2]] : 'locker'); }
      g.zeige([...kommt.filter(k => k[1] && !jetzt.some(j => j[0] === k[0] && j[1] === k[1])).map(punkt(true)), ...jetzt.map(punkt(false))]);
      for (const q of gruppen[i].toene) g.schwinge(q[2]);
    },
  };
}
function band(k, wann, dauer) {
  if (k % 2 === 0) trommle('kick', wann, 0.75); else trommle('snare', wann, 0.5);
  trommle('hihat', wann, 0.22); trommle('hihat', wann + dauer / 2, 0.14);
}
function toeneAb(toene, k, wann, dauer, { verzerrt = false, halten, kapo = false } = {}) { const L = anschlaege(toene), D = klangdauer(L, halten); L.forEach((a, i) => { if (Math.floor(a.ab) === k) akkord(a.toene.map(q => [q[2], q[3] + hoch(kapo)]), { wann: wann + (a.ab - k) * dauer, dauer: D[i].map(d => d * dauer + 0.02), gedaempft: a.gedaempft, hammer: a.hammer, verzerrt }); }); }
// Die Band spielt einen Akkord, leise und nur auf den vier tiefsten Saiten des Griffs. So bleibt oben Platz für die Melodie.
const begleite = (name, wann, dauer, kapo) => akkord(AKKORDE[name].toene.slice(0, 4).map(([s, b]) => [s, b + hoch(kapo)]), { wann, dauer, pegel: 0.42 });
const bandakkord = (riff, k, wann, dauer, kapo) => { if (riff.begleitung && k % 2 === 0) begleite(riff.begleitung.findLast(b => b[0] <= k)[1], wann, 2 * dauer, kapo); };
// Griffbilder zum Antippen: ein Tipp spielt den Akkord
export const griffbilder = ({ namen, seite, verzerrt = false, kapo }) => ({ ende() {}, bild: el('div.instrument.griffbilder', namen.map(n => { const a = AKKORDE[n]; return el('button', { 'aria-label': `${a.lang} anhören`, onclick: () => { allesAus(); akkord(a.toene.map(([s, b]) => [s, b + hoch(kapo)]), { dauer: 2.6, verzerrt: verzerrt && /5/.test(n) }); } }, el('b', a.name), griffbild({ akkord: a, seite }), el('small', a.lang)); }), kapo == null ? null : kapoSchalter(kapo, v => { kapo = v; })) });

// ------------------------------------------------------------------ Schritt für Schritt: ein Griff nach dem anderen, ohne Takt
const HILFSBILD = 'Ganz unten im Bild: deine dickste Saite';
function schrittweise({ riff, seite, mitTab, beiFertig }) {
  const S = schritte(riff), t = mitTab ? tab({ toene: riff.toene, schlaege: riff.schlaege, halten: riff.halten, wechsel: riff.wechsel, beschreibung: riff.name }) : null;
  const g = griffbrett({ seite, buende: buendeVon(riff), hand: true }), wo = el('p.schrittzahl', { 'aria-live': 'polite' }), titel = el('div.erkannt'), liste = el('ul.griffliste'), text = el('p.rat'), lage = lageVon(S.find(s => s.griff.length)?.griff ?? []);
  let i = 0, kapo = false;
  const spiele = () => {
    allesAus();
    const s = S[i], jetzt = audio().currentTime + 0.06, ton = (toene, n, mehr) => akkord(toene.map(([a, b]) => [a, b + hoch(kapo)]), { wann: jetzt + n * 0.75, dauer: 1.5, verzerrt: riff.verzerrt, gedaempft: s.gedaempft, ...mehr });
    if (s.hammer) { ton([[s.klingt[0][0], 0]], 0, { dauer: 0.75 }); ton(s.klingt, 1, { hammer: true }); } else for (let n = 0; n < Math.min(4, s.mal); n++) ton(s.klingt, n, n < Math.min(4, s.mal) - 1 ? { dauer: 0.77 } : {});
    for (const [a] of s.klingt) g.schwinge(a);
  };
  const zurueck = el('button.neben', { onclick: () => { i = i === S.length ? 0 : i - 1; zeige(); } }), hoeren = el('button.neben', { onclick: spiele }, 'Anhören'), weiter = el('button.start', { onclick: () => { if (i === S.length) return beiFertig(); allesAus(); i++; zeige(); } });
  function zeige() {
    const ende = i === S.length, s = S[Math.min(i, S.length - 1)];
    wo.textContent = ende ? '' : `Schritt ${i + 1} von ${S.length}`;
    titel.textContent = ende ? 'Das war das ganze Riff!' : s.titel;
    text.textContent = ende ? 'Geh es noch einmal durch. Musst du kaum noch nachdenken? Dann spiel es im Takt.' : s.text.replace(/-(?=Saite)/g, '-\u2060');   // „A-Saite“ nicht am Strich umbrechen
    liste.replaceChildren(...(ende ? [] : s.liste ?? []).map(z => el('li', z)));
    zurueck.textContent = ende ? 'Noch mal von vorn' : 'Zurück'; zurueck.disabled = !i; hoeren.style.display = ende ? 'none' : '';
    weiter.replaceChildren(ende ? 'Im Takt spielen' : 'Weiter', zeichen('weiter'));
    if (t) { t.markiere(ende ? -1 : s.ab, ende ? -1 : s.bis); t.bild.forEach((z, n) => { z.style.display = n === Math.floor(s.ab / 8) ? '' : 'none'; }); t.bild[0].parentNode?.classList.toggle('weg', s.griff.length > 1); }   // beim Akkord sagt die Liste schon alles
    const griff = ende ? [] : s.griff;
    g.zeige(ende ? [] : [...griff.map(([a, b, f]) => ({ s: a, b, zeichen: griff.length > 1 ? f : '' })), ...s.klingt.filter(q => !q[1]).map(([a]) => ({ s: a, b: 0, an: true }))]);
    g.greife(griff, griff.length > 1 ? s.titel.replace(' bleibt liegen', '').replace(/ im .*/, '') : griff.length ? FINGER[griff[0][2]] : 'locker', i ? undefined : lage);
  }
  zeige();
  return { bild: el('div.schrittweise', wo, titel, liste, text, t ? el('div.tabs', t.bild) : null, g.bild, el('p.bildtext', HILFSBILD), el('div.zweier', zurueck, hoeren), weiter), kapo: v => { kapo = v; g.kapo(v); }, vorn: () => { i = 0; zeige(); } };
}

// ------------------------------------------------------------------ Riff-Spieler: Schritt für Schritt oder im Takt mit Tab, Griffbrett, Schlagzeug
// schritt: beginnt ohne Takt. mitTab: false, solange Tabs noch nicht erklärt sind, dann zählen vier Punkte mit
export function riffspieler({ id, seite, mitGitarre = true, mitTrommel = true, kapo, schritt = false, mitTab = true }) {
  const riff = RIFFS.find(r => r.id === id), merk = `riff-${id}`, bild = notenbild(riff, seite, !mitTab), n = riff.schlaege, S = schritte(riff), inSchritten = S.length > 1 || S[0].griff.length > 0;
  let von = 0, bis = n, mitBand = true;
  const zahl = el('div.vorzaehlen', { 'aria-hidden': 'true' });
  const punkte = mitTab ? null : el('div.schlagpunkte', { 'aria-hidden': 'true' }, [1, 2, 3, 4].map(i => el('span.schlagpunkt', i))), ansage = mitTab ? null : el('div.erkannt', 'Bist du bereit?');
  // Lange Stücke zeigen nur zwei Zeilen: die, die gerade läuft, und darunter die nächste
  const lang = n > 32;
  let oben = -1;
  function zeigeZeilen(z) { if (!lang || z === oben) return; oben = z; const a = von / 8, m = (bis - von) / 8, unten = a + (z - a + 1) % m; bild.tab.forEach((t, i) => { t.style.display = i === z || i === unten ? '' : 'none'; t.style.order = i === z ? 0 : 1; }); }
  function zaehle(n, k) { if (mitTab) return; [...punkte.children].forEach((p, i) => p.classList.toggle('an', n != null && i === n % 4)); ansage.textContent = n == null ? 'Bist du bereit?' : k == null ? 'Die App zählt vor …' : S.length > 1 ? S.findLast(s => s.ab <= k).titel : k % 4 ? 'Klingen lassen' : 'Anschlagen!'; }
  const stelle = n => n < 4 ? null : von + (n - 4) % (bis - von);
  const takt = new Taktgeber({
    tempo: stand.tempo[merk] ?? riff.tempo,
    beiSchlag(n, wann, dauer) {
      const k = stelle(n);
      if (k == null) return klicke(n === 0, wann, 0.5);
      if (mitTrommel) band(k, wann, dauer); else klicke(k % 4 === 0, wann, 0.45);
      if (mitBand) bandakkord(riff, k, wann, dauer, kapo);
      if (mitGitarre) toeneAb(riff.toene, k, wann, dauer, { ...riff, kapo });
    },
    beiBild(n, q) {
      const k = stelle(n);
      zahl.textContent = k == null ? n + 1 : '';
      zahl.classList.toggle('da', k == null);
      zaehle(n, k);
      zeigeZeilen((k ?? von) >> 3);
      bild.zeige(k == null ? null : k + q, von, bis);
    },
  });
  const aus = () => { takt.stop(); s.zeige(false); bild.zeige(null); zaehle(null); zeigeZeilen(von >> 3); zahl.classList.remove('da'); if (laufend === aus) laufend = null; };
  const an = () => { nurIch(aus); takt.start(); s.zeige(true); };
  const s = startknopf(an, aus), neu = () => { if (takt.laeuft) { takt.stop(); bild.zeige(null); takt.start(); } };
  const r = regler({ name: 'Tempo', wert: takt.tempo, min: 40, max: 130, beiWert: v => { takt.tempo = v; merke({ tempo: { ...stand.tempo, [merk]: v } }); } });
  const stuecke = riff.teile ? [...riff.teile.map((t, i) => [t, 16 * i, 16 * i + 16]), ['Alles', 0, n]] : [[`Takt 1–${n / 8}`, 0, n / 2], [`Takt ${n / 8 + 1}–${n / 4}`, n / 2, n], ['Alles', 0, n]];
  const teile = el('div.wahl', { class: `wahl${riff.teile ? ' eng' : ''}`, role: 'group', 'aria-label': 'Welche Takte?' }, stuecke.map(([name, a, b]) => el('button', { 'aria-pressed': b - a === n, onclick: e => { von = a; bis = b; for (const k of teile.children) k.setAttribute('aria-pressed', k === e.currentTarget); if (lang) { oben = -1; zeigeZeilen(a / 8); } else if (n > 16) bild.tab.forEach((z, i) => { z.style.display = i * 8 >= a && i * 8 < b ? '' : 'none'; }); neu(); } }, name)));
  bild.kapo(kapo); zeigeZeilen(0);
  const imTakt = [el('div.tabs', mitTab ? bild.tab : [punkte, ansage], mitTab ? zahl : null), bild.griff, !mitTab ? el('p.bildtext', HILFSBILD) : null, r.bild, s.k, bild.griff && mitTab ? teile : null, el('div.schalterzeile', kapo == null ? null : kapoSchalter(kapo, v => { kapo = v; bild.kapo(v); }), schalter('Schlagzeug', mitTrommel, v => { mitTrommel = v; }), riff.begleitung ? schalter('Akkorde von der Band', mitBand, v => { mitBand = v; }) : null, schalter('Gitarre aus dem Handy', mitGitarre, v => { mitGitarre = v; }))].filter(Boolean);
  if (!inSchritten) return { bild: el('div.instrument.riff', imTakt), ende: aus };
  let einzeln = null;
  const platz = el('div.weise'), art = el('div.wahl.eng', { role: 'group', 'aria-label': 'Wie willst du üben?' }, [[true, 'Schritt für Schritt'], [false, 'Im Takt']].map(([w, t]) => el('button', { onclick: () => zeigeWeise(w), 'data-w': w }, t)));
  function zeigeWeise(w) {
    aus(); allesAus();
    for (const k of art.children) k.setAttribute('aria-pressed', k.dataset.w === String(w));
    if (w) { einzeln ??= schrittweise({ riff, seite, mitTab, beiFertig: () => { zeigeWeise(false); art.scrollIntoView({ block: 'start' }); } }); einzeln.vorn(); if (kapo != null) einzeln.kapo(kapo); }
    platz.replaceChildren(...(w ? [einzeln.bild] : imTakt));
  }
  zeigeWeise(schritt);
  return { bild: el('div.instrument.riff', art, platz), ende: aus };
}

// Alle Riffs zur Auswahl. riffe: [[id, Zusatz]]. mitKapo: Bei Riffs mit offenen Akkorden gibt es den Schalter für den Kapodaster
const offen = id => { const r = RIFFS.find(r => r.id === id); return griffe(anschlaege(r.toene), r.halten).some(g => g && !/5/.test(g.name)); };
export function riffwahl({ riffe, seite, zuerst, mitKapo = false }) {
  let spieler = null;
  const platz = el('div'), wahl = el('select', { onchange: () => lade(wahl.value) }, riffe.map(([id, zusatz]) => el('option', { value: id }, `${RIFFS.find(r => r.id === id).name} (${zusatz})`)));
  function lade(id) { spieler?.ende(); spieler = riffspieler({ id, seite, kapo: mitKapo && offen(id) ? false : undefined }); platz.replaceChildren(spieler.bild); merke({ riff: id }); }
  wahl.value = riffe.some(r => r[0] === stand.riff) ? stand.riff : zuerst; lade(wahl.value);
  return { bild: el('div.riffwahl', el('label', el('span', 'Welches Riff?'), wahl), platz), ende: () => spieler.ende() };
}

// ------------------------------------------------------------------ Riffs mischen: jedes einmal durch, dann gleich das nächste
export function mischer({ riffe, seite, runden = 2 }) {
  const stuecke = Array.from({ length: runden }, () => riffe).flat().map(id => { const riff = RIFFS.find(r => r.id === id); return { riff, bild: notenbild(riff, seite), tempo: stand.tempo[`riff-${id}`] ?? riff.tempo }; });
  // Vor jedem Riff ist Zeit zum Umschauen: vier Schläge Pause und vier zum Vorzählen, vor dem ersten nur das Vorzählen
  let ab = 0, hier = -1, mitGitarre = true;
  for (const [i, x] of stuecke.entries()) { x.ab = ab; x.vor = i ? 8 : 4; ab += x.vor + x.riff.schlaege; }
  const nummer = n => stuecke.findLastIndex(x => x.ab <= n);
  const name = el('div.erkannt'), rat = el('p.rat', { 'aria-live': 'polite' }), zahl = el('div.vorzaehlen', { 'aria-hidden': 'true' }), platz = el('div.tabs'), griff = el('div'), punkte = el('div.quizpunkte');
  const zeigeStueck = i => { hier = i; const x = stuecke[i]; name.textContent = x.riff.name; platz.replaceChildren(...x.bild.tab, zahl); griff.replaceChildren(...[x.bild.griff].filter(Boolean)); };
  const zeigePunkte = n => punkte.replaceChildren(...stuecke.map((_, i) => el('span', { class: i < n ? 'voll' : '' })), el('span.sr', `${n} von ${stuecke.length} gespielt`));
  const takt = new Taktgeber({
    tempo: stuecke[0].tempo,
    beiSchlag(n, wann, dauer) {
      if (n >= ab) return;
      const i = nummer(n), x = stuecke[i], k = n - x.ab - x.vor;
      if (k >= 0) { band(k, wann, dauer); bandakkord(x.riff, k, wann, dauer); if (mitGitarre) toeneAb(x.riff.toene, k, wann, dauer, x.riff); } else if (k >= -4) klicke(k === -4, wann, 0.5); else trommle('hihat', wann, 0.2);
      if (k === x.riff.schlaege - 1 && stuecke[i + 1]) takt.tempo = stuecke[i + 1].tempo;
    },
    beiBild(n, q) {
      if (n >= ab) { aus(); zeigePunkte(stuecke.length); name.textContent = 'Du bist warm!'; rat.textContent = 'Wenn du magst, spiel noch eine Runde.'; return; }
      const i = nummer(n), x = stuecke[i], k = n - x.ab - x.vor;
      if (i !== hier) { zeigeStueck(i); zeigePunkte(i); }
      rat.textContent = k < -4 ? 'Kurze Pause. Das kommt als Nächstes.' : k < 0 ? 'Mach dich bereit.' : 'Spiel mit!';
      zahl.textContent = k < 0 && k >= -4 ? k + 5 : ''; zahl.classList.toggle('da', k < 0 && k >= -4);
      x.bild.zeige(k < 0 ? null : k + q);
    },
  });
  const aus = () => { takt.stop(); s.zeige(false); zahl.classList.remove('da'); stuecke[Math.max(0, hier)].bild.zeige(null); if (laufend === halt) laufend = null; };
  const halt = () => { aus(); bereit(); };
  const bereit = () => { zeigeStueck(0); zeigePunkte(0); rat.textContent = 'Jedes Riff kommt einmal dran, dann gleich das nächste.'; };
  const s = startknopf(() => { nurIch(halt); bereit(); takt.tempo = stuecke[0].tempo; takt.start(); s.zeige(true); }, halt);
  bereit();
  return { bild: el('div.instrument.mischer', punkte, name, rat, platz, griff, s.k, schalter('Gitarre aus dem Handy', mitGitarre, v => { mitGitarre = v; })), ende: aus, stuecke };
}

// ------------------------------------------------------------------ Hör-Echo: die App spielt einen Takt, du spielst ihn nach. Auf Wunsch hört das Handy dabei zu.
const KEIN_MIKRO = 'Das Mikrofon ist nicht freigegeben. Erlaube es im Browser für diese Seite. Ohne Mikrofon entscheidest du selbst, ob es gleich klang.';
export function echo({ id, seite, waehlbar = false, noetig = 5 }) {
  let e = ECHOS.find(x => x.id === id) ?? ECHOS[0], toene = null, offen = false, gehoert = false, geschafft = 0, t = null, mikro = null, runde = 0, ergebnis = null;
  const punkte = el('div.quizpunkte'), gross = el('div.erkannt'), rat = el('p.rat', { 'aria-live': 'polite' }), schlaege = el('div.schlagpunkte', { 'aria-hidden': 'true' }, [1, 2, 3, 4].map(n => el('span.schlagpunkt', n))), einzeln = el('div.tonpunkte'), loesung = el('div.tabs'), brett = el('div'), knoepfe = el('div.zweier'), erklaerung = el('p.echotext');
  const sage = (a, b) => { gross.textContent = a; rat.textContent = b; };
  const zeigePunkte = () => punkte.replaceChildren(...Array.from({ length: noetig }, (_, i) => el('span', { class: i < geschafft ? 'voll' : '' })), el('span.sr', `${Math.min(geschafft, noetig)} von ${noetig} geschafft`));
  const knopf = (name, f) => el('button.neben', { onclick: f }, name);
  function zeigeBrett() {
    if (e.toene.length < 2) return brett.replaceChildren();
    const g = griffbrett({ seite });
    g.zeige(e.toene.map(([s, b, f], i) => ({ s, b, zeichen: f || '', blass: i > 0 })));
    brett.replaceChildren(g.bild);
  }
  function zeigeKnoepfe() {
    knoepfe.replaceChildren(...(ergebnis?.gut ? [knopf('Weiter', () => { neu(); an(); })]
      : offen ? [knopf('Klang gleich', richtig), knopf('War anders', () => { offen = false; loesung.replaceChildren(); t = null; zeigeKnoepfe(); an(); })]
      : gehoert ? [ergebnis ? knopf('Noch mal', an) : null, knopf('Auflösen', aufloesen)].filter(Boolean) : []));
  }
  // je Ton ein Punkt: Haken, wenn er stimmt, sonst seine Nummer
  function zeigeEinzeln() { einzeln.replaceChildren(...(ergebnis?.gehoert ? ergebnis.toene.map((q, i) => el('span', { class: q.art === 'gut' ? 'gut' : '', role: 'img', 'aria-label': `Ton ${i + 1} ${q.art === 'gut' ? 'stimmt' : 'stimmt noch nicht'}` }, q.art === 'gut' ? zeichen('haken', 20) : i + 1)) : [])); }
  function vergiss() { ergebnis = null; zeigeEinzeln(); }
  function neu() { toene = echoAufgabe(e.id, geschafft, JSON.stringify(toene)); offen = gehoert = false; t = null; loesung.replaceChildren(); vergiss(); zeigeKnoepfe(); }
  function zeigeLoesung() { t = tab({ toene, schlaege: 4, beschreibung: 'Lösung' }); loesung.replaceChildren(...t.bild); }
  const geschafftText = () => sage('Fünf Echos geschafft!', 'Deine Ohren werden besser. Du kannst weitermachen oder etwas anderes üben.');
  function richtig() {
    aus(); geschafft++; zeigePunkte(); neu();
    if (geschafft === noetig) return geschafftText();
    an();
  }
  function aufloesen() {
    aus(); offen = true; zeigeLoesung(); zeigeKnoepfe();
    sage('So war es', 'Hast du dasselbe gespielt? Hör es dir gern noch einmal an.');
  }
  // Ohne Mikrofon: vier Schläge vorzählen, dann abwechselnd ein Takt App und ein Takt du, zweimal. Mit Mikrofon: ein Takt App, ein Takt du, dann das Ergebnis.
  const takt = new Taktgeber({
    tempo: 66,
    beiSchlag(n, wann, dauer) {
      if (n >= (mikro ? 12 : 20)) return;
      if (n < 4) return klicke(n === 0, wann, 0.4);
      const k = (n - 4) % 4;
      if (mikro && n === 7) werteAus(wann + dauer, dauer);      // schon jetzt anmelden, die Aufnahme beginnt kurz vor deinem Takt
      if ((n - 4) % 8 < 4) { trommle('hihat', wann, 0.16); return toeneAb(mikro ? toene.map((q, i) => i === toene.length - 1 ? [q[0], q[1] - 0.14, ...q.slice(2)] : q) : toene, k, wann, dauer); }
      if (!mikro) { trommle('kick', wann, k === 0 ? 0.6 : 0.3); return trommle('hihat', wann, 0.2); }
      ticke(wann, k === 0 ? 0.4 : 0.25);                     // nur ein hoher Takt, damit das Handy sich nicht selbst hört
    },
    beiBild(n, q) {
      if (n === 8 && !gehoert) { gehoert = true; if (!mikro) zeigeKnoepfe(); }                      // ab jetzt darf aufgelöst werden
      if (mikro && n >= 12) { wurzel.classList.remove('du'); for (const p of schlaege.children) p.classList.remove('an'); return sage('Moment …', 'Ich vergleiche.'); }
      if (n >= 20) { aus(); return sage(offen ? 'So war es' : 'Und?', offen ? 'Hast du dasselbe gespielt?' : 'Hör es noch einmal oder schau dir die Lösung an.'); }
      const du = n >= 4 && (n - 4) % 8 >= 4;
      wurzel.classList.toggle('du', du);
      [...schlaege.children].forEach((p, i) => p.classList.toggle('an', i === n % 4));
      if (n < 4) sage('Gleich geht es los', 'Leg die Finger bereit.'); else if (du) sage('Jetzt du!', mikro ? 'Spiel genau diesen Takt nach. Ich höre zu.' : 'Spiel genau diesen Takt nach.'); else sage('Hör zu', 'Noch nicht mitspielen.');
      t?.zeige(n < 4 ? null : (n - 4) % 4 + q);
    },
  });
  async function werteAus(wann, dauer) {
    const ich = runde, vor = 0.3, c = audio(), x = await mikro.nimm(wann - vor, wann + 4 * dauer + 0.55), nurRhythmus = e.toene.length < 2;
    if (ich !== runde) return;                                // inzwischen angehalten
    aus();
    const gespielt = x ? hoereAb(x, c.sampleRate, { nurRhythmus }).map(p => ({ ...p, t: p.t - vor })) : [];
    ergebnis = vergleiche(gespielt, toene, { schlag: dauer, spaet: (c.outputLatency || 0.04) + 0.04, nurRhythmus });
    gehoert = true;
    if (ergebnis.gut) { geschafft++; offen = false; zeigePunkte(); zeigeLoesung(); }
    zeigeEinzeln(); zeigeKnoepfe();
    if (ergebnis.gut && geschafft === noetig) geschafftText(); else sage(...rueckmeldung(ergebnis));
  }
  const aus = () => { runde++; takt.stop(); mikro?.ende(); mikro = null; s.zeige(false); wurzel.classList.remove('du'); t?.zeige(null); for (const p of schlaege.children) p.classList.remove('an'); if (laufend === halt) laufend = null; };
  async function an() {
    if (ergebnis?.gut) neu();
    aus(); nurIch(halt); vergiss(); zeigeKnoepfe(); sage('Gleich geht es los', 'Leg die Finger bereit.'); s.zeige(true);
    const ich = runde;
    if (zuhoeren.checked) {
      try { const m = await mikrofon(); if (ich !== runde) return m.ende(); mikro = m; } catch { if (ich !== runde) return; aus(); hoereZu(false); return sage('Kein Mikrofon', KEIN_MIKRO); }
    }
    takt.start();
  }
  const halt = () => { aus(); sage('Pause', 'Tippe auf Start, dann kommt derselbe Takt noch einmal.'); };
  const s = startknopf(an, halt);
  const zuhoeren = el('input', { type: 'checkbox', checked: Boolean(stand.zuhoeren), onchange: async () => {
    if (takt.laeuft) halt();
    hoereZu(zuhoeren.checked);
    if (!zuhoeren.checked) return;
    try { (await mikrofon()).ende(); } catch { hoereZu(false); sage('Kein Mikrofon', KEIN_MIKRO); }      // gleich beim Einschalten um Erlaubnis bitten, nicht erst mitten im Spiel
  } });
  const hinweis = el('p.echotext');
  function hoereZu(ja) { zuhoeren.checked = ja; merke({ zuhoeren: ja }); hinweis.textContent = ja ? 'Leg das Handy nah an die Gitarre oder den Verstärker. Es wird nichts gespeichert oder verschickt.' : ''; }
  function beginne() { geschafft = 0; toene = null; erklaerung.replaceChildren(); erklaerung.append(...el('span', e.text).childNodes); zeigePunkte(); zeigeBrett(); neu(); sage('Bist du bereit?', 'Tippe auf Start. Du hörst einen Takt und spielst ihn nach.'); }
  const wahl = waehlbar ? el('select', { onchange: () => { aus(); e = ECHOS.find(x => x.id === wahl.value); merke({ echo: e.id }); beginne(); } }, ECHOS.map((x, i) => el('option', { value: x.id }, `${i + 1}. ${x.name}`))) : null;
  if (wahl) wahl.value = e.id;
  const wurzel = el('div.instrument.echo', erklaerung, punkte, gross, rat, einzeln, schlaege, s.k, knoepfe, el('div', el('label.schalter', zuhoeren, el('span', 'Das Handy hört zu')), hinweis), loesung, brett);
  hoereZu(Boolean(stand.zuhoeren)); beginne();
  return { bild: wahl ? el('div.riffwahl', el('label', el('span', 'Welche Übung?'), wahl), wurzel) : wurzel, ende: aus, aufgabe: () => toene };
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

// ------------------------------------------------------------------ Tonbild: alle erlaubten Töne auf einmal, antippen spielt sie
export function tonbild({ seite, toene = TOENE, mitZiel = false, kapo = false }) {
  const g = griffbrett({ seite, beiTipp: (s, b) => { if (!toene.some(t => t[0] === s && t[1] === b)) return; gitarre(s, b + hoch(kapo), { pegel: 0.6 }); zeige([s, b]); clearTimeout(uhr); uhr = setTimeout(zeige, 700); } });
  let uhr = 0;
  // an: [Saite, Bund] klingt gerade, dann treten die anderen Töne zurück. nur: [[Saite, Bund], …] hebt ein paar Töne als Tipp hervor
  function zeige(an, nur) {
    g.zeige(toene.map(([s, b, f]) => { const ja = an && an[0] === s && an[1] === b; return { s, b, zeichen: f || '', blass: an ? !ja : Boolean(nur) && !nur.some(q => q[0] === s && q[1] === b), an: ja, ziel: mitZiel && HEIM.some(q => q[0] === s && q[1] === b) }; }));
    if (an) g.schwinge(an[0]);
  }
  zeige(); g.kapo(kapo);
  return { bild: g.bild, zeige, kapo(v) { kapo = v; g.kapo(v); }, leuchte: ja => g.bild.classList.toggle('ruft', ja), ende() { clearTimeout(uhr); } };
}
export const tonkarte = o => { const t = tonbild(o); return { ende: t.ende, bild: el('div.instrument', t.bild, el('p.echotext', 'Tippe auf einen Ton, um ihn zu hören.')) }; };

// ------------------------------------------------------------------ Begleitband: vier Akkorde im Kreis, dazu spielst du deine Töne
// weit: alle sechs Saiten, zweiter Kreis und Bauplan (ab Etappe 10). plan: Der Bauplan ist gleich eingeschaltet. kapo: undefined = noch unbekannt
export function begleitband({ seite, weit = false, plan = false, kapo }) {
  let kreisname = KREIS, mitAkkorden = true;
  const n = KREIS.length * 4, karte = tonbild({ seite, toene: weit ? ALLE : TOENE, mitZiel: true, kapo });
  const kreis = el('div.kreis', { 'aria-hidden': 'true' }), punkte = el('div.schlagpunkte', { 'aria-hidden': 'true' }, [1, 2, 3, 4].map(i => el('span.schlagpunkt', i)));
  const zeigeKreis = () => kreis.replaceChildren(...kreisname.map((k, i) => el('span', el('b', AKKORDE[k].name), i ? null : zeichen('haus', 18))));
  const gross = el('div.erkannt'), rat = el('p.rat', { 'aria-live': 'polite' }), runden = el('div.quizpunkte');
  let letzte = '';
  const sage = (a, b) => { if (a + b === letzte) return; letzte = a + b; gross.textContent = a; rat.textContent = b; };
  const zeigeRunden = r => runden.replaceChildren(...(plan ? [...BAUPLAN.map((_, i) => el('span', { class: i < r ? 'voll' : '' })), el('span.sr', `${r} von ${BAUPLAN.length} Teilen gespielt`)] : []));
  const bereit = () => { zeigeRunden(0); if (plan) sage('16 Takte, vier Teile', BAUPLAN.map(b => b[0].replace('Deine ', '')).join(', ') + '. Danach hört die Band auf.'); else sage('Bist du bereit?', weit ? 'Alle Töne passen. Die hellen Ringe zeigen dein Zuhause.' : 'Alle fünf Töne passen. Der helle Ring zeigt dein Zuhause.'); };
  const takt = new Taktgeber({
    tempo: stand.tempo.band ?? 70,
    beiSchlag(m, wann, dauer) {
      if (m < 4) return klicke(m === 0, wann, 0.5);
      const j = m - 4, k = j % n;
      if (plan && j >= n * BAUPLAN.length) { if (j === n * BAUPLAN.length) { trommle('kick', wann, 0.75); if (mitAkkorden) begleite(kreisname[0], wann, 4 * dauer, kapo); } return; }
      band(k, wann, dauer);
      if (mitAkkorden && k % 2 === 0) begleite(kreisname[k >> 2], wann, 2 * dauer, kapo);
    },
    beiBild(m) {
      const j = m - 4, k = j < 0 ? -1 : j % n, r = Math.floor(j / n), ende = plan && r >= BAUPLAN.length, letzteRunde = !plan || r === BAUPLAN.length - 1, heim = plan ? ende : k >= 0 && k < 2, gleich = k >= n - 4 && letzteRunde;
      if (ende && j >= n * BAUPLAN.length + 4) { aus(); zeigeRunden(BAUPLAN.length); return sage('16 Takte geschafft!', 'Das war ein ganzes Solo. Spiel es noch einmal oder nimm dich dabei auf.'); }
      [...punkte.children].forEach((p, i) => p.classList.toggle('an', i === m % 4));
      [...kreis.children].forEach((p, i) => p.classList.toggle('an', k >= 0 && i === k >> 2));
      wurzel.classList.toggle('du', heim); karte.leuchte(heim || gleich);
      if (plan && k >= 0 && runden.dataset.r !== String(r)) { runden.dataset.r = r; zeigeRunden(Math.min(r, BAUPLAN.length)); }
      if (k < 0) sage('Gleich geht es los', plan ? `Zuerst: ${BAUPLAN[0][0]}` : 'Hör beim ersten Mal nur zu.'); else if (heim) sage('Zu Hause: E', 'Lass den Ton klingen.'); else if (gleich) sage('Gleich nach Hause …', weit ? 'Auf die nächste Eins kommt ein E.' : 'Auf die nächste Eins kommt dein leeres E.'); else if (plan) sage(...(k >= n - 4 ? [BAUPLAN[r][0], `Gleich kommt: ${BAUPLAN[r + 1][0]}`] : BAUPLAN[r])); else sage('Dein Solo', 'Such dir Töne aus. Pausen gehören dazu.');
    },
  });
  const aus = () => { takt.stop(); s.zeige(false); wurzel.classList.remove('du'); karte.leuchte(false); delete runden.dataset.r; for (const p of [...punkte.children, ...kreis.children]) p.classList.remove('an'); bereit(); if (laufend === aus) laufend = null; };
  const s = startknopf(() => { nurIch(aus); bereit(); takt.start(); s.zeige(true); }, aus);
  const r = regler({ name: 'Tempo', wert: takt.tempo, min: 40, max: 130, beiWert: v => { takt.tempo = v; merke({ tempo: { ...stand.tempo, band: v } }); } });
  const wahl = weit ? el('div.wahl', { role: 'group', 'aria-label': 'Welche Akkorde?' }, [KREIS, KREIS2].map(L => el('button', { 'aria-pressed': L === kreisname, onclick: e => { if (takt.laeuft) aus(); kreisname = L; zeigeKreis(); for (const k of wahl.children) k.setAttribute('aria-pressed', k === e.currentTarget); } }, L.join(' ')))) : null;
  const wurzel = el('div.instrument.echo.solo', wahl, kreis, punkte, runden, gross, rat, karte.bild, r.bild, s.k, el('div.schalterzeile',
    weit ? schalter('Bauplan mit 16 Takten', plan, v => { if (takt.laeuft) aus(); plan = v; bereit(); }) : null, schalter('Akkorde', mitAkkorden, v => { mitAkkorden = v; }), kapo == null ? null : kapoSchalter(kapo, v => { kapo = v; karte.kapo(v); })));
  zeigeKreis(); bereit();
  return { bild: wurzel, ende() { aus(); karte.ende(); } };
}

// ------------------------------------------------------------------ Frage und Antwort: ein Takt App, ein Takt du, viermal. Hier wird nichts bewertet.
export function frage({ seite, fuenf = false }) {
  const MAL = 4, karte = tonbild({ seite, toene: fuenf ? TOENE : VIER });
  let fragen = [], frei = false, da = 0;
  const punkte = el('div.quizpunkte'), schlaege = el('div.schlagpunkte', { 'aria-hidden': 'true' }, [1, 2, 3, 4].map(i => el('span.schlagpunkt', i))), gross = el('div.erkannt'), rat = el('p.rat', { 'aria-live': 'polite' });
  let letzte = '';
  const sage = (a, b) => { if (a + b === letzte) return; letzte = a + b; gross.textContent = a; rat.textContent = b; };
  const zeigePunkte = () => punkte.replaceChildren(...Array.from({ length: MAL }, (_, i) => el('span', { class: i < da ? 'voll' : '' })), el('span.sr', `${da} von ${MAL} Antworten`));
  const bereit = () => sage('Bist du bereit?', 'Du hörst eine Frage, danach kommt dein Takt.');
  let klingt = -1;
  const takt = new Taktgeber({
    tempo: stand.tempo.frage ?? 64,
    beiSchlag(m, wann, dauer) {
      if (m >= 4 + 8 * MAL) return m === 4 + 8 * MAL ? trommle('kick', wann, 0.6) : null;
      if (m < 4) return klicke(m === 0, wann, 0.5);
      const k = (m - 4) % 8;
      if (k < 4) { trommle('hihat', wann, 0.16); return toeneAb(fragen[(m - 4) >> 3], k, wann, dauer); }
      trommle('kick', wann, k === 4 ? 0.65 : 0.35); trommle('hihat', wann, 0.2);
    },
    beiBild(m, q) {
      if (m >= 4 + 8 * MAL) { da = MAL; aus(); zeigePunkte(); return sage('Vier Antworten!', 'Welche hat dir am besten gefallen? Spiel sie noch einmal.'); }
      const k = m < 4 ? -1 : (m - 4) % 8, du = k >= 4, f = fragen[Math.max(0, (m - 4) >> 3)], i = k < 0 || du ? -1 : f.findIndex(t => k + q >= t[0] && k + q < t[0] + t[1]);
      if (i !== klingt) { klingt = i; karte.zeige(i < 0 ? null : f[i].slice(2, 4)); }
      const fertig = m < 4 ? 0 : (m - 4) >> 3;
      if (fertig !== da) { da = fertig; zeigePunkte(); }
      wurzel.classList.toggle('du', du);
      [...schlaege.children].forEach((p, j) => p.classList.toggle('an', j === m % 4));
      if (k < 0) sage('Gleich geht es los', 'Leg die Finger bereit.'); else if (!du) sage('Frage', 'Hör zu.'); else sage('Deine Antwort', frei ? 'Höchstens vier Töne. Lass den letzten klingen.' : 'Fast wie die Frage, nur der Schluss ist anders.');
    },
  });
  const aus = () => { takt.stop(); s.zeige(false); wurzel.classList.remove('du'); klingt = -1; karte.zeige(); for (const p of schlaege.children) p.classList.remove('an'); if (laufend === halt) laufend = null; };
  const halt = () => { aus(); da = 0; zeigePunkte(); bereit(); };
  const s = startknopf(() => { nurIch(halt); fragen = mischeFragen(fuenf).slice(0, MAL); da = 0; zeigePunkte(); takt.start(); s.zeige(true); }, halt);
  const r = regler({ name: 'Tempo', wert: takt.tempo, min: 40, max: 110, beiWert: v => { takt.tempo = v; merke({ tempo: { ...stand.tempo, frage: v } }); } });
  const art = el('div.wahl', { role: 'group', 'aria-label': 'Wie antwortest du?' }, [['Schluss ändern', false], ['Frei antworten', true]].map(([n, v]) => el('button', { 'aria-pressed': v === frei, onclick: e => { frei = v; for (const b of art.children) b.setAttribute('aria-pressed', b === e.currentTarget); } }, n)));
  const wurzel = el('div.instrument.echo.solo', art, punkte, gross, rat, schlaege, karte.bild, r.bild, s.k);
  zeigePunkte(); bereit();
  return { bild: wurzel, ende() { aus(); karte.ende(); } };
}

// ------------------------------------------------------------------ Eine Idee, viele Gesichter: fünf Runden mit derselben Idee, jede Karte ändert eine Sache. Nichts wird bewertet.
export function ideen({ seite }) {
  const n = KARTEN.length, karte = tonbild({ seite, toene: ALLE });
  let idee = IDEEN[0], eigene = false, da = 0, klingt = '', letzte = '';
  const punkte = el('div.quizpunkte'), schlaege = el('div.schlagpunkte', { 'aria-hidden': 'true' }, [1, 2, 3, 4].map(i => el('span.schlagpunkt', i))), gross = el('div.erkannt'), rat = el('p.rat', { 'aria-live': 'polite' });
  const sage = (a, b) => { if (a + b === letzte) return; letzte = a + b; gross.textContent = a; rat.textContent = b; };
  const zeigePunkte = () => punkte.replaceChildren(...KARTEN.map((_, i) => el('span', { class: i < da ? 'voll' : '' })), el('span.sr', `${da} von ${n} Karten gespielt`));
  const bereit = () => sage('Bist du bereit?', eigene ? 'Denk dir eine kurze Idee aus, höchstens vier Töne. Spiel sie in jeder Runde zuerst.' : 'Du hörst eine Idee. Danach spielst du sie, jedes Mal ein bisschen anders.');
  const takt = new Taktgeber({
    tempo: stand.tempo.ideen ?? 60,
    beiSchlag(m, wann, dauer) {
      if (m >= 4 + 8 * n) return m === 4 + 8 * n ? trommle('kick', wann, 0.6) : null;
      if (m < 4) return klicke(m === 0, wann, 0.5);
      const k = (m - 4) % 8;
      trommle('hihat', wann, 0.18);
      if (k < 4 && !eigene) return toeneAb(idee, k, wann, dauer);
      trommle('kick', wann, k % 4 === 0 ? 0.65 : 0.35);
    },
    beiBild(m, q) {
      if (m >= 4 + 8 * n) { aus(); da = n; zeigePunkte(); return sage('Eine Idee, fünf Gesichter!', 'Welches hat dir am besten gefallen? Spiel es gleich noch einmal.'); }
      const j = m - 4, k = j < 0 ? -1 : j % 8, r = Math.max(0, j >> 3), K = KARTEN[r], du = k >= 4, i = k < 0 || du || eigene ? -1 : idee.findIndex(t => k + q >= t[0] && k + q < t[0] + t[1]);
      // Bei „Tiefer“ zeigt das Griffbrett als Tipp, wo dieselben Töne auf den dicken Saiten liegen
      const tipp = !eigene && K.id === 'tief' && du, lage = tipp ? 'tipp' : String(i);
      if (lage !== klingt) { klingt = lage; if (tipp) karte.zeige(null, tiefer(idee).map(t => t.slice(2, 4))); else karte.zeige(i < 0 ? null : idee[i].slice(2, 4)); }
      if (r !== da) { da = r; zeigePunkte(); }
      wurzel.classList.toggle('du', du);
      [...schlaege.children].forEach((p, x) => p.classList.toggle('an', x === m % 4));
      if (k < 0) sage('Gleich geht es los', 'Leg die Finger bereit.'); else if (du) sage(K.name, K.text); else sage(eigene ? 'Deine Idee' : 'Die Idee', `Gleich: ${K.name}`);
    },
  });
  const aus = () => { takt.stop(); s.zeige(false); wurzel.classList.remove('du'); klingt = ''; karte.zeige(); for (const p of schlaege.children) p.classList.remove('an'); if (laufend === halt) laufend = null; };
  const halt = () => { aus(); da = 0; zeigePunkte(); bereit(); };
  const s = startknopf(() => { nurIch(halt); const L = IDEEN.filter(f => f !== idee); idee = L[Math.floor(Math.random() * L.length)]; da = 0; zeigePunkte(); takt.start(); s.zeige(true); }, halt);
  const r = regler({ name: 'Tempo', wert: takt.tempo, min: 40, max: 110, beiWert: v => { takt.tempo = v; merke({ tempo: { ...stand.tempo, ideen: v } }); } });
  const art = el('div.wahl', { role: 'group', 'aria-label': 'Wessen Idee?' }, [['Idee der App', false], ['Meine Idee', true]].map(([name, v]) => el('button', { 'aria-pressed': v === eigene, onclick: e => { if (takt.laeuft) halt(); eigene = v; bereit(); for (const b of art.children) b.setAttribute('aria-pressed', b === e.currentTarget); } }, name)));
  const liste = el('details.karten', el('summary', 'Alle fünf Karten'), el('ul', KARTEN.map(k => el('li', el('b', `${k.name}: `), k.text))));
  const wurzel = el('div.instrument.echo.solo', art, punkte, gross, rat, schlaege, karte.bild, r.bild, s.k, liste);
  zeigePunkte(); bereit();
  return { bild: wurzel, ende() { aus(); karte.ende(); }, idee: () => idee };
}
