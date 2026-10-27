// Public transport that runs on a timetable: the 207 bus (campus -> Shepherd's Bush -> White City
// and back) that you can ride on the top deck, the Central line train pulling into Ealing Broadway,
// and London "Countdown" boards at every stop and station.
import * as THREE from 'three';
import { useBusModel } from './busmodel.js';

// The 207 route, driving on the left. Stops: campus stand, Shepherd's Bush, White City.
export const ROUTE = [
  { p: [52, -11.6], stop: 'campus', dwell: 14 }, { p: [60, -11.6] }, { p: [65, -7.5] }, { p: [70, -2] },
  { p: [97, -2], stop: 'sb', dwell: 8 }, { p: [158, -2], stop: 'wc', dwell: 8 },
  { p: [175, -2] }, { p: [179, 0] }, { p: [175, 2] }, { p: [70, 2] }, { p: [65, -3] }, { p: [60, -10] },
];
export const BUS_STOPS = {
  campus: { name: 'Campus (Bus Stop)', out: [52, -4.6], pole: [56.5, -5.4] },
  sb: { name: "Shepherd's Bush", out: [97, -5.6], pole: [93.5, -5.6] },
  wc: { name: 'White City', out: [158, -5.6], pole: [154.5, -5.6] },
};
const BUS_SPEED = 9;
const TRAIN = { cycle: 74, in: 9, dwell: 30, out: 9, x: -50, far: -104 }; // seconds; Ealing Broadway is the end of the line

