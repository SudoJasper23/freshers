// Public transport that runs on a timetable: the 207 bus (campus -> Shepherd's Bush -> White City
// and back) that you can ride on the top deck, the Central line train pulling into Ealing Broadway,
// and London "Countdown" boards at every stop and station.
import * as THREE from 'three';

// The 207 route, driving on the left. Stops: campus stand, Shepherd's Bush, White City.
const ROUTE = [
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
      B.t += (BUS_SPEED * dt) / l.len;
      if (B.t >= 1) {
        B.t = 0; B.leg = (B.leg + 1) % legs.length;
        const stop = legs[B.leg].from;
        if (stop.stop) { B.wait = stop.dwell; B.at = stop.stop; update.onStop?.(stop.stop); }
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
    seatPos(slot = 0) {
      const lx = 2.6 - slot * 1.6, lz = slot % 2 ? 0.55 : -0.55;
      const c = Math.cos(B.heading), sn = Math.sin(B.heading);
      return [bus.position.x + lx * c + lz * sn, 2.05, bus.position.z - lx * sn + lz * c];
    },
    /** While you ride, the bus goes see-through so you can see yourself on the top deck. */
    setGhost(on) {
      bus.traverse(m => {
        if (!m.isMesh || !m.material) return;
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
