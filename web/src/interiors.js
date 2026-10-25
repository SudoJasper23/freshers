// Walk-in buildings. Each interior is a room built far away from campus (so the same
// renderer, camera, tap-to-walk and online sync all just work), with hotspots you walk
// up to: card readers, seats, counters, beds, the exit.
import * as THREE from 'three';
import { HAIR_COLOURS, OUTFITS, SHOP_CATS, SKIN_TONES } from './data.js';
import { makeCharacter, makeLabel } from './character.js';
import { mulberry } from './world.js';
import { Feeds } from './feeds.js';
import { drawCover, drawProduct, loadImage } from './art.js';
import { PEOPLE_NAMES } from './social.js';
import { MENUS } from './content.js';

const CELL = 0.5;
const ORIGINS = { jollof: 5200, chicken: 5450, wok: 5700, 'ma-grill': 5950, 'ma-cafe': 6200, station: 6500, 'tube-sb': 6800, 'tube-wc': 7100, 'tube-ma': 7400, lecture: 1000, library: 1250, canteen: 1500, halls: 1750, su: 2000, degesh: 2250, 'club-afro': 2500, 'club-grime': 2750, 'club-dancehall': 3000, 'club-bhangra': 3250, 'club-house': 3500, 'club-lofi': 3750, arena: 4000, comedy: 4300, tower: 4600, vichouse: 4900 };
const HOODIES = ['#d93636', '#262626', '#34995a', '#f2bf33', '#8c59bf', '#e6e6e6', '#f2802a', '#4cb3d9'];

const matCache = {};
const mat = (c, extra = {}) => {
  const k = c + JSON.stringify(extra);
  return (matCache[k] ||= new THREE.MeshLambertMaterial({ color: c, ...extra }));
};

export class Interior {
  constructor(scene, id, place) {
    this.id = id;
    this.place = place;
    this.ox = ORIGINS[id];
    this.group = new THREE.Group();
    this.group.position.set(this.ox, 0, 0);
    this.group.visible = false;
    scene.add(this.group);
    this.rects = [];       // solid furniture/walls (local coords)
    this.gates = [];       // card gates: { z, x0, x1, open, bars[] }
    this.hotspots = [];    // { id, kind, x, z, label, icon, actions?, blurb? } (local coords)
    this.placeMeshes = []; // tappable markers
    this.foliage = [];
    this.npcs = [];
    this.seats = [];       // free seats for you (lecture theatre)
    this.seatMeshes = [];  // chairs, sofas and beds you can tap to sit or lie on
    this.personHits = [];  // people you can tap to talk to
    const build = BUILD[id];
    this.W = build.W; this.D = build.D;
    this.floor(build.floor || '#cfc6b4');
    build.make(this);
    this.hotspot({ id: 'exit', kind: 'exit', x: 0, z: this.D / 2 - 1.2, label: 'Exit', icon: '🚪' });
    this.buildGrid();
  }

  // ---------- building blocks ----------
  floor(colour) {
    const f = new THREE.Mesh(new THREE.BoxGeometry(this.W, 0.1, this.D), mat(colour));
    f.position.y = -0.05; f.receiveShadow = true;
    this.group.add(f);
    this.ground = f;
    // walls: tall at the back and sides, low at the front so the camera can see in
    const h = 4, t = 0.4, W = this.W, D = this.D;
    this.box(W + t * 2, h, t, '#e9e4da', 0, -D / 2 - t / 2, { solid: false });
    this.box(t, h, D, '#e2ddd2', -W / 2 - t / 2, 0, { solid: false });
    this.box(t, h, D, '#e2ddd2', W / 2 + t / 2, 0, { solid: false });
    this.box(W / 2 - 1.8, 0.6, t, '#d8d2c6', -W / 4 - 0.9, D / 2 + t / 2, { solid: false });
    this.box(W / 2 - 1.8, 0.6, t, '#d8d2c6', W / 4 + 0.9, D / 2 + t / 2, { solid: false });
    // door mat
    this.box(3, 0.02, 1.6, '#3a3f4a', 0, D / 2 - 0.9, { solid: false, y: 0.01 });
  }

