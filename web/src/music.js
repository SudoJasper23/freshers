// A tiny step-sequencer that plays generated music in different styles (no audio files):
// Afrobeats/Amapiano, Grime, Dancehall, Bhangra, House and Lo-fi. Used for the background,
// the clubs and the car radio.
export const GENRES = {
  lofi: { name: 'Lo-fi Study', bpm: 80 },
  afro: { name: 'Afrobeats & Amapiano', bpm: 112 },
  grime: { name: 'Grime & UK Rap', bpm: 140 },
  dancehall: { name: 'Dancehall & Soca', bpm: 96 },
  bhangra: { name: 'Bhangra', bpm: 100 },
  house: { name: 'House & Techno', bpm: 124 },
};

const N = n => 440 * Math.pow(2, (n - 69) / 12); // midi -> Hz
const PROG = {
  lofi: [[60, 64, 67, 71], [57, 60, 64, 67], [53, 57, 60, 64], [55, 59, 62, 65]],
  afro: [[63, 67, 70, 74], [65, 68, 72, 75], [67, 70, 74, 77], [65, 68, 72, 75]],
  grime: [[57, 60, 64], [57, 60, 64], [53, 57, 60], [55, 58, 62]],
  dancehall: [[57, 60, 64], [62, 65, 69], [64, 68, 71], [57, 60, 64]],
  bhangra: [[62, 66, 69], [62, 66, 69], [60, 64, 67], [62, 66, 69]],
  house: [[57, 60, 64, 67], [53, 57, 60, 64], [60, 64, 67, 71], [55, 59, 62, 65]],
};

export class Music {
  constructor(getCtx) {
    this.getCtx = getCtx;
    this.genre = null;
    this.vol = 0.5;
    this.step = 0;
    this.bar = 0;
    this.timer = null;
  }

  play(genre, vol = 0.5) {
    const ctx = this.getCtx();
    if (!ctx) return;
    if (this.genre === genre) { this.setVolume(vol); return; }
    this.stop();
    this.genre = genre;
    this.out = ctx.createGain();
    this.out.gain.value = 0;
    this.out.gain.linearRampToValueAtTime(vol, ctx.currentTime + 0.6);
    this.out.connect(ctx.destination);
    this.vol = vol;
    this.next = ctx.currentTime + 0.1;
    this.step = 0; this.bar = 0;
    this.noise = this.noise || makeNoise(ctx);
    this.timer = setInterval(() => this.schedule(), 25);
  }

  setVolume(v) {
    const ctx = this.getCtx();
    if (this.out && ctx) this.out.gain.linearRampToValueAtTime(v, ctx.currentTime + 0.4);
    this.vol = v;
  }

