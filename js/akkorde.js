// Griffe, die in den Lektionen vorkommen. toene: [Saite 0 = tiefes E bis 5 = hohes E, Bund, Finger]. Alle übrigen Saiten bleiben still.
export const AKKORDE = {
  Em: { name: 'Em', lang: 'E-Moll', toene: [[0, 0, 0], [1, 2, 2], [2, 2, 3], [3, 0, 0], [4, 0, 0], [5, 0, 0]] },
  E: { name: 'E', lang: 'E-Dur', toene: [[0, 0, 0], [1, 2, 2], [2, 2, 3], [3, 1, 1], [4, 0, 0], [5, 0, 0]] },
  A: { name: 'A', lang: 'A-Dur', toene: [[1, 0, 0], [2, 2, 2], [3, 2, 3], [4, 2, 4], [5, 0, 0]] },
  D: { name: 'D', lang: 'D-Dur', toene: [[2, 0, 0], [3, 2, 1], [4, 3, 3], [5, 2, 2]] },
  E5: { name: 'E5', lang: 'E-Powerchord', toene: [[0, 0, 0], [1, 2, 2], [2, 2, 3]] },
  A5: { name: 'A5', lang: 'A-Powerchord', toene: [[1, 0, 0], [2, 2, 2], [3, 2, 3]] },
  A5hoch: { name: 'A5', lang: 'A-Powerchord im fünften Bund', toene: [[0, 5, 1], [1, 7, 3]] },
  G5: { name: 'G5', lang: 'G-Powerchord', toene: [[0, 3, 1], [1, 5, 3]] },
  H5: { name: 'H5', lang: 'H-Powerchord', toene: [[0, 7, 1], [1, 9, 3]] },
  C5: { name: 'C5', lang: 'C-Powerchord', toene: [[1, 3, 1], [2, 5, 3]] },
  D5: { name: 'D5', lang: 'D-Powerchord', toene: [[1, 5, 1], [2, 7, 3]] },
};
const MUSTER = Object.values(AKKORDE).map(a => [a.toene.map(t => `${t[0]}-${t[1]}`).join(), a.name]);
// Name des Griffs aus gleichzeitig klingenden Tönen (wie in riffs.js), '' bei Einzeltönen
export const griffname = toene => MUSTER.find(m => m[0] === toene.map(t => `${t[2]}-${t[3]}`).join())?.[1] ?? '';
// Töne, die zusammen angeschlagen werden, zu einem Anschlag zusammenfassen: [{ ab, dauer, toene, gedaempft }]
export function anschlaege(toene) {
  const L = [];
  for (const t of toene) { const a = L.at(-1); if (a && a.ab === t[0]) a.toene.push(t); else L.push({ ab: t[0], dauer: t[1], toene: [t], gedaempft: Boolean(t[5]) }); }
  return L;
}
// Der Griff hinter jedem Anschlag, null bei Einzeltönen. Ein Aufschlag trifft nur die dünnen Saiten, die Hand hält aber weiter den ganzen Griff.
export function griffe(L) {
  let alt = null;
  return L.map(({ toene }) => {
    if (toene.length < 2) return alt = null;
    const ganz = Object.values(AKKORDE).find(a => a.toene.map(t => `${t[0]}-${t[1]}`).join() === toene.map(t => `${t[2]}-${t[3]}`).join());
    return alt = ganz ?? (alt && toene.every(t => alt.toene.some(q => q[0] === t[2] && q[1] === t[3])) ? alt : null);
  });
}
// Wie lange klingt jeder Ton eines Anschlags, in Schlägen? Eine Saite klingt weiter, bis sie wieder getroffen wird oder der Griff wechselt.
export function klangdauer(L) {
  const G = griffe(L);
  return L.map((a, i) => a.toene.map(t => {
    if (!G[i]) return a.dauer;
    let j = i + 1;
    while (j < L.length && G[j] === G[i] && !L[j].toene.some(q => q[2] === t[2])) j++;
    return (L[j]?.ab ?? L.at(-1).ab + L.at(-1).dauer) - a.ab;
  }));
}
