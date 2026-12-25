// Läuft im Tonteil des Browsers und reicht das Mikrofon in kleinen Stücken weiter, jedes mit seiner genauen Zeit.
registerProcessor('lauscher', class extends AudioWorkletProcessor {
  constructor() { super(); this.neu(); }
  neu() { this.x = new Float32Array(2048); this.n = 0; }
  process([ein]) {
    const q = ein[0];
    if (!q) return true;
    if (!this.n) this.t = currentTime;
    this.x.set(q, this.n); this.n += q.length;
    if (this.n >= this.x.length) { this.port.postMessage({ t: this.t, x: this.x }, [this.x.buffer]); this.neu(); }
    return true;
  }
});
