// Tonausgabe im Browser. Startet erst nach einer Berührung, das verlangen Handys so.
import { gitarrenton, klick, tick, trommel } from './klang.js';
let ctx, summe, zerre;
const speicher = new Map();
export function audio() {
  if (!ctx) {
    ctx = new (window.AudioContext || window.webkitAudioContext)({ latencyHint: 'interactive' });
    summe = ctx.createDynamicsCompressor();
    summe.threshold.value = -8; summe.ratio.value = 6;
    summe.connect(ctx.destination);
    // Verstärker mit mehr Gain: Alle Saiten laufen zusammen durch dieselbe Verzerrung, erst dadurch klingt ein Powerchord nach Rock
    const form = ctx.createWaveShaper(), dunkel = ctx.createBiquadFilter(), leiser = ctx.createGain();
    form.curve = Float32Array.from({ length: 1025 }, (_, i) => Math.tanh((i / 512 - 1) * 4)); form.oversample = '2x';
    dunkel.type = 'lowpass'; dunkel.frequency.value = 3400; leiser.gain.value = 0.42;
    zerre = form; form.connect(dunkel).connect(leiser).connect(summe);
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}
function puffer(schluessel, rechne) {
  if (!speicher.has(schluessel)) {
    const x = rechne(ctx.sampleRate), b = ctx.createBuffer(1, x.length, ctx.sampleRate);
    b.copyToChannel(x, 0);
    speicher.set(schluessel, b);
  }
  return speicher.get(schluessel);
}
function spiele(b, wann, pegel, dauer, ziel = summe) {
  const q = ctx.createBufferSource(), g = ctx.createGain(), t = Math.max(wann, ctx.currentTime);
  q.buffer = b;
  g.gain.setValueAtTime(pegel, t);
  if (dauer && dauer < b.duration) { g.gain.setValueAtTime(pegel, t + dauer - 0.03); g.gain.linearRampToValueAtTime(0, t + dauer); }
  q.connect(g).connect(ziel);
  q.start(t);
  if (dauer) q.stop(t + dauer + 0.02);
  return { stop() { try { g.gain.cancelScheduledValues(0); g.gain.setTargetAtTime(0, ctx.currentTime, 0.02); q.stop(ctx.currentTime + 0.1); } catch { /* schon vorbei */ } } };
}
export const gitarre = (saite, bund = 0, { wann = 0, dauer, pegel = 0.5, gedaempft = false, hammer = false, verzerrt = false } = {}) => (audio(), spiele(puffer(`g${saite}-${bund}${gedaempft ? 'd' : hammer ? 'h' : ''}`, r => gitarrenton(saite, bund, gedaempft ? 0.7 : 3, r, 0, gedaempft, hammer)), wann, hammer ? 0.8 * pegel : pegel, dauer, verzerrt ? zerre : summe));
// Mehrere Saiten in einem Zug, in der Reihenfolge von toene ganz kurz nacheinander. toene: [Saite, Bund]. dauer: eine Zahl oder eine je Saite
export const akkord = (toene, { wann = 0, dauer, pegel = 0.55, ...rest } = {}) => { const t = Math.max(wann, audio().currentTime); toene.forEach(([s, b], i) => gitarre(s, b, { wann: t + i * 0.012, dauer: dauer && (dauer[i] ?? dauer) - i * 0.012, pegel: pegel / Math.sqrt(toene.length), ...rest })); };
export const klicke = (hoch, wann = 0, pegel = 0.5) => (audio(), spiele(puffer(`k${hoch}`, r => klick(hoch, r)), wann, pegel));
export const ticke = (wann = 0, pegel = 0.3) => (audio(), spiele(puffer('tick', tick), wann, pegel));
export const trommle = (art, wann = 0, pegel = 0.6) => (audio(), spiele(puffer(art, r => trommel(art, r)), wann, pegel));

// Mikrofon mit genauer Uhr. nimm(von, bis) liefert den Ausschnitt als Zahlenreihe, danach wird alles vergessen. Nichts wird gespeichert oder verschickt.
let geladen = null;
export async function mikrofon() {
  const c = audio();
  if (!navigator.mediaDevices?.getUserMedia || !c.audioWorklet) throw new Error('kein Mikrofon');
  const strom = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } });
  let auftrag = null;
  const zu = () => { strom.getTracks().forEach(t => t.stop()); auftrag?.fertig(null); };
  try { await (geladen ??= c.audioWorklet.addModule(new URL('./lauscher.js', import.meta.url))); } catch (e) { geladen = null; zu(); throw e; }
  const q = c.createMediaStreamSource(strom), k = new AudioWorkletNode(c, 'lauscher'), stumm = c.createGain();
  stumm.gain.value = 0; q.connect(k).connect(stumm).connect(c.destination);
  k.port.onmessage = ({ data: { t, x } }) => {
    if (!auftrag) return;
    const { von, bis, ziel, fertig } = auftrag, ab = Math.round((t - von) * c.sampleRate);
    for (let i = Math.max(0, -ab); i < x.length && ab + i < ziel.length; i++) ziel[ab + i] = x[i];
    if (t + x.length / c.sampleRate >= bis) fertig(ziel);
  };
  return {
    nimm: (von, bis) => new Promise(gib => {
      const uhr = setTimeout(() => auftrag?.fertig(null), (bis - c.currentTime + 2) * 1000);
      auftrag = { von, bis, ziel: new Float32Array(Math.round((bis - von) * c.sampleRate)), fertig: x => { clearTimeout(uhr); auftrag = null; gib(x); } };
    }),
    ende() { k.port.onmessage = null; q.disconnect(); k.disconnect(); zu(); },
  };
}

// Genauer Taktgeber: plant Schläge etwas im Voraus auf der Uhr der Tonausgabe, unabhängig davon, wie beschäftigt das Handy ist.
export class Taktgeber {
  constructor({ tempo, beiSchlag, beiBild }) { Object.assign(this, { tempo, beiSchlag, beiBild, laeuft: false }); }
  start() {
    const c = audio();
    this.laeuft = true; this.n = 0; this.naechster = c.currentTime + 0.15; this.liste = [];
    this.uhr = setInterval(() => this.plane(), 25);
    this.plane();
    const bild = () => { if (!this.laeuft) return; this.zeige(); this.raf = requestAnimationFrame(bild); };
    bild();
    navigator.wakeLock?.request('screen').then(w => { if (this.laeuft) this.wach = w; else w.release(); }).catch(() => {});
  }
  plane() {
    while (this.laeuft && this.naechster < ctx.currentTime + 0.14) {
      const dauer = 60 / this.tempo;
      this.liste.push({ n: this.n, t: this.naechster, dauer });
      this.beiSchlag(this.n, this.naechster, dauer);
      this.n++; this.naechster += dauer;
    }
  }
  zeige() {
    const t = ctx.currentTime - (ctx.outputLatency || 0);
    while (this.liste.length > 1 && this.liste[1].t <= t) this.liste.shift();
    const s = this.liste[0];
    if (s && s.t <= t) this.beiBild?.(s.n, Math.min(1, (t - s.t) / s.dauer));
  }
  stop() {
    this.laeuft = false;
    clearInterval(this.uhr); cancelAnimationFrame(this.raf);
    this.wach?.release().catch(() => {}); this.wach = null;
  }
}