  /** A box sitting on the floor. opts: { y, solid, emissive, colour obj } */
  box(w, h, d, colour, x, z, opts = {}) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), opts.material || mat(colour, opts.emissive ? { emissive: opts.emissive, emissiveIntensity: opts.ei ?? 0.6 } : {}));
    m.position.set(x, (opts.y ?? 0) + h / 2, z);
    m.castShadow = opts.shadow !== false; m.receiveShadow = true;
    if (opts.rotY) m.rotation.y = opts.rotY;
    this.group.add(m);
    if (opts.solid !== false) this.rects.push({ x0: x - w / 2, x1: x + w / 2, z0: z - d / 2, z1: z + d / 2 });
    return m;
  }

  cyl(r, h, colour, x, z, opts = {}) {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 20), mat(colour));
    m.position.set(x, (opts.y ?? 0) + h / 2, z); m.castShadow = true; m.receiveShadow = true;
    this.group.add(m);
    if (opts.solid !== false) this.rects.push({ x0: x - r, x1: x + r, z0: z - r, z1: z + r });
    return m;
  }

  glassWall(z, x0, x1) {
    const w = x1 - x0, cx = (x0 + x1) / 2;
    this.box(w, 0.9, 0.25, '#9aa3ad', cx, z);
    const glass = new THREE.Mesh(new THREE.BoxGeometry(w, 1.8, 0.08), new THREE.MeshLambertMaterial({ color: '#bfe3ff', transparent: true, opacity: 0.25, depthWrite: false }));
    glass.position.set(cx, 1.8, z); this.group.add(glass);
  }

  /** Card gate across the room at z, lanes between x0 and x1 (closed until you tap your card). */
  cardGate(z, x0 = -2.6, x1 = 2.6) {
    this.glassWall(z, -this.W / 2, x0);
    this.glassWall(z, x1, this.W / 2);
    const lanes = 3, lw = (x1 - x0) / lanes;
    const bars = [];
    for (let i = 0; i <= lanes; i++) {
      const x = x0 + i * lw;
      this.box(0.3, 1.05, 1.2, '#5b6370', x, z, { solid: false });
      this.box(0.18, 0.06, 0.3, '#111', x, z + 0.4, { y: 1.06, solid: false, emissive: '#2747ff', ei: 1 }); // reader
    }
    for (let i = 0; i < lanes; i++) {
      const pivot = new THREE.Group();
      pivot.position.set(x0 + i * lw + 0.15, 0.85, z);
      const bar = new THREE.Mesh(new THREE.BoxGeometry(lw - 0.3, 0.12, 0.12), new THREE.MeshLambertMaterial({ color: '#e5484d', emissive: '#e5484d', emissiveIntensity: 0.3 }));
      bar.position.x = (lw - 0.3) / 2;
      pivot.add(bar);
      this.group.add(pivot);
      bars.push({ pivot, bar });
    }
    this.gates.push({ z, x0, x1, open: false, bars, t: 0 });
    // the posts and bars are solid while closed
    this.rects.push({ x0: -this.W / 2, x1: x0, z0: z - 0.3, z1: z + 0.3 });
    this.rects.push({ x0: x1, x1: this.W / 2, z0: z - 0.3, z1: z + 0.3 });
  }

  hotspot(h) {
    this.hotspots.push(h);
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.45, 0.7, 28), new THREE.MeshBasicMaterial({ color: h.kind === 'exit' ? '#ffffff' : '#ffcf3d', transparent: true, opacity: 0.85, depthWrite: false }));
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(h.x, 0.04, h.z);
    this.group.add(ring);
    const label = makeLabel(`${h.icon || ''} ${h.label}`.trim(), { size: 26, bg: h.kind === 'exit' ? 'rgba(10,14,30,0.8)' : 'rgba(255,207,61,0.92)', fg: h.kind === 'exit' ? '#fff' : '#1a1300' });
    label.position.set(h.x, 2.1, h.z);
    this.group.add(label);
    // invisible tap target
    const hit = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 0.9, 2.2, 10), new THREE.MeshBasicMaterial({ visible: false }));
    hit.position.set(h.x, 1.1, h.z);
    hit.userData.hotspot = h;
    this.group.add(hit);
    this.placeMeshes.push(hit);
    h.ring = ring; h.labelSprite = label;
  }

  /** A plate of food on a table (local coords). Returns the group; its .bites shrink as you eat. */
  plate(x, z, cols, y = 0.79, drink = false) {
    const g = new THREE.Group();
    g.position.set(x, y, z);
    if (drink) {
      const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.09, 0.22, 14), mat('#f4f4f4')); cup.position.y = 0.11; g.add(cup);
      const liq = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.02, 14), mat(cols[0] || '#a0603a')); liq.position.y = 0.21; g.add(liq);
      g.bites = [liq];
    } else {
      const p = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.28, 0.04, 22), mat('#fbfaf5')); p.position.y = 0.02; g.add(p);
      g.bites = cols.map((c, i) => {
        const a = (i / Math.max(1, cols.length)) * Math.PI * 2;
        const b = new THREE.Mesh(new THREE.IcosahedronGeometry(0.11 + (i === 0 ? 0.03 : 0), 0), mat(c));
        b.position.set(Math.cos(a) * 0.12, 0.09, Math.sin(a) * 0.12); b.scale.y = 0.65; g.add(b); return b;
      });
    }
    this.group.add(g);
    return g;
  }

  /** Somewhere to sit or lie: tap it and you walk over and sit down (or get into bed). */
  seat(s) {
    const hit = new THREE.Mesh(new THREE.BoxGeometry(s.w || 1.1, 1.3, s.d || 1.1), new THREE.MeshBasicMaterial({ visible: false }));
    hit.position.set(s.x, 0.65, s.z);
    hit.userData.seat = { ...s, ox: this.ox };
    this.group.add(hit);
    this.seatMeshes.push(hit);
    return hit;
  }

  npc(x, z, opts = {}) {
    const rng = this.rng ||= mulberry(this.ox);
    const look = opts.look || {
      skin: SKIN_TONES[Math.floor(rng() * SKIN_TONES.length)], hair: HAIR_COLOURS[Math.floor(rng() * 4)],
      hairStyle: Math.floor(rng() * 4), suit: opts.suit || HOODIES[Math.floor(rng() * HOODIES.length)], piping: '#f0f0f0',
      trousers: ['#26304a', '#3b3b3b', '#5a4a3a'][Math.floor(rng() * 3)],
    };
    const c = makeCharacter(look);
    c.position.set(x, 0, z);
    c.rotation.y = opts.face ?? Math.PI;
    c.sitting = !!opts.sit;
    this.group.add(c);
    const n = { c, kind: opts.kind || 'idle', x, z, phase: rng() * 6, speed: 0, name: opts.name || PEOPLE_NAMES[Math.floor(rng() * PEOPLE_NAMES.length)] };
    this.npcs.push(n);
    if (!opts.look || opts.talk) {
      const hit = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.6, 2.2, 8), new THREE.MeshBasicMaterial({ visible: false }));
      hit.position.y = 1.1; hit.userData.person = n; c.add(hit);
      this.personHits.push(hit);
    }
    if (!opts.sit && !opts.walk) this.rects.push({ x0: x - 0.35, x1: x + 0.35, z0: z - 0.35, z1: z + 0.35 });
    return n;
  }

  /** A canvas "screen" (projector, menu board) whose text can change. */
  screen(w, h, x, y, z, rotY = 0) {
    const c = document.createElement('canvas');
    c.width = 1024; c.height = Math.round(1024 * h / w);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex }));
    m.position.set(x, y, z); m.rotation.y = rotY;
    this.group.add(m);
    const draw = (title, lines = [], bg = '#f5f7ff', fg = '#14183a') => {
      const g = c.getContext('2d');
      g.fillStyle = bg; g.fillRect(0, 0, c.width, c.height);
      g.fillStyle = '#2747ff'; g.fillRect(0, 0, c.width, 18);
      g.fillStyle = fg; g.textAlign = 'center';
      g.font = 'bold 64px Arial'; g.fillText(title, c.width / 2, 120, c.width - 60);
      g.font = '42px Arial';
      lines.forEach((l, i) => g.fillText(l, c.width / 2, 210 + i * 64, c.width - 80));
      tex.needsUpdate = true;
    };
    return { mesh: m, draw };
  }

  // ---------- the Tube train (stations only) ----------
  callTrain(wait, dest) { const s = this.trainState; if (!s) return; if (s.phase === 'stopped' || s.phase === 'arriving' || s.phase === 'due') return; s.phase = 'due'; s.t = 0; s.wait = wait; s.dest = dest; s.closing = false; s.bt = 0; }
  trainIn() { const s = this.trainState; if (!s) return; s.phase = 'arriving'; s.t = 0; s.x = -70; s.closing = false; this.train.visible = true; }
  departTrain() { const s = this.trainState; if (!s) return; s.closing = true; setTimeout(() => { s.phase = 'departing'; s.v = 0; }, 1300); }
  get trainStopped() { return this.trainState?.phase === 'stopped' && !this.trainState.closing; }

  // ---------- pathfinding grid (same API as the campus World) ----------
  buildGrid() {
    this.n = Math.ceil(Math.max(this.W, this.D) / CELL) + 2;
    this.blocked = new Uint8Array(this.n * this.n);
    const pad = 0.35;
    for (let j = 0; j < this.n; j++) for (let i = 0; i < this.n; i++) {
      const [x, z] = this.cellCentre(i, j);
      if (this.collides(x, z, pad)) this.blocked[j * this.n + i] = 1;
    }
  }
  cell(x, z) { return [Math.floor((x - this.ox + this.W / 2) / CELL), Math.floor((z + this.D / 2) / CELL)]; }
  cellCentre(i, j) { return [i * CELL - this.W / 2 + CELL / 2 + this.ox, j * CELL - this.D / 2 + CELL / 2]; }
  isBlocked(i, j) { return i < 0 || j < 0 || i >= this.n || j >= this.n || this.blocked[j * this.n + i] === 1; }

  collides(x, z, r = 0.45) {
    const lx = x - this.ox;
    if (Math.abs(lx) > this.W / 2 - r || z < -this.D / 2 + r || z > this.D / 2 - r) return true;
    for (const q of this.rects) if (lx > q.x0 - r && lx < q.x1 + r && z > q.z0 - r && z < q.z1 + r) return true;
    for (const g of this.gates) if (!g.open && lx > g.x0 - r && lx < g.x1 + r && Math.abs(z - g.z) < 0.3 + r) return true;
    return false;
  }

  // ---------- gates ----------
  get gate() { return this.gates[0] || null; }
  /** Is local point (z) on the far side of a closed gate from the entrance? */
  behindGate(z) { const g = this.gate; return !!g && !g.open && z < g.z; }
  /** Open the gates for you; they shut again once you've walked through. */
  openGates(open = true, fromZ = null) {
    for (const g of this.gates) { g.open = open; g.from = fromZ === null ? null : fromZ > g.z ? 'out' : 'in'; g.openedAt = performance.now(); }
    this.buildGrid();
  }
  sideOf(z) { const g = this.gate; return !g ? 'out' : z > g.z ? 'out' : 'in'; }

  // ---------- coordinates ----------
  toWorld(h) { return [h.x + this.ox, h.z]; }
  get entrance() { return [this.ox, this.D / 2 - 3.4]; }

  show(v) { this.group.visible = v; if (!v) this.openGates(false); }
  setDecor(owned = []) { for (const [id, meshes] of Object.entries(this.decor || {})) meshes.forEach(m => { m.visible = owned.includes(id); }); }

  update(dt, now, playerPos) {
    const g0 = this.gate;
    if (g0 && g0.open && playerPos) {
      const side = this.sideOf(playerPos.z), away = Math.abs(playerPos.z - g0.z);
      if ((g0.from && side !== g0.from && away > 1.1) || now - g0.openedAt > 25000) this.openGates(false);
    }
    for (const g of this.gates) {
      g.t += ((g.open ? 1 : 0) - g.t) * Math.min(1, dt * 8);
      for (const b of g.bars) {
        b.pivot.rotation.z = g.t * 1.45;
        b.bar.material.color.set(g.open ? '#39d98a' : '#e5484d');
        b.bar.material.emissive.set(g.open ? '#39d98a' : '#e5484d');
      }
    }
    for (const n of this.npcs) {
      if (n.kind === 'lecturer') {
        n.phase += dt * 0.5;
        const tx = n.x + Math.sin(n.phase) * 3.5;
        const dx = tx - n.c.position.x;
        n.c.position.x = tx;
        n.c.rotation.y = Math.abs(dx) > 0.002 ? (dx > 0 ? Math.PI / 2 : -Math.PI / 2) * 0.6 : 0;
        n.c.animate(dt, Math.abs(dx) / Math.max(dt, 0.016));
      } else if (n.talkUntil && performance.now() < n.talkUntil) {
        n.c.animate(dt, 0);
      } else if (n.kind === 'dance') {
        n.phase += dt * 6;
        n.c.animate(dt, 3);
        n.c.position.y = (n.stage ? 1.2 : 0) + Math.abs(Math.sin(n.phase)) * 0.25;
        n.c.rotation.y += dt * 0.8;
      } else {
        n.c.animate(dt, 0);
      }
    }
    for (const h of this.hotspots) {
      const near = playerPos ? Math.hypot(playerPos.x - (h.x + this.ox), playerPos.z - h.z) : 99;
      h.labelSprite.position.y = 2.1 + Math.sin(now / 400 + h.x) * 0.08;
      h.labelSprite.material.opacity = near < 14 ? 1 : 0.55;
      h.ring.material.opacity = 0.55 + Math.sin(now / 300) * 0.3;
    }
    if (this.lights) this.lights(dt, now);
  }
}

