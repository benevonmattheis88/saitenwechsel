// Sucht zwei bis drei alte Riffs fürs Aufwärmen aus. Gemischt geübt bleiben sie besser hängen als eines am Stück.
import { LEKTIONEN, lektion } from './inhalt.js';
import { RIFFS } from './riffs.js';
const LANG = new Set(RIFFS.filter(r => r.schlaege > 32).map(r => r.id));                // lange Stücke sind kein Aufwärmen
// l: Lektion, vor der aufgewärmt wird, oder null für alles bisher Gelernte. fertig: stand.fertig. tag: Zahl, die täglich wechselt.
export function riffsZumAufwaermen(l, fertig, tag = Math.floor(Date.now() / 864e5)) {
  const davor = (l ? LEKTIONEN.slice(0, LEKTIONEN.indexOf(l)) : LEKTIONEN).filter(x => x.spielen.riff && !LANG.has(x.spielen.riff));
  const geschafft = davor.filter(x => fertig[x.id]), riffe = L => [...new Set(L.map(x => x.spielen.riff))].filter(r => r !== l?.spielen.riff);
  let topf = riffe(geschafft);
  if (topf.length < 2) topf = l ? riffe(davor) : riffe(davor).slice(0, 2);          // noch kaum Haken: nach dem Lernweg gehen
  if (topf.length > 2) topf = topf.filter(r => r !== 'einton');                     // ein einziger langer Ton wärmt nicht auf
  const wahl = [], nimm = r => { if (r && wahl.length < 3 && topf.includes(r) && !wahl.includes(r)) wahl.push(r); };
  davor.filter(x => fertig[x.id]?.gefuehl === 'wackelig').slice(-2).forEach(x => nimm(x.spielen.riff));
  nimm(lektion(l?.warm)?.spielen.riff);
  nimm(topf.at(-1));
  const rest = topf.filter(r => !wahl.includes(r));
  while (wahl.length < 3 && rest.length) nimm(rest.splice(tag % rest.length, 1)[0]);
  return wahl.sort((a, b) => topf.indexOf(a) - topf.indexOf(b));                    // das leichteste zuerst
}
