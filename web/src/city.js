// The city east of campus: roads with lane markings, traffic lights, cars and buses that
// drive on the left and stop at red lights, people on the pavements, houses and a park.
import * as THREE from 'three';
import { useBusModel } from './busmodel.js';
import { HAIR_COLOURS, SKIN_TONES } from './data.js';
import { makeCharacter, makeVehicle } from './character.js';
import { mulberry } from './world.js';
import { PEOPLE_NAMES } from './social.js';

export const CITY = { x0: 58, x1: 186, z0: -40, z1: 40 };
export const ROADS = [ // [x, z, w, d]
  [120.5, 0, 131, 8],   // main road (joins the campus avenue) all the way to Arena Road
  [124, -34, 124, 8], [124, 34, 124, 8],
  [66, 0, 8, 76], [94, 0, 8, 76], [120, 0, 8, 76], [150, 0, 8, 76], [182, 0, 8, 76],
  // Marble Arch (across London, reached by Tube): Oxford Street / Bayswater Road, Park Lane / Edgware Road...
  [123, 120, 126, 8], [118, 138, 8, 84], [150, 138, 8, 84], [182, 138, 8, 84], [152, 100, 68, 8], [152, 160, 68, 8],
];
/** The Marble Arch district: a separate walkable area (you can't walk there from Ealing). */
export const MA = { x0: 58, x1: 188, z0: 96, z1: 180 };
export const regionOf = (x, z) => (z > 80 ? 'ma' : 'west');
export const JUNCTIONS = [[66, 0], [94, 0], [120, 0], [150, 0], [182, 0], [66, -34], [94, -34], [120, -34], [150, -34], [182, -34], [66, 34], [94, 34], [120, 34], [150, 34], [182, 34],
  [118, 120], [150, 120], [182, 120], [118, 100], [150, 100], [182, 100], [118, 160], [150, 160], [182, 160]];
const LOOPS = [
  [[66, -34], [120, -34], [120, 34], [66, 34]],
  [[66, 34], [120, 34], [120, -34], [66, -34]],
  [[66, 0], [94, 0], [94, 34], [66, 34]],
  [[120, 0], [94, 0], [94, -34], [120, -34]],
  [[94, -34], [94, 34], [120, 34], [120, -34]],
  [[120, -34], [182, -34], [182, 34], [120, 34]],
  [[150, 34], [150, -34], [182, -34], [182, 34]],
  [[120, 0], [182, 0], [182, 34], [120, 34]],
  // Marble Arch
  [[118, 100], [182, 100], [182, 160], [118, 160]],
  [[118, 160], [182, 160], [182, 100], [118, 100]],
  [[118, 120], [182, 120], [182, 160], [150, 160], [150, 100], [118, 100]],
  [[150, 120], [150, 160], [118, 160], [118, 120]],
  [[182, 120], [118, 120], [118, 160], [182, 160]],
];
const CAR_COLOURS = ['#e5484d', '#2747ff', '#f2f2f2', '#121214', '#39d98a', '#ffcf3d', '#8f949c', '#7a3d17'];

/** Houses you can deliver to (door positions on the pavement). */
export const ADDRESSES = [];
const STREET = { '-46': 'Albert Road', '46': 'Victoria Street', '-22': 'Kings Lane', '22': 'Queens Walk' };

