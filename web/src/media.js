// Photos ("snaps") and voice notes for the phone.
// Snaps are small JPEGs kept in this browser (the last few) and referenced by id from messages
// and Campusgram posts. Voice notes are real microphone recordings (kept for this session only)
// or, for the people in your phone, a synthesised "voice".
const SNAP_KEY = 'freshers_snaps';
const KEEP = 14;

let store = null;
function load() {
  if (store) return store;
  try { store = JSON.parse(localStorage.getItem(SNAP_KEY)) || {}; } catch { store = {}; }
  return store;
}
const mem = new Map(); // snaps received from other players (not saved)

export const Snaps = {
  get(id) { return mem.get(id) || load()[id] || null; },
  add(dataUrl, persist = true) {
    const id = 's' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
    if (!persist) { mem.set(id, dataUrl); return id; }
    const s = load();
    s[id] = dataUrl;
    const ids = Object.keys(s);
    while (ids.length > KEEP) delete s[ids.shift()];
    try { localStorage.setItem(SNAP_KEY, JSON.stringify(s)); } catch { mem.set(id, dataUrl); }
    return id;
  },
  list() { return Object.keys(load()).reverse(); },
};

// ---------- filters, stickers, caption ----------
export const FILTERS = [
  { id: 'none', name: 'Normal' },
  { id: 'warm', name: 'Golden' },
  { id: 'bw', name: 'B&W' },
  { id: 'neon', name: 'Neon' },
  { id: 'cool', name: 'Ice' },
];
export const STICKERS = ['', '🔥', '🎓', '💯', '😎', '❤️', 'DEGESH', 'UWL'];

export function applyFilter(ctx, w, h, filter) {
  if (filter === 'none') return;
  const img = ctx.getImageData(0, 0, w, h), d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    let r = d[i], g = d[i + 1], b = d[i + 2];
    if (filter === 'bw') { const y = r * 0.3 + g * 0.59 + b * 0.11; r = g = b = Math.min(255, (y - 128) * 1.25 + 128); }
    else if (filter === 'warm') { r = r * 1.12 + 12; g = g * 1.02 + 4; b = b * 0.85; }
    else if (filter === 'cool') { r = r * 0.88; g = g * 1.0 + 4; b = b * 1.15 + 14; }
    else if (filter === 'neon') { const y = (r + g + b) / 3; r = (r - y) * 1.9 + y + 10; g = (g - y) * 1.9 + y - 8; b = (b - y) * 1.9 + y + 26; }
    d[i] = r; d[i + 1] = g; d[i + 2] = b;
  }
  ctx.putImageData(img, 0, 0);
}

