// People: you, the other students, staff and online players all use this.
// A jointed human (hips, knees, shoulders, elbows, neck), a face that blinks, hair styles,
// and clothes (tracksuit / hoodie / tee, joggers, trainers, cap). Same API as before:
// makeCharacter(look) -> Group with .setLook(look), .animate(dt, speed) and .sitting.
import * as THREE from 'three';

const cap = (r, len, rs = 10) => new THREE.CapsuleGeometry(r, len, 5, rs);
const G = {
  pelvis: cap(0.15, 0.16, 12),
  abdomen: cap(0.155, 0.12, 14),
  chest: cap(0.185, 0.13, 14),
  neck: new THREE.CylinderGeometry(0.055, 0.062, 0.14, 12),
  skull: new THREE.SphereGeometry(0.128, 22, 16),
  jaw: new THREE.SphereGeometry(0.1, 18, 12),
  eyeWhite: new THREE.SphereGeometry(0.024, 12, 8),
  iris: new THREE.SphereGeometry(0.014, 10, 6),
  brow: new THREE.BoxGeometry(0.052, 0.012, 0.014),
  nose: new THREE.ConeGeometry(0.02, 0.055, 8),
  mouth: new THREE.BoxGeometry(0.048, 0.011, 0.012),
  ear: new THREE.SphereGeometry(0.03, 10, 8),
  thigh: cap(0.083, 0.3),
  shin: cap(0.066, 0.32),
  upperArm: cap(0.052, 0.2),
  forearm: cap(0.045, 0.19),
  hand: cap(0.04, 0.05, 8),
  shoe: new THREE.BoxGeometry(0.12, 0.085, 0.27),
  sole: new THREE.BoxGeometry(0.125, 0.03, 0.28),
  stripe: new THREE.BoxGeometry(0.018, 0.34, 0.03),
  armStripe: new THREE.BoxGeometry(0.014, 0.2, 0.02),
  logo: new THREE.BoxGeometry(0.07, 0.07, 0.015),
  zip: new THREE.BoxGeometry(0.012, 0.3, 0.012),
  hood: new THREE.SphereGeometry(0.17, 14, 10),
  pocket: new THREE.BoxGeometry(0.2, 0.09, 0.03),
  string: new THREE.CylinderGeometry(0.006, 0.006, 0.12, 5),
  sleeveCuff: cap(0.058, 0.05),
  hairCap: new THREE.SphereGeometry(0.142, 22, 14, 0, Math.PI * 2, 0, Math.PI * 0.56),
  hairBack: new THREE.CylinderGeometry(0.135, 0.15, 0.3, 18, 1, true, Math.PI * 0.25, Math.PI * 1.5),
  afro: new THREE.SphereGeometry(0.2, 18, 14),
  bun: new THREE.SphereGeometry(0.065, 12, 10),
  braid: new THREE.CylinderGeometry(0.018, 0.014, 0.32, 6),
  capCrown: new THREE.SphereGeometry(0.15, 18, 10, 0, Math.PI * 2, 0, Math.PI * 0.5),
  capBrim: new THREE.BoxGeometry(0.2, 0.018, 0.14),
  shadow: new THREE.CircleGeometry(0.38, 20),
  knee: new THREE.SphereGeometry(0.072, 12, 10),
  elbowJ: new THREE.SphereGeometry(0.05, 10, 8),
};
const shadowMat = new THREE.MeshBasicMaterial({ color: '#000', transparent: true, opacity: 0.22, depthWrite: false });

// Materials are shared by colour, so a crowd of 40 students doesn't mean 1,000 materials.
const MATS = new Map();
function M(colour, kind = 'cloth') {
  const k = kind + colour;
  if (!MATS.has(k)) {
    const opts = { color: colour, roughness: kind === 'skin' ? 0.55 : kind === 'shiny' ? 0.35 : kind === 'flat' ? 1 : 0.85, metalness: 0, emissive: colour, emissiveIntensity: kind === 'skin' ? 0.18 : 0.08 };
    MATS.set(k, kind === 'flat' ? new THREE.MeshBasicMaterial({ color: colour }) : new THREE.MeshStandardMaterial(opts));
  }
  return MATS.get(k);
}
const shade = (hex, f) => { const c = new THREE.Color(hex); c.multiplyScalar(f); return '#' + c.getHexString(); };

