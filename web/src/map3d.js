// The 3D map: the live city seen from above (like a drone over London), with a tappable label on
// every place. Drag to pan, pinch / scroll to zoom, jump between areas, tap a place for Go / GPS /
// Cab / Tube. The flat 2D map is still one tap away.
import * as THREE from 'three';
import { PLACES } from './data.js';
import { regionOf } from './city.js';
import { LondonMap, toMap } from './londonmap.js';

const ICONS = {
  halls: '🏠', lecture: '🎓', library: '📚', su: '🍻', gym: '🏋️', bakery: '🥐', canteen: '🍽️', services: '🧑‍💼', sports: '⚽',
  degesh: '🧢', bus: '🚌', station: '🚇', 'tube-sb': '🚇', 'tube-wc': '🚇', 'tube-ma': '🚇', police: '👮', bank: '🏦', freshmart: '🛒',
  arena: '🏟️', comedy: '🎤', boxoffice: '🎟️', tower: '🏢', vichouse: '🏠', flat: '😈', adagency: '📢', jewellers: '💎',
  'ma-hotel': '🏨', 'ma-store': '🛍️', 'ma-cinema': '🎬', 'ma-grill': '🥙', 'ma-cafe': '☕', 'ma-boats': '🚣', 'ma-speakers': '📣',
};
const iconFor = p => ICONS[p.id] || (p.club ? '🪩' : p.tube ? '🚇' : p.home !== undefined ? '🏠' : /food|kitchen|wok|pie|grill|chicken|cafe/i.test(p.name) ? '🍴' : /shop|store|mart|market/i.test(p.name) ? '🛍️' : '📍');
// Big places stay labelled when you zoom right out.
const MAJOR = new Set(['halls', 'lecture', 'library', 'su', 'station', 'bus', 'degesh', 'arena', 'police', 'tower', 'freshmart', 'tube-sb', 'tube-wc', 'tube-ma', 'ma-store', 'ma-hotel', 'ma-speakers']);

const LANDMARKS = [
  ['Marble Arch', '🏛️', 100, 11, 106], ['Hyde Park', '🌳', 80, 4, 150], ['The Serpentine', '🦢', 82, 2, 175],
  ['Big Ben', '🕰️', 20, 30, -98], ['London Eye', '🎡', 66, 44, -96], ["St Paul's", '⛪', 112, 26, -108], ['The Shard', '🔺', 162, 40, -112], ['River Thames', '🌊', 120, 2, -75],
];

export const AREAS = [
  { id: 'campus', name: 'Ealing campus', x: 0, z: -2, dist: 150 },
  { id: 'sb', name: "Shepherd's Bush", x: 96, z: 0, dist: 130 },
  { id: 'wc', name: 'White City', x: 160, z: 0, dist: 120 },
  { id: 'ma', name: 'Marble Arch', x: 136, z: 142, dist: 120 },
  { id: 'hyde', name: 'Hyde Park', x: 86, z: 150, dist: 110 },
  { id: 'all', name: 'The whole map', x: 66, z: 48, dist: 300 },
];

