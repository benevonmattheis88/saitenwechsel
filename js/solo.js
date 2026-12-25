// Das erste Solo: Tonvorrat, Begleitung im Kreis und die Fragen für „Frage und Antwort“. Reine Daten, ohne Browser testbar.
// Fünf Töne (E-Moll-Pentatonik) auf den drei dünnen Saiten: [Saite, Bund, Finger], von tief nach hoch
export const TOENE = [[3, 0, 0], [3, 2, 2], [4, 0, 0], [4, 3, 3], [5, 0, 0], [5, 3, 3]];
export const VIER = TOENE.slice(2);                          // nur H-Saite und dünne E-Saite
export const ZUHAUSE = [5, 0];                               // Zielton: die leere dünne E-Saite
export const KREIS = ['Em', 'C', 'G', 'D'];                  // je ein Takt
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
