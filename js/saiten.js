// Saiten zählen von 0 = tiefes E bis 5 = hohes E. Dieselben Farben wie in den Videos.
export const NAMEN = ['E', 'A', 'D', 'G', 'H', 'E'];
export const LANG = ['tiefes E', 'A', 'D', 'G', 'H', 'hohes E'];
export const FARBEN = ['#ff5d52', '#ff9f38', '#ffd84a', '#5fd38a', '#52b7ff', '#c58bff'];
export const DICKE = [5.4, 4.6, 3.8, 3, 2.4, 1.9];
export const MIDI = [40, 45, 50, 55, 59, 64];
export const frequenz = (saite, bund = 0) => 440 * 2 ** ((MIDI[saite] + bund - 69) / 12);
