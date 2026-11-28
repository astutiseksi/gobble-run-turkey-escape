// All sound is synthesised WebAudio: no audio files, nothing to load.
// A lazy AudioContext (created on the first user gesture, as browsers
// require) plus a handful of little envelopes and sweeps.

export class SoundBank {
  constructor() {
    this.ctx = null;
    this.muted = false;
  }

  unlock() {
    if (!this.ctx) {
      const Ctor = window.AudioContext || window.webkitAudioContext;
      if (Ctor) this.ctx = new Ctor();
    }
    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
  }

  tone(freqFrom, freqTo, seconds, type, volume, delay = 0) {
    if (!this.ctx || this.muted) return;
    const t0 = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freqFrom, t0);
    osc.frequency.exponentialRampToValueAtTime(Math.max(30, freqTo), t0 + seconds);
    gain.gain.setValueAtTime(volume, t0);
    gain.gain.exponentialRampToValueAtTime(0.001, t0 + seconds);
    osc.connect(gain).connect(this.ctx.destination);
    osc.start(t0);
    osc.stop(t0 + seconds + 0.02);
  }

  noise(seconds, volume, delay = 0) {
    if (!this.ctx || this.muted) return;
    const t0 = this.ctx.currentTime + delay;
    const length = Math.max(1, Math.floor(this.ctx.sampleRate * seconds));
    const buffer = this.ctx.createBuffer(1, length, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / length);
    const src = this.ctx.createBufferSource();
    src.buffer = buffer;
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(volume, t0);
    gain.gain.exponentialRampToValueAtTime(0.001, t0 + seconds);
    src.connect(gain).connect(this.ctx.destination);
    src.start(t0);
  }

  jump() {
    this.tone(320, 660, 0.14, 'square', 0.05);
  }

  gobble() {
    // A wobbly little warble: three fast descending chirps.
    for (let i = 0; i < 3; i++) this.tone(880 - i * 90, 420, 0.07, 'sawtooth', 0.045, i * 0.075);
  }

  corn() {
    this.tone(920, 920, 0.06, 'sine', 0.07);
    this.tone(1380, 1380, 0.09, 'sine', 0.06, 0.055);
  }

  stumble() {
    this.noise(0.16, 0.12);
    this.tone(210, 70, 0.22, 'triangle', 0.12);
  }

  squawk() {
    this.tone(1200, 300, 0.18, 'sawtooth', 0.07);
  }

  win() {
    const notes = [523, 659, 784, 1047];
    notes.forEach((freq, i) => this.tone(freq, freq, 0.16, 'triangle', 0.08, i * 0.11));
    this.gobble();
  }

  lose() {
    const notes = [392, 330, 262, 196];
    notes.forEach((freq, i) => this.tone(freq, freq * 0.94, 0.2, 'triangle', 0.08, i * 0.14));
  }
}