// ---------- the rooms ----------
// A restaurant: counter with staff and a menu board, tables you can sit at, other diners eating.
const diner = id => ({
  W: 20, D: 16, floor: MENUS[id].floor,
  make(r) {
    const m = MENUS[id];
    r.box(20, 1.4, 0.2, m.wall, 0, -7.85, { y: 2.4, solid: false });
    r.box(9, 1.05, 1.2, m.counter, -4, -6.3);
    r.box(9.2, 0.08, 1.4, '#f4f4f4', -4, -6.3, { y: 1.05, solid: false });
    r.box(0.5, 0.35, 0.4, '#111', -1.2, -6.3, { y: 1.13, solid: false, emissive: '#39d98a', ei: 0.5 });
    for (let k = 0; k < 4; k++) r.plate(-7.5 + k * 1.1, -6.4, m.items[k % m.items.length].col, 1.13, m.items[k % m.items.length].drink);
    r.npc(-5, -7.3, { face: 0, suit: m.staff, kind: 'idle' });
    r.npc(-2.4, -7.3, { face: 0, suit: m.staff, kind: 'idle' });
    const sc = r.screen(7, 2.6, -4, 3.4, -7.72);
    sc.draw(m.title.toUpperCase(), m.items.map(i => `${i.icon} ${i.name}  £${(i.price / 100).toFixed(2)}`), '#14183a', '#ffcf3d');
    r.box(1.6, 2.3, 0.8, '#d9dde3', 6.5, -7.2);
    r.box(1.3, 1.7, 0.05, '#bfe3ff', 6.5, -6.78, { y: 0.4, solid: false, emissive: '#bfe3ff', ei: 0.4 });
    r.hotspot({ id: 'order', kind: 'order', x: -4, z: -4.7, label: 'Order food', icon: '🍽️' });
    const other = (r.place.actions || []).filter(a => a !== 'CityMeal');
    if (other.length) r.hotspot({ id: 'info', x: 3.6, z: -5, label: 'More here', icon: 'ℹ️', actions: other, blurb: r.place.blurb });
    // tables: some have diners eating, the rest are free for you
    let k = 0;
    for (const x of [-6.2, -1.6, 3, 7.4]) for (const z of [-1.4, 3.6]) {
      k++;
      if (x > 7 && z < 0) continue;
      r.box(1.7, 0.78, 1.1, '#6b4528', x, z);
      for (const side of [-1, 1]) {
        const cz = z + side * 1.05, face = side < 0 ? 0 : Math.PI;
        r.box(0.55, 0.45, 0.55, m.wall, x, cz, { solid: false });
        if ((k + side) % 3 === 0) { r.npc(x, cz, { sit: true, face }); r.plate(x, z + side * 0.28, m.items[(k + 1) % m.items.length].col); }
        else r.seat({ x, z: cz, face, kind: 'chair', label: `a table at ${m.title}`, from: [x + 1.1, cz], table: [x, z + side * 0.28], diner: id });
      }
    }
  },
});

// A Central line station: ticket hall, Oyster barriers, platform, and a train that pulls in.
const tube = {
  W: 32, D: 26, floor: '#cdc8bd',
  make(r) {
    const name = r.place.name.replace(' ⊖', '');
    r.box(32, 3.8, 0.3, '#efe8d2', 0, -12.85, { solid: false });
    r.box(32, 0.6, 0.32, '#0019a8', 0, -12.85, { y: 3.2, solid: false });
    // the track: a dark pit you can't walk into, rails and a yellow edge
    r.box(32, 0.04, 3.3, '#232328', 0, -11.05, { solid: false, y: 0.005 });
    for (const dz of [-0.55, 0.55]) r.box(32, 0.12, 0.1, '#9aa0a6', 0, -11.05 + dz, { solid: false, y: 0.02 });
    r.box(32, 0.04, 0.35, '#ffcf3d', 0, -9.2, { solid: false, y: 0.01 });
    r.rects.push({ x0: -16, x1: 16, z0: -12.7, z1: -9.35 });
    const gap = r.screen(4, 0.5, -9, 0.03, -8.7); gap.mesh.rotation.x = -Math.PI / 2; gap.draw('MIND THE GAP', [], '#cdc8bd', '#ffffff');
    // roundels with the station name
    for (const x of [-9, 9]) {
      const c = document.createElement('canvas'); c.width = 512; c.height = 300;
      const g = c.getContext('2d');
      g.lineWidth = 48; g.strokeStyle = '#dc241f'; g.beginPath(); g.arc(256, 150, 118, 0, 7); g.stroke();
      g.fillStyle = '#0019a8'; g.fillRect(20, 112, 472, 76);
      g.fillStyle = '#fff'; g.font = 'bold 46px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(name.toUpperCase(), 256, 152, 450);
      const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
      const m = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 2), new THREE.MeshBasicMaterial({ map: t, transparent: true }));
      m.position.set(x, 2.3, -12.68); r.group.add(m);
    }
    r.board = r.screen(7, 1.5, 0, 3.0, -12.68);
    r.board.draw('CENTRAL LINE', ['Check the board for the next train'], '#05060a', '#ffb000');
    // benches on the platform
    for (const x of [-12, -4, 4, 12]) {
      r.box(2.6, 0.45, 0.6, '#5c4430', x, -6.2, { solid: false });
      r.box(2.6, 0.5, 0.12, '#5c4430', x, -5.95, { y: 0.45, solid: false });
      r.seat({ x, z: -6.2, face: Math.PI, kind: 'bench', label: 'a platform bench', from: [x, -7.4] });
    }
    // the ticket hall: Oyster barriers, ticket machines, posters
    r.cardGate(2, -3.6, 3.6);
    r.hotspot({ id: 'tubein', kind: 'tubein', x: 0, z: 3.7, label: 'Tap in (Oyster)', icon: '🟦' });
    for (const x of [10, 12.4]) { r.box(1.6, 1.9, 0.8, '#2b2f36', x, 9.5); r.box(1.1, 0.7, 0.05, '#5b8cff', x, 9.08, { y: 1.0, solid: false, emissive: '#5b8cff', ei: 0.8 }); }
    r.hotspot({ id: 'machine', kind: 'machine', x: 11.2, z: 8, label: 'Ticket machine', icon: '🎫' });
    const other = (r.place.actions || []).filter(a => a !== 'Tube');
    if (other.length) r.hotspot({ id: 'rail', x: -11, z: 8, label: 'National Rail', icon: '🚆', actions: other, blurb: r.place.blurb });
    for (const [x, col] of [[-15.7, '#c8102e'], [15.7, '#2747ff']]) r.box(0.1, 1.8, 2.6, col, x, 6, { y: 1, solid: false });
    for (let k = 0; k < 4; k++) r.npc(-10 + k * 6, -7.6 + (k % 2) * 0.6, { face: Math.PI, kind: 'idle' });
    r.hotspot({ id: 'board', kind: 'board', x: 0, z: -8.3, label: 'Board the train', icon: '🚇' });
    // the train
    r.train = makeTubeTrain();
    r.train.position.set(-90, 0, -11.05);
    r.train.visible = false;
    r.group.add(r.train);
    r.trainState = { phase: 'away', x: -90, v: 0, t: 0 };
    r.lights = (dt, now) => { const real = r._last ? Math.min(0.25, (now - r._last) / 1000) : dt; r._last = now; tubeUpdate(r, real); };
  },
};

function makeTubeTrain() {
  const g = new THREE.Group(), cars = 3, L = 8.6;
  const white = mat('#f2f2f2'), red = mat('#dc241f'), blue = mat('#0019a8'), seatM = mat('#7a1f3a'), floorM = mat('#3a3f4a'), glass = new THREE.MeshLambertMaterial({ color: '#9fc3e6', transparent: true, opacity: 0.35 });
  g.doors = []; g.seatSpots = []; g.roofs = [];
  for (let c = 0; c < cars; c++) {
    const cx = (c - 1) * (L + 0.3);
    const add = (w, h, d, m, x, y, z) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(cx + x, y, z); o.castShadow = true; g.add(o); return o; };
    add(L, 0.2, 2.5, floorM, 0, 0.5, 0);
    add(L, 0.35, 2.6, blue, 0, 0.3, 0);
    for (const sz of [-1.25, 1.25]) {                               // sides: low panel, windows, top panel
      add(L, 0.9, 0.08, white, 0, 1.05, sz);
      add(L, 0.9, 0.06, glass, 0, 1.95, sz);
      add(L, 0.35, 0.08, white, 0, 2.55, sz);
    }
    for (const ex of [-L / 2, L / 2]) add(0.08, 2.4, 2.6, c === 0 && ex < 0 ? red : white, ex, 1.6, 0);
    const roof = add(L, 0.12, 2.6, white, 0, 2.78, 0); g.roofs.push(roof);
    for (const sz of [-0.95, 0.95]) add(L - 2.6, 0.45, 0.5, seatM, 0, 0.82, sz);   // long seats each side
    for (const px of [-2.2, 2.2]) { const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 2.2, 8), mat('#ffcf3d')); pole.position.set(cx + px, 1.7, 0); g.add(pole); }
    for (const dx of [-L / 2 + 1.2, L / 2 - 1.2]) {                 // doors on the platform side
      const l = add(0.75, 1.9, 0.1, red, dx - 0.38, 1.55, 1.3), rr = add(0.75, 1.9, 0.1, red, dx + 0.38, 1.55, 1.3);
      g.doors.push({ l, r: rr, x: cx + dx });
    }
    for (const sx of [-2.6, -1.3, 1.3, 2.6]) g.seatSpots.push([cx + sx, 0.95, sx > 0 ? -0.95 : 0.95, sx > 0 ? Math.PI / 2 * 0 : Math.PI]);
  }
  return g;
}

/** Train timetable inside a station: away -> arriving -> stopped (doors open) -> departing. */
function tubeUpdate(r, dt) {
  const s = r.trainState, tr = r.train;
  s.t += dt;
  if (s.phase === 'due' && s.t >= s.wait) { s.phase = 'arriving'; s.t = 0; s.x = -70; tr.visible = true; }
  if (s.phase === 'arriving') {
    const k = Math.min(1, s.t / 6); s.x = -70 * (1 - (1 - Math.pow(1 - k, 3)));
    if (k >= 1) { s.phase = 'stopped'; s.t = 0; s.x = 0; }
  }
  if (s.phase === 'departing') { s.v = Math.min(18, s.v + dt * 6); s.x += s.v * dt; if (s.x > 80) { s.phase = 'away'; tr.visible = false; } }
  tr.position.x = s.x;
  const open = s.phase === 'stopped' && !s.closing ? 1 : 0;
  s.door = (s.door || 0) + (open - (s.door || 0)) * Math.min(1, dt * 4);
  for (const d of tr.doors) { d.l.position.x = d.x - 0.38 - s.door * 0.7; d.r.position.x = d.x + 0.38 + s.door * 0.7; }
  // the board
  s.bt = (s.bt || 0) - dt;
  if (s.bt <= 0) {
    s.bt = 1;
    const line = s.phase === 'due' ? `${s.dest || 'Central line'}   ${Math.max(1, Math.ceil(s.wait - s.t))}s` : s.phase === 'arriving' ? 'Train approaching' : s.phase === 'stopped' ? 'Board now · doors open' : 'Next train: tap in';
    r.board.draw('CENTRAL LINE', [line], '#05060a', '#ffb000');
  }
}

