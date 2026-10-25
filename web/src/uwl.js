// The campus buildings, modelled on the University of West London's Ealing site on St Mary's Road:
// brick teaching zones joined by the glazed Heartspace atrium, the new single-storey glass-and-timber
// entrance with its green wall and green roof, the Paul Hamlyn Library, the William Brake Student
// Services Centre, Pillars Restaurant, the Sports Centre, the Students' Union (Freddie's) and the
// Westmont Enterprise Hub. Names only: no university logos or crests.
import * as THREE from 'three';

const mat = (c, o = {}) => new THREE.MeshLambertMaterial({ color: c, ...o });
const BRICK = '#9a4f3c', BRICK_DK = '#6f3529', TIMBER = '#c08a52', SLATE = '#2c2f38', SIGN = '#231942', WHITE = '#f1efe9';

function canvasTex(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}
/** Brick with rows of windows (floors x cols). */
function brickTex(floors, cols, base = BRICK) {
  return canvasTex(256, 256, (g, W, H) => {
    g.fillStyle = base; g.fillRect(0, 0, W, H);
    g.globalAlpha = 0.16; g.fillStyle = '#000';
    for (let y = 0; y < H; y += 6) g.fillRect(0, y, W, 1);
    for (let y = 0; y < H; y += 12) for (let x = (y / 12) % 2 ? 0 : 6; x < W; x += 12) g.fillRect(x, y, 1, 6);
    g.globalAlpha = 1;
    const fh = H / floors, cw = W / cols;
    for (let f = 0; f < floors; f++) for (let i = 0; i < cols; i++) {
      const x = i * cw + cw * 0.18, y = f * fh + fh * 0.2, w = cw * 0.64, h = fh * 0.58;
      g.fillStyle = '#e9e4da'; g.fillRect(x - 2, y - 2, w + 4, h + 4);
      g.fillStyle = '#26354d'; g.fillRect(x, y, w, h);
      g.fillStyle = 'rgba(255,255,255,0.28)'; g.fillRect(x, y, w, h * 0.12);
      g.fillStyle = '#e9e4da'; g.fillRect(x + w / 2 - 1, y, 2, h);
    }
  });
}
/** Curtain-wall glazing with mullions. */
function glassTex(floors, cols) {
  return canvasTex(256, 256, (g, W, H) => {
    const gr = g.createLinearGradient(0, 0, W, H); gr.addColorStop(0, '#9cc7e6'); gr.addColorStop(1, '#4f7fa6');
    g.fillStyle = gr; g.fillRect(0, 0, W, H);
    g.fillStyle = '#d9dde2';
    for (let i = 0; i <= cols; i++) g.fillRect(i * (W / cols) - 2, 0, 4, H);
    for (let f = 0; f <= floors; f++) g.fillRect(0, f * (H / floors) - 3, W, 6);
    g.fillStyle = 'rgba(255,255,255,0.18)';
    for (let i = 0; i < cols; i += 2) g.fillRect(i * (W / cols) + 6, 0, 10, H);
  });
}
function leafTex() {
  return canvasTex(128, 128, (g, W, H) => {
    g.fillStyle = '#2f6b2f'; g.fillRect(0, 0, W, H);
    for (let i = 0; i < 700; i++) { g.fillStyle = ['#3f8a3a', '#5aa64a', '#24552a', '#7cbf5a'][i % 4]; g.beginPath(); g.arc(Math.random() * W, Math.random() * H, 2 + Math.random() * 4, 0, 7); g.fill(); }
  });
}
/** A sign board: one or two lines of text. */
export function signTex(lines, bg = SIGN, fg = '#ffffff', w = 1024, h = 192) {
  lines = Array.isArray(lines) ? lines : [lines];
  return canvasTex(w, h, (g, W, H) => {
    g.fillStyle = bg; g.fillRect(0, 0, W, H);
    g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle';
    if (lines.length === 1) { g.font = `bold ${H * 0.5}px Arial, sans-serif`; g.fillText(lines[0], W / 2, H / 2 + 4, W * 0.94); }
    else {
      g.font = `bold ${H * 0.36}px Arial, sans-serif`; g.fillText(lines[0], W / 2, H * 0.34, W * 0.94);
      g.font = `${H * 0.24}px Arial, sans-serif`; g.globalAlpha = 0.85; g.fillText(lines[1], W / 2, H * 0.74, W * 0.94); g.globalAlpha = 1;
    }
  });
}

