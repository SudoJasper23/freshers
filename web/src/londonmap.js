// The London street map: a flat, Google-Maps-style map of the game's London, drawn on a canvas.
// Named roads (A-roads in yellow), parks, the Thames, the campus, building footprints, the Central line
// with its stations, the 207 bus route, area names and landmarks. Marble Arch and Hyde Park are drawn
// east of White City, where they really are, and the Central line joins them up.
import { PLACES } from './data.js';
import { ROADS, CITY, MA } from './city.js';
import { ROUTE } from './transit.js';

/** Game world -> map coordinates (the Marble Arch area is moved east of White City). */
export const toMap = (x, z) => (z > 80 ? [x + 215, z - 120] : [x, z]);
export const fromMap = (x, z) => (x > 255 && z > -40 && z < 70 ? [x - 215, z + 120] : [x, z]);
const inWalkable = (x, z) => (x > -60 && x < 56 && z > -60 && z < 60) || (x > CITY.x0 - 4 && x < CITY.x1 + 4 && z > -50 && z < 50) || (x > MA.x0 && x < MA.x1 && z > MA.z0 && z < MA.z1);

// Road names (London names for the game's streets).
const ROAD_NAMES = [
  'Uxbridge Road', 'Goldhawk Road', 'Westway', 'Askew Road', "Shepherd's Bush Road", 'Holland Road', 'Wood Lane', 'Ariel Way',
  null, 'Park Lane', 'Duke Street', 'New Bond Street', 'George Street', 'Brook Street',
];
const CAMPUS_ROADS = [ // [x1, z1, x2, z2, name, major]
  [-60, 0, 58, 0, "St Mary's Road", true], [0, -60, 0, 60, 'Ealing Green', false], [-48, -37, 46, -37, 'Warwick Road', false], [44, 12, 8, 12, 'The Grove', false],
];
const STATIONS = [ // map coords; real ones are game places, the rest are on the way
  { name: 'Ealing Broadway', at: [-50, -7.5], place: 'station' },
  { name: "Shepherd's Bush", at: [99, 5.9], place: 'tube-sb' },
  { name: 'White City', at: [160, 5.9], place: 'tube-wc' },
  { name: 'Holland Park', at: [198, -4] }, { name: 'Notting Hill Gate', at: [222, -8] }, { name: 'Queensway', at: [246, -10] }, { name: 'Lancaster Gate', at: [282, -4] },
  { name: 'Marble Arch', at: toMap(112, 111), place: 'tube-ma' },
];
const AREA_LABELS = [
  ['EALING', -20, -78, 18], ['UWL EALING CAMPUS', 0, -52, 11], ["SHEPHERD'S BUSH", 92, -22, 15], ['WHITE CITY', 168, -22, 15], ['HAMMERSMITH', 110, 70, 14],
  ['NOTTING HILL', 222, -38, 14], ['BAYSWATER', 258, -26, 12], ['KENSINGTON', 230, 52, 14], ['MARYLEBONE', 360, -38, 14], ['MAYFAIR', 372, 34, 14],
  ['SOHO', 432, -6, 13], ['WESTMINSTER', 440, 84, 13], ['ACTON', -80, -40, 14], ['CHISWICK', 0, 105, 14],
];
const LANDMARKS = [['Big Ben', '🕰️', 440, 98], ['London Eye', '🎡', 462, 88], ['Buckingham Palace', '👑', 392, 70], ["St Paul's", '⛪', 498, 18], ['Natural History Museum', '🦕', 300, 82], ['Westfield', '🛍️', 150, -14]];
const THAMES = [[-110, 92], [-40, 130], [40, 118], [110, 140], [180, 120], [250, 128], [330, 112], [400, 118], [440, 108], [470, 86], [520, 92]];
const ICON = { halls: '🏠', lecture: '🎓', library: '📚', su: '🍻', gym: '🏋️', bakery: '🥐', canteen: '🍽️', services: '🪪', sports: '⚽', degesh: '🧢', bus: '🚌', station: '🚇', police: '👮', bank: '🏦', freshmart: '🛒', arena: '🏟️', comedy: '🎤', boxoffice: '🎟️', tower: '🏢', vichouse: '🏠', adagency: '📢', jewellers: '💎', shop: '🛒', hub: '💼', 'ma-hotel': '🏨', 'ma-store': '🛍️', 'ma-cinema': '🎬', 'ma-grill': '🥙', 'ma-cafe': '☕', 'ma-boats': '🚣', 'ma-speakers': '📣', flat4b: '🏚️' };
export const iconOf = p => ICON[p.id] || (p.club ? '🪩' : p.tube ? '🚇' : /pie|chicken|wok|grill/i.test(p.name) ? '🍴' : '📍');

