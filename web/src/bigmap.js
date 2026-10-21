// The full map of the area: campus, the city and Eastside. Drag to move, pinch or +/- to zoom,
// tap a place to walk there, set a GPS waypoint, or get a cab.
import { PLACES } from './data.js';
import { ROADS, regionOf } from './city.js';
import { DISTRICTS, ROAD_NAMES } from './london.js';

const BOUNDS = { x0: -62, x1: 190, z0: -84, z1: 182 };
const ZONES = DISTRICTS.map(d => ({ name: d.name, x: d.x, z: d.z, colour: d.name.includes('THAMES') ? 'rgba(220,240,255,0.8)' : 'rgba(255,255,255,0.6)' }));

export class BigMap {
  constructor(opts) {
    this.o = opts; // { player, game, home(), extras(ctx, X, Z, s), onWalk(place|[x,z]), onWaypoint(target), onCab(place|[x,z]), quote(target) }
    this.el = document.getElementById('bigmap');
    this.cv = this.el.querySelector('canvas');
    this.card = this.el.querySelector('.bm-card');
    this.scale = 4; this.cx = 0; this.cz = 0;
    this.el.querySelector('.bm-x').onclick = () => this.close();
    this.el.querySelector('.bm-in').onclick = () => this.zoom(1.35);
    this.el.querySelector('.bm-out').onclick = () => this.zoom(1 / 1.35);
    this.el.querySelector('.bm-me').onclick = () => { [this.cx, this.cz] = opts.here(); this.draw(); };
    this.el.querySelector('.bm-home').onclick = () => { const h = opts.home(); this.cx = h.door[0]; this.cz = h.door[1]; this.pick(h); };
    const pts = new Map();
    let moved = 0, pinch = 0;
    this.cv.addEventListener('pointerdown', e => { this.cv.setPointerCapture(e.pointerId); pts.set(e.pointerId, { x: e.clientX, y: e.clientY }); moved = 0; if (pts.size === 2) pinch = this.pinchDist(pts); });
    this.cv.addEventListener('pointermove', e => {
      const p = pts.get(e.pointerId); if (!p) return;
      if (pts.size === 2) { p.x = e.clientX; p.y = e.clientY; const d = this.pinchDist(pts); if (pinch) this.zoom(d / pinch, false); pinch = d; moved = 99; return; }
      const dx = e.clientX - p.x, dy = e.clientY - p.y; moved += Math.abs(dx) + Math.abs(dy);
      p.x = e.clientX; p.y = e.clientY;
      this.cx -= dx / this.scale; this.cz -= dy / this.scale; this.clamp(); this.draw();
    });
    const up = e => {
      const p = pts.get(e.pointerId); pts.delete(e.pointerId); pinch = 0;
      if (p && moved < 8 && pts.size === 0) this.tap(e.clientX, e.clientY);
    };
    this.cv.addEventListener('pointerup', up); this.cv.addEventListener('pointercancel', e => pts.delete(e.pointerId));
    this.cv.addEventListener('wheel', e => { e.preventDefault(); this.zoom(e.deltaY < 0 ? 1.15 : 1 / 1.15); }, { passive: false });
    addEventListener('resize', () => { if (this.isOpen) this.resize(); });
  }
  get isOpen() { return !this.el.classList.contains('hidden'); }
  pinchDist(pts) { const [a, b] = [...pts.values()]; return Math.hypot(a.x - b.x, a.y - b.y); }
  open(focus = null) {
    this.el.classList.remove('hidden');
    this.resize();
    const p = focus || this.o.here();
    this.cx = p[0]; this.cz = p[1];
    this.scale = Math.max(this.fitScale * 1.8, Math.min(6, this.fitScale * 3));
    this.clamp();
    this.card.classList.add('hidden');
    this.draw();
    clearInterval(this.timer); this.timer = setInterval(() => this.draw(), 500);
  }
  close() { this.el.classList.add('hidden'); clearInterval(this.timer); }
  resize() {
    const r = this.cv.getBoundingClientRect(), dpr = Math.min(2, devicePixelRatio || 1);
    this.cv.width = r.width * dpr; this.cv.height = r.height * dpr; this.dpr = dpr; this.w = r.width; this.h = r.height;
    this.fitScale = Math.min(this.w / (BOUNDS.x1 - BOUNDS.x0), this.h / (BOUNDS.z1 - BOUNDS.z0));
  }
  zoom(f, redraw = true) { this.scale = Math.max(this.fitScale * 0.95, Math.min(14, this.scale * f)); this.clamp(); if (redraw) this.draw(); }
  clamp() { this.cx = Math.max(BOUNDS.x0, Math.min(BOUNDS.x1, this.cx)); this.cz = Math.max(BOUNDS.z0, Math.min(BOUNDS.z1, this.cz)); }
  X(x) { return (x - this.cx) * this.scale + this.w / 2; }
  Z(z) { return (z - this.cz) * this.scale + this.h / 2; }

