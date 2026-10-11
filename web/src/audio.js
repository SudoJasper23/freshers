// Tiny synthesised sound effects (no audio files). Browsers only allow sound after a tap/click.
let ctx = null;
let muted = false;
try { muted = localStorage.getItem('freshers_muted') === '1'; } catch { /* ignore */ }

export const isMuted = () => muted;
export function toggleMute() {
  muted = !muted;
  try { localStorage.setItem('freshers_muted', muted ? '1' : '0'); } catch { /* ignore */ }
  if (typeof setScene === 'function') setScene(want.genre, want.vol);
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

export const sfx = {
  tap: () => tone([[700, 900]], { len: 0.05, vol: 0.05 }),
  action: () => tone([[880, 1320]], { len: 0.09 }),
  moneyIn: () => tone([988, 1319], { len: 0.07, type: 'square', vol: 0.05 }),
  moneyOut: () => tone([[520, 330]], { len: 0.14, type: 'triangle', vol: 0.1 }),
  notify: () => tone([660], { len: 0.06, vol: 0.06 }),
  bad: () => tone([[300, 200]], { len: 0.16, type: 'sawtooth', vol: 0.04 }),
  mission: () => tone([523, 659, 784, 1047], { len: 0.11, type: 'square', vol: 0.05 }),
  step: () => noise(0.045, 0.06),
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
