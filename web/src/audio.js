// Tiny synthesised sound effects (no audio files). Browsers only allow sound after a tap/click.
let ctx = null;
let muted = false;
try { muted = localStorage.getItem('freshers_muted') === '1'; } catch { /* ignore */ }

export const isMuted = () => muted;
export function toggleMute() {
  muted = !muted;
  try { localStorage.setItem('freshers_muted', muted ? '1' : '0'); } catch { /* ignore */ }
  if (typeof setScene === 'function') setScene(want.genre, want.vol);
  if (muted) Object.keys(loops).forEach(k => loop(k, false));
}

export function unlockAudio() {
  if (!ctx) { try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch { return; } }
  if (ctx.state === 'suspended') ctx.resume();
}

function tone(freqs, { len = 0.09, type = 'sine', vol = 0.12, gap = 0 } = {}) {
  if (muted || !ctx) return;
  let t = ctx.currentTime;
  for (const f of freqs) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type;
    if (Array.isArray(f)) { o.frequency.setValueAtTime(f[0], t); o.frequency.linearRampToValueAtTime(f[1], t + len); } else o.frequency.value = f;
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t + len);
    o.connect(g).connect(ctx.destination);
    o.start(t); o.stop(t + len + 0.02);
    t += len + gap;
  }
}

function noise(len = 0.05, vol = 0.05) {
  if (muted || !ctx) return;
  const n = Math.floor(ctx.sampleRate * len);
  const buf = ctx.createBuffer(1, n, ctx.sampleRate);
  const d = buf.getChannelData(0);
  let lp = 0;
  for (let i = 0; i < n; i++) { lp += ((Math.random() * 2 - 1) - lp) * 0.2; d[i] = lp * (1 - i / n); }
  const s = ctx.createBufferSource(), g = ctx.createGain();
  g.gain.value = vol;
  s.buffer = buf;
  s.connect(g).connect(ctx.destination);
  s.start();
}

function noiseBuf(len, colour = 0.2) {
  const n = Math.floor(ctx.sampleRate * len), buf = ctx.createBuffer(1, n, ctx.sampleRate), d = buf.getChannelData(0);
  let lp = 0;
  for (let i = 0; i < n; i++) { lp += ((Math.random() * 2 - 1) - lp) * colour; d[i] = lp; }
  return buf;
}
/** A filtered noise burst (footsteps, door hiss). */
function burst({ len = 0.06, vol = 0.08, freq = 900, q = 0.8, type = 'bandpass', decay = true }) {
  if (muted || !ctx) return;
  const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain(), t = ctx.currentTime;
  s.buffer = noiseBuf(len, 0.9); f.type = type; f.frequency.value = freq; f.Q.value = q;
  g.gain.setValueAtTime(vol, t); if (decay) g.gain.exponentialRampToValueAtTime(0.0001, t + len);
  s.connect(f).connect(g).connect(ctx.destination); s.start(t);
}
let stepAlt = 0;

// ---------- loops: bus engine, Tube rumble, street ambience ----------
const loops = {};
/** Start/stop/fade a named background loop. kind: 'bus' | 'tube' | 'street' | 'crowd'. */
export function loop(name, on, vol = 0.1) {
  if (!ctx) return;
  let L = loops[name];
  if (on && !muted) {
    if (!L) {
      const out = ctx.createGain(); out.gain.value = 0; out.connect(ctx.destination);
      const src = ctx.createBufferSource(); src.buffer = noiseBuf(3, name === 'street' ? 0.04 : 0.08); src.loop = true;
      const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = { bus: 260, tube: 420, street: 700, crowd: 1400 }[name] || 500;
      src.connect(f).connect(out); src.start();
      const extra = [];
      if (name === 'bus' || name === 'tube') { // engine / motor drone
        const o = ctx.createOscillator(), og = ctx.createGain(); o.type = 'sawtooth'; o.frequency.value = name === 'bus' ? 48 : 92; og.gain.value = 0.25;
        const of = ctx.createBiquadFilter(); of.type = 'lowpass'; of.frequency.value = 180; o.connect(of).connect(og).connect(out); o.start(); extra.push(o);
        const lfo = ctx.createOscillator(), lg = ctx.createGain(); lfo.frequency.value = name === 'tube' ? 1.6 : 0.4; lg.gain.value = name === 'tube' ? 40 : 6; lfo.connect(lg).connect(f.frequency); lfo.start(); extra.push(lfo);
      }
      if (name === 'crowd') { const lfo = ctx.createOscillator(), lg = ctx.createGain(); lfo.frequency.value = 0.3; lg.gain.value = 500; lfo.connect(lg).connect(f.frequency); lfo.start(); extra.push(lfo); }
      L = loops[name] = { out, src, extra, f };
    }
    L.out.gain.setTargetAtTime(vol, ctx.currentTime, 0.4);
  } else if (L) {
    L.out.gain.setTargetAtTime(0, ctx.currentTime, 0.3);
    const dead = L; delete loops[name];
    setTimeout(() => { try { dead.src.stop(); dead.extra.forEach(o => o.stop()); dead.out.disconnect(); } catch { /* gone */ } }, 1500);
  }
}
/** Change a loop's pitch/brightness (e.g. bus speeding up). */
export function loopTone(name, k) { const L = loops[name]; if (L && ctx) { L.f.frequency.setTargetAtTime((name === 'bus' ? 200 : 300) + k * 500, ctx.currentTime, 0.3); L.extra[0]?.frequency.setTargetAtTime((name === 'bus' ? 40 : 70) + k * 60, ctx.currentTime, 0.3); } }

