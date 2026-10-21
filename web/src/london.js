// Making it London: the Thames and the skyline across the river (Big Ben, the London Eye,
// St Paul's, the Gherkin, the Shard, Tower Bridge), red phone boxes, post boxes, Belisha
// beacons, Tube roundels and street name signs.
import * as THREE from 'three';

const mat = (c, extra = {}) => new THREE.MeshLambertMaterial({ color: c, ...extra });

export function buildLondon(scene, world) {
  const g = new THREE.Group();
  scene.add(g);
  const add = (geo, m, x, y, z, ry = 0) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.rotation.y = ry; g.add(o); return o; };
  const box = (w, h, d, c, x, y, z, ry = 0) => add(new THREE.BoxGeometry(w, h, d), typeof c === 'string' ? mat(c) : c, x, y + h / 2, z, ry);

  // ---------- the river along the north edge, with an embankment ----------
  const water = new THREE.Mesh(new THREE.PlaneGeometry(420, 22), new THREE.MeshLambertMaterial({ color: '#3d6f8f', emissive: '#16324a', emissiveIntensity: 0.4 }));
  water.rotation.x = -Math.PI / 2; water.position.set(60, 0.04, -75); g.add(water);
  box(420, 1.1, 1, '#9a948a', 60, 0, -63.5); // embankment wall
  for (let x = -55; x <= 185; x += 12) { box(0.25, 3.6, 0.25, '#1f2a24', x, 0, -63); const b = new THREE.Mesh(new THREE.SphereGeometry(0.28, 8, 6), mat('#fff3c4', { emissive: '#ffd27a', emissiveIntensity: 0 })); b.position.set(x, 3.8, -63); g.add(b); world.lamps.push(b); }
  // the far bank (central London)
  const far = new THREE.Mesh(new THREE.PlaneGeometry(420, 80), mat('#6f7b6a'));
  far.rotation.x = -Math.PI / 2; far.position.set(60, 0.02, -126); g.add(far);
  // a boat on the river
  const boat = new THREE.Group();
  const hull = new THREE.Mesh(new THREE.BoxGeometry(12, 1.4, 3.2), mat('#f2f2f2')); hull.position.y = 0.7; boat.add(hull);
  const cabin = new THREE.Mesh(new THREE.BoxGeometry(7, 1.6, 2.6), mat('#1f2a44')); cabin.position.y = 2.2; boat.add(cabin);
  boat.position.set(0, 0, -74); g.add(boat);

  // ---------- skyline across the river ----------
  const stone = mat('#c8b48a'), dark = mat('#4a4f5a'), glass = mat('#8fb3c9', { emissive: '#203040', emissiveIntensity: 0.3 });
  // Elizabeth Tower (Big Ben) and a slice of Parliament
  box(7, 44, 7, stone, 20, 0, -98);
  for (const [dx, dz, r] of [[0, 3.55, 0], [3.55, 0, Math.PI / 2], [0, -3.55, Math.PI], [-3.55, 0, -Math.PI / 2]]) {
    const face = new THREE.Mesh(new THREE.CircleGeometry(2.4, 24), mat('#f7f1dc', { emissive: '#ffe7a8', emissiveIntensity: 0.25 }));
    face.position.set(20 + dx, 38, -98 + dz); face.rotation.y = r; g.add(face);
  }
  const spire = new THREE.Mesh(new THREE.ConeGeometry(5.2, 14, 4), mat('#2f4a3a')); spire.position.set(20, 51, -98); spire.rotation.y = Math.PI / 4; g.add(spire);
  box(60, 18, 10, stone, -18, 0, -100);
  for (let k = 0; k < 9; k++) box(1.6, 4, 1.6, stone, -46 + k * 7, 18, -96);
  // London Eye (turns slowly)
  const eye = new THREE.Group(); eye.position.set(66, 34, -96); g.add(eye);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(30, 0.6, 8, 64), mat('#e8ecf2')); eye.add(rim);
  for (let k = 0; k < 16; k++) {
    const a = (k / 16) * Math.PI * 2;
    const spoke = new THREE.Mesh(new THREE.BoxGeometry(0.2, 30, 0.2), mat('#cfd6e0')); spoke.position.set(Math.cos(a) * 15, Math.sin(a) * 15, 0); spoke.rotation.z = a - Math.PI / 2; eye.add(spoke);
    const pod = new THREE.Mesh(new THREE.SphereGeometry(1.2, 8, 6), glass); pod.scale.set(1.4, 1, 1); pod.position.set(Math.cos(a) * 30, Math.sin(a) * 30, 0); eye.add(pod);
  }
  for (const s of [-1, 1]) { const leg = new THREE.Mesh(new THREE.BoxGeometry(0.8, 40, 0.8), mat('#e8ecf2')); leg.position.set(66 + s * 8, 17, -96); leg.rotation.z = s * 0.25; g.add(leg); }
  // St Paul's Cathedral
  box(26, 16, 18, stone, 112, 0, -108);
  const drum = new THREE.Mesh(new THREE.CylinderGeometry(7, 7, 8, 24), stone); drum.position.set(112, 20, -108); g.add(drum);
  const dome = new THREE.Mesh(new THREE.SphereGeometry(7.2, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), mat('#8f9a8c')); dome.position.set(112, 24, -108); g.add(dome);
  const lantern = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 1.3, 5, 10), stone); lantern.position.set(112, 33.5, -108); g.add(lantern);
  // The Gherkin
  const gherkin = new THREE.Mesh(new THREE.SphereGeometry(9, 20, 16), mat('#3f6f7f', { emissive: '#10242c', emissiveIntensity: 0.3 })); gherkin.scale.set(1, 3.3, 1); gherkin.position.set(140, 28, -118); g.add(gherkin);
  // The Shard
  const shard = new THREE.Mesh(new THREE.ConeGeometry(11, 92, 4), glass); shard.position.set(162, 46, -112); shard.rotation.y = Math.PI / 4; g.add(shard);
  // Tower Bridge over the river
  for (const tx of [176, 196]) {
    box(7, 32, 7, stone, tx, 0, -76);
    for (const [dx, dz] of [[-3, -3], [3, -3], [-3, 3], [3, 3]]) { const t = new THREE.Mesh(new THREE.ConeGeometry(1.1, 5, 4), mat('#3a4a5a')); t.position.set(tx + dx, 34.5, -76 + dz); g.add(t); }
  }
  box(13, 1.2, 6, mat('#2d4e7a'), 186, 9, -76);
  box(13, 2, 2.4, mat('#4f7fb0'), 186, 26, -76);
  box(30, 1.2, 6, mat('#2d4e7a'), 161, 9, -76); box(30, 1.2, 6, mat('#2d4e7a'), 211, 9, -76);
  // filler buildings so the far bank reads as a city
  const fill = ['#9aa0a6', '#8a8f99', '#b7b0a2', '#7d8590', '#a39a8a'];
  for (let i = 0; i < 40; i++) {
    const x = -60 + i * 6.3 + (i % 3) * 1.7, z = -110 - (i % 4) * 9, h = 8 + ((i * 37) % 22);
    if ([[20, -98], [66, -96], [112, -108], [140, -118], [162, -112]].some(([lx, lz]) => Math.abs(x - lx) < 12 && Math.abs(z - lz) < 12)) continue;
    const b = box(5.5, h, 6, fill[i % fill.length], x, 0, z);
    b.material = new THREE.MeshLambertMaterial({ map: world.windowTexture(fill[i % fill.length], Math.max(2, Math.round(h / 3.4)), 2), emissive: '#ffd98a', emissiveMap: world.emissiveWindows(Math.max(2, Math.round(h / 3.4)), 2), emissiveIntensity: 0.05 });
    world.windowMats.push(b.material);
  }

  // ---------- street furniture ----------
  const red = mat('#c8102e'), blackM = mat('#111111');
  const phoneBox = (x, z, ry) => {
    const pb = new THREE.Group(); pb.position.set(x, 0, z); pb.rotation.y = ry; g.add(pb);
    const body = new THREE.Mesh(new THREE.BoxGeometry(1, 2.5, 1), red); body.position.y = 1.25; body.castShadow = true; pb.add(body);
    const top = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.56, 1.02, 3, 1, false, 0, Math.PI), red); top.rotation.z = Math.PI / 2; top.rotation.y = Math.PI / 2; top.position.y = 2.5; top.scale.set(1, 1, 0.5); pb.add(top);
    for (const s of [-1, 1]) { const win = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 1.3), mat('#cfe3f2', { emissive: '#ffe7a8', emissiveIntensity: 0.15 })); win.position.set(0, 1.35, s * 0.505); if (s < 0) win.rotation.y = Math.PI; pb.add(win); }
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 0.16), new THREE.MeshBasicMaterial({ map: world.signTexture('Telephone', '#111', '#ffffff') })); sign.position.set(0, 2.32, 0.51); pb.add(sign);
    world.zones.push({ x, z, w: 1.1, d: 1.1, solid: true });
  };
  for (const [x, z, r] of [[8, 5.3, 0], [-12, -5.2, Math.PI], [62, 5.6, 0], [126, -5.6, Math.PI], [-46, -3.4, 0]]) phoneBox(x, z, r);
  const postBox = (x, z) => {
    const p = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.36, 1.4, 16), red); p.position.set(x, 0.7, z); p.castShadow = true; g.add(p);
    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.34, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), red); cap.position.set(x, 1.4, z); g.add(cap);
    const slot = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.05, 0.05), blackM); slot.position.set(x, 1.12, z + 0.33); g.add(slot);
  };
  for (const [x, z] of [[10, 5.3], [-14, -5.2], [64, 5.6], [138, 5.6], [-20, -38.6]]) postBox(x, z);
  // Belisha beacons at the zebra crossings
  const beacons = [];
  for (const [jx, jz] of world.city.junctions) for (const [dx, dz] of [[-3.8, -5.6], [3.8, -5.6]]) {
    const x = jx + dx, z = jz + dz;
    for (let k = 0; k < 6; k++) box(0.12, 0.4, 0.12, k % 2 ? '#111' : '#f2f2f2', x, k * 0.4, z);
    const glob = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 8), mat('#ff9a1f', { emissive: '#ff8a00', emissiveIntensity: 0.8 })); glob.position.set(x, 2.6, z); g.add(glob); beacons.push(glob);
  }
  // Tube roundels
  const roundelTex = (() => {
    const c = document.createElement('canvas'); c.width = 256; c.height = 256; const x = c.getContext('2d');
    x.fillStyle = 'rgba(0,0,0,0)'; x.clearRect(0, 0, 256, 256);
    x.strokeStyle = '#dc241f'; x.lineWidth = 38; x.beginPath(); x.arc(128, 128, 88, 0, Math.PI * 2); x.stroke();
    x.fillStyle = '#0019a8'; x.fillRect(8, 104, 240, 48);
    x.fillStyle = '#fff'; x.font = 'bold 30px Arial'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('UNDERGROUND', 128, 129);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
  })();
  const roundel = (x, z, ry = 0, h = 3.4) => {
    box(0.14, h, 0.14, '#2b2f36', x, 0, z);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.5), new THREE.MeshBasicMaterial({ map: roundelTex, transparent: true, side: THREE.DoubleSide }));
    m.position.set(x, h + 0.5, z); m.rotation.y = ry; g.add(m);
  };
  for (const p of world.stations || []) roundel(p[0], p[1], p[2] || 0);
  // street name signs (white, black text, red borough line) on short posts
  const streetSign = (text, borough, x, z, ry) => {
    const c = document.createElement('canvas'); c.width = 512; c.height = 160; const x2 = c.getContext('2d');
    x2.fillStyle = '#fbfbf7'; x2.fillRect(0, 0, 512, 160); x2.strokeStyle = '#111'; x2.lineWidth = 10; x2.strokeRect(5, 5, 502, 150);
    x2.fillStyle = '#111'; x2.font = 'bold 54px Arial'; x2.textAlign = 'center'; x2.fillText(text.toUpperCase(), 256, 78, 480);
    x2.fillStyle = '#c8102e'; x2.font = 'bold 34px Arial'; x2.fillText(borough, 256, 132, 480);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
    for (const s of [-0.9, 0.9]) box(0.1, 1.8, 0.1, '#2b2f36', x + Math.cos(ry) * s, 0, z - Math.sin(ry) * s);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 0.7), new THREE.MeshBasicMaterial({ map: t, side: THREE.DoubleSide }));
    m.position.set(x, 2.1, z); m.rotation.y = ry; g.add(m);
  };
  for (const [t, b, x, z, r] of STREET_SIGNS) streetSign(t, b, x, z, r);

  let tt = 0;
  return {
    update(dt) {
      tt += dt;
      eye.rotation.z += dt * 0.03;
      boat.position.x = -60 + ((tt * 3) % 260);
      const on = Math.floor(tt * 1.25) % 2 === 0;
      for (const b of beacons) b.material.emissiveIntensity = on ? 1.4 : 0.15;
    },
  };
}

