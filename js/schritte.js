// „Schritt für Schritt“: macht aus einem Riff eine Liste von Sätzen, einen je Griff. Ohne Takt, die Lernende tippt weiter, wenn sie so weit ist.
import { AKKORDE, anschlaege, griffe } from './akkorde.js';
const SAITE = ['die dickste Saite', 'die A-Saite, die zweitdickste', 'die D-Saite, die dritte von der dicken Seite', 'die G-Saite, die dritte von der dünnen Seite', 'die H-Saite, die zweitdünnste', 'die dünnste Saite'];
const KURZ = ['dickste Saite', 'A-Saite', 'D-Saite', 'G-Saite', 'H-Saite', 'dünnste Saite'];
const BUND = ['', 'erste', 'zweite', 'dritte', 'vierte', 'fünfte', 'sechste', 'siebte', 'achte', 'neunte'];
const FINGER = ['', 'Zeigefinger', 'Mittelfinger', 'Ringfinger', 'kleinen Finger'], MIT = ['', 'dem Zeigefinger', 'dem Mittelfinger', 'dem Ringfinger', 'dem kleinen Finger'];
const MAL = ['', 'einmal', 'zweimal', 'dreimal', 'viermal', 'fünfmal', 'sechsmal', 'siebenmal', 'achtmal'], ZAHL = ['', 'eine', 'zwei', 'drei', 'vier', 'fünf', 'sechs'];
const mal = n => MAL[n] ?? `${n}-mal`;
const richtung = L => { const auf = L.filter(a => a.ab % 1).length; return !auf ? ' nach unten' : auf === L.length ? ' nach oben' : ' abwechselnd nach unten und oben'; };

// Ergebnis: [{ ab, bis, mal, griff: [[Saite, Bund, Finger]], klingt: [[Saite, Bund]], titel, text, liste }]
export function schritte(riff) {
  const L = anschlaege(riff.toene), G = griffe(L, riff.halten), stuecke = [];
  const gleich = (a, b, i) => G[i] && !riff.halten ? G[i] === G[i - 1] : !b.hammer && !a.hammer && a.gedaempft === b.gedaempft && a.toene.map(t => t.slice(2, 4)).join() === b.toene.map(t => t.slice(2, 4)).join() && G[i] === G[i - 1];
  L.forEach((a, i) => { const s = stuecke.at(-1); if (s && gleich(s.L[0], a, i)) s.L.push(a); else stuecke.push({ L: [a], G: G[i], neu: !i || G[i] !== G[i - 1] }); });
  return stuecke.map(({ L: A, G: g, neu }, i) => {
    const a = A[0], [, , s, b, f] = a.toene[0], n = A.length, davor = stuecke[i - 1], v = davor && !davor.G && davor.L.at(-1).toene[0];
    const ballen = a.gedaempft ? ' Der Handballen der Schlaghand liegt dabei leicht am Steg auf den Saiten.' : '', wie = riff.wechsel ? richtung(A) : '';
    const e = { ab: a.ab, bis: A.at(-1).ab + A.at(-1).dauer, mal: n, griff: g ? g.toene.filter(q => q[1]) : b ? [[s, b, f]] : [], klingt: a.toene.map(q => [q[2], q[3]]), hammer: a.hammer, gedaempft: a.gedaempft };
    // Gemeinsame Finger bleiben beim Wechsel liegen
    if (g?.los) { const da = e.griff.map(q => FINGER[q[2]]); return { ...e, titel: 'Kurz loslassen', text: `${!da.length ? 'Heb alle Finger ab' : da.length === 1 ? `Lass nur den ${da[0]} liegen` : `Lass ${da.map(f => `den ${f}`).join(' und ')} liegen`} und schlag die leeren Saiten${wie} an. So ist deine Hand frei für den nächsten Griff.` }; }
    if (g && riff.halten) return { ...e, titel: neu ? name(g) : `${name(g)} bleibt liegen`, liste: neu ? finger(g) : null, text: `Schlag nur ${SAITE[s]}${/,/.test(SAITE[s]) ? ',' : ''} an.${neu ? ' Die anderen Finger bleiben liegen.' : ''}` };
    if (g) return { ...e, titel: name(g), liste: finger(g), text: `${saiten(g)}${n > 1 ? ` Der Griff kommt hier ${mal(n)} hintereinander.` : ''}${ballen}` };
    if (a.hammer) return { ...e, titel: 'Hammer-on', text: `Schlag nicht noch einmal an. Lass den ${FINGER[f]} schnell auf dieselbe Saite in den ${BUND[b]}n Bund fallen.` };
    const an = `${n > 1 || !wie ? `${mal(n)} ` : ''}${wie.trim()}`.trim(), schlag = `${an ? ` ${an}` : ''} an.`;
    if (!b) return { ...e, titel: 'Nicht greifen', text: `Kein Finger drückt. Schlag ${SAITE[s]}${/,/.test(SAITE[s]) ? ',' : ''}${schlag}${ballen}` };
    const rutscht = v && v[3] && v[2] === s && v[4] === f && v[3] !== b;
    return { ...e, titel: `${wer(f)}, ${BUND[b]}r Bund`, text: rutscht ? `Rutsch mit ${MIT[f]} auf derselben Saite in den ${BUND[b]}n Bund. Schlag sie${schlag}${ballen}` : `Drück mit ${MIT[f]} ${SAITE[s]}${/,/.test(SAITE[s]) ? ',' : ''} im ${BUND[b]}n Bund. Schlag sie${schlag}${ballen}` };
  });
}
const wer = f => f === 4 ? 'Kleiner Finger' : FINGER[f];
const name = g => Object.values(AKKORDE).find(a => a === g)?.lang ?? g.name;
const finger = g => g.toene.filter(q => q[1]).sort((p, q) => p[2] - q[2]).map(([s, b, f]) => `${wer(f)}: ${KURZ[s]}, ${BUND[b]}r Bund`);
const saiten = g => g.toene.length === 6 ? 'Schlag alle sechs Saiten an.' : `Schlag nur ${ZAHL[g.toene.length]} Saiten an: von der ${KURZ[g.toene[0][0]].replace(/dickste/, 'dicksten')} bis zur ${KURZ[g.toene.at(-1)[0]].replace(/dünnste/, 'dünnsten')}.`;