/** TfL-style announcement: chime, then a spoken line (uses the browser's voice if it has one). */
export function announce(text, { chime = true } = {}) {
  if (muted) return;
  if (chime) tone([784, 659, 523], { len: 0.22, type: 'sine', vol: 0.07, gap: 0.03 });
  try {
    const sp = window.speechSynthesis; if (!sp) return;
    const u = new SpeechSynthesisUtterance(text);
    const v = sp.getVoices().find(x => /en-GB/i.test(x.lang)) || sp.getVoices().find(x => /^en/i.test(x.lang));
    if (v) u.voice = v; u.lang = 'en-GB'; u.rate = 0.95; u.pitch = 1; u.volume = 0.8;
    setTimeout(() => { sp.cancel(); sp.speak(u); }, chime ? 750 : 0);
  } catch { /* no speech */ }
}

export const sfx = {
  tap: () => tone([[700, 900]], { len: 0.05, vol: 0.05 }),
  action: () => tone([[880, 1320]], { len: 0.09 }),
  moneyIn: () => tone([988, 1319], { len: 0.07, type: 'square', vol: 0.05 }),
  moneyOut: () => tone([[520, 330]], { len: 0.14, type: 'triangle', vol: 0.1 }),
  notify: () => tone([660], { len: 0.06, vol: 0.06 }),
  bad: () => tone([[300, 200]], { len: 0.16, type: 'sawtooth', vol: 0.04 }),
  mission: () => tone([523, 659, 784, 1047], { len: 0.11, type: 'square', vol: 0.05 }),
  step: (indoor = false) => { stepAlt ^= 1; burst({ len: indoor ? 0.05 : 0.07, vol: indoor ? 0.09 : 0.07, freq: (indoor ? 1800 : 700) + stepAlt * 160 + Math.random() * 120, q: indoor ? 1.6 : 0.7 }); },
  doors: () => { burst({ len: 0.7, vol: 0.06, freq: 3000, q: 0.4, type: 'highpass' }); tone([[180, 120]], { len: 0.35, type: 'triangle', vol: 0.05 }); },
  doorBeeps: () => tone([1250, 1250, 1250], { len: 0.12, type: 'square', vol: 0.035, gap: 0.12 }),
  busBell: () => tone([1480, 1175], { len: 0.35, type: 'sine', vol: 0.09, gap: 0.02 }),
  cutlery: () => { tone([3200], { len: 0.04, type: 'triangle', vol: 0.03 }); setTimeout(() => tone([2700], { len: 0.04, type: 'triangle', vol: 0.03 }), 90); },
  shutter: () => { noise(0.08, 0.12); tone([[2400, 1800]], { len: 0.03, type: 'square', vol: 0.03 }); },
  send: () => tone([[500, 1400]], { len: 0.12, vol: 0.06 }),
  siren: () => tone([[650, 950], [950, 650]], { len: 0.3, type: 'triangle', vol: 0.05 }),
  gift: () => tone([1319, 1568, 2093], { len: 0.06, type: 'square', vol: 0.03 }),
};

// ---------- music: background, clubs and car radio (see music.js) ----------
import { Music } from './music.js';
export const music = new Music(() => ctx);
let musicOn = true;
try { musicOn = localStorage.getItem('freshers_music') !== '0'; } catch { /* ignore */ }
export const isMusicOn = () => musicOn;
let want = { genre: 'lofi', vol: 0.32 };
/** What should be playing right now (club > radio > background). */
export function setScene(genre, vol = 0.5) {
  want = { genre, vol };
  if (!ctx) return;
  if (!genre || muted || (!musicOn && genre === 'lofi')) music.stop();
  else music.play(genre, vol);
}
export function startMusic() { setScene(want.genre, want.vol); }
export function toggleMusic() {
  musicOn = !musicOn;
  try { localStorage.setItem('freshers_music', musicOn ? '1' : '0'); } catch { /* ignore */ }
  setScene(want.genre, want.vol);
}
export function getCtx() { return ctx; }