function rng(seed) { return () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }; }

export class LondonMap {
  constructor(host, o) {
    // o: { here(), heading(), waypoint(), onPick(place|[x,z]), placeVisible(p) }
    this.o = o;
    this.c = document.createElement('canvas'); this.c.className = 'lmap';
    host.prepend(this.c);
    this.g = this.c.getContext('2d');
    this.cx = 0; this.cz = 0; this.s = 2.2; // map centre (map coords) and pixels per metre
    this.want = null;
    this.active = false;
  }
  show(on) { this.active = on; this.c.style.display = on ? 'block' : 'none'; }
  centerOn(x, z, s) { this.want = { x, z, s: s ?? this.s }; }
  /** World point (game coords) on screen. */
  scr(mx, mz) { return [(mx - this.cx) * this.s + this.W / 2, (mz - this.cz) * this.s + this.H / 2]; }
  unscr(px, py) { return [(px - this.W / 2) / this.s + this.cx, (py - this.H / 2) / this.s + this.cz]; }
  pan(dx, dy) { this.cx -= dx / this.s; this.cz -= dy / this.s; this.want = null; this.clamp(); }
  zoom(k, px, py) {
    const [ax, az] = this.unscr(px ?? this.W / 2, py ?? this.H / 2);
    this.s = Math.max(0.65, Math.min(9, this.s * k));
    const [bx, bz] = this.unscr(px ?? this.W / 2, py ?? this.H / 2);
    this.cx += ax - bx; this.cz += az - bz; this.want = null; this.clamp();
  }
  clamp() { this.cx = Math.max(-110, Math.min(520, this.cx)); this.cz = Math.max(-100, Math.min(150, this.cz)); }

  /** True where the back-street grid should NOT be drawn (game areas, big parks, the river). */
  isFree(mx, mz) {
    if (inWalkable(...fromMap(mx, mz))) return true;
    if ((mx > 268 && mx < 332 && mz > 0 && mz < 64) || (mx > 220 && mx < 272 && mz > 0 && mz < 60) || (mx > -100 && mx < -64 && mz > -38 && mz < 6)) return true;
    for (let k = 0; k < THAMES.length - 1; k++) {
      const [ax, az] = THAMES[k], [bx, bz] = THAMES[k + 1], t = Math.max(0, Math.min(1, ((mx - ax) * (bx - ax) + (mz - az) * (bz - az)) / ((bx - ax) ** 2 + (bz - az) ** 2)));
      if (Math.hypot(mx - (ax + (bx - ax) * t), mz - (az + (bz - az) * t)) < 17) return true;
    }
    return false;
  }
  /** Back streets and blocks everywhere the game doesn't have its own streets, so it reads as one city. */
  makeDecor() {
    const r = rng(7), streets = [], blocks = [];
    const skip = (x, z) => inWalkable(...fromMap(x, z)) || (x > 270 && x < 330 && z > 2 && z < 62);
    for (let x = -120; x < 540; x += 26) {
      for (let z = -110; z < 160; z += 22) {
        if (skip(x + 13, z + 11)) continue;
        if (THAMES.some(([tx, tz]) => Math.abs(tx - x) < 50 && Math.abs(tz - (z + 11)) < 16)) continue;
        const jx = x + (r() - 0.5) * 6, jz = z + (r() - 0.5) * 5;
        blocks.push([jx + 2.5, jz + 2.5, 21 + (r() - 0.5) * 4, 17 + (r() - 0.5) * 3]);
        if (r() < 0.8) streets.push([jx, jz, jx + 26, jz + (r() - 0.5) * 4]);
        if (r() < 0.8) streets.push([jx, jz, jx + (r() - 0.5) * 4, jz + 22]);
      }
    }
    return { streets, blocks };
  }