export function decorate(ctx, w, h, { sticker, caption, place }) {
  // little vignette so every snap looks like a phone photo
  const gr = ctx.createRadialGradient(w / 2, h / 2, h * 0.35, w / 2, h / 2, h * 0.75);
  gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,0.35)');
  ctx.fillStyle = gr; ctx.fillRect(0, 0, w, h);
  if (sticker) {
    ctx.save();
    ctx.translate(w * 0.78, h * 0.16); ctx.rotate(-0.18);
    if (sticker === 'DEGESH' || sticker === 'UWL') {
      ctx.font = `900 ${Math.round(w * 0.075)}px Inter, Arial, sans-serif`;
      const tw = ctx.measureText(sticker).width + w * 0.06;
      ctx.fillStyle = sticker === 'DEGESH' ? '#1f3cff' : '#7a1fa2';
      ctx.fillRect(-tw / 2, -w * 0.06, tw, w * 0.11);
      ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(sticker, 0, -w * 0.005);
    } else {
      ctx.font = `${Math.round(w * 0.16)}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(sticker, 0, 0);
    }
    ctx.restore();
  }
  if (place) {
    ctx.font = `700 ${Math.round(w * 0.04)}px Inter, Arial, sans-serif`;
    ctx.textAlign = 'left'; ctx.textBaseline = 'top';
    ctx.fillStyle = 'rgba(0,0,0,0.45)';
    const tw = ctx.measureText('📍 ' + place).width;
    const y = h * 0.93 - w * 0.07;
    ctx.fillRect(w * 0.04, y, tw + w * 0.04, w * 0.07);
    ctx.fillStyle = '#fff'; ctx.fillText('📍 ' + place, w * 0.06, y + w * 0.012);
  }
  if (caption) {
    ctx.font = `700 ${Math.round(w * 0.05)}px Inter, Arial, sans-serif`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = 'rgba(0,0,0,0.55)';
    ctx.fillRect(0, h * 0.68, w, w * 0.11);
    ctx.fillStyle = '#fff';
    ctx.fillText(caption.slice(0, 40), w / 2, h * 0.68 + w * 0.055);
  }
}

// ---------- voice notes ----------
const voices = new Map(); // id -> object URL (this session)
export const VoiceNotes = {
  url(id) { return voices.get(id) || null; },
  add(url) { const id = 'v' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5); voices.set(id, url); return id; },
};

export const canRecord = () => !!(navigator.mediaDevices?.getUserMedia && window.MediaRecorder);

/** Start recording from the microphone. Resolves to a controller { stop(), cancel(), done: Promise<{url, b64, mime, dur}|null> }. */
export async function startRecording(maxSecs = 8) {
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  const types = ['audio/webm;codecs=opus', 'audio/mp4', 'audio/webm', 'audio/ogg'];
  const mime = types.find(t => MediaRecorder.isTypeSupported?.(t)) || '';
  const rec = new MediaRecorder(stream, { ...(mime ? { mimeType: mime } : {}), audioBitsPerSecond: 24000 });
  const chunks = [];
  const t0 = performance.now();
  let cancelled = false;
  rec.ondataavailable = e => e.data.size && chunks.push(e.data);
  const done = new Promise(resolve => {
    rec.onstop = async () => {
      stream.getTracks().forEach(t => t.stop());
      if (cancelled || !chunks.length) return resolve(null);
      const blob = new Blob(chunks, { type: rec.mimeType || mime || 'audio/webm' });
      const dur = Math.max(1, Math.round((performance.now() - t0) / 1000));
      const b64 = await new Promise(r => { const fr = new FileReader(); fr.onload = () => r(fr.result); fr.readAsDataURL(blob); });
      resolve({ url: URL.createObjectURL(blob), b64, mime: blob.type, dur });
    };
  });
  rec.start();
  const timer = setTimeout(() => rec.state === 'recording' && rec.stop(), maxSecs * 1000);
  return {
    t0,
    stop() { clearTimeout(timer); if (rec.state === 'recording') rec.stop(); },
    cancel() { cancelled = true; clearTimeout(timer); if (rec.state === 'recording') rec.stop(); },
    done,
  };
}

let playing = null;
export function playUrl(url) {
  stopPlaying();
  const a = new Audio(url);
  playing = a;
  a.play().catch(() => {});
  return new Promise(r => { a.onended = r; a.onerror = r; });
}
export function stopPlaying() { if (playing?.pause) playing.pause(); if (playing?.stop) playing.stop(); playing = null; }

/** A synthesised "voice" for the people in your phone: syllables with a pitch that depends on who's talking. */
export function babble(ctx, seed, secs) {
  if (!ctx) return Promise.resolve();
  stopPlaying();
  let h = 0;
  for (const c of String(seed)) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  const base = 140 + (h % 140); // 140-280 Hz
  const out = ctx.createGain(); out.gain.value = 0.22; out.connect(ctx.destination);
  const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 1100; bp.Q.value = 0.9; bp.connect(out);
  let t = ctx.currentTime + 0.05;
  const end = t + secs;
  const nodes = [];
  while (t < end) {
    const words = 2 + Math.floor(Math.random() * 4);
    for (let w = 0; w < words && t < end; w++) {
      const syl = 0.07 + Math.random() * 0.1;
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = 'sawtooth';
      const f = base * (0.85 + Math.random() * 0.4);
      o.frequency.setValueAtTime(f, t);
      o.frequency.linearRampToValueAtTime(f * (0.9 + Math.random() * 0.25), t + syl);
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(1, t + 0.015); g.gain.linearRampToValueAtTime(0, t + syl);
      o.connect(g).connect(bp);
      o.start(t); o.stop(t + syl + 0.02);
      nodes.push(o);
      t += syl + 0.02;
    }
    t += 0.12 + Math.random() * 0.22;
  }
  playing = { stop: () => { nodes.forEach(n => { try { n.stop(); } catch { /* done */ } }); out.disconnect(); } };
  return new Promise(r => setTimeout(r, secs * 1000 + 100));
}
