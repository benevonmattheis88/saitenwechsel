import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { ETAPPEN, LEKTIONEN, ELTERN, RICHTUNG_FINDEN, KLANG } from '../js/inhalt.js';
import { RIFFS } from '../js/riffs.js';
import { MEDIEN } from '../js/medien.js';
import { ECHOS, echoAufgabe } from '../js/echo.js';
import { riffsZumAufwaermen } from '../js/aufwaermen.js';
import { AKKORDE, anschlaege, griffe, griffname, klangdauer } from '../js/akkorde.js';
import { TOENE, VIER, TIEF, ALLE, ZUHAUSE, HEIM, KREIS, KREIS2, BAUPLAN, FRAGEN, IDEEN, KARTEN, tiefer, springt, mischeFragen } from '../js/solo.js';
import { MIDI } from '../js/saiten.js';
import { packe, oeffne, ausLink, alsText } from '../js/krypto.js';
import { schritte } from '../js/schritte.js';
import { handform, lageVon } from '../js/hand.js';
const ort = p => new URL(`../${p}`, import.meta.url), etappe = l => Number(l.id.split('-')[0]);

test('Zwölf Etappen, lückenlos', () => assert.deepEqual(ETAPPEN.flatMap(e => e.etappen), [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]));
test('Jede Lektion ist vollständig, 15 bis 20 Minuten, Film in beiden Spielrichtungen', () => {
  assert.equal(LEKTIONEN.length, 51); assert.equal(new Set(LEKTIONEN.map(l => l.id)).size, 51);
  for (const l of LEKTIONEN) {
    for (const k of ['id', 'titel', 'kurz', 'ziel']) assert.ok(l[k], `${l.id} ${k}`);
    assert.ok(l.minuten >= 15 && l.minuten <= 20);
    assert.ok(l.neu.length && l.hilfe.length >= 3 && l.youtube.length >= 1);
    assert.ok(RIFFS.some(r => r.id === l.spielen.riff) || l.spielen.trommel || l.spielen.auswahl || l.spielen.frage || l.spielen.ideen || l.spielen.band, l.id);
    if (l.warm) assert.ok(LEKTIONEN.findIndex(m => m.id === l.warm) < LEKTIONEN.indexOf(l));
    for (const s of ['rechts', 'links']) { const m = MEDIEN[`${l.film}-${s}`]; assert.ok(m.sekunden >= 20 && m.sekunden <= 60, `${l.film} ${m.sekunden} s`); assert.ok(existsSync(ort(m.datei.split('?')[0])) && existsSync(ort(m.bild))); }
  }
});
test('Lektionen sprechen von Greifhand und Schlaghand, nicht von linker und rechter Hand', () => {
  const s = JSON.stringify([LEKTIONEN, RICHTUNG_FINDEN]);
  assert.doesNotMatch(s, /(linke|rechte)[nrs]? Hand/i);
});
// Die gesuchten Wörter stehen in geheim/namen.txt (eine Zeile je Wort), damit sie nicht über den Test ins Netz kommen
test('Keine persönlichen Angaben in öffentlichen Dateien', { skip: !existsSync(ort('geheim/namen.txt')) }, () => {
  const wort = new RegExp(`\\b(${readFileSync(ort('geheim/namen.txt'), 'utf8').trim().split('\n').join('|')})\\b`, 'i');
  const texte = [...readdirSync(ort('tests')).map(d => `tests/${d}`), '.gitignore', 'index.html', 'manifest.webmanifest', 'sw.js', ...readdirSync(ort('js')).map(d => `js/${d}`), ...readdirSync(ort('werkzeuge')).map(d => `werkzeuge/${d}`), 'css/app.css'];
  for (const d of texte) assert.doesNotMatch(readFileSync(ort(d), 'utf8'), wort, d);
});
test('Riffs: Anschläge lückenlos, im Takt, passende Finger, Akkorde sind bekannte Griffe', () => {
  for (const r of RIFFS) {
    let z = 0;
    const L = anschlaege(r.toene), G = griffe(L, r.halten), D = klangdauer(L, r.halten);
    for (const [i, { ab, dauer, toene }] of L.entries()) {
      assert.equal(ab, z, r.id); z += dauer;
      assert.equal(new Set(toene.map(t => t[2])).size, toene.length); if (toene.length > 1) assert.ok(G[i] && (griffname(toene) && !G[i].los || r.wechsel && ab % 1 === 0.5 && toene.length >= 3), `${r.id} ${ab}`);
      assert.ok(D[i].every(d => d >= dauer && ab + d <= r.schlaege)); if (!r.wechsel && !r.halten) assert.ok(D[i].every(d => d === dauer), r.id);
      for (const [, d, s, b, f] of toene) assert.ok(d === dauer && s >= 0 && s < 6 && b >= 0 && b <= 9 && (b === 0) === (f === 0));
    }
    assert.equal(z, r.schlaege, r.id);
    if (r.wechsel) for (const t of r.toene) assert.ok(t[0] % 0.5 === 0, r.id);
  }
});
test('Griffe: Jeder Akkord besteht nur aus seinen Tönen und enthält sie alle, der tiefste ist der Grundton', () => {
  const MIDI = [40, 45, 50, 55, 59, 64], TON = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, H: 11 }, STUFEN = n => /5$/.test(n) ? [0, 7] : /m$/.test(n) ? [0, 3, 7] : [0, 4, 7];
  for (const [k, a] of Object.entries(AKKORDE)) {
    const h = a.toene.map(([s, b]) => (MIDI[s] + b) % 12), g = TON[a.name[0]] + (a.name[1] === '#' ? 1 : 0), da = [...new Set(h.map(x => (x - g + 12) % 12))].sort((p, q) => p - q);
    assert.equal(h[0], g, k); assert.deepEqual(da, STUFEN(a.name), k); assert.equal(new Set(a.toene.filter(t => t[2]).map(t => t[2])).size, a.toene.filter(t => t[1]).length, `${k}: jeder Finger nur einmal`);
    assert.ok(a.toene.every((t, i) => !i || t[0] === a.toene[i - 1][0] + 1), k);
  }
  for (const l of LEKTIONEN) for (const g of l.griffe ?? []) assert.ok(AKKORDE[g], l.id);
});
test('Letzter Aufschlag vor einem neuen Griff: Die Hand lässt los, gemeinsame Finger bleiben liegen', () => {
  const L = anschlaege(RIFFS.find(r => r.id === 'rueckenwind').toene), G = griffe(L), frei = L.flatMap((a, i) => a.ab % 4 === 3.5 ? [i] : []);
  assert.equal(frei.length, 4);
  for (const i of frei) { assert.ok(G[i].los && !G[i].name && !G[i - 1].los); assert.ok(L[i].toene.every(t => t[3] === 0)); }
  for (const i of frei.slice(0, 2)) assert.deepEqual(G[i].toene.filter(t => t[1]), [[1, 2, 2]]);
  assert.equal(G.filter(g => g?.los).length, 4);
});
test('Ton für Ton: Jeder Ton gehört zum gehaltenen Griff, der erste im Takt ist der tiefste', () => {
  const R = RIFFS.filter(r => r.halten); assert.ok(R.length);
  for (const r of R) { const L = anschlaege(r.toene), G = griffe(L, r.halten); L.forEach((a, i) => { assert.equal(a.toene.length, 1); assert.ok(G[i].toene.some(q => q.join() === a.toene[0].slice(2, 5).join()), r.id); if (a.ab % 4 === 0) assert.equal(a.toene[0][2], G[i].toene[0][0], r.id); }); }
});
// Jeder Wechsel in einem Riff wurde vorher einzeln geübt, auch der vom letzten Takt zurück zum ersten
test('Offene Akkorde: Etappe 8 benutzt nur geübte Wechsel', () => {
  const kann = new Set(['Em G', 'Am Em', 'Am C', 'C G']);
  for (const l of LEKTIONEN.filter(l => etappe(l) === 8 && l.spielen.riff)) { const r = RIFFS.find(r => r.id === l.spielen.riff), F = griffe(anschlaege(r.toene), r.halten).filter(g => g?.name).map(g => g.name); F.forEach((n, i) => { const w = F[(i + 1) % F.length]; assert.ok(n === w || kann.has([n, w].sort().join(' ')), `${r.id}: ${n} ${w}`); }); }
});
test('Jedes Riff kommt im Lernweg vor', () => {
  for (const r of RIFFS) assert.ok(LEKTIONEN.some(l => l.spielen.riff === r.id), r.id);
});
// Wo wird was zum ersten Mal erklärt? Neue Techniken hier eintragen, sonst schlägt der Test an.
const ERKLAERT = { greifen: '1-6', 'Finger 1': '1-6', 'Finger 3': '1-5', Achtel: '2-2', Saitenwechsel: '2-4', 'A-Saite': '2-4', 'Finger 2': '2-3', 'Finger 4': '2-3', rutschen: '3-1', punktiert: '3-2',
  Wechselschlag: '4-1', 'erster Bund': '4-2', Akkord: '4-3', Akkordwechsel: '4-4', 'Griff ohne leere Saite': '5-1', 'Griff verschieben': '5-2', 'Griff ab der A-Saite': '5-3', gedaempft: '5-4',
  'Akkord im Wechselschlag': '6-1', 'E-Dur': '6-2', 'A-Dur': '6-3', 'D-Dur': '6-4',
  'A-Moll': '7-1', 'G-Dur': '7-2', 'Wechsel im Schlagmuster': '7-3', 'Powerchord mit #': '7-4',
  'C-Dur': '8-1', 'Wechsel zwischen G und C': '8-2', 'Ton für Ton': '8-3',
  'Saite 5': '9-1', 'Saite 4': '9-1', 'Saite 3': '9-3',
  'Saite 2': '10-1', 'Wechselschlag über alle Saiten': '10-2', 'Hammer-on': '10-3' };