const BUILD = {
  jollof: diner('jollof'), chicken: diner('chicken'), wok: diner('wok'), 'ma-grill': diner('ma-grill'), 'ma-cafe': diner('ma-cafe'),
  station: tube, 'tube-sb': tube, 'tube-wc': tube, 'tube-ma': tube,
  lecture: {
    W: 28, D: 30, floor: '#b9b2a4',
    make(r) {
      // lobby: reception, vending machine, notice board
      r.box(5, 1.1, 1.4, '#7a5233', -9, 9.5);
      r.npc(-9, 8.3, { face: 0, suit: '#1f2a44' });
      r.hotspot({ id: 'tutor', x: -9, z: 11.4, label: 'Personal tutor', icon: '🧑‍🏫', actions: ['Tutor'], blurb: 'Office hours Tuesday and Thursday, 13:00-16:00. Once a week.' });
      r.box(1.3, 2.2, 1, '#c8102e', 11.6, 10, {});
      r.box(0.08, 1.4, 2.6, '#f4efe2', -13.9, 10, { y: 0.9, solid: false });
      r.hotspot({ id: 'vending', x: 11.6, z: 11.6, label: 'Vending machine', icon: '🥤', actions: ['Vending'] });
      r.hotspot({ id: 'board', kind: 'board', x: -12.4, z: 11.8, label: 'Timetable', icon: '📋' });
      // Heartspace: a living green wall, timber slats overhead and a coffee point, like the real atrium
      r.box(0.12, 3.4, 5.5, '#3f8a3a', 13.85, 10.5, { y: 0.1, solid: false });
      r.box(3.2, 1.05, 1, '#c08a52', 7.5, 12.2);
      r.box(0.5, 0.45, 0.4, '#2b2f36', 6.8, 12.2, { y: 1.05, solid: false });
      r.npc(7.5, 13.2, { face: Math.PI, suit: '#2a1b4d' });
      r.hotspot({ id: 'coffee', x: 7.5, z: 11.1, label: 'Heartspace coffee', icon: '☕', actions: ['Vending'], blurb: 'A coffee between lectures.' });
      r.heart = r.screen(6, 1.3, 0, 3.2, 14.6, Math.PI);
      r.heart.draw('HEARTSPACE', ['Weston Hall ahead · tap your card at the gates'], '#231942', '#ffffff');
      // card gates into the theatre
      r.cardGate(6);
      r.hotspot({ id: 'card', kind: 'card', x: 0, z: 7.6, label: 'Tap in', icon: '💳' });
      r.hotspot({ id: 'cardout', kind: 'cardout', x: 0, z: 4.5, label: 'Tap out', icon: '💳' });
      r.box(0.35, 1.2, 0.35, '#2b2f36', 3.6, 4.6);
      r.box(0.3, 0.05, 0.25, '#111', 3.6, 4.6, { y: 1.2, solid: false, emissive: '#39d98a', ei: 1 });
      r.hotspot({ id: 'register', kind: 'register', x: 3.6, z: 3.75, label: 'Register attendance', icon: '✅' });
      // stage, lectern, projector screen
      r.box(20, 0.25, 4, '#6b5440', 0, -12.6, { solid: false, shadow: false });
      r.box(1.2, 1.2, 0.8, '#4a3624', 6, -11.2);
      r.slides = r.screen(12, 5.2, 0, 2.9, -14.75);
      r.slides.draw('Weston Hall', ['Next lecture: check the Uni app', 'Please take a seat'], '#f5f7ff');
      r.lecturer = r.npc(-1, -11.6, { face: 0, kind: 'lecturer', suit: '#3b3b3b', walk: true });
      // tiered rows of desks + benches; classmates sit in some seats
      const rows = [-7, -4, -1, 2];
      for (const zr of rows) {
        for (const side of [-1, 1]) {
          const cx = side * 6.2;
          r.box(10, 0.78, 0.5, '#8a6a4a', cx, zr);
          r.box(10, 0.45, 0.45, '#5c4430', cx, zr + 0.8);
          for (let k = 0; k < 8; k++) {
            const x = cx - 4.4 + k * 1.25;
            const lseat = { x, z: zr + 0.85, face: Math.PI, kind: 'chair', lecture: true, w: 1.1, d: 0.9, label: 'a seat in Weston Hall', from: [side < 0 ? -0.6 : 0.6, zr + 1.6] };
            if (zr === -1 && side === -1 && k === 7) { r.seats.push([x, zr + 0.8]); r.seat(lseat); continue; } // your seat by the aisle
            if (r.rng?.() < 0.45 || (!r.rng && k % 2)) r.npc(x, zr + 0.85, { sit: true, face: Math.PI });
            else r.seat(lseat); // an empty seat: tap it to sit down (and start the lecture if it's on)
          }
        }
      }
      r.hotspot({ id: 'seat', kind: 'seat', x: 0, z: -0.2, label: 'Take a seat', icon: '🪑', actions: ['Lecture'] });
    },
  },

  library: {
    W: 26, D: 24, floor: '#8f7b63',
    make(r) {
      r.cardGate(5);
      r.hotspot({ id: 'card', kind: 'card', x: 0, z: 6.6, label: 'Tap in', icon: '💳' });
      r.hotspot({ id: 'cardout', kind: 'cardout', x: 0, z: 3.4, label: 'Tap out', icon: '💳' });
      r.box(0.7, 1.4, 0.5, '#2747ff', -3.4, 2.4);
      r.box(0.5, 0.35, 0.05, '#111', -3.4, 2.67, { y: 1.0, solid: false, emissive: '#5b8cff', ei: 1 });
      r.hotspot({ id: 'kiosk', kind: 'kiosk', x: -3.4, z: 3.5, label: 'Borrow / return books', icon: '📖' });
      // shelves at the back
      const books = ['#c8102e', '#2747ff', '#1f9d63', '#f2b630', '#8c59bf', '#e6e6e6'];
      for (const z of [-10.4, -7.6]) {
        for (const cx of [-7.5, 7.5]) {
          r.box(9, 2.6, 0.8, '#5a3d27', cx, z);
          for (let k = 0; k < 18; k++) r.box(0.35, 0.5 + (k % 3) * 0.08, 0.6, books[k % books.length], cx - 4.2 + k * 0.5, z + 0.12, { y: 1.9, solid: false, shadow: false });
        }
      }
      // study desks with lamps and a few students
      for (const [x, z] of [[-8, -2.5], [-8, 1.2], [8, -2.5]]) {
        r.box(4.4, 0.8, 1.4, '#a07850', x, z);
        r.box(0.15, 0.6, 0.15, '#222', x - 1.6, z, { y: 0.8, solid: false });
        r.box(0.5, 0.12, 0.3, '#ffe6a3', x - 1.6, z, { y: 1.4, solid: false, emissive: '#ffd27a', ei: 1 });
        r.npc(x + 0.8, z - 1.1, { sit: true, face: 0 });
        r.box(0.55, 0.45, 0.55, '#3a3f4a', x - 0.8, z - 1.1, { solid: false });
        r.seat({ x: x - 0.8, z: z - 1.1, face: 0, kind: 'chair', label: 'a library desk', from: [x - 0.8, z - 2.2] });
      }
      r.hotspot({ id: 'desk', x: -4.5, z: -0.6, label: 'Find a desk', icon: '📚', actions: ['LibraryStudy', 'Coursework', 'Revise'], blurb: 'Quiet zone. Study, coursework and revision.' });
      // help desk
      r.box(4, 1.1, 1.2, '#2b2f36', 8, 1.6);
      r.npc(8, 0.6, { face: 0, suit: '#3d7bd9' });
      r.hotspot({ id: 'help', x: 8, z: 3.1, label: 'Help desk', icon: '🙋', actions: ['LibraryJob'], blurb: 'The library always needs an extra pair of hands.' });
    },
  },

  canteen: {
    W: 26, D: 20, floor: '#d7d0c0',
    make(r) {
      // serving counter with food trays
      r.box(14, 1.0, 1.4, '#9aa0a6', -3, -7.6);
      const food = ['#e0a030', '#c8102e', '#f2d966', '#4f9444', '#a0522d', '#f5f5f5'];
      for (let k = 0; k < 10; k++) r.box(1, 0.12, 0.8, food[k % food.length], -9.2 + k * 1.3, -7.6, { y: 1.0, solid: false, shadow: false });
      for (const x of [-8, -3, 2]) r.npc(x, -8.8, { face: 0, suit: '#f4f4f4' });
      const menu = r.screen(7, 2.2, -3, 3.1, -9.75);
      menu.draw("TODAY'S MENU", ['Breakfast 7-11 · Full English £3.50', 'Lunch 11-15 · Fish & chips £4.50', 'Dinner 17-21 · Pasta bake £4.00'], '#14183a', '#ffcf3d');
      r.hotspot({ id: 'counter', x: -3, z: -5.8, label: 'Food counter', icon: '🍛', actions: ['CanteenBreakfast', 'CanteenLunch', 'CanteenDinner'], blurb: 'Hot food three times a day.' });
      r.box(1.8, 2.6, 0.2, '#6b5440', 9.5, -9.8, { solid: false });
      r.hotspot({ id: 'kitchen', x: 9.5, z: -8.2, label: 'Kitchen (shifts)', icon: '👨‍🍳', actions: ['CanteenShift'], blurb: 'Staff only. Shifts pay £45.' });
      // tables with people eating
      for (const x of [-8, -3, 2, 7]) for (const z of [-1.5, 3.5]) {
        r.cyl(0.95, 0.75, '#efe8d8', x, z);
        if ((x + z) % 2) { r.npc(x, z - 1.3, { sit: true, face: 0 }); r.npc(x, z + 1.3, { sit: true, face: Math.PI }); }
        else { r.box(0.5, 0.45, 0.5, '#9aa0a6', x, z + 1.3, { solid: false }); r.seat({ x, z: z + 1.3, face: Math.PI, kind: 'chair', label: 'a canteen table', from: [x, z + 2.4] }); }
      }
    },
  },

  halls: {
    W: 20, D: 16, floor: '#b48a62',
    make(r) {
      // your room (left): bed, desk, wardrobe, rug
      r.box(6.5, 0.02, 5, '#2747ff', -5.5, -4, { solid: false, y: 0.01 });
      r.box(2.2, 0.6, 3.8, '#f4f4f4', -7.6, -5);
      r.box(2.2, 0.25, 0.8, '#ffffff', -7.6, -6.5, { y: 0.6, solid: false });
      r.box(2.2, 0.15, 2.6, '#1a38d9', -7.6, -4.4, { y: 0.6, solid: false });
      r.box(2.6, 0.8, 1.1, '#8a6a4a', -3.4, -7.2);
      r.box(0.9, 0.5, 0.1, '#111', -3.4, -7.4, { y: 0.8, solid: false, emissive: '#5b8cff', ei: 0.8 });
      r.box(1.8, 2.4, 1, '#6b4528', -9, 0.2);
      r.hotspot({ id: 'bed', x: -5.4, z: -4.6, label: 'Bed', icon: '🛏️', actions: ['Sleep'], blurb: 'Your bed. Sleep after 20:00 (or when exhausted).' });
      r.seat({ x: -7.6, z: -4.4, face: 0, kind: 'bed', lieY: 0.86, w: 2.2, d: 3.8, label: 'your bed', from: [-5.9, -4.4] });
      r.box(0.6, 0.45, 0.6, '#2b2f36', -3.4, -6.1, { solid: false });
      r.seat({ x: -3.4, z: -6.1, face: Math.PI, kind: 'chair', label: 'your desk chair', from: [-3.4, -5.0] });
      r.hotspot({ id: 'wardrobe', kind: 'wardrobe', x: -7.4, z: 0.6, label: 'Wardrobe', icon: '👕' });
      // shared kitchen (right)
      r.box(6, 1, 1.2, '#d9d2bf', 6, -7.2);
      r.box(0.9, 1.9, 1, '#e8e8e8', 9.2, -7.2);
      r.box(3, 0.8, 1.6, '#a07850', 5, -2.2);
      r.npc(3, -2.2, { face: Math.PI / 2 }); r.npc(7, -2.2, { face: -Math.PI / 2 });
      r.hotspot({ id: 'kitchen', x: 5, z: 0.2, label: 'Flat kitchen', icon: '🍳', actions: ['Cook', 'HostParty'], blurb: 'Cook your groceries, or throw a party after 20:00.' });
      r.box(0.8, 0.9, 0.7, '#3a3f4a', 4.2, -7.2, { y: 1.0, solid: false }); // hob
      // bathroom: shower cubicle at the back
      r.box(2.2, 0.1, 2, '#dfe7ee', 0.6, -6.8, { solid: false });
      const glass = new THREE.Mesh(new THREE.BoxGeometry(2.2, 2.2, 0.06), new THREE.MeshLambertMaterial({ color: '#bfe3ff', transparent: true, opacity: 0.35, depthWrite: false }));
      glass.position.set(0.6, 1.1, -5.8); r.group.add(glass);
      r.box(0.1, 0.1, 0.4, '#c0c0c0', 0.6, -7.6, { y: 2.0, solid: false });
      r.rects.push({ x0: -0.5, x1: 1.7, z0: -7.9, z1: -5.8 });
      r.hotspot({ id: 'shower', x: 0.6, z: -4.9, label: 'Bathroom', icon: '🚿', actions: ['Shower'], blurb: 'Keep your Hygiene up. Low hygiene halves your Rep gains.' });
      // laundry: two machines by the front
      for (const x of [-6.6, -5.4]) { r.box(1, 1, 0.9, '#f2f2f2', x, 5.9); r.cyl(0.3, 0.02, '#2b2f36', x, 5.43, { y: 0.55, solid: false }); }
      // things you can buy for your room (hidden until you own them)
      const D = r.decor = {};
      const keep = (id, ...meshes) => { D[id] = meshes; meshes.forEach(m => { m.visible = false; }); };
      keep('poster', r.box(1.6, 1.1, 0.05, '#ffcf3d', -6.5, -7.95, { y: 1.6, solid: false, shadow: false }), r.box(1.2, 0.9, 0.05, '#2747ff', -4.4, -7.95, { y: 1.8, solid: false, shadow: false }));
      keep('plant', r.cyl(0.28, 0.5, '#8a5a3b', -1.6, -7.3, { solid: false }), r.cyl(0.45, 1.0, '#2f7d3a', -1.6, -7.3, { y: 0.5, solid: false }));
      keep('rug', r.cyl(1.4, 0.03, '#f4efe2', -4.2, -2.6, { solid: false }));
      const lights = [];
      for (let k = 0; k < 14; k++) lights.push(r.box(0.08, 0.08, 0.08, ['#ffcf3d', '#ff4f7b', '#39d98a', '#5b8cff'][k % 4], -9.6 + k * 0.62, -7.95, { y: 2.9 + Math.sin(k) * 0.08, solid: false, emissive: '#ffffff', ei: 1, shadow: false }));
      keep('lights', ...lights);
      keep('lamp', r.box(0.08, 0.5, 0.08, '#222', -2.5, -7.4, { y: 0.8, solid: false }), r.box(0.35, 0.12, 0.25, '#ffe6a3', -2.5, -7.3, { y: 1.3, solid: false, emissive: '#ffd27a', ei: 1 }));
      keep('speaker', r.box(0.3, 0.45, 0.25, '#111', -4.4, -7.3, { y: 0.8, solid: false }));
      keep('console', r.box(0.08, 0.9, 1.5, '#0b0b10', -9.95, -1.6, { y: 1.0, solid: false, emissive: '#2747ff', ei: 0.3 }), r.box(0.5, 0.12, 0.35, '#222', -9.6, -1.6, { y: 0.0, solid: false }));
      r.hotspot({ id: 'desk', x: -3.4, z: -5.9, label: 'Your desk', icon: '🖥️', actions: ['HomeStudy'], blurb: 'Study at home (needs a desk lamp).' });
      r.hotspot({ id: 'console', x: -8.7, z: -1.6, label: 'Games', icon: '🎮', actions: ['PlayGames'], blurb: 'Needs a games console from the homeware store.' });
      r.hotspot({ id: 'laundry', x: -6, z: 4.4, label: 'Laundry', icon: '🧺', actions: ['Laundry'], blurb: 'Washing once a week keeps you fresh. £3 a load.' });
      r.box(0.08, 1.2, 1.8, '#f4efe2', 9.85, 3.5, { y: 1, solid: false });
      r.hotspot({ id: 'notices', x: 8.6, z: 3.5, label: 'Notices', icon: '📌', actions: ['Housing'], blurb: 'Accommodation notices and the rent office number.' });
    },
  },

  su: {
    W: 24, D: 20, floor: '#2c2140',
    make(r) {
      // bar
      r.box(11, 1.15, 1.3, '#4a2e1f', -5.5, -7.2);
      r.box(11, 2.2, 0.4, '#2b1a12', -5.5, -9.6, { solid: false });
      for (let k = 0; k < 12; k++) r.box(0.2, 0.5, 0.2, ['#39d98a', '#ffcf3d', '#ff5d6c'][k % 3], -10.5 + k * 0.9, -9.4, { y: 1.3, solid: false, emissive: '#ffffff', ei: 0.2, shadow: false });
      r.npc(-6, -8.4, { face: 0, suit: '#121214' });
      r.hotspot({ id: 'bar', x: -5.5, z: -5.4, label: 'SU bar', icon: '🍻', actions: ['SUHangout'], blurb: 'Drinks, music and your whole year group.' });
      // dance floor with light-up tiles
      const tiles = [];
      for (let i = 0; i < 5; i++) for (let j = 0; j < 4; j++) {
        const m = new THREE.MeshLambertMaterial({ color: '#222', emissive: '#ff4f7b', emissiveIntensity: 0.4 });
        const t = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.05, 1.5), m);
        t.position.set(3.5 + i * 1.6, 0.03, -7 + j * 1.6);
        r.group.add(t); tiles.push(t);
      }
      for (const [x, z] of [[5, -6], [7.5, -4.5], [9, -6.5], [6, -3]]) r.npc(x, z, { kind: 'dance', walk: true });
      const cols = ['#ff4f7b', '#2747ff', '#39d98a', '#ffcf3d', '#8a3dff'];
      r.lights = (dt, now) => tiles.forEach((t, k) => t.material.emissive.set(cols[(k + Math.floor(now / 450)) % cols.length]));
      // societies stall
      r.box(3.6, 0.9, 1.2, '#2747ff', 7, 3.5);
      r.npc(7, 2.3, { face: 0, suit: '#ffcf3d' });
      r.hotspot({ id: 'stall', x: 7, z: 5.2, label: 'Societies stall', icon: '🎭', actions: ['JoinSociety', 'JoinIntlSoc'], blurb: 'Afrobeats Dance, Gaming, Debate, Football and 40 more.' });
      r.box(1, 1.1, 0.8, '#1f2a44', -9.5, 6);
      r.box(0.6, 0.06, 0.12, '#ffcf3d', -9.5, 6, { y: 1.1, solid: false });
      r.hotspot({ id: 'ballot', x: -8, z: 6.6, label: 'Elections & ballot box', icon: '🗳️', actions: ['Elections'], blurb: 'SU and course rep elections every term.' });
      // booths
      for (const x of [-9, -5]) { r.box(2.6, 0.8, 1.2, '#6a3fd1', x, 2); r.npc(x - 0.6, 3.1, { sit: true, face: Math.PI }); r.box(0.8, 0.45, 0.8, '#3e2a63', x + 0.6, 3.1, { solid: false }); r.seat({ x: x + 0.6, z: 3.1, face: Math.PI, kind: 'chair', label: 'a booth', from: [x + 0.6, 4.3] }); }
    },
  },
};