export class Map3D {
  constructor(o) {
    // o: { camera, scene, renderer, player, game, home(), here(), onWalk(p), onWaypoint(p), onCab(p), onTube(), quote(at), open2d(), online(), money(), time() }
    this.o = o;
    this.active = false;
    this.target = new THREE.Vector3();
    this.dist = 150; this.yaw = 0; this.pitch = 1.02;
    this.names = true;
    const el = this.el = document.createElement('div');
    el.id = 'map3d'; el.className = 'hidden';
    el.innerHTML = `
      <div class="m3-top"><span class="m3-time"></span><span class="m3-on"></span><span class="m3-money"></span><button class="m3-x" aria-label="Close map">✕</button></div>
      <div class="m3-bar">
        <label class="m3-area">📍 <select aria-label="Jump to an area">${AREAS.map(a => `<option value="${a.id}">${a.name}</option>`).join('')}</select></label>
        <button class="m3-mode">🛰️<span class="w"> 3D</span></button><button class="m3-names on">🏷️<span class="w"> Names</span></button><button class="m3-me">🧍<span class="w"> Me</span></button>
      </div>
      <div class="m3-labels"></div>
      <div class="m3-card hidden"></div>
      <div class="m3-zoom"><button data-z="0.8">＋</button><button data-z="1.25">－</button></div>`;
    document.body.appendChild(el);
    this.labelsEl = el.querySelector('.m3-labels');
    // The flat London street map (default) and the live 3D view.
    this.mode = 'map';
    try { this.mode = localStorage.getItem('freshers_mapmode') || 'map'; } catch { /* ignore */ }
    this.flat = new LondonMap(el, { here: () => o.here(), heading: () => o.player?.rotation.y || 0, waypoint: () => o.waypoint?.(), onPick: t => this.pick(t) });
    const modeBtn = el.querySelector('.m3-mode');
    this.setMode = m => {
      this.mode = m; try { localStorage.setItem('freshers_mapmode', m); } catch { /* ignore */ }
      this.flat.show(m === 'map'); this.labelsEl.style.display = m === 'map' ? 'none' : '';
      modeBtn.innerHTML = m === 'map' ? '🛰️<span class="w"> 3D</span>' : '🗺️<span class="w"> Map</span>';
      el.querySelector('.m3-names').style.display = m === 'map' ? 'none' : '';
    };
    modeBtn.onclick = () => this.setMode(this.mode === 'map' ? '3d' : 'map');
    this.card = el.querySelector('.m3-card');
    this.labels = PLACES.filter(p => !p.virtual).map(p => {
      const b = document.createElement('button');
      b.className = 'm3l' + (MAJOR.has(p.id) ? ' major' : '');
      b.innerHTML = `<i>${iconFor(p)}</i><span>${esc(p.tube ? p.name.replace(' ⊖', '') + ' Station' : p.name)}</span>`;
      b.onclick = e => { e.stopPropagation(); this.pick(p); };
      this.labelsEl.appendChild(b);
      return { p, b, y: (p.h || 4) + 2.2 };
    });
    // famous landmarks get labels too (they're scenery, so tapping just flies there)
    for (const [name, icon, x, y, z] of LANDMARKS) {
      const b = document.createElement('button');
      b.className = 'm3l lm major';
      b.innerHTML = `<i>${icon}</i><span>${esc(name)}</span>`;
      b.onclick = e => { e.stopPropagation(); this.fly(x, z, Math.min(this.wantDist, 110)); };
      this.labelsEl.appendChild(b);
      this.labels.push({ p: { door: [x, z], z }, b, y });
    }
    this.me = document.createElement('div'); this.me.className = 'm3me'; this.me.innerHTML = '<b>YOU</b>'; this.labelsEl.appendChild(this.me);
    el.querySelector('.m3-x').onclick = () => this.close();
    el.querySelector('.m3-me').onclick = () => { const [x, z] = o.here(); this.fly(x, z, 70); this.flat.centerOn(...toMap(x, z), 3); };
    el.querySelector('.m3-names').onclick = e => { this.names = !this.names; e.currentTarget.classList.toggle('on', this.names); };
    el.querySelector('select').onchange = e => { const a = AREAS.find(x => x.id === e.target.value); this.fly(a.x, a.z, a.dist); this.flat.centerOn(...(a.id === 'all' ? [210, 10] : toMap(a.x, a.z)), a.id === 'all' ? 0.75 : 2.2); };
    el.querySelectorAll('[data-z]').forEach(b => b.onclick = () => { this.zoomTo(this.dist * Number(b.dataset.z)); this.flat.zoom(1 / Number(b.dataset.z)); });
    this.bindInput();
  }

