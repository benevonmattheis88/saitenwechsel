// Videos mit Stimme liegen verschlüsselt (AES-GCM, 256 Bit). Aufbau der Datei: 12 Byte Startwert, dann der verschlüsselte Inhalt.
const c = globalThis.crypto;
export const alsText = b => btoa(String.fromCharCode(...b)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
export const alsBytes = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), z => z.charCodeAt(0));
export const gueltig = s => /^[A-Za-z0-9_-]{43}$/.test(s);
const schluessel = (s, zweck) => c.subtle.importKey('raw', alsBytes(s), 'AES-GCM', false, [zweck]);
export async function packe(daten, s) {
  const iv = c.getRandomValues(new Uint8Array(12)), g = new Uint8Array(await c.subtle.encrypt({ name: 'AES-GCM', iv }, await schluessel(s, 'encrypt'), daten)), aus = new Uint8Array(12 + g.length);
  aus.set(iv); aus.set(g, 12);
  return aus;
}
export async function oeffne(daten, s) {
  const d = new Uint8Array(daten);
  return new Uint8Array(await c.subtle.decrypt({ name: 'AES-GCM', iv: d.subarray(0, 12) }, await schluessel(s, 'decrypt'), d.subarray(12)));
}
// Findet den Schlüssel in einem Link (…#schluessel=…) oder allein stehend
export const ausLink = s => { const k = /schluessel=([A-Za-z0-9_-]{43})/.exec(s)?.[1] ?? s.trim(); return gueltig(k) ? k : null; };