BUILD.degesh = {
  W: 22, D: 16, floor: '#1c1c24',
  make(r) {
    const sign = r.screen(8, 1.6, 0, 3.2, -7.75);
    // one rack per category, with a mannequin wearing a piece from it
    SHOP_CATS.forEach((c, i) => {
      const x = -8.4 + i * 4.2, z = -4.6;
      r.box(0.08, 1.9, 0.08, '#888', x - 1.4, z, { solid: false });
      r.box(0.08, 1.9, 0.08, '#888', x + 1.4, z, { solid: false });
      r.box(2.9, 0.06, 0.06, '#aaa', x, z, { y: 1.85, solid: false });
      const items = OUTFITS.filter(o => (o.cat || 'track') === c.id && !o.secret && !o.drop);
      items.forEach((o, k) => r.box(0.42, c.id === 'cap' || c.id === 'shoes' ? 0.3 : 0.9, 0.5, o.suit, x - 1.1 + k * (2.2 / Math.max(1, items.length - 1)), z, { y: c.id === 'cap' || c.id === 'shoes' ? 1.3 : 0.9, solid: false }));
      r.rects.push({ x0: x - 1.5, x1: x + 1.5, z0: z - 0.4, z1: z + 0.4 });
      const o = items[1] || items[0];
      const look = { skin: '#e8e8e8', hair: '#e8e8e8', hairStyle: 3, suit: '#3a3a44', piping: '#ffffff', top: 'track', cap: null, shoes: null };
      if (c.id === 'cap') look.cap = o.suit; else if (c.id === 'shoes') look.shoes = o.suit; else { look.suit = o.suit; look.piping = o.piping || '#fff'; look.top = c.id; }
      r.npc(x, z + 1.0, { look, face: 0 });
      r.hotspot({ id: 'rack-' + c.id, kind: 'shop', cat: c.id, x, z: z + 2.4, label: c.name, icon: c.icon });
    });
    // till and staff counter (Kemi works here)
    r.box(4, 1.1, 1.2, '#ffcf3d', 7, 4.2);
    r.npc(7, 3.2, { face: 0, look: { skin: '#734a30', hair: '#141010', hairStyle: 2, suit: '#121214', piping: '#ffcf3d', top: 'hoodie', cap: '#1a38d9', shoes: '#fafafa' } });
    r.hotspot({ id: 'staff', x: 3.6, z: 4.6, label: 'Staff counter', icon: '💼', actions: ['DegeshShift', 'TrainerFlip'], blurb: 'Work a shift on the floor, or flip trainers on the resale table.' });
    // mirror
    r.box(0.1, 2.2, 1.6, '#bfe3ff', -10.9, 3, { solid: false, emissive: '#9fd3ff', ei: 0.35 });
    r.hotspot({ id: 'mirror', kind: 'wardrobe', x: -9.6, z: 3, label: 'Mirror (your wardrobe)', icon: '🪞' });

    // ---- the drop wall: three lit frames on the right wall showing the latest real drops ----
    const frames = [];
    for (let k = 0; k < 3; k++) {
      const x = 5.0 + k * 2.45, z = -1.7;
      r.box(2.25, 2.85, 0.14, '#0b0b10', x, z - 0.09, { y: 0.35 });
      const c = document.createElement('canvas'); c.width = 400; c.height = 480;
      const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
      const m = new THREE.Mesh(new THREE.PlaneGeometry(2.05, 2.46), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }));
      m.position.set(x, 1.78, z); r.group.add(m);
      const lamp = new THREE.Mesh(new THREE.CircleGeometry(1.1, 20), new THREE.MeshBasicMaterial({ color: '#fff3c4', transparent: true, opacity: 0.12, depthWrite: false }));
      lamp.rotation.x = -Math.PI / 2; lamp.position.set(x, 0.03, z + 1); r.group.add(lamp);
      frames.push({ c, tex });
    }
    r.hotspot({ id: 'drops', kind: 'drops', x: 7.45, z: 0.4, label: 'New drops', icon: '🆕' });

    // ---- the LIVE wall: a big screen and a ring light where you go live ----
    const live = r.screen(3.4, 2, -7.6, 2.6, -7.75);
    r.cyl(0.05, 1.7, '#222', -6.2, -2.4, { solid: false });
    const ringLight = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.06, 8, 28), new THREE.MeshLambertMaterial({ color: '#fff', emissive: '#ffffff', emissiveIntensity: 1 }));
    ringLight.position.set(-6.2, 1.85, -2.4); r.group.add(ringLight);
    r.hotspot({ id: 'golive', kind: 'live', x: -6.2, z: -1.1, label: 'Go live', icon: '🔴' });
    r.hotspot({ id: 'tiktok', kind: 'tiktok', x: -8.9, z: -1.1, label: 'DEGESH on TikTok', icon: '🎵' });

    const draw = () => {
      const up = Feeds.upcoming;
      const rel = Feeds.released;
      sign.draw('DEGESH', [up ? `Next drop: ${up.name} · ${countdown(up.releaseAt)}` : rel.length ? `Out now: ${rel[0].name}` : 'Muted Chaos · campus store'], '#0b0b10', '#ffcf3d');
      const L = Feeds.live;
      if (L?.on && L.url) live.draw('🔴 LIVE NOW', [L.title || 'DEGESH is live on TikTok', 'Walk up to watch'], '#14010a', '#ff3b5c');
      else live.draw('GO LIVE', ['Stand in the ring light', 'and stream to campus'], '#0b0b10', '#25f4ee');
      const list = [...(up ? [up] : []), ...rel].slice(0, 3);
      frames.forEach((f, k) => {
        const d = list[k];
        const g = f.c.getContext('2d');
        g.fillStyle = '#f2efe8'; g.fillRect(0, 0, 400, 480);
        if (!d) { f.tex.needsUpdate = true; return; }
        drawProduct(g, d, 0, 0, 400, 380);
        const label = () => {
          g.fillStyle = '#0b0b10'; g.fillRect(0, 380, 400, 100);
          g.fillStyle = '#ffffff'; g.font = '800 30px Arial'; g.textAlign = 'center'; g.fillText(d.name.toUpperCase(), 200, 422, 380);
          g.fillStyle = d.releaseAt && d.releaseAt > Date.now() ? '#ffcf3d' : '#39d98a'; g.font = '700 26px Arial';
          g.fillText(d.releaseAt && d.releaseAt > Date.now() ? 'DROPS ' + countdown(d.releaseAt) : `£${(d.price / 100).toFixed(0)}  ·  in store now`, 200, 460, 380);
          f.tex.needsUpdate = true;
        };
        label();
        loadImage(d.image).then(im => { if (im) { drawCover(g, im, 0, 0, 400, 380); label(); } });
      });
    };
    draw();
    Feeds.on(draw);
    setInterval(() => { if (r.group.visible) draw(); }, 60000);
    // spotlights on the floor
    const glow = new THREE.MeshBasicMaterial({ color: '#ffcf3d', transparent: true, opacity: 0.12, depthWrite: false });
    for (let i = 0; i < 5; i++) { const c = new THREE.Mesh(new THREE.CircleGeometry(1.6, 24), glow); c.rotation.x = -Math.PI / 2; c.position.set(-8.4 + i * 4.2, 0.02, -2.6); r.group.add(c); }
  },
};

