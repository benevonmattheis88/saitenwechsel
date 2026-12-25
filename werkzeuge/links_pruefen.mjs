// Prüft YouTube-Videos: Gibt es sie, sind sie öffentlich, wie lang, wie alt, jugendfrei? Aufruf: node links_pruefen.mjs [ID ...]
// Ohne IDs werden alle Links aus js/inhalt.js geprüft; Rückgabewert 1, wenn einer nicht mehr geht oder der Titel nicht mehr passt.
const args = process.argv.slice(2);
let liste = args.map(id => ({ id }));
if (!liste.length) {
  const { ETAPPEN } = await import('../js/inhalt.js');
  liste = ETAPPEN.flatMap(w => w.lektionen ?? []).flatMap(l => l.youtube ?? []);
}
async function pruefe(v) {
  const o = await fetch(`https://www.youtube.com/oembed?format=json&url=https://www.youtube.com/watch?v=${v.id}`, { signal: AbortSignal.timeout(20000) });
  if (!o.ok) return { ...v, fehler: `oEmbed ${o.status}` };
  const { title, author_name } = await o.json();
  const s = await (await fetch(`https://www.youtube.com/watch?v=${v.id}&hl=de`, { headers: { 'accept-language': 'de', cookie: 'SOCS=CAI' }, signal: AbortSignal.timeout(20000) })).text();
  const f = r => s.match(r)?.[1];
  return { ...v, titelJetzt: title, kanalJetzt: author_name, sek: Number(f(/"lengthSeconds":"(\d+)"/)), datum: f(/"publishDate":"([\d-]{10})/), jugendfrei: f(/"isFamilySafe":(true|false)/),
    status: f(/"playabilityStatus":\{"status":"(\w+)"/), aufrufe: Number(f(/"viewCount":"(\d+)"/)), text: (f(/"shortDescription":"((?:[^"\\]|\\.)*)"/) ?? '').replace(/\\n/g, ' ').slice(0, args.length ? 330 : 0) };
}
// Nur acht auf einmal, sonst brechen Verbindungen ab und gute Links sehen kaputt aus. Bei einem Abbruch noch ein Versuch.
const erg = [];
for (let i = 0; i < liste.length; i += 8) erg.push(...await Promise.all(liste.slice(i, i + 8).map(v => pruefe(v).catch(() => pruefe(v)).catch(e => ({ ...v, fehler: String(e) })))));
let schlecht = 0;
for (const e of erg) {
  const ok = !e.fehler && e.jugendfrei !== 'false' && (!e.titel || e.kanal === e.kanalJetzt);
  if (!ok) schlecht++;
  console.log(`${ok ? 'ok ' : 'NEIN'} ${e.id} ${e.fehler ?? `${Math.floor(e.sek / 60)}:${String(e.sek % 60).padStart(2, '0')} ${e.datum} ${e.status} ${e.aufrufe} | ${e.kanalJetzt} | ${e.titelJetzt}`}${e.text ? '\n      ' + e.text : ''}`);
}
console.log(`${erg.length} geprüft, ${schlecht} mit Problem`);
process.exit(schlecht ? 1 : 0);