export function buildTransit(scene, world) {
  // ---------- the bus ----------
  const bus = world.bus;
  bus.traverse(m => { if (m.material?.emissive && m.material.color.getHexString() === '1b2433') { m.material.transparent = true; m.material.opacity = 0.55; } });
  // ---------- inside the bus: two decks of seats, poles, stairs, the driver and the card reader ----------
  // Hidden until you ride; when you're on board the shell goes see-through and this stays solid.
  const inner = new THREE.Group(); inner.visible = false; inner.userData.keep = true;
  const M = c => new THREE.MeshLambertMaterial({ color: c });
  const floorM = M('#4a4f5c'), seatM = M('#3b2a7a'), seatTop = M('#c8102e'), poleM = M('#ffcf3d'), skin = M('#8d5a3b'), shirt = M('#2b3a55'), readerM = M('#ffd400');
  const ibox = (w, h, d, m, x, y, z) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(x, y, z); inner.add(b); return b; };
  ibox(9.2, 0.08, 2.4, floorM, 0, 0.36, 0);      // lower floor
  ibox(9.2, 0.08, 2.4, floorM, 0, 2.38, 0);      // upper floor
  const SLOTS = [];
  for (let i = 0; i < 6; i++) for (const z of [-0.6, 0.6]) {   // top deck
    const x = 3.6 - i * 1.25;
    ibox(0.45, 0.42, 0.95, seatM, x, 2.63, z); ibox(0.12, 0.6, 0.95, seatTop, x - 0.28, 3.01, z);
    SLOTS.push({ x: x + 0.05, y: 2.42, z, deck: 'top' });
  }
  for (let i = 0; i < 4; i++) for (const z of [-0.6, 0.6]) {   // lower deck (behind the doors)
    const x = 0.6 - i * 1.25;
    ibox(0.45, 0.42, 0.95, seatM, x, 0.61, z); ibox(0.12, 0.6, 0.95, seatTop, x - 0.28, 0.99, z);
    SLOTS.push({ x: x + 0.05, y: 0.4, z, deck: 'lower' });
  }
  for (const x of [3.2, 1.6, -0.6, -3]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 2.0, 8), poleM); p.position.set(x, 1.38, 0); inner.add(p); }
  for (let k = 0; k < 6; k++) ibox(0.45, 0.08, 0.9, floorM, -3.2 - k * 0.32, 0.6 + k * 0.36, -0.6); // stairs at the back
  // driver in the cab at the front, and the yellow reader by the door
  ibox(0.5, 0.6, 0.6, shirt, 4.05, 0.85, 0.6); const hd = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 8), skin); hd.position.set(4.05, 1.32, 0.6); inner.add(hd);
  ibox(0.12, 1.1, 1.0, M('#1f2633'), 3.55, 0.85, 0.6);
  ibox(0.18, 0.24, 0.12, readerM, 3.4, 1.05, -0.35);
  bus.add(inner);
  useBusModel(bus, { forward: 'x', dest: '207 White City', own: true, windowMats: world.windowMats });
  // two passengers on the top deck
  const legs = [];
  for (let i = 0; i < ROUTE.length - 1; i++) {
    const a = ROUTE[i].p, b = ROUTE[i + 1].p;
    legs.push({ a, b, len: Math.hypot(b[0] - a[0], b[1] - a[1]), from: ROUTE[i] });
  }
  const last = ROUTE[ROUTE.length - 1].p, first = ROUTE[0].p;
  legs.push({ a: last, b: first, len: Math.hypot(first[0] - last[0], first[1] - last[1]), from: ROUTE[ROUTE.length - 1] });
  const B = { leg: 0, t: 0, wait: ROUTE[0].dwell, at: 'campus', heading: 0, speed: 0 };
  const stopIdx = id => legs.findIndex(l => l.from.stop === id);

  /** Seconds until the bus is next standing at this stop (0 while it's there). */
  function busEta(id) {
    if (B.wait > 0 && B.at === id) return 0;
    let s = B.wait > 0 ? B.wait : 0, i = B.leg, t = B.t;
    for (let n = 0; n < legs.length + 1; n++) {
      const l = legs[i];
      s += l.len * (1 - t) / BUS_SPEED;
      t = 0; i = (i + 1) % legs.length;
      if (legs[i].from.stop === id) return s;
      if (legs[i].from.stop) s += legs[i].from.dwell;
    }
    return 99;
  }

  // ---------- the Central line train at Ealing Broadway ----------
  const train = world.train;
  let tt = 20; // start with the train in the platform
  const trainState = () => {
    const c = tt % TRAIN.cycle;
    if (c < TRAIN.in) return { phase: 'arriving', k: c / TRAIN.in, eta: TRAIN.in - c };
    if (c < TRAIN.in + TRAIN.dwell) return { phase: 'platform', left: TRAIN.in + TRAIN.dwell - c };
    if (c < TRAIN.in + TRAIN.dwell + TRAIN.out) return { phase: 'leaving', k: (c - TRAIN.in - TRAIN.dwell) / TRAIN.out, eta: TRAIN.cycle - c };
    return { phase: 'away', eta: TRAIN.cycle - c };
  };

  // ---------- Countdown boards ----------
  const boards = [];
  const board = (x, y, z, ry, w, rows, draw) => {
    const cv = document.createElement('canvas'); cv.width = 640; cv.height = 64 * rows + 24;
    const tex = new THREE.CanvasTexture(cv);
    const g = new THREE.Group();
    const frame = new THREE.Mesh(new THREE.BoxGeometry(w + 0.2, w * cv.height / 640 + 0.2, 0.12), new THREE.MeshLambertMaterial({ color: '#1b1d22' }));
    const face = new THREE.Mesh(new THREE.PlaneGeometry(w, w * cv.height / 640), new THREE.MeshBasicMaterial({ map: tex }));
    face.position.z = 0.065; g.add(frame, face);
    const back = face.clone(); back.rotation.y = Math.PI; back.position.z = -0.065; g.add(back);
    g.position.set(x, y, z); g.rotation.y = ry;
    scene.add(g);
    boards.push({ cv, tex, draw, rows });
  };
  const paint = (b, lines) => {
    const c = b.cv.getContext('2d');
    c.fillStyle = '#05060a'; c.fillRect(0, 0, b.cv.width, b.cv.height);
    c.font = '700 32px "Courier New", monospace'; c.textBaseline = 'middle';
    lines.forEach((ln, i) => {
      const y = 44 + i * 64;
      c.fillStyle = '#ffb000'; c.textAlign = 'left'; c.fillText(ln[0], 18, y);
      c.textAlign = 'right'; c.fillText(ln[1], 622, y);
    });
    b.tex.needsUpdate = true;
  };
  const mins = s => (s <= 6 ? 'due' : `${Math.max(1, Math.ceil(s / 20))} min`);
  // a pole and board at each bus stop
  const poleMat = new THREE.MeshLambertMaterial({ color: '#2b2f36' }), red = new THREE.MeshLambertMaterial({ color: '#c8102e' });
  for (const [id, st] of Object.entries(BUS_STOPS)) {
    const [px, pz] = st.pole;
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 3.4), poleMat); pole.position.set(px, 1.7, pz); scene.add(pole);
    const flag = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.08, 20), red); flag.rotation.x = Math.PI / 2; flag.position.set(px, 3.3, pz); scene.add(flag);
    const dest = id === 'campus' ? "Shepherd's Bush" : id === 'sb' ? 'White City' : 'Ealing campus';
    board(px, 2.3, pz, 0, 1.9, 2, () => {
      const e = busEta(id);
      return [['207', dest], ['Next bus', e === 0 ? 'boarding' : mins(e)]];
    });
  }
  // the station board at Ealing Broadway (Tube + rail)
  for (const px of [-57.6, -54.4]) { const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 3.6), poleMat); pole.position.set(px, 1.8, -4.2); scene.add(pole); }
  board(-56, 2.9, -4.2, 0, 3.6, 3, () => {
    const s = trainState();
    const tube = s.phase === 'platform' ? (s.left < 6 ? 'closing' : 'boarding') : s.phase === 'arriving' ? 'due' : mins(s.eta + TRAIN.in);
    const m = Math.floor((tt / 0.5) % 60), rail = 15 - (m % 15);
    return [['Central  Marble Arch', tube], ['GWR  Paddington', `${Math.max(1, Math.ceil(rail / 2))} min`], ['GWR  Reading', `${Math.ceil(((rail + 7) % 15) / 2) + 1} min`]];
  });
  // little boards on the Tube entrances in town
  for (const [x, z, name] of [[99, 4.4, "Shepherd's Bush"], [160, 4.4, 'White City'], [112, 109.55, 'Marble Arch']]) {
    board(x, 3.75, z, Math.PI, 2.6, 2, () => {
      const e = tubeEta(name, 'E'), w = tubeEta(name, 'W');
      return [['Eastbound', mins(e)], ['Westbound', mins(w)]];
    });
  }
  /** Seconds until the next Tube at an underground station (a steady 2-3 minute service). */
  function tubeEta(name, dir) {
    const period = 46, off = (name.length * 7 + (dir === 'E' ? 0 : 19)) % period;
    return period - ((tt + off) % period);
  }

  let boardT = 0;
  function update(dt) {
    tt += dt;
    // ---- bus ----
    if (B.wait > 0) {
      B.wait -= dt;
      if (B.wait <= 0) { B.at = null; }
    } else {
      const l = legs[B.leg];
      // Drive like a London bus: stop for anyone in the road ahead, red lights and traffic.
      const cx = l.a[0] + (l.b[0] - l.a[0]) * B.t, cz = l.a[1] + (l.b[1] - l.a[1]) * B.t;
      const ux = (l.b[0] - l.a[0]) / l.len, uz = (l.b[1] - l.a[1]) / l.len;
      let stop = false;
      for (const w of world.walkers || []) {
        const px = w.x - cx, pz = w.z - cz, ahead = px * ux + pz * uz, side = Math.abs(px * uz - pz * ux);
        if (ahead > 1 && ahead < 9.5 && side < 2.6) { stop = true; break; }
      }
      const ls = world.city?.lightState?.();
      if (ls && !stop) {
        const axis = Math.abs(ux) > 0.5 ? 'x' : 'z';
        for (const [jx, jz] of world.city.junctions) {
          const ahead = (jx - cx) * ux + (jz - cz) * uz, side = Math.abs((jx - cx) * uz - (jz - cz) * ux);
          if (ahead > 5.5 && ahead < 10 && side < 5 && (axis !== ls.axis || ls.amber)) { stop = true; break; }
        }
      }
      if (!stop) for (const o of world.city?.cars || []) {
        const ox = o.mesh.position.x - cx, oz = o.mesh.position.z - cz, ahead = ox * ux + oz * uz, side = Math.abs(ox * uz - oz * ux);
        if (ahead > 0 && ahead < 9 && side < 1.8) { stop = true; break; }
      }
      B.speed += ((stop ? 0 : BUS_SPEED) - B.speed) * Math.min(1, dt * (stop ? 4 : 0.9));
      B.holding = stop;
      world.busMoving = B.speed > 0.5;
      B.t += (B.speed * dt) / l.len;
      if (B.t >= 1) {
        B.t = 0; B.leg = (B.leg + 1) % legs.length;
        const stop = legs[B.leg].from;
        if (stop.stop) { B.speed = 0; B.wait = stop.dwell; B.at = stop.stop; update.onStop?.(stop.stop); }
      }
    }
    const l = legs[B.leg];
    const x = l.a[0] + (l.b[0] - l.a[0]) * B.t, z = l.a[1] + (l.b[1] - l.a[1]) * B.t;
    bus.position.set(x, 0, z);
    const want = -Math.atan2(l.b[1] - l.a[1], l.b[0] - l.a[0]);
    let dh = (want - B.heading) % (Math.PI * 2); if (dh > Math.PI) dh -= Math.PI * 2; if (dh < -Math.PI) dh += Math.PI * 2;
    B.heading += dh * Math.min(1, dt * (B.wait > 0 ? 1.5 : 4));
    bus.rotation.y = B.heading;
    // ---- train ----
    const s = trainState();
    const ease = k => 1 - Math.pow(1 - k, 3);
    train.position.x = s.phase === 'arriving' ? TRAIN.far + (TRAIN.x - TRAIN.far) * ease(s.k)
      : s.phase === 'platform' ? TRAIN.x
      : s.phase === 'leaving' ? TRAIN.x + (TRAIN.far - TRAIN.x) * (s.k * s.k) : TRAIN.far - 40;
    train.visible = s.phase !== 'away';
    // ---- boards (once a second) ----
    boardT -= dt;
    if (boardT <= 0) { boardT = 1; for (const b of boards) paint(b, b.draw()); }
  }

  return {
    update, busEta, tubeEta, trainState, BUS_STOPS,
    bus: B, busMesh: bus,
    /** Where a seated passenger goes on the top deck (world position). */
    SLOTS,
    seatPos(slot = 0) {
      const S = SLOTS[slot % SLOTS.length], lx = S.x, lz = S.z;
      const c = Math.cos(B.heading), sn = Math.sin(B.heading);
      return [bus.position.x + lx * c + lz * sn, S.y, bus.position.z - lx * sn + lz * c];
    },
    /** While you ride, the bus goes see-through so you can see yourself on the top deck. */
    setGhost(on) {
      inner.visible = on;
      bus.traverse(m => {
        if (!m.isMesh || !m.material || m.parent === inner) return;
        if (m.userData.op === undefined) m.userData.op = { t: m.material.transparent, o: m.material.opacity, d: m.material.depthWrite };
        const o = m.userData.op;
        m.material.transparent = on ? true : o.t; m.material.opacity = on ? Math.min(o.o, 0.32) : o.o; m.material.depthWrite = on ? false : o.d;
        m.material.needsUpdate = true;
      });
    },
    nextStop() { for (let i = 1; i <= legs.length; i++) { const f = legs[(B.leg + i) % legs.length].from; if (f.stop) return f.stop; } return 'campus'; },
    stopIdx,
  };
}