export function countdown(ms) {
  const t = Math.max(0, ms - Date.now()), d = Math.floor(t / 86400000), h = Math.floor(t / 3600000) % 24, m = Math.floor(t / 60000) % 60;
  return d ? `in ${d}d ${h}h` : h ? `in ${h}h ${m}m` : `in ${m}m`;
}

// ---------- your own place: a studio in Thames Tower, or the shared house on Victoria St ----------
function buildHome(r, house) {
  // floor-to-ceiling window with the city at night
  const view = r.screen(14, 3.2, 0, 2.1, -6.75);
  const vc = view.mesh.material.map.image, vg = vc.getContext('2d');
  const sky = vg.createLinearGradient(0, 0, 0, vc.height); sky.addColorStop(0, '#0b1433'); sky.addColorStop(1, '#3a2a5a');
  vg.fillStyle = sky; vg.fillRect(0, 0, vc.width, vc.height);
  for (let i = 0; i < 40; i++) { const w = 20 + Math.random() * 40, h = 60 + Math.random() * 160; vg.fillStyle = '#141a33'; vg.fillRect(i * 26, vc.height - h, w, h); vg.fillStyle = '#ffd98a'; for (let k = 0; k < 8; k++) if (Math.random() < 0.5) vg.fillRect(i * 26 + 4 + Math.random() * (w - 8), vc.height - h + 8 + Math.random() * (h - 16), 4, 5); }
  view.mesh.material.map.needsUpdate = true;
  // bedroom corner (left): double bed, bedside lamp, wardrobe
  r.box(3, 0.55, 3.6, '#f4f4f4', -6.4, -4.3);
  r.box(3, 0.25, 0.7, '#ffffff', -6.4, -5.8, { y: 0.55, solid: false });
  r.box(3, 0.15, 2.3, house ? '#7a1f2b' : '#1a38d9', -6.4, -3.6, { y: 0.55, solid: false });
  r.box(0.5, 0.5, 0.5, '#6b4528', -4.4, -5.8); r.box(0.25, 0.3, 0.25, '#ffe6a3', -4.4, -5.8, { y: 0.5, solid: false, emissive: '#ffd27a', ei: 1 });
  r.seat({ x: -6.4, z: -3.0, face: 0, kind: 'bed', lieY: 0.8, w: 3, d: 3.6, label: 'your bed', from: [-4.3, -3.2] });
  r.hotspot({ id: 'bed', x: -4.2, z: -2.2, label: 'Bed', icon: '🛏️', actions: ['Sleep'], blurb: 'Your own bed. Proper sleep.' });
  r.box(1.8, 2.4, 0.9, '#3a2a20', -8.6, 0.8);
  r.hotspot({ id: 'wardrobe', kind: 'wardrobe', x: -7.2, z: 1.6, label: 'Wardrobe', icon: '👕' });
  // living room (middle): sofa facing a TV, coffee table, rug
  r.cyl(1.8, 0.03, '#d9cbb2', 0.5, -0.4, { solid: false });
  r.box(3.6, 0.45, 1.1, '#2b2f36', 0.5, 1.6, { solid: false }); r.box(3.6, 0.9, 0.35, '#2b2f36', 0.5, 2.15); r.box(0.35, 0.65, 1.1, '#2b2f36', -1.3, 1.6); r.box(0.35, 0.65, 1.1, '#2b2f36', 2.3, 1.6);
  r.seat({ x: -0.2, z: 1.5, face: Math.PI, kind: 'sofa', label: 'the sofa', from: [-0.2, 0.3] });
  r.seat({ x: 1.2, z: 1.5, face: Math.PI, kind: 'sofa', label: 'the sofa', from: [1.2, 0.3] });
  r.box(1.4, 0.4, 0.8, '#6b4528', 0.5, -0.4);
  r.box(2.6, 0.5, 0.5, '#121214', 0.5, -5.9);
  const tv = r.screen(2.6, 1.4, 0.5, 1.5, -5.6);
  tv.draw('📺', ['Love Island · Match of the Day', 'Bake Off · the news'], '#0b1433', '#ffffff');
  r.hotspot({ id: 'tv', x: 0.5, z: 0.4, label: 'Watch TV', icon: '📺', actions: ['WatchTV'], blurb: 'Feet up. The best kind of rest.' });
  // kitchen (right): counter, hob, fridge, little table
  r.box(5, 1, 1, '#e8e4da', 6.3, -5.9); r.box(0.8, 0.05, 0.6, '#222', 5.2, -5.9, { y: 1, solid: false });
  r.box(0.9, 2, 0.9, '#d9d9d9', 8.9, -5.9);
  r.cyl(0.7, 0.75, '#8a6a4a', 6.6, -2.4);
  for (const [x, z, f] of [[5.5, -2.4, Math.PI / 2], [7.7, -2.4, -Math.PI / 2]]) { r.box(0.55, 0.45, 0.55, '#3a3f4a', x, z, { solid: false }); r.seat({ x, z, face: f, kind: 'chair', label: 'a chair', from: [x + (f > 0 ? -0.9 : 0.9), z] }); }
  r.hotspot({ id: 'kitchen', x: 6.3, z: -4.5, label: 'Kitchen', icon: '🍳', actions: ['Cook', 'HostParty'], blurb: 'Cook your groceries, or have people over after 20:00.' });
  // bathroom door and desk
  r.box(1.2, 2.2, 0.1, '#f4efe2', 8.9, 1.5, { solid: false });
  r.hotspot({ id: 'shower', x: 8.3, z: 2.6, label: 'Bathroom', icon: '🚿', actions: ['Shower'], blurb: 'Your own bathroom. No queue.' });
  r.box(1.8, 0.8, 0.8, '#6b4528', -8.4, 4.3); r.box(0.9, 0.5, 0.1, '#111', -8.4, 4.0, { y: 0.8, solid: false, emissive: '#5b8cff', ei: 0.8 });
  r.box(0.55, 0.45, 0.55, '#2b2f36', -8.4, 5.2, { solid: false });
  r.seat({ x: -8.4, z: 5.2, face: Math.PI, kind: 'chair', label: 'your desk chair', from: [-7.2, 5.4] });
  r.hotspot({ id: 'desk', x: -6.9, z: 4.4, label: 'Desk', icon: '🖥️', actions: ['HomeStudy', 'PlayGames'], blurb: 'Study (with a desk lamp) or game (with a console).' });
  if (house) { r.npc(6.6, -1.4, { sit: true, face: Math.PI }); r.npc(2.8, -0.6, { face: -Math.PI / 2 }); }
  // decor you buy shows up here too
  const D = r.decor = {};
  const keep = (id, ...meshes) => { D[id] = meshes; meshes.forEach(m => { m.visible = false; }); };
  keep('poster', r.box(1.6, 1.1, 0.05, '#ffcf3d', -8.2, -6.9, { y: 1.8, solid: false, shadow: false }));
  keep('plant', r.cyl(0.28, 0.5, '#8a5a3b', 3.6, 2.4, { solid: false }), r.cyl(0.45, 1.0, '#2f7d3a', 3.6, 2.4, { y: 0.5, solid: false }));
  keep('rug', r.cyl(1.2, 0.04, '#f4efe2', -6.4, -1.3, { solid: false }));
  const lights = [];
  for (let k = 0; k < 14; k++) lights.push(r.box(0.08, 0.08, 0.08, ['#ffcf3d', '#ff4f7b', '#39d98a', '#5b8cff'][k % 4], -9 + k * 1.3, -6.9, { y: 3.6, solid: false, emissive: '#ffffff', ei: 1, shadow: false }));
  keep('lights', ...lights);
  keep('lamp', r.box(0.35, 0.12, 0.25, '#ffe6a3', -8.4, 4.4, { y: 1.2, solid: false, emissive: '#ffd27a', ei: 1 }));
  keep('speaker', r.box(0.3, 0.45, 0.25, '#111', -0.9, -5.9, { y: 0.5, solid: false }));
  keep('console', r.box(0.5, 0.12, 0.35, '#222', 1.6, -5.9, { y: 0.5, solid: false }));
}
BUILD.tower = { W: 20, D: 14, floor: '#c9b48f', make(r) { buildHome(r, false); } };
BUILD.vichouse = { W: 20, D: 14, floor: '#a98a64', make(r) { buildHome(r, true); } };