  open(focus = null) {
    const [x, z] = focus || this.o.here();
    this.active = true;
    this.el.classList.remove('hidden');
    document.body.classList.add('map3d-on');
    this.target.set(x, 0, z); this.want = this.target.clone();
    this.setMode(this.mode); { const [mx, mz] = toMap(x, z); this.flat.cx = mx; this.flat.cz = mz; this.flat.s = 2.6; this.flat.want = null; }
    this.dist = this.wantDist = 120;
    this.card.classList.add('hidden');
    const area = AREAS.slice(0, 5).sort((a, b) => Math.hypot(a.x - x, a.z - z) - Math.hypot(b.x - x, b.z - z))[0];
    this.el.querySelector('select').value = area.id;
    this.fogWas = [this.o.scene.fog.near, this.o.scene.fog.far];
    this.o.camera.far = 1200; this.o.camera.updateProjectionMatrix();
    this.refreshTop();
    clearInterval(this.topT); this.topT = setInterval(() => this.refreshTop(), 1000);
  }
  close() {
    if (!this.active) return;
    this.active = false;
    this.el.classList.add('hidden');
    document.body.classList.remove('map3d-on');
    this.o.scene.fog.near = this.fogWas[0]; this.o.scene.fog.far = this.fogWas[1];
    this.o.camera.far = 600; this.o.camera.updateProjectionMatrix();
    clearInterval(this.topT);
  }
  refreshTop() {
    this.el.querySelector('.m3-time').textContent = this.o.time();
    const n = this.o.online();
    this.el.querySelector('.m3-on').innerHTML = `<i class="dot"></i> ${n} online`;
    this.el.querySelector('.m3-money').textContent = this.o.money();
  }
  fly(x, z, dist) { this.want = new THREE.Vector3(x, 0, z); this.wantDist = dist ?? this.wantDist; this.card.classList.add('hidden'); }
  zoomTo(d) { this.wantDist = THREE.MathUtils.clamp(d, 35, 300); }

  bindInput() {
    const el = this.el, pts = new Map();
    let moved = 0, pinch = 0;
    el.addEventListener('pointerdown', e => {
      if (e.target.closest('button, select, label, .m3-card')) return;
      el.setPointerCapture(e.pointerId); pts.set(e.pointerId, { x: e.clientX, y: e.clientY }); moved = 0;
      if (pts.size === 2) { const [a, b] = [...pts.values()]; pinch = Math.hypot(a.x - b.x, a.y - b.y); }
    });
    el.addEventListener('pointermove', e => {
      const p = pts.get(e.pointerId); if (!p) return;
      if (pts.size === 2) {
        p.x = e.clientX; p.y = e.clientY;
        const [a, b] = [...pts.values()], d = Math.hypot(a.x - b.x, a.y - b.y);
        if (pinch && this.mode === 'map') this.flat.zoom(d / pinch, (a.x + b.x) / 2, (a.y + b.y) / 2);
        else if (pinch) { this.wantDist = THREE.MathUtils.clamp(this.wantDist * pinch / d, 35, 300); this.dist = this.wantDist; }
        pinch = d; moved = 99; return;
      }
      const dx = e.clientX - p.x, dy = e.clientY - p.y; moved += Math.abs(dx) + Math.abs(dy);
      p.x = e.clientX; p.y = e.clientY;
      if (this.mode === 'map') { this.flat.pan(dx, dy); return; }
      // pan: one screen pixel moves the map by roughly the visible width / screen width
      const k = this.dist * 1.25 / Math.max(400, innerHeight);
      const c = Math.cos(this.yaw), s = Math.sin(this.yaw);
      this.want.x -= (dx * c + dy * s / Math.cos(this.pitch) * 0.5) * k;
      this.want.z -= (-dx * s + dy * c / Math.cos(this.pitch) * 0.5) * k;
      this.want.x = THREE.MathUtils.clamp(this.want.x, -70, 200); this.want.z = THREE.MathUtils.clamp(this.want.z, -90, 185);
      this.target.copy(this.want);
    });
    const up = e => {
      const had = pts.has(e.pointerId); pts.delete(e.pointerId); pinch = 0;
      if (had && moved < 8 && pts.size === 0 && !e.target.closest('button, select, label, .m3-card')) {
        if (this.mode === 'map') { const r = this.flat.c.getBoundingClientRect(); this.flat.tap(e.clientX - r.left, e.clientY - r.top); }
        else this.tapGround(e.clientX, e.clientY);
      }
    };
    el.addEventListener('pointerup', up); el.addEventListener('pointercancel', e => pts.delete(e.pointerId));
    el.addEventListener('wheel', e => { e.preventDefault(); if (this.mode === 'map') this.flat.zoom(e.deltaY > 0 ? 0.87 : 1.15, e.clientX, e.clientY); else this.zoomTo(this.wantDist * (e.deltaY > 0 ? 1.15 : 0.87)); }, { passive: false });
  }

