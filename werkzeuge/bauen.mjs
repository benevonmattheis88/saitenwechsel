// Macht die App fertig: packt neue Filme fürs Handy, verschlüsselt die mit Stimme, schreibt js/medien.js und sw.js.
// Aufruf: node werkzeuge/bauen.mjs            nach jeder Änderung, sonst merkt das Handy nicht, dass es etwas Neues gibt
import { createHash } from 'node:crypto';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync, renameSync, rmSync } from 'node:fs';
import { packe, oeffne, gueltig, alsText } from '../js/krypto.js';
const lauf = promisify(execFile);
process.chdir(new URL('..', import.meta.url).pathname.replaceAll('%20', ' '));
const FILME = { teile: { bild: 8.2 }, stimmen: { bild: 17.5 }, anschlag: { bild: 9.3 }, erstergriff: { bild: 31.5, geheim: true }, tabs: { bild: 26.0, geheim: true }, riff: { bild: 19.0 },
  greifen: { bild: 7.6, geheim: true }, puls: { bild: 14.6 }, vierfinger: { bild: 10.0 }, saitenwechsel: { bild: 29.0, geheim: true }, riff2: { bild: 16.0 },
  lage: { bild: 10.0, geheim: true }, punktiert: { bild: 11.0 }, riff3: { bild: 20.0 }, ueben: { bild: 14.0, geheim: true }, schluss: { bild: 8.2 },
  wechselschlag: { bild: 14.4, geheim: true }, pendel: { bild: 20.0 }, akkord: { bild: 36.3, geheim: true }, powerchord: { bild: 12.0, geheim: true }, heraushoeren: { bild: 26.0 },
  griff5: { bild: 23.8, geheim: true }, schieben: { bild: 8.6 }, saiteweiter: { bild: 24.0, geheim: true }, daempfen: { bild: 8.2, geheim: true }, wechseln: { bild: 14.0 },
  schlagmuster: { bild: 45.0, geheim: true }, edur: { bild: 21.0, geheim: true }, adur: { bild: 25.7, geheim: true }, ddur: { bild: 16.6, geheim: true }, dreiakkorde: { bild: 4.6 },
  amoll: { bild: 14.0, geheim: true }, gdur: { bild: 22.0, geheim: true }, ohnepause: { bild: 23.9, geheim: true }, zwischenbund: { bild: 17.0, geheim: true }, zweiteile: { bild: 26.0 },
  cdur: { bild: 17.6, geheim: true }, gnachc: { bild: 15.8, geheim: true }, tonfuerton: { bild: 9.55, geheim: true }, kapodaster: { bild: 24.4, geheim: true }, leiselaut: { bild: 33.6 },
  hohesaiten: { bild: 26.0, geheim: true }, frageantwort: { bild: 18.2, geheim: true }, fuenftoene: { bild: 29.0, geheim: true }, nachhause: { bild: 50.5, geheim: true }, erstessolo: { bild: 12.5 },
  tiefesaiten: { bild: 23.0, geheim: true }, ganzeleiter: { bild: 18.0 }, hammeron: { bild: 16.0, geheim: true }, eineidee: { bild: 31.0, geheim: true }, grossessolo: { bild: 20.0, geheim: true } };
const hash = p => createHash('sha256').update(readFileSync(p)).digest('hex').slice(0, 10);

// Der Schlüssel liegt nur auf diesem Mac (geheim/ steht in .gitignore)
mkdirSync('geheim', { recursive: true });
if (!existsSync('geheim/schluessel.txt')) writeFileSync('geheim/schluessel.txt', alsText(crypto.getRandomValues(new Uint8Array(32))), { mode: 0o600 });
const schluessel = readFileSync('geheim/schluessel.txt', 'utf8').trim();
if (!gueltig(schluessel)) throw new Error('geheim/schluessel.txt ist beschädigt');

const medien = {};
await Promise.all(Object.entries(FILME).flatMap(([n, f]) => ['rechts', 'links'].map(async s => {
  const name = `${n}-${s}`, quelle = `video/ausgabe/${name}.mp4`, ziel = `medien/${name}.${f.geheim ? 'bin' : 'mp4'}`, bild = `medien/${name}.jpg`, klar = f.geheim ? `geheim/${name}.mp4` : ziel;
  if (existsSync(quelle) && (!existsSync(ziel) || !existsSync(klar) || statSync(quelle).mtimeMs > statSync(ziel).mtimeMs)) {
    const neu = `geheim/neu-${name}.mp4`;
    await lauf('ffmpeg', ['-nostdin', '-y', '-v', 'error', '-i', quelle, '-c:v', 'libx264', '-preset', 'slow', '-crf', '25', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '112k', '-ac', '1', '-map_metadata', '-1', '-movflags', '+faststart', neu]);
    renameSync(neu, klar);
    if (f.geheim) writeFileSync(ziel, await packe(readFileSync(klar), schluessel));
    await lauf('ffmpeg', ['-nostdin', '-y', '-v', 'error', '-ss', String(f.bild), '-i', quelle, '-frames:v', '1', '-vf', 'scale=720:-2', '-q:v', '4', bild]);
  }
  if (f.geheim && Buffer.compare(Buffer.from(await oeffne(readFileSync(ziel), schluessel)), readFileSync(klar))) throw new Error(`${ziel} lässt sich nicht öffnen`);
  const { stdout } = await lauf('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', klar]);
  medien[name] = { datei: `${ziel}?v=${hash(ziel)}`, bild, sekunden: Math.round(+stdout), ...(f.geheim ? { geheim: true } : {}) };
})));
writeFileSync('js/medien.js', `// Von werkzeuge/bauen.mjs erzeugt\nexport const MEDIEN = ${JSON.stringify(Object.fromEntries(Object.entries(medien).sort()), null, 2)};\n`);
rmSync('sw.js', { force: true });
const dateien = ['index.html', 'manifest.webmanifest', 'css/app.css', 'schrift/InterVariable.ttf', ...readdirSync('js').filter(d => d.endsWith('.js')).map(d => `js/${d}`), ...readdirSync('medien').filter(d => /\.(jpg|png)$/.test(d)).map(d => `medien/${d}`)].sort();
const version = createHash('sha256').update(dateien.map(d => d + hash(d)).join()).digest('hex').slice(0, 10);
writeFileSync('sw.js', readFileSync('werkzeuge/sw.vorlage.js', 'utf8').replace('__STAND__', version).replace('__DATEIEN__', JSON.stringify(['./', ...dateien])));
const mb = d => (statSync(d).size / 1e6).toFixed(1);
console.log(`Fassung ${version}, ${dateien.length} Dateien`);
for (const [n, m] of Object.entries(medien).sort()) console.log(`  ${n}: ${mb(m.datei.split('?')[0])} MB, ${m.sekunden} s${m.geheim ? ', verschlüsselt' : ''}`);