  draw(dt) {
    if (!this.active) return;
    const c = this.c, dpr = Math.min(2, devicePixelRatio || 1);
    const W = this.W = c.clientWidth, H = this.H = c.clientHeight;
    if (c.width !== Math.round(W * dpr)) { c.width = Math.round(W * dpr); c.height = Math.round(H * dpr); }
    if (this.want) { const k = Math.min(1, dt * 6); this.cx += (this.want.x - this.cx) * k; this.cz += (this.want.z - this.cz) * k; this.s += (this.want.s - this.s) * k; if (Math.abs(this.want.x - this.cx) < 0.3 && Math.abs(this.want.s - this.s) < 0.01) this.want = null; }
    const g = this.g; g.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.taken = [];
    const S = this.s, P = (x, z) => this.scr(x, z);
    g.fillStyle = '#f2efe9'; g.fillRect(0, 0, W, H);
    const rect = (x, z, w, d, fill, stroke) => { const [a, b] = P(x - w / 2, z - d / 2); g.fillStyle = fill; g.fillRect(a, b, w * S, d * S); if (stroke) { g.strokeStyle = stroke; g.lineWidth = 1; g.strokeRect(a, b, w * S, d * S); } };
    const line = (pts, width, col, dash) => { g.beginPath(); pts.forEach(([x, z], i) => { const [a, b] = P(x, z); i ? g.lineTo(a, b) : g.moveTo(a, b); }); g.lineWidth = Math.max(1, width * S); g.strokeStyle = col; g.lineCap = 'round'; g.lineJoin = 'round'; g.setLineDash(dash || []); g.stroke(); g.setLineDash([]); };
    // back streets: a tidy grid of blocks everywhere the game has no streets of its own
    const GX = 26, GZ = 22, [vx0, vz0] = this.unscr(0, 0), [vx1, vz1] = this.unscr(W, H);
    const hash = (i, j) => { let h = (i * 73856093) ^ (j * 19349663); h = (h ^ (h >>> 13)) * 1274126177; return ((h ^ (h >>> 16)) >>> 0) / 4294967295; };
    if (S >= 0.9) for (let i = Math.floor(vx0 / GX) - 1; i <= Math.ceil(vx1 / GX); i++) for (let j = Math.floor(vz0 / GZ) - 1; j <= Math.ceil(vz1 / GZ); j++) {
      const x = i * GX, z = j * GZ, mx = x + GX / 2, mz = z + GZ / 2;
      if (this.isFree(mx, mz)) continue;
      const h = hash(i, j), split = h > 0.55;
      g.fillStyle = h > 0.93 ? '#d8e9cf' : '#e6e2d9';
      const [a, b] = P(x + 2, z + 2);
      if (split) { g.fillRect(a, b, (GX / 2 - 3) * S, (GZ - 4) * S); g.fillRect(a + (GX / 2 - 1) * S, b, (GX / 2 - 3) * S, (GZ - 4) * S); }
      else g.fillRect(a, b, (GX - 4) * S, (GZ - 4) * S);
    }
    if (S >= 0.9) {
      g.strokeStyle = '#ffffff'; g.lineWidth = Math.max(1, 2.6 * S);
      g.beginPath();
      for (let i = Math.floor(vx0 / GX); i <= Math.ceil(vx1 / GX); i++) { const [a] = P(i * GX, 0); g.moveTo(a, 0); g.lineTo(a, H); }
      for (let j = Math.floor(vz0 / GZ); j <= Math.ceil(vz1 / GZ); j++) { const [, b] = P(0, j * GZ); g.moveTo(0, b); g.lineTo(W, b); }
      g.stroke();
    }
    // parks and green spaces
    const park = (x, z, w, d, name) => { rect(x, z, w, d, '#c5e8b4'); if (name && S > 0.9) this.text(name, ...P(x, z), 11 + Math.min(4, S), '#3d7a35', true, 0); };
    park(-82, -16, 34, 40, 'Walpole Park'); park(-28, 46, 20, 18, 'Ealing Green'); park(107, 22, 12, 14, S > 2 ? "Shepherd's Bush Green" : '');
    park(246, 30, 46, 56, 'Kensington Gardens'); park(...toMap(85, 152), 54, 54, ''); park(388, 66, 24, 30, 'Green Park'); park(330, 96, 70, 10, '');
    { const [x, z] = toMap(85, 152); this.text('HYDE PARK', ...P(x, z - 8), 12 + S * 1.4, '#3d7a35', true, 0, 2); }
    // water: the Thames and the Serpentine
    line(THAMES, 16, '#aad3df'); { const [x, z] = toMap(80, 175); rect(x, z, 38, 8, '#aad3df'); }
    if (S > 0.7) { const [a, b] = P(150, 128); this.text('River Thames', a, b, 12 + S, '#4a88a3', true, -0.06); }
    // campus and the walkable city
    rect(-2, 0, 116, 120, '#efe6d6'); rect(...[(CITY.x0 + CITY.x1) / 2, 0], CITY.x1 - CITY.x0, 96, '#ebe7df');
    { const [x, z] = toMap((MA.x0 + MA.x1) / 2, 140); rect(x + 30, z - 5, 70, 84, '#ebe7df'); }
    // roads: casing then fill, A-roads in yellow, names along them
    const roads = [];
    ROADS.forEach(([x, z, w, d], i) => {
      const [mx, mz] = toMap(x, z), along = w > d;
      const a = along ? [mx - w / 2, mz] : [mx, mz - d / 2], b = along ? [mx + w / 2, mz] : [mx, mz + d / 2];
      const major = i === 0 || i === 1 || i === 2 || i === 8 || i === 9;
      let name = ROAD_NAMES[i];
      if (i === 8) { roads.push({ a, b: [toMap(118, 120)[0], mz], w: 7, major: true, name: 'Bayswater Road' }); roads.push({ a: [toMap(118, 120)[0], mz], b, w: 7, major: true, name: 'Oxford Street' }); return; }
      if (i === 9) { roads.push({ a, b: [mx, toMap(118, 120)[1]], w: 7, major: true, name: 'Edgware Road' }); roads.push({ a: [mx, toMap(118, 120)[1]], b, w: 7, major: true, name: 'Park Lane' }); return; }
      roads.push({ a, b, w: 7, major, name });
    });
    for (const [x1, z1, x2, z2, name, major] of CAMPUS_ROADS) roads.push({ a: [x1, z1], b: [x2, z2], w: major ? 6 : 4, major, name });
    // the bit of the Central line corridor between White City and Marble Arch is a real road too
    roads.push({ a: [186, 2], b: [toMap(118, 120)[0] - 3, 2], w: 7, major: true, name: 'Holland Park Avenue' });
    for (const r of roads) line([r.a, r.b], r.w + 1.6, r.major ? '#e0b44c' : '#d6d1c7');
    for (const r of roads) line([r.a, r.b], r.w, r.major ? '#fde293' : '#ffffff');
    // building footprints for every place
    for (const p of PLACES) {
      if (p.virtual || !p.w) continue;
      const [x, z] = toMap(p.x, p.z);
      rect(x, z, p.w, p.d, p.uwl ? '#d8cbe6' : '#d9d3c7', p.uwl ? '#a58bc4' : '#c2bbad');
    }
    // the 207 bus route, then the Central line on top
    if (S > 0.8) {
      line(ROUTE.map(r => r.p), 1.1, 'rgba(200,16,46,.75)', [6, 5]);
      const [a, b] = P(126, -2); this.badge('207', a, b - 8, '#c8102e');
    }
    const tube = STATIONS.map(s => s.at);
    line(tube, 3.4, '#ffffff'); line(tube, 2.2, '#dc241f');
    for (const st of STATIONS) {
      const [a, b] = P(...st.at);
      this.roundel(a, b, Math.max(7, Math.min(13, S * 4)));
      if (S > 0.75) this.text(st.name, a, b + 18, 11 + Math.min(3, S * 0.6), '#0019a8', false, 0, 0, true);
    }
    if (S > 0.6) { const [a, b] = P(40, -10); this.badge('Central line', a, b - 12, '#dc241f'); }
    this.areaLater = () => { for (const [name, x, z, size] of AREA_LABELS) { if (S < 0.6 && size < 14) continue; const [a, b] = P(x, z); this.text(name, a, b, size + S * 1.2, 'rgba(90,86,80,.55)', true, 0, 3); } };
    // road names (centred on each road, only when there's room)
    if (S > 1.1) for (const r of roads) {
      if (!r.name) continue;
      const [a1, b1] = P(...r.a), [a2, b2] = P(...r.b), len = Math.hypot(a2 - a1, b2 - b1);
      if (len < 140) continue;
      const ang = Math.atan2(b2 - b1, a2 - a1), flip = Math.abs(ang) > Math.PI / 2;
      this.text(r.name, (a1 + a2) / 2, (b1 + b2) / 2 + 4, Math.min(13, 8 + S * 1.2), '#5f5a50', false, flip ? ang + Math.PI : ang, 0, false, true);
    }
    // landmarks
    for (const [name, icon, x, z] of LANDMARKS) { const [a, b] = P(x, z); this.pin(a, b, icon, S > 1 ? name : '', '#ffffff', '#3a3f4a'); }
    // places you can go: icon pins, names when zoomed in
    this.pins = [];
    for (const p of PLACES) {
      if (p.virtual || p.id === 'station' || p.tube) continue;
      const [x, z] = toMap(p.door[0], p.door[1]); const [a, b] = P(x, z);
      if (a < -40 || b < -40 || a > W + 40 || b > H + 40) continue;
      const big = p.uwl || p.club || ['halls', 'arena', 'ma-store', 'ma-hotel', 'police', 'bank', 'freshmart'].includes(p.id);
      if (S < 1.2 && !big) continue;
      this.pin(a, b, iconOf(p), S > 2.2 || (big && S > 1.5) ? p.name : '', p.uwl ? '#3a2a7a' : '#ffffff', p.uwl ? '#ffffff' : '#14182b');
      this.pins.push({ p, a, b });
    }
    for (const st of STATIONS) if (st.place) { const p = PLACES.find(x => x.id === st.place); const [a, b] = P(...st.at); this.pins.push({ p, a, b }); }
    this.areaLater();
    // GPS pin
    const wp = this.o.waypoint?.(); if (wp) { const [a, b] = P(...toMap(wp[0], wp[1])); g.fillStyle = '#b07cff'; g.beginPath(); g.arc(a, b - 14, 9, Math.PI, 0); g.lineTo(a, b); g.closePath(); g.fill(); }
    // you: a blue dot with a heading cone
    const [hx, hz] = this.o.here(), [ya, yb] = P(...toMap(hx, hz)), hd = this.o.heading?.() ?? 0;
    g.fillStyle = 'rgba(39,71,255,.18)'; g.beginPath(); g.arc(ya, yb, 22, 0, 7); g.fill();
    g.save(); g.translate(ya, yb); g.rotate(-hd + Math.PI); g.fillStyle = 'rgba(39,71,255,.35)'; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 30, -Math.PI / 2 - 0.5, -Math.PI / 2 + 0.5); g.closePath(); g.fill(); g.restore();
    g.fillStyle = '#fff'; g.beginPath(); g.arc(ya, yb, 9, 0, 7); g.fill(); g.fillStyle = '#2747ff'; g.beginPath(); g.arc(ya, yb, 6.5, 0, 7); g.fill();
    // scale bar + north arrow
    const m = S > 3 ? 20 : S > 1.2 ? 50 : 100, px = m * S;
    g.fillStyle = 'rgba(255,255,255,.85)'; g.fillRect(12, H - 42, px + 16, 28); g.fillStyle = '#14182b'; g.fillRect(20, H - 22, px, 3); g.font = '700 11px Inter, Arial'; g.textAlign = 'left'; g.fillText(`${m * 10} m`, 20, H - 27);
    g.textAlign = 'center'; g.font = '900 13px Inter, Arial'; g.fillText('N ▲', W - 34, H - 110);
  }

  /** Reserve a screen box for a label; false if it would overlap one already drawn. */
  room(x, y, w, h) {
    const r = [x - w / 2 - 2, y - h / 2 - 1, x + w / 2 + 2, y + h / 2 + 1];
    if (this.taken.some(q => r[0] < q[2] && r[2] > q[0] && r[1] < q[3] && r[3] > q[1])) return false;
    this.taken.push(r); return true;
  }
  text(t, x, y, size, col, caps = false, rot = 0, spacing = 0, halo = true, roadHalo = false, force = false) {
    const g = this.g;
    g.font = `${caps ? 800 : 700} ${size}px Inter, Arial, sans-serif`;
    if (!force && !rot) { const w = g.measureText(t).width + (spacing ? spacing * t.length : 0); if (!this.room(x, y, w, size)) return; }
    g.save(); g.translate(x, y); g.rotate(rot);
    g.textAlign = 'center'; g.textBaseline = 'middle';
    if (spacing && 'letterSpacing' in g) g.letterSpacing = `${spacing}px`;
    if (halo || roadHalo) { g.lineWidth = 3.5; g.strokeStyle = roadHalo ? 'rgba(255,255,255,.9)' : 'rgba(242,239,233,.9)'; g.strokeText(t, 0, 0); }
    g.fillStyle = col; g.fillText(t, 0, 0); g.restore();
  }
  roundel(x, y, r) {
    const g = this.g;
    g.lineWidth = r * 0.42; g.strokeStyle = '#dc241f'; g.fillStyle = '#ffffff'; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.stroke();
    g.fillStyle = '#0019a8'; g.fillRect(x - r * 1.45, y - r * 0.24, r * 2.9, r * 0.48);
  }
  badge(t, x, y, col) {
    const g = this.g; g.font = '800 11px Inter, Arial'; const w = g.measureText(t).width + 12;
    g.fillStyle = col; g.beginPath(); g.roundRect(x - w / 2, y - 9, w, 18, 9); g.fill(); g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, x, y + 0.5);
  }
  pin(x, y, icon, label, bg, fg) {
    const g = this.g;
    g.fillStyle = 'rgba(0,0,0,.18)'; g.beginPath(); g.ellipse(x, y + 1, 6, 2.5, 0, 0, 7); g.fill();
    g.fillStyle = bg; g.strokeStyle = 'rgba(0,0,0,.15)'; g.lineWidth = 1;
    g.beginPath(); g.arc(x, y - 16, 12, 0, 7); g.fill(); g.stroke();
    g.beginPath(); g.moveTo(x - 5, y - 6); g.lineTo(x, y); g.lineTo(x + 5, y - 6); g.fill();
    g.font = '13px "Apple Color Emoji","Segoe UI Emoji",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = fg; g.fillText(icon, x, y - 15.5);
    if (label) this.text(label, x, y + 10, 11, '#14182b');
    this.taken.push([x - 13, y - 29, x + 13, y + 1]);
  }
  /** Tap: the nearest pin, or a dropped pin on a street you can walk to. */
  tap(px, py) {
    let best = null, bd = 26;
    for (const q of this.pins || []) { const d = Math.hypot(q.a - px, q.b - 16 - py); if (d < bd) { bd = d; best = q.p; } }
    if (best) return this.o.onPick(best);
    const [mx, mz] = this.unscr(px, py), [x, z] = fromMap(mx, mz);
    if (inWalkable(x, z)) this.o.onPick([x, z]);
  }
}