/**
 * Build one campus building in UWL style. `group` is already at (p.x, p.z); `front` is +1 or -1 (the door side).
 * `world` gets clickable meshes and lit-window materials. Returns nothing.
 */
export function buildUWL(world, p, group) {
  const front = p.door[1] > p.z ? 1 : -1, fz = front * p.d / 2, dx = p.door[0] - p.x;
  const add = (geo, m, x, y, z, click = true) => {
    const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true;
    if (click) { o.userData.place = p; world.placeMeshes.push(o); }
    group.add(o); return o;
  };
  const box = (w, h, d, m, x, y, z, click) => add(new THREE.BoxGeometry(w, h, d), m, x, y + h / 2, z, click);
  const lit = m => { m.emissive = new THREE.Color('#ffd98a'); m.emissiveIntensity = 0.04; world.windowMats.push(m); return m; };
  const sign = (lines, w, h, x, y, z, bg, fg) => {
    const s = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: signTex(lines, bg, fg) }));
    s.position.set(x, y, z); if (front < 0) s.rotation.y = Math.PI; group.add(s); return s;
  };
  const roofEdge = (w, d, y, x = 0, z = 0) => box(w + 0.3, 0.5, d + 0.3, mat('#d9d4ca'), x, y, z, false);
  const glassDoors = (x, z) => {
    box(2.4, 2.7, 0.15, mat('#6c8fae', { transparent: true, opacity: 0.75 }), x, 0, z, false);
    box(0.12, 2.7, 0.2, mat(SLATE), x, 0, z, false);
  };

  if (p.uwl === 'main') {
    // Two brick teaching zones either side of the glazed Heartspace atrium.
    const wingW = (p.w - 8) / 2;
    for (const side of [-1, 1]) {
      const m = lit(new THREE.MeshLambertMaterial({ map: brickTex(4, 4) }));
      const x = side * (4 + wingW / 2);
      box(wingW, p.h, p.d, [m, m, mat(BRICK_DK), mat(BRICK_DK), m, m], x, 0, 0);
      roofEdge(wingW, p.d, p.h, x);
      const plant = box(2.6, 1.3, 2, mat('#9aa0a6'), x + side * 1.5, p.h + 0.5, -front * 2, false);
      plant.castShadow = true;
      // zone plaques, the way rooms are coded on site (BY = Lady Byron, WK = Warwick)
      sign(side < 0 ? ['LADY BYRON', 'Zone BY'] : ['WARWICK', 'Zone WK'], 4.2, 0.8, x, 3.6, fz + front * 0.03, SIGN);
    }
    // Heartspace: four storeys of curtain-wall glass, lit from inside at night.
    const gm = lit(new THREE.MeshLambertMaterial({ map: glassTex(4, 6), transparent: true, opacity: 0.92 }));
    box(8, p.h + 1.2, p.d - 1, gm, 0, 0, 0);
    box(8.4, 0.4, p.d - 0.6, mat('#e6e2da'), 0, p.h + 1.2, 0, false);
    for (let f = 1; f < 4; f++) box(7.8, 0.18, p.d - 1.4, mat('#cfc7b8'), 0, f * 3.3, 0, false); // floor slabs seen through the glass
    sign(['HEARTSPACE'], 6, 0.9, 0, p.h - 0.6, fz - front * 0.45, '#ffffff', SIGN);
    // The new St Mary's Road entrance: single storey, recycled steel and timber frame, big glass panels,
    // green roof, green wall, raised planters and steps up to the doors.
    const ez = fz + front * 0.9;
    box(9, 3.6, 1.8, mat('#7fa6c4', { transparent: true, opacity: 0.55 }), 0, 0.3, ez, false);
    for (let k = -4; k <= 4; k += 1) box(0.16, 3.6, 0.22, mat(TIMBER), k * 1.1, 0.3, ez + front * 0.9, false); // timber fins
    box(9.4, 0.25, 2.1, mat(TIMBER), 0, 3.9, ez, false);
    box(9.2, 0.25, 1.9, new THREE.MeshLambertMaterial({ map: leafTex() }), 0, 4.15, ez, false);  // green roof
    const gw = box(2.6, 3.9, 0.3, new THREE.MeshLambertMaterial({ map: leafTex() }), -6.2, 0.3, ez + front * 0.6, false); // green wall
    gw.receiveShadow = true;
    for (const s of [-1, 1]) { box(1.8, 0.7, 1, mat('#8a8f96'), s * 6.4 + (s > 0 ? 0 : 0.4), 0, ez + front * 2.3, false); box(1.6, 0.35, 0.8, new THREE.MeshLambertMaterial({ map: leafTex() }), s * 6.4 + (s > 0 ? 0 : 0.4), 0.7, ez + front * 2.3, false); }
    for (let st = 0; st < 2; st++) box(5 - st * 0.6, 0.15, 0.6, mat('#cfcac0'), dx, st * 0.15, ez + front * (1.25 - st * 0.35), false); // steps
    glassDoors(dx, ez + front * 0.92);
    sign(['UNIVERSITY OF WEST LONDON', "St Mary's Road · Ealing"], 7.6, 1.15, 0, 4.9, ez + front * 1.06);
    p.marker = new THREE.Vector3(p.door[0], 0, p.door[1]);
    return;
  }

  // ---- the other campus buildings ----
  const floors = Math.max(1, Math.round(p.h / 3.2)), cols = Math.max(2, Math.round(p.w / 3));
  let wall, roofC = '#d9d4ca', label = [p.name.toUpperCase()];
  if (p.uwl === 'library') {
    // Glass box behind vertical timber fins.
    wall = lit(new THREE.MeshLambertMaterial({ map: glassTex(floors, cols * 2) }));
    box(p.w, p.h, p.d, wall, 0, 0, 0);
    for (let k = 0; k < Math.floor(p.w / 0.6); k++) box(0.14, p.h - 0.6, 0.35, mat(TIMBER), -p.w / 2 + 0.3 + k * 0.6, 0.3, fz + front * 0.2, false);
    label = ['PAUL HAMLYN LIBRARY'];
  } else if (p.uwl === 'services') {
    wall = lit(new THREE.MeshLambertMaterial({ map: brickTex(floors, cols, '#ece8df') }));
    box(p.w, p.h, p.d, wall, 0, 0, 0);
    box(p.w + 0.1, 0.6, p.d + 0.1, mat('#3a2a7a'), 0, p.h - 1.2, 0, false);
    label = ['WILLIAM BRAKE', 'Student Services Centre'];
  } else if (p.uwl === 'pillars') {
    // Glazed restaurant front behind a row of white pillars and a deep canopy.
    wall = lit(new THREE.MeshLambertMaterial({ map: glassTex(1, cols * 2) }));
    box(p.w, p.h, p.d, [mat(BRICK), mat(BRICK), mat(BRICK_DK), mat(BRICK_DK), front > 0 ? wall : mat(BRICK), front < 0 ? wall : mat(BRICK)], 0, 0, 0);
    for (let k = 0; k < 6; k++) add(new THREE.CylinderGeometry(0.32, 0.36, p.h - 0.4, 14), mat(WHITE), -p.w / 2 + 1.4 + k * ((p.w - 2.8) / 5), (p.h - 0.4) / 2, fz + front * 1.4, false);
    box(p.w + 0.6, 0.4, 2.2, mat(WHITE), 0, p.h - 0.4, fz + front * 1.1, false);
    label = ['PILLARS RESTAURANT'];
  } else if (p.uwl === 'sports') {
    wall = lit(new THREE.MeshLambertMaterial({ map: canvasTex(256, 256, (g, W, H) => { g.fillStyle = '#5c6670'; g.fillRect(0, 0, W, H); g.fillStyle = 'rgba(0,0,0,0.18)'; for (let x = 0; x < W; x += 8) g.fillRect(x, 0, 3, H); g.fillStyle = '#26354d'; g.fillRect(0, H * 0.06, W, H * 0.12); }) }));
    box(p.w, p.h, p.d, wall, 0, 0, 0);
    label = ['UWL SPORTS CENTRE', 'Gym · Sports hall · Exams'];
  } else if (p.uwl === 'su') {
    wall = lit(new THREE.MeshLambertMaterial({ map: brickTex(floors, cols, '#4b2f7a') }));
    box(p.w, p.h, p.d, wall, 0, 0, 0);
    label = ["UWL STUDENTS' UNION"];
    const neon = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 0.9), new THREE.MeshBasicMaterial({ map: signTex(["FREDDIE'S"], '#120b24', '#ff5fd2', 512, 140) }));
    neon.position.set(dx + 4, 2.6, fz + front * 0.05); if (front < 0) neon.rotation.y = Math.PI; group.add(neon);
  } else if (p.uwl === 'hub') {
    wall = lit(new THREE.MeshLambertMaterial({ map: glassTex(floors, cols * 2) }));
    box(p.w, p.h, p.d, wall, 0, 0, 0);
    box(p.w + 0.1, 0.5, p.d + 0.1, mat('#f2b630'), 0, 2.9, 0, false);
    label = ['WESTMONT', 'Enterprise Hub'];
  } else { // gym
    wall = lit(new THREE.MeshLambertMaterial({ map: brickTex(floors, cols, '#3f6f7a') }));
    box(p.w, p.h, p.d, wall, 0, 0, 0);
    label = ['UWL GYM'];
  }
  roofEdge(p.w, p.d, p.h);
  box(2.6, 1.1, 2, mat('#9aa0a6'), p.w * 0.22, p.h + 0.5, 0, false);
  if (p.uwl !== 'pillars') box(3.4, 0.2, 1.3, mat(TIMBER), dx, 3, fz + front * 0.65, false); // timber canopy over the door
  glassDoors(dx, fz + front * 0.08);
  sign(label, Math.min(p.w - 0.6, 7.5), 1.2, p.uwl === 'su' ? dx - 3 : dx, Math.min(p.h - 0.8, 4.4), fz + front * (p.uwl === 'library' ? 0.45 : 0.1));
  p.marker = new THREE.Vector3(p.door[0], 0, p.door[1]);
}