// ---------- Westway Arena and the Laugh Factory ----------
BUILD.arena = {
  W: 28, D: 20, floor: '#11131c',
  make(r) {
    // stage with a giant LED screen and speaker stacks
    r.box(18, 1.2, 5, '#1b1d26', 0, -7.3);
    r.stage = r.screen(14, 5, 0, 5.4, -9.75);
    for (const sx of [-10.5, 10.5]) { r.box(2, 4.5, 2, '#08080b', sx, -7.6); r.box(1.6, 3.5, 1.6, '#08080b', sx, -5.2); }
    const performer = r.npc(0, -7.2, { face: 0, kind: 'dance', walk: true, look: { skin: '#5a3825', hair: '#141010', hairStyle: 1, suit: '#121214', piping: '#ffcf3d', top: 'track', cap: null, shoes: '#fafafa' } });
    performer.stage = true;
    for (const x of [-4, 4]) { const n = r.npc(x, -8.3, { face: 0, kind: 'dance', walk: true, suit: x < 0 ? '#e5484d' : '#2747ff' }); n.stage = true; }
    // barrier and the crowd
    r.box(16, 1, 0.3, '#9aa0a6', 0, -4.2);
    for (let i = 0; i < 18; i++) r.npc(-7 + (i % 6) * 2.8 + (Math.floor(i / 6) % 2) * 1.2, -2.8 + Math.floor(i / 6) * 1.7, { face: Math.PI, kind: 'dance', walk: true });
    r.hotspot({ id: 'show', kind: 'show', x: 0, z: 3.4, label: 'Watch the show', icon: '🎤' });
    // bar and merch
    r.box(1.3, 1.15, 6, '#3a2a20', -13, 3);
    r.npc(-13.5, 3, { face: Math.PI / 2, suit: '#121214' });
    r.hotspot({ id: 'bar', x: -11.2, z: 3, label: 'Bar', icon: '🍹', actions: ['ClubDrink'], blurb: 'Drinks and soft drinks.' });
    r.box(4, 1.1, 1.2, '#c8102e', 10.5, 2.6);
    r.npc(10.5, 1.6, { face: 0, suit: '#c8102e' });
    r.hotspot({ id: 'merch', x: 10.5, z: 4.2, label: 'Merch stand', icon: '👕', actions: ['ShowMerch'], blurb: 'Official tour tees and posters.' });
    r.hotspot({ id: 'golive', kind: 'live', x: 6, z: 4.6, label: 'Go live', icon: '🔴' });
    // light show
    const beams = [];
    for (let k = 0; k < 6; k++) {
      const m = new THREE.Mesh(new THREE.ConeGeometry(1.6, 9, 16, 1, true), new THREE.MeshBasicMaterial({ color: ['#ff3df0', '#2747ff', '#39d98a', '#ffcf3d', '#ff4f7b', '#4cc3ff'][k], transparent: true, opacity: 0.13, depthWrite: false, side: THREE.DoubleSide }));
      m.position.set(-10 + k * 4, 6, -6); r.group.add(m); beams.push(m);
    }
    r.lights = (dt, now) => beams.forEach((m, k) => { m.rotation.z = Math.sin(now / 700 + k) * 0.5; m.rotation.x = Math.cos(now / 900 + k * 0.7) * 0.35 + 0.15; });
  },
};
BUILD.comedy = {
  W: 20, D: 16, floor: '#2a1c14',
  make(r) {
    r.box(8, 0.6, 3.4, '#3a1f12', 0, -6);
    r.stage = r.screen(6, 1.8, 0, 3.4, -7.75);
    const spot = new THREE.Mesh(new THREE.CircleGeometry(1.3, 24), new THREE.MeshBasicMaterial({ color: '#fff3c4', transparent: true, opacity: 0.22, depthWrite: false }));
    spot.rotation.x = -Math.PI / 2; spot.position.set(0, 0.62, -6); r.group.add(spot);
    r.cyl(0.04, 1.5, '#111', 0.6, -5.4, { solid: false, y: 0.6 });
    const comic = r.npc(0, -6.2, { face: 0, kind: 'lecturer', look: { skin: '#734a30', hair: '#141010', hairStyle: 4, suit: '#6a3fd1', piping: '#ffcf3d', top: 'tee' } });
    comic.c.position.y = 0.6; comic.stage = true;
    for (const [x, z] of [[-5, -1.5], [0, -1], [5, -1.5], [-6, 2.5], [-1.5, 2.8], [3.5, 2.6], [7, 1]]) {
      r.cyl(0.6, 0.75, '#5a3d27', x, z);
      r.npc(x - 0.9, z + 0.2, { sit: true, face: Math.PI });
      r.npc(x + 0.9, z + 0.2, { sit: true, face: Math.PI });
    }
    for (const [x, z] of [[-3, 5.2], [3, 5.2]]) { r.box(0.6, 0.45, 0.6, '#5a3d27', x, z, { solid: false }); r.seat({ x, z, face: Math.PI, kind: 'chair', label: 'a seat', from: [x, 6.3] }); }
    r.hotspot({ id: 'show', kind: 'show', x: 0, z: 5, label: 'Watch the show', icon: '😂' });
    r.box(1.2, 1.1, 5, '#3a2a20', -9, 3.5);
    r.hotspot({ id: 'bar', x: -7.4, z: 3.5, label: 'Bar', icon: '🍹', actions: ['ClubDrink'], blurb: 'Drinks and soft drinks.' });
  },
};