/**
 * look: { skin, hair, hairStyle (0-5), suit, piping, top ('track'|'hoodie'|'tee'), trousers?, shoes?, cap? }
 */
/** A bike or e-scooter that sits under a character while they ride. */
export function makeVehicle(kind, colour = null) {
  const g = new THREE.Group();
  const dark = M('#1d2026'), metal = M(kind === 'bike' ? '#c8102e' : '#2747ff', 'shiny'), grey = M('#9aa0a6', 'shiny');
  const mesh = (geo, m, x, y, z, r) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); if (r) o.rotation.set(...r); o.castShadow = true; g.add(o); return o; };
  if (kind === 'car') {
    const paint = M(colour || '#e5484d', 'shiny');
    mesh(new THREE.BoxGeometry(1.7, 0.55, 3.4), paint, 0, 0.55, 0.1);
    mesh(new THREE.BoxGeometry(1.5, 0.12, 1.2), paint, 0, 0.88, -0.75);
    const glass = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.45, 0.06), M('#9fd3ff', 'shiny')); glass.position.set(0, 1.08, 0.55); glass.rotation.x = -0.35; g.add(glass);
    for (const [x, z] of [[-0.8, 1.15], [0.8, 1.15], [-0.8, -1.0], [0.8, -1.0]]) mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.25, 16), dark, x, 0.32, z, [0, 0, Math.PI / 2]);
    mesh(new THREE.BoxGeometry(0.3, 0.12, 0.05), M('#ffe6a3', 'flat'), -0.55, 0.62, 1.82);
    mesh(new THREE.BoxGeometry(0.3, 0.12, 0.05), M('#ffe6a3', 'flat'), 0.55, 0.62, 1.82);
    return g;
  }
  if (kind === 'bike') {
    const wheel = new THREE.TorusGeometry(0.3, 0.035, 8, 24);
    mesh(wheel, dark, 0, 0.33, 0.5, [0, Math.PI / 2, 0]);
    mesh(wheel, dark, 0, 0.33, -0.5, [0, Math.PI / 2, 0]);
    const bar = (len, x, y, z, rx) => mesh(new THREE.CylinderGeometry(0.025, 0.025, len, 8), metal, x, y, z, [rx, 0, 0]);
    bar(0.75, 0, 0.6, 0, Math.PI / 2 - 0.25);
    bar(0.55, 0, 0.5, -0.25, -0.7);
    bar(0.5, 0, 0.55, 0.35, 0.35);
    mesh(new THREE.BoxGeometry(0.14, 0.05, 0.24), dark, 0, 0.92, -0.18);
    mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.5, 8), grey, 0, 1.0, 0.42, [0, 0, Math.PI / 2]);
  } else {
    mesh(new THREE.BoxGeometry(0.18, 0.05, 0.75), dark, 0, 0.11, 0);
    const wheel = new THREE.CylinderGeometry(0.09, 0.09, 0.05, 16);
    mesh(wheel, dark, 0, 0.09, 0.38, [0, 0, Math.PI / 2]);
    mesh(wheel, dark, 0, 0.09, -0.38, [0, 0, Math.PI / 2]);
    mesh(new THREE.CylinderGeometry(0.025, 0.025, 1.0, 8), metal, 0, 0.6, 0.38, [-0.12, 0, 0]);
    mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.45, 8), grey, 0, 1.08, 0.44, [0, 0, Math.PI / 2]);
  }
  return g;
}

