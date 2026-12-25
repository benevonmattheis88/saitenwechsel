// Eigene Soli: Tonvorrat, Begleitung im Kreis, Fragen für „Frage und Antwort“ und Aufgabenkarten für „Eine Idee, viele Gesichter“. Reine Daten, ohne Browser testbar.
import { MIDI } from './saiten.js';
// Fünf Töne (E-Moll-Pentatonik) auf den drei dünnen Saiten: [Saite, Bund, Finger], von tief nach hoch
export const TOENE = [[3, 0, 0], [3, 2, 2], [4, 0, 0], [4, 3, 3], [5, 0, 0], [5, 3, 3]];
export const VIER = TOENE.slice(2);                          // nur H-Saite und dünne E-Saite
export const TIEF = [[0, 0, 0], [0, 3, 3], [1, 0, 0], [1, 2, 2], [2, 0, 0], [2, 2, 2]];   // dieselben fünf Töne auf den dicken Saiten
export const ALLE = [...TIEF, ...TOENE];
export const ZUHAUSE = [5, 0];                               // Zielton: die leere dünne E-Saite
export const HEIM = [[0, 0], [2, 2], ZUHAUSE];               // auf allen Saiten gibt es das E dreimal
export const KREIS = ['Em', 'C', 'G', 'D'];                  // je ein Takt
export const KREIS2 = ['Em', 'G', 'Am', 'C'];                // ab Etappe 10
// Bauplan für 16 Takte: vier Runden im Kreis, danach der Schlusston
export const BAUPLAN = [['Deine Idee', 'Kurz und einfach, damit man sie sich merkt.'], ['Tiefer', 'Dieselbe Idee auf den dicken Saiten.'], ['Anders', 'Ändere eine Sache: länger, mit Pause oder mit Hammer-on.'], ['Schluss', 'Werde ruhiger und komm nach Hause.']];
// Je ein Takt, [Beginn, Dauer, Saite, Bund, Finger]. Eine Frage hört nie auf E auf, sonst klänge sie schon fertig.
export const FRAGEN = [
  [[0, 1, 5, 0, 0], [1, 1, 5, 3, 3], [2, 1, 5, 0, 0], [3, 1, 4, 3, 3]],
  [[0, 1, 4, 0, 0], [1, 1, 4, 3, 3], [2, 1, 5, 0, 0], [3, 1, 4, 3, 3]],
  [[0, 2, 5, 3, 3], [2, 1, 5, 0, 0], [3, 1, 4, 3, 3]],
  [[0, 0.5, 5, 0, 0], [0.5, 0.5, 5, 0, 0], [1, 1, 4, 3, 3], [2, 2, 4, 0, 0]],
  [[0, 1, 4, 0, 0], [1, 1, 5, 0, 0], [2, 2, 5, 3, 3]],
  [[0, 1.5, 5, 0, 0], [1.5, 0.5, 4, 3, 3], [2, 2, 4, 0, 0]],
  [[0, 1, 4, 3, 3], [1, 1, 5, 0, 0], [2, 1, 4, 3, 3], [3, 1, 4, 0, 0]],
  [[0, 1, 3, 2, 2], [1, 1, 4, 0, 0], [2, 2, 4, 3, 3]],
  [[0, 1, 4, 0, 0], [1, 1, 3, 2, 2], [2, 2, 3, 0, 0]],
  [[0, 0.5, 4, 0, 0], [0.5, 0.5, 4, 0, 0], [1, 1, 3, 2, 2], [2, 1, 4, 0, 0], [3, 1, 4, 3, 3]],
];
// Fragen in zufälliger Reihenfolge. fuenf: auch die mit der G-Saite
export function mischeFragen(fuenf, zufall = Math.random) {
  const L = FRAGEN.filter(f => fuenf || f.every(t => t[2] > 3));
  for (let i = L.length - 1; i > 0; i--) { const j = Math.floor(zufall() * (i + 1)); [L[i], L[j]] = [L[j], L[i]]; }
  return L;
}
// Dieselbe Idee eine Oktave tiefer, gegriffen auf den dicken Saiten. null, wenn es einen der Töne dort nicht gibt.
export function tiefer(idee) {
  const L = idee.map(([ab, d, s, b]) => { const t = ALLE.find(q => q[0] < 4 && MIDI[q[0]] + q[1] === MIDI[s] + b - 12); return t && [ab, d, ...t]; });
  return L.every(Boolean) ? L : null;
}
// Muss ein Finger direkt nacheinander auf zwei verschiedene Saiten springen? Das ist zu schwer.
export const springt = T => T.some((t, i) => i && t[4] && t[4] === T[i - 1][4] && t[2] !== T[i - 1][2]);
// Ideen, die auch auf den dicken Saiten gut liegen
export const IDEEN = FRAGEN.filter(f => tiefer(f) && !springt(tiefer(f)));
// Fünf Runden mit derselben Idee. Jede Karte ändert genau eine Sache.
export const KARTEN = [
  { id: 'gleich', name: 'Genauso', text: 'Spiel die Idee einmal genau nach.' },
  { id: 'lang', name: 'Langer Schluss', text: 'Lass vorn einen Ton weg. Dafür klingt der letzte länger.' },
  { id: 'pause', name: 'Mit Pause', text: 'Lass einen Ton in der Mitte weg und bleib dort still.' },
  { id: 'tief', name: 'Tiefer', text: 'Spiel sie auf den dicken Saiten. Ähnlich reicht.' },
  { id: 'hammer', name: 'Mit Hammer-on', text: 'Fang mit einem Hammer-on auf der G\u2011Saite an.' },
];