  stop() {
    clearInterval(this.timer); this.timer = null;
    const ctx = this.getCtx();
    if (this.out && ctx) {
      const o = this.out;
      o.gain.cancelScheduledValues(ctx.currentTime);
      o.gain.setValueAtTime(o.gain.value, ctx.currentTime);
      o.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.4);
      setTimeout(() => o.disconnect(), 600);
    }
    this.out = null; this.genre = null;
  }

  schedule() {
    const ctx = this.getCtx();
    if (!ctx || !this.out) return;
    const g = GENRES[this.genre], dur = 60 / g.bpm / 4;
    while (this.next < ctx.currentTime + 0.12) {
      this.playStep(this.genre, this.step, this.bar, this.next, dur);
      this.next += dur;
      this.step = (this.step + 1) % 16;
      if (this.step === 0) this.bar++;
    }
  }

  // ---------- instruments ----------
  env(t, a, d, peak, node) {
    const ctx = this.getCtx(), gn = ctx.createGain();
    gn.gain.setValueAtTime(0, t);
    gn.gain.linearRampToValueAtTime(peak, t + a);
    gn.gain.exponentialRampToValueAtTime(0.0001, t + a + d);
    node.connect(gn).connect(this.out);
    return gn;
  }
  osc(t, type, f, a, d, peak, f2 = null) {
    const ctx = this.getCtx(), o = ctx.createOscillator();
    o.type = type; o.frequency.setValueAtTime(f, t);
    if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + a + d);
    this.env(t, a, d, peak, o);
    o.start(t); o.stop(t + a + d + 0.05);
  }
  hiss(t, d, peak, type = 'highpass', freq = 7000, q = 0.7) {
    const ctx = this.getCtx(), s = ctx.createBufferSource(), f = ctx.createBiquadFilter();
    s.buffer = this.noise; f.type = type; f.frequency.value = freq; f.Q.value = q;
    s.connect(f);
    this.env(t, 0.002, d, peak, f);
    s.start(t, Math.random() * 0.5); s.stop(t + d + 0.05);
  }
  kick(t, p = 0.9) { this.osc(t, 'sine', 150, 0.002, 0.22, p, 42); }
  snare(t, p = 0.35) { this.hiss(t, 0.16, p, 'bandpass', 1900, 0.8); this.osc(t, 'triangle', 190, 0.001, 0.08, p * 0.6, 120); }
  clap(t, p = 0.3) { for (let i = 0; i < 3; i++) this.hiss(t + i * 0.012, 0.09, p, 'bandpass', 1500, 1.2); }
  hat(t, open = false, p = 0.08) { this.hiss(t, open ? 0.18 : 0.035, p); }
  shaker(t, p = 0.04) { this.hiss(t, 0.05, p, 'bandpass', 6000, 1.5); }
  logdrum(t, note, p = 0.35) { this.osc(t, 'sine', N(note) * 1.6, 0.003, 0.3, p, N(note)); this.osc(t, 'square', N(note), 0.003, 0.08, p * 0.2); }
  sub(t, note, len, p = 0.4, glide = null) { this.osc(t, 'sine', N(note), 0.01, len, p, glide ? N(glide) : null); }
  pad(t, notes, len, p = 0.05, type = 'triangle') { notes.forEach(n => this.osc(t, type, N(n), 0.05, len, p)); }
  stab(t, notes, p = 0.05) { notes.forEach(n => this.osc(t, 'sawtooth', N(n), 0.003, 0.14, p)); }
  pluck(t, note, p = 0.06, type = 'square') { this.osc(t, type, N(note), 0.002, 0.18, p); }
  dhol(t, high, p = 0.5) { if (high) { this.osc(t, 'triangle', 330, 0.001, 0.09, p * 0.6, 260); this.hiss(t, 0.05, p * 0.2, 'bandpass', 3000); } else this.osc(t, 'sine', 95, 0.002, 0.3, p, 60); }

  playStep(genre, s, bar, t, dur) {
    const chord = PROG[genre][bar % 4];
    const r = Math.random;
    switch (genre) {
      case 'lofi': {
        if (s === 0 || s === 10) this.kick(t, 0.55);
        if (s === 8) this.snare(t, 0.18);
        if (s % 2 === 0) this.hat(t, false, 0.035);
        if (s === 0) this.pad(t, chord.map(n => n - 12), dur * 15, 0.045);
        if (s % 4 === 2 && r() < 0.5) this.pluck(t, chord[Math.floor(r() * chord.length)] + 12, 0.03, 'sine');
        break;
      }
      case 'afro': {
        if (s === 0 || s === 8) this.kick(t, 0.8);
        if ([3, 6, 10, 14].includes(s)) this.logdrum(t, [39, 39, 42, 37][[3, 6, 10, 14].indexOf(s)], 0.3);
        this.shaker(t, s % 2 ? 0.025 : 0.04);
        if (s === 4 || s === 12) this.clap(t, 0.22);
        if (s === 0) this.pad(t, chord, dur * 14, 0.035);
        if ([2, 7, 11].includes(s) && r() < 0.6) this.pluck(t, chord[Math.floor(r() * chord.length)] + 12, 0.035, 'triangle');
        break;
      }
      case 'grime': {
        if (s === 0 || s === 10) this.kick(t, 0.85);
        if (s === 8) this.snare(t, 0.4);
        if (s % 2 === 0 || (s >= 13 && r() < 0.7)) this.hat(t, false, 0.06);
        if (s === 0) this.sub(t, chord[0] - 24, dur * 6, 0.45);
        if (s === 7) this.sub(t, chord[0] - 24, dur * 3, 0.4, chord[0] - 26);
        if (s === 10) this.sub(t, chord[0] - 21, dur * 5, 0.4);
        if (s === 0 && bar % 2 === 0) this.stab(t, chord.map(n => n + 12), 0.03);
        if ([4, 12].includes(s) && r() < 0.3) this.pluck(t, chord[2] + 12, 0.03);
        break;
      }
      case 'dancehall': {
        if (s === 0 || s === 8) this.kick(t, 0.8);
        if ([3, 6, 11, 14].includes(s)) this.snare(t, 0.28);
        if (s % 2 === 0) this.hat(t, false, 0.05);
        if ([0, 6, 8, 14].includes(s)) this.sub(t, chord[0] - 24, dur * 2, 0.4);
        if ([2, 6, 10, 14].includes(s)) this.stab(t, chord, 0.025);
        break;
      }
      case 'bhangra': {
        if ([0, 6, 8].includes(s)) this.dhol(t, false, 0.55);
        if ([3, 4, 10, 12, 14].includes(s)) this.dhol(t, true, 0.5);
        if (s % 2 === 0) this.hat(t, false, 0.03);
        if (s === 0) this.pad(t, [chord[0] - 12, chord[0] - 5], dur * 15, 0.04, 'sawtooth');
        if (bar % 2 === 1 && s % 2 === 0) { const scale = [0, 2, 4, 7, 9, 12]; this.pluck(t, chord[0] + 12 + scale[Math.floor(r() * scale.length)], 0.03, 'sawtooth'); }
        break;
      }
      case 'house': {
        if (s % 4 === 0) this.kick(t, 0.85);
        if (s % 4 === 2) this.hat(t, true, 0.06);
        if (s === 4 || s === 12) this.clap(t, 0.2);
        if (s % 4 === 2) this.sub(t, chord[0] - 24, dur * 1.5, 0.35);
        if ((s === 3 || s === 11) && r() < 0.6) this.stab(t, chord, 0.03);
        break;
      }
    }
  }
}

function makeNoise(ctx) {
  const b = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate), d = b.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  return b;
}