function verlangt(toene, wechsel, halten) {
  const m = new Set(), L = anschlaege(toene), G = griffe(L, halten);
  // der Kreis zählt mit: nach dem letzten Takt kommt wieder der erste
  const F = G.filter(g => g?.name).map(g => g.name); F.forEach((n, i) => { if (['C G', 'G C'].includes(`${n} ${F[(i + 1) % F.length]}`)) m.add('Wechsel zwischen G und C'); });
  if (halten) { for (const n of F) m.add('Ton für Ton').add('Akkord').add(n === 'Am' ? 'A-Moll' : n === 'Em' ? 'Akkordwechsel' : `${n}-Dur`); return [...m]; }
  if (wechsel) m.add('Wechselschlag');
  if (wechsel && new Set(L.filter(a => a.toene.length === 1).map(a => a.toene[0][2])).size > 2) m.add('Wechselschlag über alle Saiten');
  if (L.some(a => a.hammer)) m.add('Hammer-on');
  L.forEach(({ ab, dauer, toene: T, gedaempft }, i) => {
    const v = L[i - 1], [, , s, b, f] = T[0], einzeln = T.length === 1;
    for (const t of T) if (t[3]) m.add('greifen').add(`Finger ${t[4]}`);
    if (T.some(t => t[3] === 1)) m.add('erster Bund');
    if (gedaempft) m.add('gedaempft');
    if (dauer === 1.5) m.add('punktiert'); else if (dauer === 0.5 && v?.dauer !== 1.5) m.add('Achtel');
    if (einzeln) { if (s === 1) m.add('A-Saite'); else if (s > 1) m.add(`Saite ${s}`); } else {
      const [s0, b0] = G[i].toene[0], alt = G.slice(0, i).findLast(Boolean);
      m.add('Akkord'); if (ab % 1) m.add('Akkord im Wechselschlag'); if (/^[A-H]$/.test(G[i].name)) m.add(`${G[i].name}-Dur`); if (G[i].name === 'Am') m.add('A-Moll'); if (/#/.test(G[i].name)) m.add('Powerchord mit #');
      if (G[i].los) { m.add('Wechsel im Schlagmuster'); return; }
      if (b0) { m.add('Griff ohne leere Saite'); if (s0 === 1) m.add('Griff ab der A-Saite'); }
      if (alt && alt !== G[i]) m.add(b0 && alt.toene[0][1] ? 'Griff verschieben' : 'Akkordwechsel');
    }
    if (einzeln && v?.toene.length === 1) {
      const w = v.toene[0];
      if (w[2] !== s) m.add('Saitenwechsel'); else if (f && w[4] === f && w[3] !== b) m.add('rutschen');
    }
  });
  return [...m];
}
test('Keine Lektion verlangt etwas, das noch nicht dran war', () => {
  const platz = id => LEKTIONEN.findIndex(l => l.id === id);
  for (const l of LEKTIONEN) for (const { toene, wechsel, halten } of [RIFFS.find(r => r.id === l.spielen.riff), { toene: ECHOS.find(e => e.id === l.echo?.id)?.toene.map((t, i) => [i, 1, ...t]) }].filter(x => x?.toene)) {
    for (const k of verlangt(toene, wechsel, halten)) assert.ok(ERKLAERT[k] && platz(ERKLAERT[k]) <= platz(l.id), `${l.id} ${l.titel} verlangt ${k}, erklärt in ${ERKLAERT[k] ?? 'keiner Lektion'}`);
  }
});
test('Einstieg: erst greifen, dann Tabs, dann ein Riff mit einem Finger, dann mit zweien', () => {
  assert.deepEqual(LEKTIONEN.slice(0, 6).map(l => l.id), ['1-1', '1-2', '1-3', '1-6', '1-4', '1-5']);
  const finger = id => new Set(RIFFS.find(r => r.id === id).toene.map(t => t[4]).filter(Boolean)).size;
  assert.deepEqual(LEKTIONEN.slice(0, 6).map(l => finger(l.spielen.riff)), [0, 0, 0, 1, 1, 2]);
  // Fingernummern werden in 2-3 erklärt. Gegriffene Riffs davor nennen den Finger beim Namen
  for (const l of LEKTIONEN.slice(0, LEKTIONEN.findIndex(m => m.id === '2-3'))) { const r = RIFFS.find(r => r.id === l.spielen.riff); if (r?.toene.some(t => t[4])) assert.ok(r.namen, r.id); }
});
test('Schritt für Schritt: jeder Anschlag kommt genau einmal dran, jeder Satz nennt Finger, Saite und Bund', () => {
  for (const r of RIFFS) {
    const S = schritte(r); let z = 0, n = 0;
    for (const s of S) {
      assert.equal(s.ab, z, r.id); z = s.bis; n += s.mal;
      assert.ok(s.titel && s.text.endsWith('.'), r.id); assert.doesNotMatch(s.titel + s.text + (s.liste ?? []), /undefined|null|  |,,/, `${r.id}: ${s.text}`);
      for (const [a, b, f] of s.griff) assert.ok(a >= 0 && a < 6 && b > 0 && f > 0, r.id);
      if (s.griff.length === 1 && !s.liste && !s.hammer && s.titel !== 'Kurz loslassen') { assert.match(s.titel, /finger, (erste|zweite|dritte|vierte|fünfte|sechste|siebte|achte|neunte)r Bund|Dur|Moll/i); }
    }
    assert.equal(z, r.schlaege, r.id); assert.equal(n, anschlaege(r.toene).length, r.id);
  }
  const N = schritte(RIFFS.find(r => r.id === 'nebelmaschine'));
  assert.equal(N[0].text, 'Kein Finger drückt. Schlag die dickste Saite zweimal an.');
  assert.equal(N[3].text, 'Drück mit dem Ringfinger die dickste Saite im fünften Bund. Schlag sie einmal an.');
});
test('Gezeichnete Hand: Fingerkuppen sitzen auf dem richtigen Platz, Finger kreuzen sich nicht', () => {
  const fx = b => 50 + b * 50, sy = s => 137 - s * 22;
  for (const r of RIFFS) for (const { griff } of schritte(r)) {
    const F = handform({ griff, lage: lageVon(griff), fx, sy, kante: 6 });
    for (const [s, b, f] of griff) assert.deepEqual(F[f - 1].spitze, [fx(b), sy(s)], r.id);
    F.forEach((q, i) => { if (i) assert.ok(q.k[0] > F[i - 1].k[0]); });
  }
});
test('Ab Etappe 4 nennt jede Lektion, worauf sie aufbaut, und nur Früheres', () => {
  for (const [i, l] of LEKTIONEN.entries()) {
    if (etappe(l) >= 4) assert.ok(l.basis?.length >= 2, l.id);
    for (const [id, was] of l.basis ?? []) { const k = LEKTIONEN.findIndex(m => m.id === id); assert.ok(was && k >= 0 && k < i, `${l.id} ${id}`); }
  }
});
test('Die App spricht von Etappen, nicht von nummerierten Wochen', () => {
  for (const d of ['index.html', 'manifest.webmanifest', 'js/app.js', 'js/inhalt.js']) assert.doesNotMatch(readFileSync(ort(d), 'utf8'), /Woche \d|zwölf Wochen|dieser Woche/i, d);
});
test('Aufwärmen: zwei bis drei verschiedene, schon bekannte Riffs', () => {
  const alle = Object.fromEntries(LEKTIONEN.map(l => [l.id, { zeit: 1 }]));
  for (const [i, l] of LEKTIONEN.entries()) for (const fertig of [{}, alle]) for (let tag = 0; tag < 12; tag++) {
    const w = riffsZumAufwaermen(l, fertig, tag), davor = LEKTIONEN.slice(0, i).map(x => x.spielen.riff);
    assert.equal(new Set(w).size, w.length); assert.ok(w.length <= 3 && w.every(r => davor.includes(r) && r !== l.spielen.riff), l.id);
    if (i >= 4) assert.ok(w.length >= 2, l.id);
    if (i >= 6) assert.equal(w.length, 3, l.id);
  }
  const l = LEKTIONEN.find(x => x.id === '3-1');
  assert.ok(riffsZumAufwaermen(l, { ...alle, '1-5': { gefuehl: 'wackelig' } }, 3).includes('nebelmaschine'));   // Wackeliges kommt immer dran
  assert.ok(new Set(Array.from({ length: 9 }, (_, t) => riffsZumAufwaermen(l, alle, t).join())).size > 3);        // und jeden Tag etwas anderes
  assert.equal(riffsZumAufwaermen(null, alle, 1).length, 3); assert.equal(riffsZumAufwaermen(null, {}, 1).length, 2);
});
test('Hör-Echo: genau ein Takt, beginnt mit dem Startton, höchstens vier verschiedene Töne', () => {
  for (const l of LEKTIONEN) if (l.echo) assert.ok(ECHOS.some(e => e.id === l.echo.id) && l.echo.text, l.id);
  for (const e of ECHOS) { let vorher = ''; for (let i = 0; i < 400; i++) {
    const t = echoAufgabe(e.id, i % 7, vorher);
    let z = 0;
    for (const [a, d, s, b, f] of t) { assert.equal(a, z); z += d; assert.ok(e.toene.some(x => x[0] === s && x[1] === b && x[2] === f)); }
    assert.equal(z, 4, e.id); assert.deepEqual(t[0].slice(2), e.toene[0]);
    assert.notEqual(JSON.stringify(t), vorher); vorher = JSON.stringify(t);
    if (e.toene.length > 1) assert.ok(t.length <= 4 && new Set(t.map(x => `${x[2]}-${x[3]}`)).size > 1, e.id);
  } }
});
test('Solo: nur die fünf Töne von E-Moll, Fragen bleiben offen, Schlüsse landen auf E', () => {
  const kommt = L => new Set(L.map(([s, b]) => (MIDI[s] + b) % 12)), FUENF = [2, 4, 7, 9, 11], stelle = (s, b, f) => TOENE.some(t => t.join() === [s, b, f].join());
  assert.deepEqual([...kommt(TOENE)].sort((a, b) => a - b), FUENF); assert.equal(kommt(VIER).size, 4);
  assert.ok(TOENE.every(([, b, f]) => (b === 0 && f === 0) || (b === 2 && f === 2) || (b === 3 && f === 3)));
  for (const f of FRAGEN) { let z = 0; for (const [a, d, ...q] of f) { assert.equal(a, z); z += d; assert.ok(stelle(...q)); } assert.equal(z, 4); assert.ok(f.length <= 5); assert.notEqual((MIDI[f.at(-1)[2]] + f.at(-1)[3]) % 12, 4); }
  assert.ok(mischeFragen(false).length >= 6 && mischeFragen(false).every(f => f.every(t => t[2] > 3))); assert.equal(mischeFragen(true).length, FRAGEN.length);
  for (const l of LEKTIONEN.filter(l => etappe(l) === 9 && l.spielen.riff)) { const r = RIFFS.find(r => r.id === l.spielen.riff); assert.ok(r.toene.every(t => stelle(...t.slice(2, 5))), r.id); assert.deepEqual(r.toene.at(-1).slice(2, 4), ZUHAUSE, r.id); }
  const spieltSchon = id => { const i = LEKTIONEN.findIndex(l => l.griffe?.includes(id)); return i >= 0 && i < LEKTIONEN.findIndex(l => l.id === '9-4'); };
  for (const k of [...KREIS, ...RIFFS.flatMap(r => (r.begleitung ?? []).map(b => b[1]))]) assert.ok(AKKORDE[k] && spieltSchon(k), k);
  for (const r of RIFFS) (r.begleitung ?? []).forEach(([ab], i, L) => assert.equal(ab, i * r.schlaege / L.length));
});
test('Solo auf allen Saiten: dieselben fünf Töne, dreimal E, jedes Riff endet zu Hause', () => {
  const ton = (s, b) => MIDI[s] + b, klasse = L => [...new Set(L.map(([s, b]) => ton(s, b) % 12))].sort((a, b) => a - b), stelle = t => ALLE.some(q => q.join() === t.slice(2, 5).join());
  assert.deepEqual(klasse(TIEF), klasse(TOENE)); assert.equal(ALLE.length, 12); assert.ok(ALLE.every((q, i) => !i || ton(q[0], q[1]) > ton(ALLE[i - 1][0], ALLE[i - 1][1])));
  assert.ok(ALLE.every(([, b, f]) => b === f)); assert.deepEqual(ALLE.filter(([s, b]) => ton(s, b) % 12 === 4).map(q => q.slice(0, 2)), HEIM);
  for (const l of LEKTIONEN.filter(l => etappe(l) === 10 && l.spielen.riff)) { const r = RIFFS.find(r => r.id === l.spielen.riff); assert.ok(r.toene.every(stelle), r.id); assert.ok(HEIM.some(h => h.join() === r.toene.at(-1).slice(2, 4).join()), r.id); }
  for (const k of [KREIS, KREIS2]) { assert.equal(k.length, 4); assert.equal(k[0], 'Em'); assert.ok(k.every(n => AKKORDE[n])); }
  const n = RIFFS.find(r => r.id === 'nordstern'); assert.equal(n.teile.length, BAUPLAN.length); assert.equal(n.schlaege, 16 * n.teile.length);
  const teil = i => n.toene.filter(t => t[0] >= 16 * i && t[0] < 16 * i + 16); assert.deepEqual(teil(1).map(t => [t[0] - 16, t[1], ton(t[2], t[3]) + 12]), teil(0).map(t => [t[0], t[1], ton(t[2], t[3])]));   // Teil 2 ist Teil 1, genau eine Oktave tiefer
  assert.equal(new Set(n.toene.map(t => t[2])).size, 6);
});
test('Hammer-on: nach einem Anschlag auf derselben Saite, von leer in den zweiten Bund, immer auf „und“', () => {
  let zahl = 0;
  for (const r of RIFFS) r.toene.forEach((t, i) => { if (t[5] !== 2) return; zahl++; const v = r.toene[i - 1]; assert.ok(v && v[2] === t[2] && v[3] === 0 && v[5] !== 2 && t[3] === 2 && t[4] === 2 && [1, 2, 3].includes(t[2]) && t[0] % 1 === 0.5 && v[0] + v[1] === t[0], `${r.id} ${t[0]}`); });
  assert.ok(zahl >= 10); assert.equal(RIFFS.find(r => r.id === 'mausefalle').toene.filter(t => t[5] === 2).length, 7);
  for (const r of RIFFS) for (const t of r.toene) assert.ok([undefined, 1, 2].includes(t[5]));
});
test('Eine Idee, viele Gesichter: jede Idee gibt es auch genau eine Oktave tiefer und ohne springenden Finger', () => {
  assert.ok(IDEEN.length >= 5); assert.equal(new Set(KARTEN.map(k => k.id)).size, 5);
  for (const f of IDEEN) { const t = tiefer(f); assert.ok(!springt(f) && !springt(t)); t.forEach((q, i) => { assert.equal(MIDI[q[2]] + q[3], MIDI[f[i][2]] + f[i][3] - 12); assert.ok(q[2] < 4); }); }
});
test('Lange Stücke kommen nicht beim Aufwärmen vor', () => {
  const alle = Object.fromEntries(LEKTIONEN.map(l => [l.id, { zeit: 1, gefuehl: 'wackelig' }]));
  for (let tag = 0; tag < 40; tag++) assert.ok(!riffsZumAufwaermen(null, alle, tag).includes('nordstern'));
});
test('Kein Finger muss direkt nacheinander auf zwei Saiten: Melodien, Fragen und hohes Hör-Echo', () => {
  const frei = (T, wo) => T.forEach((t, i) => { const v = T[i - 1]; assert.ok(!v || !t[4] || t[4] !== v[4] || t[2] === v[2], wo); });
  for (const l of LEKTIONEN.filter(l => etappe(l) >= 9 && l.spielen.riff)) frei(RIFFS.find(r => r.id === l.spielen.riff).toene, l.id);
  FRAGEN.forEach((f, i) => frei(f, `Frage ${i}`)); for (let i = 0; i < 300; i++) for (const id of ['hoch', 'mitte']) frei(echoAufgabe(id, i % 7), 'Echo');
});
test('Verschlüsselung: nur mit dem richtigen Schlüssel lesbar', async () => {
  const k = alsText(crypto.getRandomValues(new Uint8Array(32))), falsch = alsText(crypto.getRandomValues(new Uint8Array(32))), d = new TextEncoder().encode('Hallo');
  const p = await packe(d, k);
  assert.deepEqual(await oeffne(p, k), d);
  await assert.rejects(oeffne(p, falsch));
  assert.equal(ausLink(`https://beispiel.de/app/#schluessel=${k}`), k); assert.equal(ausLink(` ${k} `), k); assert.equal(ausLink('Quatsch'), null);
});
test('Filme mit Stimme liegen nur verschlüsselt im öffentlichen Teil', () => {
  for (const s of ['rechts', 'links']) {
    for (const n of ['erstergriff', 'tabs', 'greifen', 'saitenwechsel', 'lage', 'ueben', 'wechselschlag', 'akkord', 'powerchord', 'griff5', 'saiteweiter', 'daempfen', 'schlagmuster', 'edur', 'adur', 'ddur', 'amoll', 'gdur', 'ohnepause', 'zwischenbund', 'cdur', 'gnachc', 'tonfuerton', 'kapodaster', 'hohesaiten', 'frageantwort', 'fuenftoene', 'nachhause', 'tiefesaiten', 'hammeron', 'eineidee', 'grossessolo']) {
      assert.ok(MEDIEN[`${n}-${s}`].geheim, n); assert.ok(!existsSync(ort(`medien/${n}-${s}.mp4`)), n);
      assert.ok(!readFileSync(ort(`medien/${n}-${s}.bin`)).subarray(0, 4000).includes('ftyp'), n);
    }
  }
  const g = readFileSync(ort('.gitignore'), 'utf8');
  assert.ok(g.includes('geheim/') && g.includes('video/'));
});
test('Offline-Liste nennt jede Datei der App', () => {
  const sw = readFileSync(ort('sw.js'), 'utf8');
  for (const d of readdirSync(ort('js'))) assert.ok(sw.includes(`"js/${d}"`), d);
  for (const [, d] of sw.matchAll(/"([^"]+\.\w+)"/g)) assert.ok(existsSync(ort(d)), d);
});
test('Verzerrung: Der Schalter wird erklärt, bevor jemand den Gain aufdrehen soll', () => {
  const erste = LEKTIONEN.findIndex(l => /Gain (etwas|ein Stück) auf/.test(JSON.stringify(l)));
  assert.equal(LEKTIONEN[erste].id, '3-4'); assert.match(JSON.stringify(LEKTIONEN[erste].neu), /leiser.*Schalter für Overdrive.*Gain etwas auf/);
  for (const k of KLANG) assert.ok(k.titel && (k.schritte ?? k.punkte).length >= 3, k.titel);
  assert.match(JSON.stringify(KLANG[0]), /auf null.*langsam lauter.*erst dann auf/);
  assert.doesNotMatch(JSON.stringify([KLANG, ELTERN, LEKTIONEN.map(l => [l.neu, l.hilfe])]), /Harley|Thomann|OneOdio|Samsung/i);
});
