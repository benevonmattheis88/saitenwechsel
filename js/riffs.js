// Selbst komponierte Riffs. Töne: [Zählzeit ab 0, Dauer in Schlägen, Saite 0 = tiefes E bis 5 = hohes E, Bund, Finger 0 bis 4]
// Diese Datei liest auch video/riff.py. Zwischen den Klammern darum reines JSON lassen.
export const RIFFS = [
  {
    "id": "nebelmaschine",
    "name": "Nebelmaschine",
    "tempo": 80,
    "schlaege": 16,
    "toene": [
      [0, 1, 0, 0, 0], [1, 1, 0, 0, 0], [2, 1, 0, 3, 1], [3, 1, 0, 0, 0],
      [4, 2, 0, 5, 3], [6, 2, 0, 3, 1],
      [8, 1, 0, 0, 0], [9, 1, 0, 0, 0], [10, 1, 0, 3, 1], [11, 1, 0, 0, 0],
      [12, 2, 0, 3, 1], [14, 2, 0, 0, 0]
    ]
  },
  {
    "id": "einton",
    "name": "Ein Ton, eine Band",
    "tempo": 72,
    "schlaege": 16,
    "toene": [[0, 4, 0, 0, 0], [4, 4, 0, 0, 0], [8, 4, 0, 0, 0], [12, 4, 0, 0, 0]]
  },
  {
    "id": "motor",
    "name": "Motor",
    "tempo": 66,
    "schlaege": 16,
    "toene": [
      [0, 1, 0, 0, 0], [1, 1, 0, 0, 0], [2, 1, 0, 0, 0], [3, 1, 0, 0, 0], [4, 1, 0, 0, 0], [5, 1, 0, 0, 0], [6, 1, 0, 0, 0], [7, 1, 0, 0, 0],
      [8, 1, 0, 0, 0], [9, 1, 0, 0, 0], [10, 1, 0, 0, 0], [11, 1, 0, 0, 0], [12, 1, 0, 0, 0], [13, 1, 0, 0, 0], [14, 2, 0, 0, 0]
    ]
  }
];
