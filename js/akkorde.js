// Griffe, die in den Lektionen vorkommen. toene: [Saite 0 = tiefes E bis 5 = hohes E, Bund, Finger]. Alle übrigen Saiten bleiben still.
export const AKKORDE = {
  Em: { name: 'Em', lang: 'E-Moll', toene: [[0, 0, 0], [1, 2, 2], [2, 2, 3], [3, 0, 0], [4, 0, 0], [5, 0, 0]] },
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