  draw() {
    const g = this.cv.getContext('2d'), s = this.scale, X = x => this.X(x), Z = z => this.Z(z);
    g.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    g.fillStyle = '#4b7d3d'; g.fillRect(0, 0, this.w, this.h);
    // ground: campus grass, city pavement
    g.fillStyle = '#5f9b4c'; g.fillRect(X(-60), Z(-60), 118 * s, 120 * s);
    g.fillStyle = '#bdb7aa'; g.fillRect(X(58), Z(-57), 130 * s, 114 * s);
    g.fillStyle = '#d8d0c0';
    for (const [x, z, w, d] of [[0, 0, 6, 110], [0, 0, 110, 6], [30, 12, 44, 4], [-1, -37, 92, 4]]) g.fillRect(X(x - w / 2), Z(z - d / 2), w * s, d * s);
    g.beginPath(); g.arc(X(0), Z(0), 7 * s, 0, 7); g.fill();
    g.fillStyle = '#34373e';
    for (const [x, z, w, d] of ROADS) g.fillRect(X(x - w / 2), Z(z - d / 2), w * s, d * s);
    g.fillStyle = '#5f9b4c'; g.fillRect(X(101), Z(15), 12 * s, 14 * s); // park
    // between west London and Marble Arch: the rest of the city (Tube only)
    g.fillStyle = '#5a5f6a'; g.fillRect(X(-62), Z(60), 252 * s, 36 * s);
    g.fillStyle = '#3a3e47'; g.fillRect(X(-62), Z(96), 120 * s, 86 * s);
    g.fillStyle = '#bdb7aa'; g.fillRect(X(112), Z(96), 76 * s, 84 * s);
    g.fillStyle = '#cfc8b8'; g.fillRect(X(58), Z(94), 54 * s, 30 * s);
    g.fillStyle = '#5f9b4c'; g.fillRect(X(58), Z(125), 54 * s, 55 * s);
    g.fillStyle = '#3d6f8f'; g.fillRect(X(61), Z(171), 38 * s, 8 * s);
    g.fillStyle = '#34373e';
    for (const [x, z, w, d] of ROADS) if (z > 80) g.fillRect(X(x - w / 2), Z(z - d / 2), w * s, d * s);
    g.fillStyle = '#f1eee6'; g.fillRect(X(94), Z(104), 12 * s, 4 * s); // the arch
    g.fillStyle = '#3d6f8f'; g.fillRect(X(-160), Z(-86), 520 * s, 22 * s); // the Thames
    g.fillStyle = '#9a948a'; g.fillRect(X(-160), Z(-64), 520 * s, 1 * s);
    g.save(); g.font = `700 ${Math.max(9, s * 1.6)}px Inter, Arial`; g.fillStyle = 'rgba(255,255,255,0.75)'; g.textAlign = 'center'; g.textBaseline = 'middle';
    for (const [n, x, z, vert] of ROAD_NAMES) { g.save(); g.translate(X(x), Z(z)); if (vert) g.rotate(-Math.PI / 2); g.fillText(n, 0, 0); g.restore(); }
    g.restore();
    g.fillStyle = '#3f9a4a'; g.fillRect(X(41), Z(-53.5), 16 * s, 11 * s); // pitch
    // buildings + names
    const home = this.o.home();
    for (const p of PLACES) {
      g.fillStyle = p.colour; g.fillRect(X(p.x - p.w / 2), Z(p.z - p.d / 2), p.w * s, p.d * s);
      g.strokeStyle = 'rgba(0,0,0,0.35)'; g.lineWidth = 1; g.strokeRect(X(p.x - p.w / 2), Z(p.z - p.d / 2), p.w * s, p.d * s);
    }
    this.o.extras?.(g, X, Z, s);
    const fs = Math.max(9, Math.min(14, s * 2.4));
    g.font = `800 ${fs}px Inter, Arial, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle';
    for (const p of PLACES) {
      if (s < 3.2 && !['halls', 'lecture', 'library', 'su', 'degesh', 'bus', 'station', 'arena', 'club-afro', 'police', 'tower', 'freshmart', 'tube-ma', 'ma-store', 'ma-hotel'].includes(p.id)) continue;
      const label = (p.id === home.id ? '🏠 ' : '') + p.name;
      const tx = X(p.door[0]), ty = Z(p.z) ;
      const tw = g.measureText(label).width + 8;
      g.fillStyle = p.id === home.id ? 'rgba(255,207,61,0.95)' : 'rgba(8,12,30,0.78)'; g.fillRect(tx - tw / 2, ty - fs * 0.7, tw, fs * 1.4);
      g.fillStyle = p.id === home.id ? '#1a1300' : '#fff'; g.fillText(label, tx, ty);
    }
    for (const zn of ZONES) { g.font = `900 ${Math.max(11, s * 3)}px "Archivo Black", Inter, sans-serif`; g.fillStyle = zn.colour; g.fillText(zn.name, X(zn.x), Z(zn.z)); }
    // waypoint + you
    const wp = this.o.waypoint?.();
    if (wp) { g.strokeStyle = '#b07cff'; g.lineWidth = 3; g.setLineDash([6, 5]); const hp = this.o.here(); g.beginPath(); g.moveTo(X(hp[0]), Z(hp[1])); g.lineTo(X(wp[0]), Z(wp[1])); g.stroke(); g.setLineDash([]); g.fillStyle = '#b07cff'; g.beginPath(); g.arc(X(wp[0]), Z(wp[1]), 8, 0, 7); g.fill(); }
    const pp = this.o.here(), r = this.o.player.rotation.y;
    g.save(); g.translate(X(pp[0]), Z(pp[1])); g.rotate(-r + Math.PI);
    g.fillStyle = '#ffcf3d'; g.strokeStyle = '#000'; g.lineWidth = 2;
    g.beginPath(); g.moveTo(0, -12); g.lineTo(8, 9); g.lineTo(-8, 9); g.closePath(); g.fill(); g.stroke();
    g.restore();
  }

  tap(cx, cy) {
    const r = this.cv.getBoundingClientRect();
    const x = (cx - r.left - this.w / 2) / this.scale + this.cx, z = (cy - r.top - this.h / 2) / this.scale + this.cz;
    let best = null, bd = 9 / Math.max(1, this.scale / 4);
    for (const p of PLACES) {
      const inside = Math.abs(x - p.x) < p.w / 2 + 1 && Math.abs(z - p.z) < p.d / 2 + 1;
      const d = inside ? 0 : Math.hypot(x - p.door[0], z - p.door[1]);
      if (d < bd) { bd = d; best = p; }
    }
    this.pick(best || [x, z]);
  }

  pick(t) {
    const isPlace = !Array.isArray(t);
    const at = isPlace ? t.door : t;
    const me = this.o.here();
    const d = Math.round(Math.hypot(me[0] - at[0], me[1] - at[1]));
    const q = this.o.quote(at);
    const walkMin = Math.max(1, Math.round(d / 5.2 / 60 * 2)); // rough real minutes on foot
    const across = regionOf(me[0], me[1]) !== regionOf(at[0], at[1]);
    this.card.innerHTML = `<b>${isPlace ? esc(t.name) : 'Dropped pin'}</b><small>${isPlace ? esc(t.blurb) : 'Somewhere on the map'}</small>
      <div class="bm-meta">${across ? 'Across London: take the Tube (Central line) from any station' : `${d} m away · about ${walkMin} min on foot`}</div>
      <div class="bm-acts">${across ? '<button data-a="tube">🚇 Nearest Tube</button>' : '<button data-a="walk">🚶 Go</button><button data-a="pin">📍 GPS</button>'}${d > 40 ? `<button data-a="cab" class="gold">🚕 Cab ${q.price}</button>` : ''}</div>`;
    this.card.classList.remove('hidden');
    this.card.querySelectorAll('[data-a]').forEach(b => b.onclick = () => {
      const a = b.dataset.a;
      this.close();
      if (a === 'walk') this.o.onWalk(t);
      if (a === 'pin') this.o.onWaypoint(t);
      if (a === 'cab') this.o.onCab(t);
      if (a === 'tube') this.o.onTube?.();
    });
    this.draw();
  }
}
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