export function makeCharacter(look) {
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  const parts = { top: [], sleeve: [], skin: [], pants: [], shoe: [], sole: [], piping: [], hair: [], brow: [], cap: [], lips: [] };
  const add = (g, slot, parent, x, y, z, opts = {}) => {
    const m = new THREE.Mesh(g, M('#888888'));
    m.position.set(x, y, z);
    if (opts.s) m.scale.set(...opts.s);
    if (opts.r) m.rotation.set(...opts.r);
    m.castShadow = opts.shadow !== false;
    parent.add(m);
    if (slot) parts[slot].push(m);
    return m;
  };
  const group = (parent, x, y, z) => { const gp = new THREE.Group(); gp.position.set(x, y, z); parent.add(gp); return gp; };

  // ---- hips & legs ----
  const hips = group(body, 0, 0.95, 0);
  add(G.pelvis, 'pants', hips, 0, 0, 0, { r: [0, 0, Math.PI / 2], s: [1, 1.05, 0.82] });
  const leg = side => {
    const thigh = group(hips, side * 0.095, -0.02, 0);
    add(G.thigh, 'pants', thigh, 0, -0.21, 0);
    const knee = group(thigh, 0, -0.43, 0);
    add(G.knee, 'pants', knee, 0, 0, 0);
    add(G.shin, 'pants', knee, 0, -0.2, 0, { s: [1.08, 1, 1.08] });
    const foot = group(knee, 0, -0.43, 0.04);
    add(G.shoe, 'shoe', foot, 0, 0.04, 0);
    add(G.sole, 'sole', foot, 0, -0.005, 0, { shadow: false });
    return { thigh, knee, foot };
  };
  const L = leg(-1), R = leg(1);

  // ---- torso ----
  const spine = group(hips, 0, 0.05, 0);
  add(G.abdomen, 'top', spine, 0, 0.15, 0, { s: [1.1, 1.25, 0.74] });
  const chestG = group(spine, 0, 0.36, 0);
  const chest = add(G.chest, 'top', chestG, 0, 0, 0, { s: [1.18, 1, 0.72] });
  const stripes = [add(G.stripe, 'piping', chestG, -0.215, -0.05, 0, { shadow: false }), add(G.stripe, 'piping', chestG, 0.215, -0.05, 0, { shadow: false })];
  const zip = add(G.zip, 'piping', chestG, 0, -0.06, 0.135, { shadow: false });
  const logo = add(G.logo, 'piping', chestG, 0.085, 0.07, 0.132, { shadow: false });
  const hood = add(G.hood, 'top', chestG, 0, 0.16, -0.12, { s: [1.15, 0.6, 0.75] });
  const pocket = add(G.pocket, 'top', spine, 0, 0.08, 0.118, { shadow: false });
  const strings = [add(G.string, 'piping', chestG, -0.04, 0.05, 0.137, { shadow: false }), add(G.string, 'piping', chestG, 0.04, 0.05, 0.137, { shadow: false })];
  add(G.neck, 'skin', chestG, 0, 0.21, 0);

  // ---- head & face ----
  const head = group(chestG, 0, 0.37, 0.005);
  add(G.skull, 'skin', head, 0, 0.02, 0, { s: [1, 1.1, 1.06] });
  add(G.jaw, 'skin', head, 0, -0.045, 0.02, { s: [0.95, 0.85, 0.95] });
  const eyes = [];
  for (const sx of [-1, 1]) {
    const e = group(head, sx * 0.045, 0.02, 0.112);
    const w = new THREE.Mesh(G.eyeWhite, M('#f7f3ee', 'shiny')); w.scale.set(1, 0.85, 0.55); e.add(w);
    const ir = new THREE.Mesh(G.iris, M('#2a1a10', 'shiny')); ir.position.z = 0.01; e.add(ir);
    eyes.push(e);
    add(G.brow, 'brow', head, sx * 0.046, 0.058, 0.118, { r: [0, 0, sx * -0.12], shadow: false });
    add(G.ear, 'skin', head, sx * 0.128, 0.0, -0.005, { s: [0.45, 1, 0.75], shadow: false });
  }
  add(G.nose, 'skin', head, 0, -0.012, 0.135, { r: [Math.PI / 2 - 0.25, 0, 0], shadow: false });
  add(G.mouth, 'lips', head, 0, -0.062, 0.118, { shadow: false });
  const hairHolder = group(head, 0, 0, 0);
  const capHolder = group(head, 0, 0, 0);
  add(G.capCrown, 'cap', capHolder, 0, 0.045, -0.005, { s: [1, 1, 1.05] });
  add(G.capBrim, 'cap', capHolder, 0, 0.05, 0.14, { r: [0.12, 0, 0] });

  // ---- arms ----
  const arm = side => {
    const shoulder = group(chestG, side * 0.235, 0.1, 0);
    add(G.upperArm, 'sleeve', shoulder, 0, -0.13, 0);
    const armStripe = add(G.armStripe, 'piping', shoulder, side * 0.05, -0.14, 0, { shadow: false });
    const elbow = group(shoulder, 0, -0.27, 0);
    const elbowJ = add(G.elbowJ, 'sleeve', elbow, 0, 0, 0, { shadow: false });
    const fore = add(G.forearm, 'sleeve', elbow, 0, -0.12, 0);
    const hand = add(G.hand, 'skin', elbow, 0, -0.27, 0.01, { s: [0.9, 1, 0.7] });
    return { shoulder, elbow, fore, armStripe, hand, elbowJ };
  };
  const AL = arm(-1), AR = arm(1);
  // a phone in your right hand (shown while you're on your phone)
  const phoneG = group(AR.elbow, 0, -0.3, 0.05);
  const phoneBody = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.14, 0.014), new THREE.MeshLambertMaterial({ color: '#111318' }));
  const phoneScreen = new THREE.Mesh(new THREE.PlaneGeometry(0.064, 0.124), new THREE.MeshBasicMaterial({ color: '#7fb2ff' }));
  phoneScreen.position.z = 0.0075; phoneG.add(phoneBody, phoneScreen); phoneG.rotation.x = -0.25;
  phoneG.visible = false;

  // ---- accessories (shown when the look has them) ----
  const acc = {};
  const accMesh = (g, parent, x, y, z, o = {}) => { const m = new THREE.Mesh(g, M('#222')); m.position.set(x, y, z); if (o.r) m.rotation.set(...o.r); if (o.s) m.scale.set(...o.s); m.castShadow = false; parent.add(m); return m; };
  acc.glasses = group(head, 0, 0.022, 0.118);
  for (const sx of [-1, 1]) accMesh(new THREE.BoxGeometry(0.068, 0.04, 0.012), acc.glasses, sx * 0.047, 0, 0.008).userData.lens = true;
  accMesh(new THREE.BoxGeometry(0.03, 0.01, 0.01), acc.glasses, 0, 0.008, 0.008);
  for (const sx of [-1, 1]) accMesh(new THREE.BoxGeometry(0.008, 0.01, 0.13), acc.glasses, sx * 0.083, 0.008, -0.06);
  acc.chain = group(chestG, 0, 0.17, 0.02);
  accMesh(new THREE.TorusGeometry(0.105, 0.012, 6, 20), acc.chain, 0, 0, 0, { r: [Math.PI / 2 - 0.5, 0, 0] });
  accMesh(new THREE.BoxGeometry(0.04, 0.05, 0.015), acc.chain, 0, -0.08, 0.1);
  acc.watch = group(AL.elbow, 0, -0.215, 0);
  accMesh(new THREE.CylinderGeometry(0.048, 0.048, 0.035, 12), acc.watch, 0, 0, 0);
  acc.bag = group(spine, 0, 0.25, -0.16);
  accMesh(new THREE.BoxGeometry(0.3, 0.36, 0.14), acc.bag, 0, 0, -0.04);
  accMesh(new THREE.BoxGeometry(0.22, 0.14, 0.05), acc.bag, 0, -0.08, -0.12);
  for (const sx of [-1, 1]) accMesh(new THREE.BoxGeometry(0.035, 0.42, 0.03), acc.bag, sx * 0.1, 0.05, 0.12);
  acc.headphones = group(head, 0, 0.02, -0.005);
  accMesh(new THREE.TorusGeometry(0.135, 0.016, 6, 18, Math.PI), acc.headphones, 0, 0.02, 0);
  for (const sx of [-1, 1]) accMesh(new THREE.CylinderGeometry(0.045, 0.045, 0.04, 12), acc.headphones, sx * 0.135, 0, 0, { r: [0, 0, Math.PI / 2] });

  const blob = new THREE.Mesh(G.shadow, shadowMat);
  blob.rotation.x = -Math.PI / 2;
  blob.position.y = 0.03;
  root.add(blob);

  // ---- clothes, hair, colours ----
  root.setLook = l => {
    const top = l.top || 'track';
    const skin = l.skin || '#946645';
    const pants = l.trousers || (top === 'track' ? l.suit : '#2a3348');
    const set = (slot, mat) => parts[slot].forEach(m => { m.material = mat; });
    set('top', M(l.suit));
    set('skin', M(skin, 'skin'));
    set('pants', M(pants));
    set('shoe', M(l.shoes || '#e6e6e6'));
    set('sole', M(l.shoes && l.shoes !== '#fafafa' && l.shoes !== '#e6e6e6' ? '#f2f2f2' : '#cfcfcf'));
    set('piping', M(l.piping || '#ffffff'));
    set('brow', M(shade(l.hair || '#141010', 0.8)));
    set('lips', M(shade(skin, 0.62), 'skin'));
    set('cap', M(l.cap || '#111111'));
    // sleeves: long for tracksuits and hoodies, short (bare forearms) for tees
    AL.shoulder.children[0].material = AR.shoulder.children[0].material = M(l.suit);
    for (const A of [AL, AR]) { A.fore.material = A.elbowJ.material = top === 'tee' ? M(skin, 'skin') : M(l.suit); A.armStripe.visible = top === 'track'; }
    stripes.forEach(st => { st.visible = top === 'track'; });
    zip.visible = top === 'track';
    logo.visible = top !== 'hoodie';
    hood.visible = pocket.visible = top === 'hoodie';
    strings.forEach(st => { st.visible = top === 'hoodie'; });
    capHolder.visible = !!l.cap;
    for (const k of ['glasses', 'chain', 'watch', 'bag', 'headphones']) {
      acc[k].visible = !!l[k];
      if (l[k]) acc[k].traverse(m => { if (m.isMesh) m.material = m.userData.lens ? M(k === 'glasses' && l.glassesClear ? '#bfe3ff' : '#0b0b10', 'shiny') : M(l[k], 'shiny'); });
    }
    // hair
    hairHolder.clear();
    parts.hair = [];
    const hm = M(l.hair || '#141010');
    const h = (g, x, y, z, o) => { const m = add(g, null, hairHolder, x, y, z, o); m.material = hm; return m; };
    const style = l.hairStyle || 0;
    if (style === 0) h(G.hairCap, 0, 0.03, -0.018, { s: [1, 1.08, 1.08], r: [-0.42, 0, 0] });
    if (style === 1) { h(G.afro, 0, 0.1, -0.065, { s: [0.95, 0.88, 0.95] }); }
    if (style === 2) { h(G.hairCap, 0, 0.03, -0.018, { s: [1.02, 1.1, 1.1], r: [-0.42, 0, 0] }); h(G.hairBack, 0, -0.12, -0.01, { s: [1, 1, 0.92] }); }
    if (style === 3) h(G.hairCap, 0, 0.02, -0.014, { s: [0.98, 0.9, 1.03], r: [-0.42, 0, 0] });
    if (style === 4) { h(G.hairCap, 0, 0.03, -0.018, { s: [1, 1.08, 1.08], r: [-0.42, 0, 0] }); for (let i = -2; i <= 2; i++) h(G.braid, i * 0.045, -0.13, -0.11 + Math.abs(i) * 0.012, { r: [0.12, 0, 0] }); }
    if (style === 5) { h(G.hairCap, 0, 0.03, -0.018, { s: [1, 1.08, 1.08], r: [-0.42, 0, 0] }); h(G.bun, 0, 0.15, -0.07); }
    hairHolder.scale.setScalar(l.cap && style === 1 ? 0.8 : 1);
    if (l.cap && style === 1) hairHolder.position.y = -0.02; else hairHolder.position.y = 0;
  };
  root.setLook(look);

  // ---- animation ----
  let phase = Math.random() * 6, blend = 0, t = Math.random() * 10, blinkAt = 2 + Math.random() * 4;
  root.sitting = false;
  root.animate = (dt, speed) => {
    t += dt;
    // blink every few seconds
    blinkAt -= dt;
    const blink = blinkAt < 0 ? 0.1 : 1;
    if (blinkAt < -0.12) blinkAt = 2 + Math.random() * 4;
    eyes.forEach(e => { e.scale.y = blink; });

    if (root.lying) {
      L.thigh.rotation.x = R.thigh.rotation.x = 0; L.knee.rotation.x = R.knee.rotation.x = 0.05;
      L.foot.rotation.x = R.foot.rotation.x = 0;
      AL.shoulder.rotation.set(0, 0, 0.12); AR.shoulder.rotation.set(0, 0, -0.12);
      AL.elbow.rotation.x = AR.elbow.rotation.x = -0.2;
      body.rotation.x = -Math.PI / 2; body.position.set(0, root.lieY || 0.85, 0);
      spine.rotation.set(0, 0, 0); head.rotation.set(0, 0, 0);
      chestG.scale.y = 1 + Math.sin(t * 1.4) * 0.015;
      return;
    }
    if (body.rotation.x) { body.rotation.x = 0; body.position.z = 0; }
    if (root.riding === 'bike') {
      // pedalling
      phase += dt * (2 + speed * 1.2);
      const pd = Math.sin(phase) * Math.min(1, speed / 2);
      L.thigh.rotation.x = -1.0 + pd * 0.45; R.thigh.rotation.x = -1.0 - pd * 0.45;
      L.knee.rotation.x = 1.1 - pd * 0.4; R.knee.rotation.x = 1.1 + pd * 0.4;
      AL.shoulder.rotation.set(-1.0, 0, 0.1); AR.shoulder.rotation.set(-1.0, 0, -0.1);
      AL.elbow.rotation.x = AR.elbow.rotation.x = -0.3;
      body.position.y = 0.12;
      spine.rotation.set(0.28, 0, 0);
      head.rotation.set(-0.2, 0, 0);
      return;
    }
    if (root.riding === 'car') {
      L.thigh.rotation.x = R.thigh.rotation.x = -1.4;
      L.knee.rotation.x = R.knee.rotation.x = 1.3;
      AL.shoulder.rotation.set(-1.1, 0, 0.15); AR.shoulder.rotation.set(-1.1, 0, -0.15);
      AL.elbow.rotation.x = AR.elbow.rotation.x = -0.4;
      body.position.y = -0.2;
      spine.rotation.set(0, 0, 0);
      head.rotation.set(0, Math.sin(t * 0.5) * 0.2, 0);
      return;
    }
    if (root.riding === 'scooter') {
      L.thigh.rotation.x = -0.15; R.thigh.rotation.x = 0.2;
      L.knee.rotation.x = 0.15; R.knee.rotation.x = 0.1;
      AL.shoulder.rotation.set(-0.9, 0, 0.1); AR.shoulder.rotation.set(-0.9, 0, -0.1);
      AL.elbow.rotation.x = AR.elbow.rotation.x = -0.35;
      body.position.y = 0.13;
      spine.rotation.set(0.08, 0, 0);
      head.rotation.set(0, 0, 0);
      return;
    }
    phoneG.visible = !!root.texting;
    if (root.texting && !root.sitting && speed < 0.3) {
      L.thigh.rotation.x = R.thigh.rotation.x = 0; L.knee.rotation.x = R.knee.rotation.x = 0.04;
      L.foot.rotation.x = R.foot.rotation.x = 0;
      AR.shoulder.rotation.set(-0.95, 0, -0.22); AR.elbow.rotation.x = -1.35;
      AL.shoulder.rotation.set(-0.55, 0, 0.28); AL.elbow.rotation.x = -1.2;
      body.position.y = 0; spine.rotation.set(0.06, 0, 0);
      head.rotation.set(0.42, Math.sin(t * 0.6) * 0.06, 0);
      chestG.scale.y = 1 + Math.sin(t * 2) * 0.01;
      return;
    }
    if (root.sitting) {
      L.thigh.rotation.x = R.thigh.rotation.x = -1.5;
      L.knee.rotation.x = R.knee.rotation.x = 1.5;
      L.foot.rotation.x = R.foot.rotation.x = 0;
      AL.shoulder.rotation.set(-0.45, 0, 0.05); AR.shoulder.rotation.set(-0.45, 0, -0.05);
      AL.elbow.rotation.x = AR.elbow.rotation.x = -1.0;
      body.position.y = -0.46;
      spine.rotation.set(0.05, 0, 0);
      head.rotation.y = Math.sin(t * 0.4) * 0.15;
      if (root.eating) {
        const bite = (Math.sin(t * 3.2) + 1) / 2;
        AR.shoulder.rotation.set(-0.6 - bite * 0.7, 0, -0.25); AR.elbow.rotation.x = -1.2 - bite * 0.9;
        head.rotation.set(0.15 + bite * 0.1, 0, 0);
      }
      chestG.scale.y = 1 + Math.sin(t * 2) * 0.01;
      return;
    }
    const target = Math.min(1, speed / 3);
    blend += (target - blend) * Math.min(1, dt * 10);
    const run = Math.min(1, Math.max(0, (speed - 5) / 3));
    phase += dt * (4.2 + speed * 1.35) * (blend > 0.02 ? 1 : 0);
    const s = Math.sin(phase) * blend;
    const swing = 0.55 + run * 0.35;
    L.thigh.rotation.x = s * swing;
    R.thigh.rotation.x = -s * swing;
    L.knee.rotation.x = Math.max(0, Math.sin(phase - 1.2)) * (0.75 + run * 0.25) * blend + 0.04;
    R.knee.rotation.x = Math.max(0, Math.sin(phase + Math.PI - 1.2)) * (0.75 + run * 0.25) * blend + 0.04;
    L.foot.rotation.x = -L.knee.rotation.x * 0.3; R.foot.rotation.x = -R.knee.rotation.x * 0.3;
    AL.shoulder.rotation.set(-s * swing * 0.85, 0, 0.07 * (1 - blend) + 0.03);
    AR.shoulder.rotation.set(s * swing * 0.85, 0, -0.07 * (1 - blend) - 0.03);
    AL.elbow.rotation.x = -0.18 - (0.35 + run * 0.9) * blend * (0.6 + 0.4 * Math.max(0, -Math.sin(phase)));
    AR.elbow.rotation.x = -0.18 - (0.35 + run * 0.9) * blend * (0.6 + 0.4 * Math.max(0, Math.sin(phase)));
    spine.rotation.set(0.04 + run * 0.18 * blend, s * 0.1, 0);
    hips.rotation.y = -s * 0.08;
    body.position.y = Math.abs(Math.cos(phase)) * 0.045 * blend - 0.015 * blend;
    // idle: breathing, a little sway, looking around
    chestG.scale.y = 1 + Math.sin(t * 2.1) * 0.012 * (1 - blend);
    head.rotation.y = Math.sin(t * 0.35) * 0.35 * (1 - blend);
    head.rotation.x = Math.sin(t * 0.23) * 0.05 * (1 - blend);
    body.rotation.z = Math.sin(t * 0.8) * 0.012 * (1 - blend);
  };
  root.animate(0, 0);
  return root;
}