/** Street furniture that makes it read as St Mary's Road: name plates, a campus totem, UWL shuttle stop. */
export function buildCampusStreet(scene) {
  const plate = (text, x, z, ry = 0) => {
    const g = new THREE.Group();
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.6, 8), mat('#222'));
    post.position.y = 0.8; g.add(post);
    const s = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 0.55), new THREE.MeshBasicMaterial({ map: canvasTex(512, 118, (c, W, H) => {
      c.fillStyle = '#ffffff'; c.fillRect(0, 0, W, H); c.strokeStyle = '#111'; c.lineWidth = 8; c.strokeRect(6, 6, W - 12, H - 12);
      c.fillStyle = '#111'; c.font = 'bold 50px Arial'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(text[0], W / 2 - 36, H / 2 + 2, W - 120);
      c.fillStyle = '#c8102e'; c.font = 'bold 40px Arial'; c.fillText(text[1], W - 70, H / 2 + 2);
    }), side: THREE.DoubleSide }));
    s.position.y = 1.6; g.add(s);
    g.position.set(x, 0, z); g.rotation.y = ry; scene.add(g);
  };
  plate(["ST MARY'S ROAD", 'W5'], 36, -4.4);
  plate(["ST MARY'S ROAD", 'W5'], -20, -4.4);
  plate(['EALING GREEN', 'W5'], -4.4, 30, Math.PI / 2);
  // a campus totem by the main path
  const face = new THREE.MeshBasicMaterial({ map: canvasTex(140, 300, (c, W, H) => { c.fillStyle = SIGN; c.fillRect(0, 0, W, H); c.fillStyle = '#fff'; c.textAlign = 'center'; c.font = 'bold 22px Arial'; ['UNIVERSITY', 'OF WEST', 'LONDON'].forEach((t, i) => c.fillText(t, W / 2, 40 + i * 30)); c.font = '17px Arial'; c.globalAlpha = 0.85; ['Heartspace →', 'Library ←', 'Student', 'Services ↓', "Pillars ↓", 'SU ↑'].forEach((t, i) => c.fillText(t, W / 2, 150 + i * 24)); }) });
  const totem = new THREE.Mesh(new THREE.BoxGeometry(1.4, 3, 1.4), [face, face, mat(SIGN), mat(SIGN), face, face]);
  totem.position.set(3.6, 1.5, -8.2); totem.rotation.y = Math.PI / 2; totem.castShadow = true; scene.add(totem);
}
