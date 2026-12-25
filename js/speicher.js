// Alles bleibt auf diesem Gerät (localStorage). Nichts wird verschickt.
const ORT = 'saitenwechsel';
const LEER = { name: '', seite: 'rechts', begonnen: false, fertig: {}, tempo: {}, zuhoeren: false, schluessel: '' };
function lies() {
  try { return { ...structuredClone(LEER), ...JSON.parse(localStorage.getItem(ORT) || '{}') }; } catch { return structuredClone(LEER); }
}
export const stand = lies();
export function merke(neu) {
  Object.assign(stand, neu);
  try { localStorage.setItem(ORT, JSON.stringify(stand)); } catch { /* Speicher voll oder gesperrt: die App läuft weiter, merkt sich aber nichts */ }
}
export const istFertig = id => Boolean(stand.fertig[id]);
export function vonVorn() { merke({ fertig: {}, tempo: {} }); }
// bittet den Browser, die Daten nicht von selbst zu löschen
export const festhalten = () => navigator.storage?.persist?.().catch(() => false);
