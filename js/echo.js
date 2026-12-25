// Aufgaben für das Hör-Echo: ein Takt, der vorgespielt und nach Gehör nachgespielt wird. Reine Rechnung, ohne Browser testbar.
// toene: [Saite, Bund, Finger], der erste ist immer der Startton. muster: Tonlängen in Schlägen, vom Leichten zum Schweren.
const RUHIG = [[2, 2], [2, 1, 1], [1, 1, 2], [1, 1, 1, 1]];
export const ECHOS = [
  { id: 'rhythmus', name: 'Nur Rhythmus', text: 'Alles auf der leeren tiefen E-Saite. Achte nur darauf, wann ein Ton kommt.', toene: [[0, 0, 0]],
    muster: [[1, 1, 2], [2, 1, 1], [1, 0.5, 0.5, 2], [0.5, 0.5, 1, 2], [1, 0.5, 0.5, 1, 1], [1, 1, 0.5, 0.5, 1]] },
  { id: 'leer', name: 'Zwei leere Saiten', text: 'Es geht mit der tiefen E-Saite los. Welche Töne sind höher? Das ist die A-Saite.', toene: [[0, 0, 0], [1, 0, 0]], muster: RUHIG },
  { id: 'drei', name: 'Drei Töne auf einer Saite', text: 'Es geht mit der leeren tiefen E-Saite los. Dazu kommen der dritte und der fünfte Bund.', toene: [[0, 0, 0], [0, 3, 1], [0, 5, 3]], muster: RUHIG },
  { id: 'punktiert', name: 'Lang und kurz', text: 'Alles auf der leeren A-Saite. Hör genau hin: Welche Töne sind lang, welche kurz?', toene: [[1, 0, 0]],
    muster: [[1.5, 0.5, 2], [1.5, 0.5, 1, 1], [2, 1.5, 0.5], [1, 1, 1.5, 0.5], [1.5, 0.5, 1.5, 0.5]] },
  { id: 'beide', name: 'Vier Töne auf zwei Saiten', text: 'Es geht mit der leeren tiefen E-Saite los. Dazu kommen ihr dritter Bund, die leere A-Saite und deren zweiter Bund.', toene: [[0, 0, 0], [0, 3, 2], [1, 0, 0], [1, 2, 1]], muster: RUHIG },
  { id: 'mitte', name: 'Vier Töne auf A-Saite und D-Saite', text: 'Es geht mit der leeren D-Saite los. Dazu kommen ihr zweiter Bund, die leere A-Saite und deren zweiter Bund.', toene: [[2, 0, 0], [2, 2, 2], [1, 0, 0], [1, 2, 2]], muster: RUHIG },
  { id: 'hoch', name: 'Vier Töne auf den dünnen Saiten', text: 'Es geht mit der leeren dünnen E-Saite los. Dazu kommen ihr dritter Bund, die leere H-Saite und deren dritter Bund.', toene: [[5, 0, 0], [5, 3, 3], [4, 0, 0], [4, 3, 3]], muster: RUHIG },
];
// geschafft: wie viele Echos schon geklappt haben. Damit kommen nach und nach schwerere Muster dazu.
export function echoAufgabe(id, geschafft = 0, vorher = '', zufall = Math.random) {
  const e = ECHOS.find(x => x.id === id), aus = L => L[Math.floor(zufall() * L.length)];
  for (let versuch = 0; ; versuch++) {
    let z = 0;
    const toene = aus(e.muster.slice(0, 2 + geschafft)).map((d, i) => { const [s, b, f] = i ? aus(e.toene) : e.toene[0], t = [z, d, s, b, f]; z += d; return t; });
    const eintoenig = e.toene.length > 1 && new Set(toene.map(t => `${t[2]}-${t[3]}`)).size < 2;
    // Derselbe Finger müsste sofort auf eine andere Saite springen: zu schwer zum Nachspielen
    const springt = toene.some((t, i) => i && t[4] && t[4] === toene[i - 1][4] && t[2] !== toene[i - 1][2]);
    if ((!eintoenig && !springt && JSON.stringify(toene) !== vorher) || versuch > 50) return toene;
  }
}