export function buildCity(scene, world) {
  const rng = mulberry(99);
  const g = new THREE.Group();
  scene.add(g);
  const mat = c => new THREE.MeshLambertMaterial({ color: c });
  const box = (w, h, d, c, x, y, z, solid = false) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), typeof c === 'string' ? mat(c) : c);
    m.position.set(x, y + h / 2, z); m.castShadow = h > 0.5; m.receiveShadow = true; g.add(m);
    if (solid) world.zones.push({ x, z, w, d, solid: true });
    return m;
  };

  // pavement base, roads, lane markings, zebra crossings
  box(CITY.x1 - CITY.x0, 0.06, CITY.z1 - CITY.z0 + 34, '#bdb7aa', (CITY.x0 + CITY.x1) / 2, 0, 0);
  const asphalt = mat('#34373e'), white = mat('#f2f2f2');
  for (const [x, z, w, d] of ROADS) {
    box(w, 0.1, d, asphalt, x, 0, z);
    const along = w > d, len = along ? w : d;
    for (let t = -len / 2 + 2; t < len / 2 - 1; t += 4) {
      const mx = along ? x + t : x, mz = along ? z : z + t;
      if (JUNCTIONS.some(([jx, jz]) => Math.hypot(mx - jx, mz - jz) < 6)) continue;
      box(along ? 1.8 : 0.18, 0.12, along ? 0.18 : 1.8, white, mx, 0, mz);
    }
  }
  for (const [jx, jz] of JUNCTIONS) {
    for (let k = -3; k <= 3; k++) {
      box(0.6, 0.12, 2.6, white, jx + k * 1.1, 0, jz - 5.6);
      box(2.6, 0.12, 0.6, white, jx - 5.6, 0, jz + k * 1.1);
    }
  }

  // traffic lights at each junction (one pole for each axis)
  const lights = [];
  for (const [jx, jz] of JUNCTIONS) {
    for (const axis of ['x', 'z']) {
      const px = jx + (axis === 'x' ? -5 : 5), pz = jz + (axis === 'x' ? 5 : -5);
      box(0.15, 3, 0.15, '#22252b', px, 0, pz);
      box(0.4, 0.9, 0.35, '#22252b', px, 3, pz);
      const red = new THREE.Mesh(new THREE.SphereGeometry(0.12, 8, 6), new THREE.MeshLambertMaterial({ color: '#400', emissive: '#ff2020', emissiveIntensity: 0 }));
      const green = new THREE.Mesh(new THREE.SphereGeometry(0.12, 8, 6), new THREE.MeshLambertMaterial({ color: '#030', emissive: '#20ff60', emissiveIntensity: 0 }));
      red.position.set(px, 3.65, pz + 0.18); green.position.set(px, 3.25, pz + 0.18);
      g.add(red, green);
      lights.push({ axis, red, green });
    }
  }

  // houses along the outer streets (delivery addresses), a tower block and a park
  const HOUSE_COLS = ['#a35a44', '#8a5a3b', '#c9b48f', '#6e4b3b', '#9a6a52', '#d9d2bf'];
  let num = 2;
  for (const zRow of [-46, 46]) {
    for (let x = 64; x <= 178; x += 6) {
      if (x > 145 && x < 155) continue; // gap at Station Road
      if (x === 100 && zRow === 46) { ADDRESSES.push({ name: '26 Victoria Street', x, z: zRow - 2.2 }); num += 2; continue; } // a place you can live (see PLACES)
      const h = 6 + rng() * 2;
      box(5.4, h, 6, HOUSE_COLS[Math.floor(rng() * HOUSE_COLS.length)], x, 0, zRow + (zRow > 0 ? 2 : -2), true);
      box(1.2, 2.1, 0.1, '#2b2f36', x, 0, zRow + (zRow > 0 ? -1.04 : 1.04));
      const roof = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 4.3, 1.6, 4), mat('#4a3a33'));
      roof.rotation.y = Math.PI / 4; roof.scale.set(1, 1, 6 / 5.4); roof.position.set(x, h + 0.8, zRow + (zRow > 0 ? 2 : -2)); g.add(roof);
      ADDRESSES.push({ name: `${num} ${STREET[zRow]}`, x, z: zRow + (zRow > 0 ? -2.2 : 2.2) });
      num += 2;
    }
  }
  for (const xRow of [72.5, 88]) for (const zz of [-22, 22]) {
    box(5, 7, 5, HOUSE_COLS[Math.floor(rng() * HOUSE_COLS.length)], xRow, 0, zz, true);
    ADDRESSES.push({ name: `${num} ${STREET[String(zz)]}`, x: xRow + (xRow < 80 ? 3.2 : -3.2), z: zz });
    num += 2;
  }
  // Thames Tower is a PLACE now (studio flats you can live in)
  ADDRESSES.push({ name: 'Flat 14, Thames Tower', x: 107, z: -16.8 });
  // park with trees and benches
  box(12, 0.08, 14, '#5f9b4c', 107, 0.02, 22);
  for (const [tx, tz] of [[103, 18], [111, 18], [103, 26], [111, 26], [107, 22]]) {
    box(0.4, 2, 0.4, '#6b4528', tx, 0, tz, true);
    const leaves = new THREE.Mesh(new THREE.IcosahedronGeometry(1.6, 0), mat('#3f7d3a')); leaves.position.set(tx, 3, tz); leaves.castShadow = true; g.add(leaves);
  }
  box(2, 0.5, 0.6, '#7a5233', 107, 0, 17);
  world.addSeat({ x: 107, z: 17, face: Math.PI, kind: 'bench', label: 'a park bench', from: [107, 15.6] });
  for (const [bx, bz, f, name] of [[104, 6.2, 0, 'a bench by the Tube'], [172, 6.4, 0, 'a bench on Arena Road'], [136.5, 28.3, 0, 'a bench outside FreshMart']]) {
    box(2, 0.45, 0.6, '#7a5233', bx, 0, bz); box(2, 0.5, 0.12, '#7a5233', bx, 0.45, bz - 0.26);
    world.addSeat({ x: bx, z: bz, face: f, kind: 'bench', label: name, from: [bx, bz + 1.2] });
  }

  // street lamps along the main road
  for (let x = 62; x <= 182; x += 10) for (const s of [-1, 1]) {
    box(0.12, 4, 0.12, '#2b2f36', x, 0, s * 5.2);
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.25, 8, 6), new THREE.MeshLambertMaterial({ color: '#fff3c4', emissive: '#ffd27a', emissiveIntensity: 0 }));
    bulb.position.set(x, 4.1, s * 5.2); g.add(bulb); world.lamps.push(bulb);
  }
  for (let x = 64; x <= 184; x += 12) for (const s of [-1, 1]) {
    box(0.12, 4, 0.12, '#2b2f36', x, 0, 120 + s * 5.2);
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.25, 8, 6), new THREE.MeshLambertMaterial({ color: '#fff3c4', emissive: '#ffd27a', emissiveIntensity: 0 }));
    bulb.position.set(x, 4.1, 120 + s * 5.2); g.add(bulb); world.lamps.push(bulb);
  }
  // (the Tube stations are PLACES: Shepherd's Bush and White City)

  // ---------- traffic ----------
  const cars = [];
  const addCar = (loop, offset, bus = false) => {
    const pts = LOOPS[loop];
    const taxi = !bus && cars.length % 3 === 1;
    const mesh = bus ? makeBus() : makeVehicle('car', taxi ? '#111214' : CAR_COLOURS[Math.floor(rng() * CAR_COLOURS.length)]);
    if (bus) useBusModel(mesh, { forward: 'z', dest: rng() < 0.5 ? '94 Piccadilly Circus' : '148 Camberwell Green', windowMats: world.windowMats });
    if (taxi) { const sign = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.18, 0.25), new THREE.MeshLambertMaterial({ color: '#ffcf3d', emissive: '#ffb000', emissiveIntensity: 0.8 })); sign.position.y = 1.62; mesh.add(sign); }
    g.add(mesh);
    cars.push({ mesh, pts, seg: offset % pts.length, t: rng(), speed: 0, max: bus ? 6 : 8 + rng() * 3, bus, honked: 0 });
  };
  for (let i = 0; i < 4; i++) { addCar(0, i); addCar(1, i); }
  addCar(2, 1); addCar(3, 2); addCar(4, 0); addCar(4, 2);
  addCar(5, 0); addCar(5, 2); addCar(6, 1); addCar(7, 0); addCar(7, 3);
  addCar(0, 2, true);
  for (let i = 0; i < 3; i++) { addCar(8, i); addCar(9, i + 1); }
  addCar(10, 0); addCar(10, 3); addCar(11, 1); addCar(12, 0); addCar(12, 2);
  addCar(10, 1, true); addCar(12, 1, true);

  // ---------- pedestrians ----------
  const peds = [], pedHits = [];
  const PED_LOOPS = [[[124, 6], [186, 6]], [[186, -6], [124, -6]], [[60, 6], [124, 6]], [[124, -6], [60, -6]], [[71, 6.5], [71, 29]], [[89, 29], [89, 6.5]], [[99, -6.5], [99, -29]], [[115, -29], [115, -6.5]], [[60, 40], [124, 40]], [[124, -40], [60, -40]],
    // Marble Arch: Oxford Street shoppers, Park Lane, the park paths
    [[123, 114.5], [186, 114.5]], [[186, 125.5], [123, 125.5]], [[123, 125.5], [123, 178]], [[155.5, 104], [155.5, 156]], [[64, 114.5], [112, 114.5]],
    [[70, 140], [108, 140]], [[90, 128], [90, 174]], [[124, 155.5], [176, 155.5]], [[96, 104], [112, 104]], [[186, 104.5], [124, 104.5]]];
  const HOOD = ['#d93636', '#262626', '#34995a', '#f2bf33', '#8c59bf', '#e6e6e6', '#f2802a', '#4cb3d9', '#1f2a44'];
  for (let i = 0; i < 34; i++) {
    const route = PED_LOOPS[i % PED_LOOPS.length];
    const c = makeCharacter({ skin: SKIN_TONES[Math.floor(rng() * SKIN_TONES.length)], hair: HAIR_COLOURS[Math.floor(rng() * 4)], hairStyle: Math.floor(rng() * 6), suit: HOOD[i % HOOD.length], piping: '#f0f0f0', top: rng() < 0.5 ? 'hoodie' : 'track', trousers: '#26304a' });
    g.add(c);
    const ped = { c, route, t: rng(), dir: 1, speed: 1.2 + rng() * 0.6, name: PEOPLE_NAMES[(i * 7 + 3) % PEOPLE_NAMES.length] };
    const hit = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.7, 2.2, 8), new THREE.MeshBasicMaterial({ visible: false }));
    hit.position.y = 1.1; hit.userData.person = ped; c.add(hit);
    pedHits.push(hit);
    peds.push(ped);
  }

  // ---------- people crossing the road at the zebras (with Belisha beacons) ----------
  const beaconMat = new THREE.MeshLambertMaterial({ color: '#7a4a00', emissive: '#ffae00', emissiveIntensity: 1 }), beacons = [];
  const stripeTex = (() => { const c = document.createElement('canvas'); c.width = 8; c.height = 64; const x = c.getContext('2d'); for (let i = 0; i < 8; i++) { x.fillStyle = i % 2 ? '#111' : '#f2f2f2'; x.fillRect(0, i * 8, 8, 8); } const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
  const beacon = (x, z) => {
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 2.6, 8), new THREE.MeshLambertMaterial({ map: stripeTex }));
    pole.position.set(x, 1.3, z); g.add(pole);
    const globe = new THREE.Mesh(new THREE.SphereGeometry(0.22, 12, 8), beaconMat); globe.position.set(x, 2.75, z); g.add(globe); beacons.push(globe);
  };
  // crossing = from one kerb to the other over the zebra. Main road (z = 0) and the side streets get people.
  const CROSSINGS = [];
  for (const [jx, jz] of JUNCTIONS) {
    if (jz > 80) continue;
    CROSSINGS.push({ a: [jx - 5.6, jz - 5.4], b: [jx - 5.6, jz + 5.4] });  // over the east-west road
    CROSSINGS.push({ a: [jx - 5.4, jz - 5.6], b: [jx + 5.4, jz - 5.6] });  // over the north-south road
  }
  for (const c of CROSSINGS) { beacon(c.a[0] + (c.a[0] === c.b[0] ? 0.9 : 0), c.a[1] + (c.a[0] === c.b[0] ? 0 : 0.9)); beacon(c.b[0] + (c.a[0] === c.b[0] ? 0.9 : 0), c.b[1] + (c.a[0] === c.b[0] ? 0 : 0.9)); }
  const crossers = [];
  CROSSINGS.forEach((cr, i) => {
    if (i % 2 && cr.a[1] !== -5.6) return; // busy main-road crossings always get someone; about half the side streets do
    const c = makeCharacter({ skin: SKIN_TONES[Math.floor(rng() * SKIN_TONES.length)], hair: HAIR_COLOURS[Math.floor(rng() * 4)], hairStyle: Math.floor(rng() * 6), suit: HOOD[(i + 3) % HOOD.length], piping: '#f0f0f0', top: rng() < 0.5 ? 'hoodie' : 'track', trousers: '#26304a' });
    c.position.set(cr.a[0], 0, cr.a[1]); g.add(c);
    crossers.push({ c, cr, side: 0, state: 'wait', wait: 2 + rng() * 10, t: 0, speed: 1.3 + rng() * 0.4 });
  });
  const vehicleNear = (x, z, r) => {
    for (const o of cars) if (o.speed > 1 && Math.hypot(o.mesh.position.x - x, o.mesh.position.z - z) < r) return true;
    const bus = world.bus; if (bus && world.busMoving && Math.hypot(bus.position.x - x, bus.position.z - z) < r + 3) return true;
    return false;
  };
  /** Everyone on foot, for vehicles to stop for: people crossing, shoppers, students and you. */
  world.walkers = [];

  // ---------- update ----------
  let lightT = 0;
  const greenAxis = () => (Math.floor(lightT / 9) % 2 === 0 ? 'x' : 'z');
  const amber = () => lightT % 9 > 7.5;

  function update(dt, player, playerCar, others = []) {
    lightT += dt;
    const near = player.position.x > 40 && player.position.x < 200;
    const blink = Math.floor(lightT * 1.6) % 2 ? 1.6 : 0.15;
    beaconMat.emissiveIntensity = blink;
    // crossing pedestrians: wait at the kerb until it's clear, then walk over (traffic stops for them)
    const W = world.walkers; W.length = 0; world.walkersT = performance.now();
    if (!player.sitting) W.push(player.position); // not when you're sat on the bus
    for (const o of others) W.push(o);
    for (const k of crossers) {
      const from = k.side ? k.cr.b : k.cr.a, to = k.side ? k.cr.a : k.cr.b;
      if (k.state === 'wait') {
        k.wait -= dt;
        k.c.position.set(from[0], 0, from[1]);
        k.c.rotation.y = Math.atan2(to[0] - from[0], to[1] - from[1]);
        if (near) k.c.animate(dt, 0);
        const mid = [(from[0] + to[0]) / 2, (from[1] + to[1]) / 2];
        if (k.wait <= 0 && !vehicleNear(mid[0], mid[1], 9)) { k.state = 'cross'; k.t = 0; }
      } else {
        const len = Math.hypot(to[0] - from[0], to[1] - from[1]);
        k.t += (k.speed * dt) / len;
        if (k.t >= 1) { k.state = 'wait'; k.side ^= 1; k.wait = 6 + Math.random() * 14; k.t = 1; }
        k.c.position.set(from[0] + (to[0] - from[0]) * k.t, 0, from[1] + (to[1] - from[1]) * k.t);
        if (near) k.c.animate(dt, k.speed);
      }
      W.push(k.c.position);
    }
    for (const p of peds) if (!p.following) W.push(p.c.position);
    const ga = greenAxis(), am = amber();
    for (const l of lights) {
      const go = l.axis === ga && !am;
      l.red.material.emissiveIntensity = go ? 0 : 1.6;
      l.green.material.emissiveIntensity = go ? 1.6 : 0;
    }
    for (const car of cars) {
      const a = car.pts[car.seg], b = car.pts[(car.seg + 1) % car.pts.length];
      const dx = b[0] - a[0], dz = b[1] - a[1], len = Math.hypot(dx, dz);
      const ux = dx / len, uz = dz / len;
      const lx = uz * 2, lz = -ux * 2; // keep left
      let x = a[0] + dx * car.t + lx, z = a[1] + dz * car.t + lz;
      // stop for: red lights ahead, a car in front, you
      let stop = false;
      const axis = Math.abs(ux) > 0.5 ? 'x' : 'z';
      for (const [jx, jz] of JUNCTIONS) {
        const ahead = (jx - x) * ux + (jz - z) * uz, side = Math.abs((jx - x) * uz - (jz - z) * ux);
        if (ahead > 4.5 && ahead < 9 && side < 5 && (axis !== ga || am)) stop = true;
      }
      for (const o of cars) {
        if (o === car) continue;
        const ox = o.mesh.position.x - x, oz = o.mesh.position.z - z;
        const ahead = ox * ux + oz * uz, side = Math.abs(ox * uz - oz * ux);
        if (ahead > 0 && ahead < (car.bus ? 8 : 6.5) && side < 1.6) stop = true;
      }
      for (const w of W) {
        const px = w.x - x, pz = w.z - z;
        const pAhead = px * ux + pz * uz, pSide = Math.abs(px * uz - pz * ux);
        if (pAhead > 0 && pAhead < (car.bus ? 8 : 6.5) && pSide < 2.4) {
          stop = true;
          // only honk at you, and only if you're standing in the road (not crossing)
          if (w === player.position && performance.now() - car.honked > 6000 && near && !crossers.some(k => k.state === 'cross')) { car.honked = performance.now(); update.onHonk?.(); }
        }
      }
      car.speed += ((stop ? 0 : car.max) - car.speed) * Math.min(1, dt * (stop ? 6 : 1.2));
      car.t += (car.speed * dt) / len;
      if (car.t >= 1) { car.t -= 1; car.seg = (car.seg + 1) % car.pts.length; }
      x = a[0] + dx * car.t + lx; z = a[1] + dz * car.t + lz;
      car.mesh.position.set(x, 0, z);
      car.mesh.rotation.y = Math.atan2(ux, uz);
    }
    for (const p of peds) {
      if (p.following) continue;
      if (p.talkUntil && performance.now() < p.talkUntil) { p.c.lookAt(player.position.x, 0, player.position.z); if (near) p.c.animate(dt, 0); continue; }
      const [a, b] = p.route;
      const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
      p.t += (p.dir * p.speed * dt) / len;
      if (p.t > 1 || p.t < 0) { p.dir *= -1; p.t = Math.max(0, Math.min(1, p.t)); }
      const x = a[0] + (b[0] - a[0]) * p.t, z = a[1] + (b[1] - a[1]) * p.t;
      p.c.position.set(x + (p.dir > 0 ? 0.6 : -0.6) * ((b[1] - a[1]) / len), 0, z - (p.dir > 0 ? 0.6 : -0.6) * ((b[0] - a[0]) / len));
      p.c.rotation.y = Math.atan2((b[0] - a[0]) * p.dir, (b[1] - a[1]) * p.dir);
      if (near) p.c.animate(dt, p.speed);
    }
  }
  // a fenced five-a-side cage for street football
  box(14, 0.06, 10, '#2f7d3b', 165, 0.03, -20);
  for (const [fx, fz, fw, fd] of [[165, -25, 14, 0.1], [158, -20, 0.1, 10], [172, -20, 0.1, 10]]) box(fw, 3, fd, '#9aa0a6', fx, 0, fz, true);
  box(0.1, 3, 3.5, '#9aa0a6', 172, 0, -16.75, false);

  return { group: g, update, cars, peds, crossers, crossings: CROSSINGS, pedHits, junctions: JUNCTIONS, lightState: () => ({ axis: greenAxis(), amber: amber() }) };
}

function makeBus() {
  const g = new THREE.Group();
  const red = new THREE.MeshLambertMaterial({ color: '#c8102e' }), glass = new THREE.MeshLambertMaterial({ color: '#1b2433' });
  const body = new THREE.Mesh(new THREE.BoxGeometry(2.5, 4, 9), red); body.position.y = 2.3; body.castShadow = true; g.add(body);
  for (const y of [1.9, 3.5]) { const w = new THREE.Mesh(new THREE.BoxGeometry(2.55, 0.8, 8.6), glass); w.position.y = y; g.add(w); }
  for (const z of [-3, 3]) { const wh = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 2.6, 12), new THREE.MeshLambertMaterial({ color: '#111' })); wh.rotation.z = Math.PI / 2; wh.position.set(0, 0.5, z); g.add(wh); }
  return g;
}
