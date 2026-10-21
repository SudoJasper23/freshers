// Marble Arch, central London: the arch on its plaza, Oxford Street, Park Lane, Edgware Road,
// Hyde Park with Speakers' Corner and the Serpentine, Georgian terraces and red buses.
// It sits apart from Ealing (z 96-180): you get here by Tube or cab, not on foot.
import * as THREE from 'three';
import { MA } from './city.js';

export const MA_STREETS = [
  ['OXFORD STREET', 154, 120, false], ['BAYSWATER ROAD', 86, 120, false], ['PARK LANE', 118, 150, true], ['EDGWARE ROAD', 118, 106, true],
  ['GT CUMBERLAND PL', 150, 140, true], ['ORCHARD STREET', 182, 140, true], ['SEYMOUR STREET', 166, 100, false], ['UPPER BROOK ST', 140, 160, false],
];

export function buildMarbleArch(scene, world) {
  const g = new THREE.Group();
  scene.add(g);
  const mats = {};
  const mat = (c, extra) => (mats[c + (extra ? JSON.stringify(extra) : '')] ||= new THREE.MeshLambertMaterial({ color: c, ...(extra || {}) }));
  const box = (w, h, d, c, x, y, z, solid = false) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), typeof c === 'string' ? mat(c) : c);
    m.position.set(x, y + h / 2, z); m.castShadow = h > 0.6; m.receiveShadow = true; g.add(m);
    if (solid) world.zones.push({ x, z, w, d, solid: true });
    return m;
  };
  let seed = 7;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };

  // pavement for the streets east of the park, grass for Hyde Park
  box(MA.x1 - 112, 0.05, MA.z1 - MA.z0 + 4, '#bdb7aa', (112 + MA.x1) / 2, 0, (MA.z0 + MA.z1) / 2);
  box(54, 0.07, 54, '#5f9b4c', 85, 0, 152);           // Hyde Park
  box(54, 0.05, 30, '#cfc8b8', 85, 0, 108);           // Marble Arch plaza / Bayswater pavement
  // park paths
  for (const [x, z, w, d] of [[85, 140, 52, 2.4], [90, 151, 2.4, 50], [104, 128, 16, 2.4], [70, 160, 2.4, 30]]) box(w, 0.09, d, '#d9cfb8', x, 0, z);
  // the Serpentine
  const lake = new THREE.Mesh(new THREE.BoxGeometry(38, 0.1, 8), new THREE.MeshLambertMaterial({ color: '#3d6f8f', emissive: '#0d2233', emissiveIntensity: 0.3 }));
  lake.position.set(80, 0.06, 175); g.add(lake);
  world.zones.push({ x: 80, z: 175, w: 38, d: 8, solid: true });
  for (let i = 0; i < 4; i++) { // pedalos
    const b = box(1.4, 0.4, 0.9, ['#e5484d', '#2747ff', '#ffcf3d', '#39d98a'][i], 66 + i * 7, 0.1, 174 + (i % 2) * 2);
    b.userData.bob = i;
  }
  // park railings
  for (let x = 59; x < 113; x += 1.2) box(0.06, 1.1, 0.06, '#1b1d22', x, 0, 125.2);
  for (let z = 126; z < 180; z += 1.2) box(0.06, 1.1, 0.06, '#1b1d22', 113, 0, z);
  box(54, 0.06, 0.06, '#1b1d22', 86, 1.05, 125.2); box(0.06, 0.06, 54, '#1b1d22', 113, 1.05, 153);
  // gaps in the railings (gates) are left as walkable; the railings themselves are decoration

  // ---------- Marble Arch itself: white marble, three arches ----------
  const marble = mat('#f1eee6'), marbleDark = mat('#d9d4c8');
  const ax = 100, az = 106;
  box(12, 0.5, 4.4, marbleDark, ax, 0, az, true);
  for (const dx of [-5.3, -2.1, 2.1, 5.3]) box(dx === -5.3 || dx === 5.3 ? 1.4 : 1.6, 6, 3.6, marble, ax + dx, 0.5, az);
  box(12, 1.6, 3.8, marble, ax, 6.5, az);             // attic
  box(12.4, 0.4, 4.2, marbleDark, ax, 8.1, az);       // cornice
  box(4, 3.2, 3.6, marble, ax, 3.3, az);             // above the central arch
  for (const dx of [-3.7, 3.7]) box(1.6, 1.8, 3.6, marble, ax + dx, 4.7, az);
  for (const dx of [-4.5, -3, 3, 4.5]) { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.3, 5.6, 10), marbleDark); c.position.set(ax + dx, 3.3, az + 1.95); g.add(c); }
  // fountains on the plaza
  for (const fx of [88, 112]) {
    const f = new THREE.Mesh(new THREE.CylinderGeometry(2.2, 2.4, 0.6, 20), marbleDark); f.position.set(fx === 112 ? 106 : fx, 0.3, 101); g.add(f);
    const w = new THREE.Mesh(new THREE.CylinderGeometry(1.9, 1.9, 0.1, 20), new THREE.MeshLambertMaterial({ color: '#5fa8d3', emissive: '#1a4a66', emissiveIntensity: 0.4 })); w.position.set(fx === 112 ? 106 : fx, 0.62, 101); g.add(w);
    world.zones.push({ x: fx === 112 ? 106 : fx, z: 101, w: 4.6, d: 4.6, solid: true });
  }
  // a big "MARBLE ARCH" sign by the station
  const sign = (text, x, y, z, ry = 0, bg = '#0019a8', fg = '#fff', wpx = 6) => {
    const cv = document.createElement('canvas'); cv.width = 512; cv.height = 96;
    const c = cv.getContext('2d'); c.fillStyle = bg; c.fillRect(0, 0, 512, 96); c.fillStyle = fg; c.font = '900 52px Inter, Arial'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(text, 256, 50);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(wpx, wpx * 96 / 512), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(cv) }));
    m.position.set(x, y, z); m.rotation.y = ry; g.add(m); return m;
  };
  sign('MARBLE ARCH', 100, 9.4, 108.3, 0, '#f1eee6', '#2a2a2a', 8);
  sign('MARBLE ARCH', 100, 9.4, 103.7, Math.PI, '#f1eee6', '#2a2a2a', 8);

  // ---------- Speakers' Corner: a crowd around the soapbox ----------
  sign("SPEAKERS' CORNER", 104, 3.2, 128.9, 0, '#1f3a2a', '#fff', 5); sign("SPEAKERS' CORNER", 104, 3.2, 128.85, Math.PI, '#1f3a2a', '#fff', 5);
  box(0.12, 2.6, 0.12, '#2b2f36', 101.6, 0, 128.9); box(0.12, 2.6, 0.12, '#2b2f36', 106.4, 0, 128.9);

  // ---------- trees in Hyde Park and along Park Lane ----------
  const trunk = mat('#6b4528'), leaf = mat('#3f7d3a'), leaf2 = mat('#4d8f45');
  const tree = (x, z, s = 1) => {
    box(0.45 * s, 2.4 * s, 0.45 * s, trunk, x, 0, z, true);
    const l = new THREE.Mesh(new THREE.IcosahedronGeometry(2 * s, 0), rnd() < 0.5 ? leaf : leaf2); l.position.set(x, 3.6 * s, z); l.castShadow = true; g.add(l);
    world.foliage?.push(l); if (world.foliage) { l.material = l.material.clone(); l.material.transparent = true; }
  };
  for (let i = 0; i < 46; i++) {
    const x = 61 + rnd() * 49, z = 128 + rnd() * 40;
    if (Math.abs(z - 140) < 3 || Math.abs(x - 90) < 3 || (Math.abs(x - 104) < 6 && z < 134) || (Math.abs(x - 84) < 7 && Math.abs(z - 150) < 6) || (Math.abs(x - 76) < 6 && z > 162) || Math.abs(x - 70) < 2.5) continue;
    tree(x, z, 0.85 + rnd() * 0.5);
  }
  for (let z = 128; z < 178; z += 8) tree(115.5, z, 0.9);

  // ---------- benches you can sit on ----------
  const bench = (x, z, face, label) => {
    const fz = Math.cos(face), fx = Math.sin(face);
    const b = box(2, 0.45, 0.6, '#7a5233', x, 0, z); b.rotation.y = face;
    const back = box(2, 0.5, 0.12, '#7a5233', x - fx * 0.26, 0.45, z - fz * 0.26); back.rotation.y = face;
    world.addSeat({ x, z, face, kind: 'bench', label, from: [x + fx * 1.2, z + fz * 1.2] });
  };
  bench(80, 138, Math.PI, 'a bench in Hyde Park'); bench(96, 138, Math.PI, 'a bench in Hyde Park'); bench(88, 160, Math.PI / 2, 'a bench by the café path');
  bench(64, 168.5, Math.PI, 'a bench by the Serpentine'); bench(92, 168.5, Math.PI, 'a bench by the Serpentine');
  bench(92, 112, 0, 'a bench on the plaza'); bench(103, 112.5, 0, 'a bench by Marble Arch');

  // ---------- Georgian terraces and shopfronts filling the blocks ----------
  const STUCCO = ['#efe9dc', '#e6dfcf', '#d8cbb0', '#c9b48f', '#b98a6a', '#a35a44'];
  const terrace = (x0, x1, z, depth, facing) => { // facing: +1 doors on the +z side, -1 on the -z side
    for (let x = x0; x < x1 - 2; x += 6) {
      const w = Math.min(6, x1 - x), h = 10 + Math.floor(rnd() * 3) * 2.4, cx = x + w / 2, cz = z;
      box(w - 0.1, h, depth, STUCCO[Math.floor(rnd() * STUCCO.length)], cx, 0, cz, true);
      // shopfront at street level and sash windows above
      box(w - 0.8, 2.6, 0.12, rnd() < 0.5 ? '#1f2a44' : '#2a3d2f', cx, 0.2, cz + facing * (depth / 2 + 0.05));
      for (let fl = 0; fl < Math.floor((h - 4) / 2.4); fl++) for (const dx of [-1.4, 1.4]) box(1, 1.4, 0.1, '#2b3442', cx + dx, 4 + fl * 2.4, cz + facing * (depth / 2 + 0.05));
      box(w, 0.4, depth + 0.4, '#d6d0c2', cx, h, cz);
    }
  };
  // north side of Seymour Street (backs onto the edge of the map)
  terrace(122, 146, 92.5, 7, 1); terrace(154, 186, 92.5, 7, 1);
  // between Upper Brook St and the bottom edge
  terrace(122, 146, 171, 10, -1); terrace(154, 178, 171, 10, -1);
  // west of the plaza and behind the station
  terrace(60, 84, 99, 6, 1);

  // ---------- skyline beyond the edges (you can't walk there) ----------
  const far = mat('#8f95a0'), far2 = mat('#a8acb4');
  for (let x = 40; x < 210; x += 7) { const h = 14 + rnd() * 16; box(6.5, h, 8, rnd() < 0.5 ? far : far2, x, 0, MA.z1 + 8); }
  for (let z = MA.z0 - 4; z < MA.z1 + 4; z += 7) { const h = 14 + rnd() * 18; box(8, h, 6.5, rnd() < 0.5 ? far : far2, MA.x1 + 6, 0, z); box(8, 8 + rnd() * 8, 6.5, far2, MA.x0 - 6, 0, z); }
  // the gap between west London and here: rows of city blocks
  for (let x = 40; x < 210; x += 8) for (const z of [66, 76, 86]) { const h = 10 + rnd() * 22; box(7, h, 8, rnd() < 0.5 ? far : far2, x, 0, z); }

  // red phone boxes and a post box on Oxford Street
  for (const [x, z] of [[146.5, 116.8], [121.5, 127.4], [178, 116.8]]) {
    box(1, 2.6, 1, '#d1201f', x, 0, z, true); box(1.1, 0.25, 1.1, '#a8191a', x, 2.6, z);
    for (const s of [-1, 1]) box(0.7, 1.5, 0.05, '#2b3442', x, 0.8, z + s * 0.52);
  }
  const pb = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 1.3, 14), mat('#d1201f')); pb.position.set(148, 0.65, 127); g.add(pb);

  let t = 0;
  const pedalos = g.children.filter(m => m.userData.bob !== undefined);
  function update(dt) {
    t += dt;
    for (const p of pedalos) { p.position.x = 66 + p.userData.bob * 7 + Math.sin(t * 0.3 + p.userData.bob) * 3; p.position.y = 0.1 + Math.sin(t * 2 + p.userData.bob) * 0.04; }
  }
  return { group: g, update };
}