export const STREET_SIGNS = [
  ["St Mary's Road", 'W5 · Ealing', 6.5, 8, 0],
  ['Ealing Green', 'W5 · Ealing', -8, -6.5, Math.PI],
  ['Uxbridge Road', "W12 · Shepherd's Bush", 60, 7.2, 0],
  ['Wood Lane', "W12 · Shepherd's Bush", 71.5, 30, Math.PI / 2],
  ['Goldhawk Road', "W12 · Shepherd's Bush", 80, -29.5, 0],
  ['Westway (A40)', 'W10 · North Kensington', 104, 29.5, Math.PI],
  ['Ladbroke Grove', 'W10 · North Kensington', 115.5, -29.5, Math.PI / 2],
  ['Portobello Road', 'W11 · Notting Hill', 145.5, 29.5, Math.PI / 2],
  ['Arena Road', 'W12 · White City', 177.5, -5.5, 0],
];
export const DISTRICTS = [
  { name: 'EALING', sub: 'campus', x: -2, z: 52 },
  { name: "SHEPHERD'S BUSH", sub: 'the city', x: 92, z: 52 },
  { name: 'WHITE CITY', sub: 'Eastside', x: 158, z: 52 },
  { name: 'RIVER THAMES', sub: '', x: 60, z: -70 },
  { name: 'CENTRAL LONDON · TUBE ONLY', sub: '', x: 120, z: 78 },
  { name: 'MARBLE ARCH', sub: '', x: 100, z: 99 },
  { name: 'HYDE PARK', sub: '', x: 84, z: 158 },
  { name: 'MAYFAIR', sub: '', x: 166, z: 174 },
];
export const ROAD_NAMES = [
  ['Uxbridge Road', 100, 0, 0], ['Goldhawk Road', 124, -34, 0], ['Westway (A40)', 124, 34, 0],
  ['Wood Lane', 66, 18, 1], ['Holland Road', 94, 18, 1], ['Ladbroke Grove', 120, 18, 1], ['Portobello Road', 150, 18, 1], ['Arena Road', 182, 18, 1],
  ['Oxford Street', 156, 120, 0], ['Bayswater Road', 80, 120, 0], ['Park Lane', 118, 150, 1], ['Edgware Road', 118, 107, 1],
  ['Gt Cumberland Pl', 150, 140, 1], ['Orchard Street', 182, 140, 1], ['Seymour Street', 166, 100, 0], ['Upper Brook St', 140, 160, 0],
];