// ---------- clubs: same layout, different vibe ----------
const CLUB_THEMES = {
  afro: { title: 'PECKHAM SOCIAL', sub: 'Afrobeats · Amapiano', floor: '#1b1410', cols: ['#39d98a', '#ffcf3d', '#e5484d', '#ffffff'], dj: '#121214' },
  grime: { title: 'THE SHED', sub: 'Grime · UK Rap · Drill', floor: '#111214', cols: ['#e5484d', '#f2f2f2', '#2747ff', '#888888'], dj: '#121214' },
  dancehall: { title: 'NOTTING HILL YARD', sub: 'Dancehall · Soca', floor: '#14231a', cols: ['#39d98a', '#ffcf3d', '#e5484d', '#121214'], dj: '#1f8a5b' },
  bhangra: { title: 'SOUTHALL PALACE', sub: 'Bhangra · Desi Beats', floor: '#2a0f24', cols: ['#ff9a3d', '#ff4f7b', '#ffcf3d', '#39d98a'], dj: '#7a1f6b' },
  house: { title: 'WAREHOUSE 9', sub: 'House · Techno', floor: '#0b0d16', cols: ['#2747ff', '#8a3dff', '#4cc3ff', '#ffffff'], dj: '#121214' },
  lofi: { title: 'SOHO JAZZ CELLAR', sub: 'Lo-fi · Jazz', floor: '#1c140f', cols: ['#ffb36b', '#c9a27a', '#5b8cff', '#ffcf3d'], dj: '#5a3d27', chill: true },
};
for (const [genre, th] of Object.entries(CLUB_THEMES)) {
  BUILD['club-' + genre] = {
    W: 22, D: 18, floor: th.floor,
    make(r) {
      r.genre = genre;
      const sign = r.screen(10, 2.4, 0, 3.0, -8.75);
      sign.draw(th.title, [th.sub], '#05060a', th.cols[0]);
      // DJ booth
      r.box(5, 1.1, 1.4, '#121214', 0, -6.8);
      r.box(1.2, 0.08, 0.8, '#333', -1.2, -6.8, { y: 1.1, solid: false, emissive: th.cols[2], ei: 0.6 });
      r.box(1.2, 0.08, 0.8, '#333', 1.2, -6.8, { y: 1.1, solid: false, emissive: th.cols[2], ei: 0.6 });
      for (const sx of [-3.8, 3.8]) r.box(1, 2.2, 1, '#0b0b0f', sx, -7.6);
      r.npc(0, -7.9, { face: 0, look: { skin: '#734a30', hair: '#141010', hairStyle: 1, suit: th.dj, piping: th.cols[1], top: 'hoodie', cap: th.cols[0] } , kind: 'dance', walk: true });
      r.hotspot({ id: 'dj', x: 0, z: -5.2, label: 'DJ', icon: '🎧', actions: ['RequestSong'], blurb: `${th.title}: ${th.sub}. Request your tune.` });
      // bar on the left
      r.box(1.3, 1.15, 8, '#3a2a20', -9.4, -1);
      for (let k = 0; k < 8; k++) r.box(0.18, 0.45, 0.18, th.cols[k % 4], -10.6, -4.5 + k, { y: 1.3, solid: false, emissive: '#ffffff', ei: 0.25, shadow: false });
      r.npc(-10.4, -1, { face: Math.PI / 2, suit: '#121214' });
      r.hotspot({ id: 'bar', x: -7.6, z: -1, label: 'Bar', icon: '🍹', actions: ['ClubDrink'], blurb: 'Drinks and soft drinks. Pace yourself.' });
      const tiles = [];
      if (th.chill) {
        // sofas and little tables instead of a dance floor
        for (const [x, z] of [[2, -2], [6, -2], [2, 2.5], [6, 2.5]]) {
          r.box(2.4, 0.5, 0.9, th.cols[1], x, z - 0.9); r.cyl(0.5, 0.6, '#3a2a20', x, z);
          r.npc(x - 0.6, z - 1.3, { sit: true, face: 0 });
        }
        r.hotspot({ id: 'dance', x: 4, z: 5.2, label: 'Chill with the music', icon: '🎷', actions: ['ClubDance'], blurb: 'Low lights, live keys, good company.' });
      } else {
        for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) {
          const m = new THREE.MeshLambertMaterial({ color: '#111', emissive: th.cols[(i + j) % 4], emissiveIntensity: 0.5 });
          const t = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.05, 1.5), m);
          t.position.set(-1.5 + i * 1.6, 0.03, -3.4 + j * 1.6); r.group.add(t); tiles.push(t);
        }
        for (const [x, z] of [[-0.5, -2.5], [2, -1.5], [4.5, -2.8], [1, 0.5], [6, 0], [3.2, 1.6], [-1, 1.8]]) r.npc(x, z, { kind: 'dance', walk: true });
        r.hotspot({ id: 'dance', x: 2.8, z: 3.8, label: 'Dance floor', icon: '💃', actions: ['ClubDance'], blurb: `${th.sub} all night.` });
      }
      // booths on the right
      for (const z of [-4, 0, 4]) { r.box(1.2, 0.45, 2.2, th.cols[1], 9.8, z, { solid: false }); r.box(0.4, 1.1, 2.2, th.cols[1], 10.4, z); r.seat({ x: 9.7, z, face: -Math.PI / 2, kind: 'sofa', label: 'a booth', from: [8.4, z] }); }
      // moving coloured lights
      const spots = [];
      for (let k = 0; k < 4; k++) {
        const c = new THREE.Mesh(new THREE.CircleGeometry(1.4, 20), new THREE.MeshBasicMaterial({ color: th.cols[k], transparent: true, opacity: 0.22, depthWrite: false }));
        c.rotation.x = -Math.PI / 2; c.position.y = 0.06; r.group.add(c); spots.push(c);
      }
      r.lights = (dt, now) => {
        const beat = Math.floor(now / 470);
        tiles.forEach((t, k) => t.material.emissive.set(th.cols[(k + beat) % 4]));
        spots.forEach((c, k) => { c.position.x = 2 + Math.sin(now / 900 + k * 1.6) * 5; c.position.z = -1 + Math.cos(now / 1100 + k) * 4; });
      };
    },
  };
}

export function hasInterior(id) { return id in ORIGINS; }