/** A floating text label (name tags, speech bubbles) drawn on a canvas sprite. */
export function makeLabel(text, opts = {}) {
  const { bg = 'rgba(10,14,30,0.75)', fg = '#ffffff', size = 34, maxWidth = 520 } = opts;
  const c = document.createElement('canvas');
  const g = c.getContext('2d');
  g.font = `bold ${size}px Arial, sans-serif`;
  const lines = wrap(g, text, maxWidth);
  const w = Math.min(maxWidth, Math.max(...lines.map(l => g.measureText(l).width))) + 36;
  const h = lines.length * (size + 8) + 22;
  c.width = Math.ceil(w); c.height = Math.ceil(h);
  g.font = `bold ${size}px Arial, sans-serif`;
  g.fillStyle = bg;
  roundRect(g, 0, 0, c.width, c.height, 18); g.fill();
  g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'top';
  lines.forEach((l, i) => g.fillText(l, c.width / 2, 12 + i * (size + 8)));
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, depthTest: false, transparent: true }));
  const scale = 0.0085;
  sprite.scale.set(c.width * scale, c.height * scale, 1);
  sprite.renderOrder = 10;
  return sprite;
}

function wrap(g, text, max) {
  const words = text.split(' ');
  const lines = [];
  let line = '';
  for (const w of words) {
    const t = line ? line + ' ' + w : w;
    if (g.measureText(t).width > max && line) { lines.push(line); line = w; } else line = t;
  }
  if (line) lines.push(line);
  return lines;
}

function roundRect(g, x, y, w, h, r) {
  g.beginPath();
  g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
}