  /** Tapping a building picks it; tapping empty ground drops a pin. */
  tapGround(cx, cy) {
    const r = this.o.renderer.domElement.getBoundingClientRect();
    const ray = new THREE.Raycaster();
    ray.setFromCamera(new THREE.Vector2(((cx - r.left) / r.width) * 2 - 1, -((cy - r.top) / r.height) * 2 + 1), this.o.camera);
    const hit = ray.intersectObjects(this.o.placeMeshes(), false)[0];
    if (hit?.object.userData.place) return this.pick(hit.object.userData.place);
    const g = ray.intersectObject(this.o.ground(), false)[0];
    if (g) this.pick([g.point.x, g.point.z]);
  }

  pick(t) {
    const o = this.o, isPlace = !Array.isArray(t);
    const at = isPlace ? t.door : t, me = o.here();
    const d = Math.round(Math.hypot(me[0] - at[0], me[1] - at[1]));
    const across = regionOf(me[0], me[1]) !== regionOf(at[0], at[1]);
    const walkMin = Math.max(1, Math.round(d / 5.2 / 60 * 2));
    const q = o.quote(at);
    this.card.innerHTML = `<div class="m3c-h">${isPlace ? `<i>${iconFor(t)}</i>` : '<i>📍</i>'}<div><b>${isPlace ? esc(t.name) : 'Dropped pin'}</b><small>${isPlace ? esc(t.blurb || '') : 'Somewhere on the map'}</small></div><button class="m3c-x" aria-label="Close">✕</button></div>
      <div class="m3c-meta">${across ? '🚇 Across London · tap Go to pick Tube, cab or car' : `${d} m away · about ${walkMin} min on foot`}</div>
      <div class="m3c-acts"><button data-a="walk" class="gold">🧭 Go</button>${across ? '' : '<button data-a="pin">📍 GPS</button>'}</div>`;
    this.card.classList.remove('hidden');
    this.card.querySelector('.m3c-x').onclick = () => this.card.classList.add('hidden');
    this.card.querySelectorAll('[data-a]').forEach(b => b.onclick = () => {
      const a = b.dataset.a;
      this.close();
      if (a === 'walk') o.onWalk(t);
      if (a === 'pin') o.onWaypoint(t);
      if (a === 'cab') o.onCab(t);
      if (a === 'tube') o.onTube();
    });
    this.fly(at[0], at[1]);
    this.card.classList.remove('hidden');
  }

  /** Called every frame instead of the normal camera while the map is open. */
  update(dt) {
    if (!this.active) return;
    if (this.mode === 'map') this.flat.draw(dt);
    const cam = this.o.camera, scene = this.o.scene;
    this.target.lerp(this.want, Math.min(1, dt * 5));
    this.dist += (this.wantDist - this.dist) * Math.min(1, dt * 5);
    scene.fog.near = this.dist * 1.6; scene.fog.far = this.dist * 4.2;
    const cp = Math.cos(this.pitch), sp = Math.sin(this.pitch);
    cam.position.set(this.target.x + Math.sin(this.yaw) * this.dist * cp, this.dist * sp, this.target.z + Math.cos(this.yaw) * this.dist * cp);
    cam.lookAt(this.target);
    // labels follow their buildings on screen
    const W = innerWidth, H = innerHeight, v = new THREE.Vector3(), far = this.dist > 170;
    const placed = [];
    for (const L of this.labels) {
      const p = L.p;
      v.set(p.door[0], L.y, (p.z + p.door[1]) / 2).project(cam);
      const x = (v.x + 1) / 2 * W, y = (1 - v.y) / 2 * H;
      let show = this.names && v.z < 1 && x > -60 && x < W + 60 && y > (W < 600 ? 150 : 140) && y < H + 20 && (!far || L.b.classList.contains('major'));
      // don't let labels pile up on top of each other
      if (show && placed.some(q => Math.abs(q[0] - x) < 70 && Math.abs(q[1] - y) < 22)) show = L.b.classList.contains('major') && !far;
      if (show) placed.push([x, y]);
      L.b.style.display = show ? '' : 'none';
      if (show) L.b.style.transform = `translate(${x | 0}px, ${y | 0}px) translate(-50%, -100%)`;
    }
    const [hx, hz] = this.o.here();
    v.set(hx, 2.4, hz).project(cam);
    this.me.style.transform = `translate(${((v.x + 1) / 2 * W) | 0}px, ${((1 - v.y) / 2 * H) | 0}px) translate(-50%, -100%)`;
  }
}
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
