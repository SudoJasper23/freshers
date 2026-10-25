// The campus: lighting, ground, buildings, trees, props, labels, and the walkable grid.
import * as THREE from 'three';
import { PLACES } from './data.js';
import { buildCity, MA } from './city.js';
import { buildMarbleArch } from './marblearch.js';
import { buildLondon } from './london.js';
import { buildUWL, buildCampusStreet } from './uwl.js';

export const WORLD_HALF = 60; // campus is 120 x 120 metres (z), the city stretches east
export const X_MIN = -60, X_MAX = 188;
const CELL = 1;               // pathfinding grid resolution (metres)

export class World {
  constructor(scene) {
    this.scene = scene;
    this.placeMeshes = [];   // clickable building meshes (userData.place)
    this.lamps = [];
    this.windowMats = [];
    // Extra areas trees must avoid; solid ones also block walking (the bus).
    this.zones = [
      { x: 52, z: -11.6, w: 10, d: 3, solid: true },        // bus parked at the stop
      { x: -50, z: -12, w: 15, d: 3.2, solid: true },       // train at the platform
      { x: 49, z: -48, w: 18, d: 13, solid: false },        // five-a-side pitch
      { x: -1, z: -37, w: 96, d: 5, solid: false },         // back path
    ];
    this.buildLights();
    this.buildGround();
    this.buildPlaces();
    this.city = buildCity(scene, this);
    this.stations = [[-44.2, -4.4, 0], [101.4, 4.6, 0], [162.4, 4.6, 0], [114.4, 109.6, 0]]; // Tube roundels
    this.london = buildLondon(scene, this);
    this.buildProps();
    buildCampusStreet(scene);
    this.marbleArch = buildMarbleArch(scene, this);
    this.buildGrid();
  }

  // ---------- lighting & sky ----------
  buildLights() {
    const s = this.scene;
    this.sky = new THREE.Color('#9fd3ff');
    s.background = this.sky.clone();
    s.fog = new THREE.Fog(this.sky.clone(), 90, 260);

    this.hemi = new THREE.HemisphereLight('#dff1ff', '#4c6b3c', 0.9);
    s.add(this.hemi);

    this.sun = new THREE.DirectionalLight('#fff4e0', 2.2);
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(2048, 2048);
    const c = this.sun.shadow.camera;
    c.left = -45; c.right = 45; c.top = 45; c.bottom = -45; c.near = 1; c.far = 160;
    this.sun.shadow.bias = -0.0005;
    this.sun.shadow.normalBias = 0.03;
    s.add(this.sun, this.sun.target);
  }

  /** Sun position, sky colour and street lights from the game hour (0-24). Follows the player for shadows. */
  setTime(hour, focus) {
    const t = ((hour - 6) / 12) * Math.PI;               // 6am rise, 6pm set
    const elev = Math.sin(t);
    const day = THREE.MathUtils.clamp(elev * 1.6 + 0.25, 0, 1);
    const dusk = THREE.MathUtils.clamp(1 - Math.abs(elev) * 3, 0, 1) * (elev > -0.3 ? 1 : 0);

    const dayCol = new THREE.Color('#9fd3ff'), nightCol = new THREE.Color('#1b2a5c'), duskCol = new THREE.Color('#f29a6b');
    const sky = nightCol.clone().lerp(dayCol, day).lerp(duskCol, dusk * 0.45);
    this.scene.background.copy(sky);
    this.scene.fog.color.copy(sky);

    this.sun.intensity = 0.55 + day * 1.8;          // moonlight at night so you can still see
    this.sun.color.set(day < 0.2 ? '#9fb4ff' : dusk > 0.3 ? '#ffc48a' : '#fff4e0');
    this.hemi.intensity = 0.75 + day * 0.35;
    this.hemi.color.set(day > 0.3 ? '#dff1ff' : '#7f93c9');

    const az = (hour / 24) * Math.PI * 2;
    const fx = focus ? focus.x : 0, fz = focus ? focus.z : 0;
    this.sun.position.set(fx + Math.cos(az) * 40, 25 + Math.max(elev, 0.15) * 50, fz + Math.sin(az) * 30 - 20);
    this.sun.target.position.set(fx, 0, fz);

    const night = 1 - day;
    for (const l of this.lamps) l.material.emissiveIntensity = night > 0.4 ? 1.6 : 0;
    for (const m of this.windowMats) m.emissiveIntensity = night > 0.4 ? 0.9 : 0.05;
  }

  // ---------- ground & paths ----------
  buildGround() {
    const g = new THREE.Mesh(new THREE.PlaneGeometry(420, 440), new THREE.MeshLambertMaterial({ color: '#5f9b4c' }));
    g.rotation.x = -Math.PI / 2;
    g.position.x = 60; g.position.z = 70;
    g.receiveShadow = true;
    g.name = 'ground';
    this.scene.add(g);
    this.ground = g;

    const pathMat = new THREE.MeshLambertMaterial({ color: '#c9c3b6' });
    const kerbMat = new THREE.MeshLambertMaterial({ color: '#8f8a80' });
    const addPath = (x, z, w, d) => {
      const kerb = new THREE.Mesh(new THREE.BoxGeometry(w + 0.6, 0.06, d + 0.6), kerbMat);
      kerb.position.set(x, 0.02, z); kerb.receiveShadow = true; this.scene.add(kerb);
      const p = new THREE.Mesh(new THREE.BoxGeometry(w, 0.08, d), pathMat);
      p.position.set(x, 0.04, z); p.receiveShadow = true; this.scene.add(p);
    };
    addPath(0, 0, 6, 110);   // north-south avenue
    addPath(0, 0, 110, 6);   // east-west avenue
    addPath(30, 12, 44, 4);  // high street walk
    addPath(-1, -37, 92, 4); // back path to the canteen, student services and sports hall
    // Short walkways from the avenues (or the back path) to each door.
    for (const p of PLACES) {
      if (p.noWalk) continue;
      const [dx, dz] = p.door;
      const end = p.pathZ !== undefined ? p.pathZ : Math.sign(dz) * 2;
      if (Math.abs(dz - end) > 0.5) addPath(dx, (dz + end) / 2, 3, Math.abs(dz - end));
    }
    // Central square
    const sq = new THREE.Mesh(new THREE.CylinderGeometry(7, 7, 0.1, 32), new THREE.MeshLambertMaterial({ color: '#d8d0c0' }));
    sq.position.set(0, 0.06, 0); sq.receiveShadow = true; this.scene.add(sq);
  }

  // ---------- buildings ----------
  windowTexture(colour, floors, cols) {
    const c = document.createElement('canvas');
    c.width = 256; c.height = 256;
    const g = c.getContext('2d');
    g.fillStyle = colour; g.fillRect(0, 0, 256, 256);
    // subtle brick/panel lines
    g.globalAlpha = 0.08; g.fillStyle = '#000';
    for (let y = 0; y < 256; y += 16) g.fillRect(0, y, 256, 1);
    g.globalAlpha = 1;
    const fh = 256 / floors, cw = 256 / cols;
    for (let f = 0; f < floors; f++) {
      for (let i = 0; i < cols; i++) {
        g.fillStyle = '#23324a';
        g.fillRect(i * cw + cw * 0.22, f * fh + fh * 0.22, cw * 0.56, fh * 0.5);
        g.fillStyle = 'rgba(255,255,255,0.25)';
        g.fillRect(i * cw + cw * 0.22, f * fh + fh * 0.22, cw * 0.56, fh * 0.08);
      }
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }

  emissiveWindows(floors, cols) {
    const c = document.createElement('canvas');
    c.width = 256; c.height = 256;
    const g = c.getContext('2d');
    g.fillStyle = '#000'; g.fillRect(0, 0, 256, 256);
    const fh = 256 / floors, cw = 256 / cols;
    for (let f = 0; f < floors; f++) for (let i = 0; i < cols; i++) {
      if (Math.random() < 0.55) { g.fillStyle = '#ffd98a'; g.fillRect(i * cw + cw * 0.22, f * fh + fh * 0.22, cw * 0.56, fh * 0.5); }
    }
    return new THREE.CanvasTexture(c);
  }

  signTexture(text, bg, fg = '#ffffff') {
    const c = document.createElement('canvas');
    c.width = 512; c.height = 96;
    const g = c.getContext('2d');
    g.fillStyle = bg; g.fillRect(0, 0, 512, 96);
    g.fillStyle = fg; g.font = 'bold 54px Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText(text.toUpperCase(), 256, 50, 490);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }

  buildPlaces() {
    for (const p of PLACES) {
      const group = new THREE.Group();
      group.position.set(p.x, 0, p.z);
      const floors = Math.max(1, Math.round(p.h / 3.2));
      const sideCols = Math.max(2, Math.round(p.w / 3));
      const tex = this.windowTexture(p.colour, floors, sideCols);
      const emiss = this.emissiveWindows(floors, sideCols);
      const wallMat = new THREE.MeshLambertMaterial({ map: tex, emissive: '#ffd98a', emissiveMap: emiss, emissiveIntensity: 0.05 });
      this.windowMats.push(wallMat);
      const plainMat = new THREE.MeshLambertMaterial({ color: p.colour });

      if (p.terrace) { this.buildTerrace(p, group); this.scene.add(group); p.marker = new THREE.Vector3(p.door[0], 0, p.door[1]); continue; }
      if (p.uwl) { buildUWL(this, p, group); this.scene.add(group); continue; }
      const body = new THREE.Mesh(new THREE.BoxGeometry(p.w, p.h, p.d), [wallMat, wallMat, plainMat, plainMat, wallMat, wallMat]);
      body.position.y = p.h / 2;
      body.castShadow = body.receiveShadow = true;
      body.userData.place = p;
      group.add(body);
      this.placeMeshes.push(body);

      // Roof: pitched for small buildings, flat with a parapet for big ones.
      const roofMat = new THREE.MeshLambertMaterial({ color: p.roof });
      if (p.w <= 12 && !p.flat) {
        const roof = new THREE.Mesh(new THREE.CylinderGeometry(0.01, p.w * 0.75, 2.4, 4, 1), roofMat);
        roof.rotation.y = Math.PI / 4;
        roof.scale.set(1, 1, p.d / p.w);
        roof.position.y = p.h + 1.2;
        roof.castShadow = true;
        roof.userData.place = p;
        group.add(roof);
        this.placeMeshes.push(roof);
      } else {
        const lip = new THREE.Mesh(new THREE.BoxGeometry(p.w + 0.4, 0.6, p.d + 0.4), roofMat);
        lip.position.y = p.h + 0.3; lip.castShadow = true; lip.userData.place = p;
        group.add(lip); this.placeMeshes.push(lip);
        const unit = new THREE.Mesh(new THREE.BoxGeometry(3, 1.4, 2.5), new THREE.MeshLambertMaterial({ color: '#9aa0a6' }));
        unit.position.set(p.w * 0.25, p.h + 1.1, 0); unit.castShadow = true; group.add(unit);
      }

      // Door + canopy facing the path (doors are on the side nearest the centre line z = 0).
      const facing = p.door[1] > p.z ? 1 : -1;
      const door = new THREE.Mesh(new THREE.BoxGeometry(2.2, 2.8, 0.2), new THREE.MeshLambertMaterial({ color: '#3a2a20' }));
      door.position.set(p.door[0] - p.x, 1.4, facing * (p.d / 2 + 0.05));
      group.add(door);
      const canopy = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.2, 1.4), new THREE.MeshLambertMaterial({ color: p.roof }));
      canopy.position.set(p.door[0] - p.x, 3.1, facing * (p.d / 2 + 0.7));
      canopy.castShadow = true;
      group.add(canopy);

      // Sign above the door.
      const sign = new THREE.Mesh(new THREE.PlaneGeometry(Math.min(p.w - 1, 8), 1.5), new THREE.MeshBasicMaterial({ map: this.signTexture(p.name, p.roof), side: THREE.DoubleSide }));
      sign.position.set(p.door[0] - p.x, Math.min(p.h - 0.9, 4.4), facing * (p.d / 2 + 0.06));
      if (facing < 0) sign.rotation.y = Math.PI;
      group.add(sign);

      // Floating marker over the door (the gold mission marker reuses this spot).
      p.marker = new THREE.Vector3(p.door[0], 0, p.door[1]);
      this.scene.add(group);
    }
  }

  /** Benches you can tap to sit on (outdoors). */
  addSeat(s) {
    this.seatMeshes ||= [];
    const hit = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.2, 1.2), new THREE.MeshBasicMaterial({ visible: false }));
    hit.position.set(s.x, 0.6, s.z); hit.rotation.y = s.face;
    hit.userData.seat = { ...s, ox: 0 };
    this.scene.add(hit);
    this.seatMeshes.push(hit);
  }

  /** A row of London terraced houses (brick, white sash windows, bay fronts, chimneys). */
  buildTerrace(p, group) {
    const n = Math.max(2, Math.round(p.w / 5)), uw = p.w / n, facing = p.door[1] > p.z ? 1 : -1;
    const bricks = ['#9c4a35', '#a35a44', '#8a3f2f', '#b0603f'];
    for (let i = 0; i < n; i++) {
      const cx = -p.w / 2 + uw * (i + 0.5);
      const c = document.createElement('canvas'); c.width = 128; c.height = 256; const g = c.getContext('2d');
      g.fillStyle = bricks[i % bricks.length]; g.fillRect(0, 0, 128, 256);
      g.globalAlpha = 0.12; g.fillStyle = '#000'; for (let y = 0; y < 256; y += 8) g.fillRect(0, y, 128, 1); g.globalAlpha = 1;
      for (const [wx, wy] of [[20, 30], [72, 30], [20, 120], [72, 120]]) { g.fillStyle = '#f4f1ea'; g.fillRect(wx - 3, wy - 3, 42, 62); g.fillStyle = '#23324a'; g.fillRect(wx, wy, 36, 56); g.fillStyle = '#f4f1ea'; g.fillRect(wx, wy + 26, 36, 3); g.fillRect(wx + 16, wy, 3, 56); }
      const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
      const m = new THREE.MeshLambertMaterial({ map: tex, emissive: '#ffd98a', emissiveIntensity: 0.05 });
      this.windowMats.push(m);
      const body = new THREE.Mesh(new THREE.BoxGeometry(uw - 0.05, p.h, p.d), m);
      body.position.set(cx, p.h / 2, 0); body.castShadow = body.receiveShadow = true; body.userData.place = p;
      group.add(body); this.placeMeshes.push(body);
      // front door with steps
      const door = new THREE.Mesh(new THREE.BoxGeometry(1.1, 2.3, 0.15), new THREE.MeshLambertMaterial({ color: ['#1f2a44', '#c8102e', '#1f6b46', '#121214'][i % 4] }));
      door.position.set(cx + uw * 0.28, 1.15, facing * (p.d / 2 + 0.05)); group.add(door);
      const step = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.25, 0.8), new THREE.MeshLambertMaterial({ color: '#d8d0c0' })); step.position.set(cx + uw * 0.28, 0.12, facing * (p.d / 2 + 0.4)); group.add(step);
      // chimney
      const ch = new THREE.Mesh(new THREE.BoxGeometry(0.7, 1.6, 0.7), new THREE.MeshLambertMaterial({ color: bricks[(i + 1) % bricks.length] })); ch.position.set(cx - uw * 0.3, p.h + 1.9, 0); ch.castShadow = true; group.add(ch);
    }
    // one long pitched slate roof
    const roof = new THREE.Mesh(new THREE.CylinderGeometry(p.d * 0.62, p.d * 0.62, p.w + 0.4, 3, 1), new THREE.MeshLambertMaterial({ color: '#4a4f5a' }));
    roof.rotation.z = Math.PI / 2; roof.rotation.x = Math.PI / 2; roof.scale.set(1, 1, 0.55); roof.position.y = p.h + 0.9; roof.castShadow = true; roof.userData.place = p;
    group.add(roof); this.placeMeshes.push(roof);
    // the house sign
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(Math.min(p.w - 1, 8), 1.2), new THREE.MeshBasicMaterial({ map: this.signTexture(p.name, '#1f2a44'), side: THREE.DoubleSide }));
    sign.position.set(p.door[0] - p.x, 3.2, facing * (p.d / 2 + 0.1)); if (facing < 0) sign.rotation.y = Math.PI; group.add(sign);
  }

  // ---------- props ----------
  buildProps() {
    const rng = mulberry(7);
    this.treeSpots = [];
    this.foliage = [];
    const trunkMat = new THREE.MeshLambertMaterial({ color: '#6b4528' });
    const leafMats = ['#3f7d3a', '#4f9444', '#2f6b34', '#5c9e3c'].map(c => new THREE.MeshLambertMaterial({ color: c }));
    const trunkGeo = new THREE.CylinderGeometry(0.22, 0.32, 2.2, 6);
    const leafGeo = new THREE.IcosahedronGeometry(1.6, 0);
    const coneGeo = new THREE.ConeGeometry(1.6, 3.6, 7);
    const addTree = (x, z) => {
      if (this.blockedAt(x, z, 2.5) || Math.abs(x) < 5 || Math.abs(z) < 5) return;
      if (this.zones.some(q => Math.abs(x - q.x) < q.w / 2 + 1.5 && Math.abs(z - q.z) < q.d / 2 + 1.5)) return;
      const t = new THREE.Group();
      const trunk = new THREE.Mesh(trunkGeo, trunkMat); trunk.position.y = 1.1; trunk.castShadow = true; t.add(trunk);
      const pine = rng() < 0.35;
      // Own material per tree so it can fade out when it blocks the camera's view of you.
      const leaves = new THREE.Mesh(pine ? coneGeo : leafGeo, leafMats[Math.floor(rng() * leafMats.length)].clone());
      leaves.material.transparent = true;
      this.foliage.push(leaves);
      leaves.position.y = pine ? 3.6 : 3.1; leaves.castShadow = true;
      leaves.rotation.y = rng() * 6;
      const s = 0.8 + rng() * 0.6; t.scale.setScalar(s);
      t.add(leaves);
      t.position.set(x, 0, z);
      this.scene.add(t);
      this.treeSpots.push([x, z]);
    };
    // Avenue trees and scattered parkland.
    for (let i = -48; i <= 48; i += 12) { addTree(-6, i); addTree(6, i + 6); addTree(i, -6); addTree(i + 6, 6); }
    for (let i = 0; i < 70; i++) addTree((rng() * 2 - 1) * 56, (rng() * 2 - 1) * 56);

    // Street lamps along the avenues.
    const poleMat = new THREE.MeshLambertMaterial({ color: '#2b2f36' });
    const poleGeo = new THREE.CylinderGeometry(0.08, 0.1, 4, 6);
    const bulbGeo = new THREE.SphereGeometry(0.3, 8, 6);
    const addLamp = (x, z) => {
      const pole = new THREE.Mesh(poleGeo, poleMat); pole.position.set(x, 2, z); pole.castShadow = true; this.scene.add(pole);
      const bulbMat = new THREE.MeshLambertMaterial({ color: '#fff3c4', emissive: '#ffd27a', emissiveIntensity: 0 });
      const bulb = new THREE.Mesh(bulbGeo, bulbMat); bulb.position.set(x, 4.1, z); this.scene.add(bulb);
      this.lamps.push(bulb);
    };
    for (let i = -45; i <= 45; i += 15) { addLamp(3.6, i + 3); addLamp(i + 3, -3.6); }

    // Benches around the square.
    const benchMat = new THREE.MeshLambertMaterial({ color: '#7a5233' });
    for (let a = 0; a < 4; a++) {
      const ang = a * Math.PI / 2 + Math.PI / 4;
      const b = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.5, 0.7), benchMat);
      b.position.set(Math.cos(ang) * 5.5, 0.35, Math.sin(ang) * 5.5);
      b.rotation.y = -ang + Math.PI / 2; b.castShadow = true;
      this.scene.add(b);
      const ox = Math.cos(ang), oz = Math.sin(ang);
      this.addSeat({ x: ox * 5.5, z: oz * 5.5, face: Math.atan2(ox, oz), kind: 'bench', label: 'a bench by the fountain', from: [ox * 6.6, oz * 6.6] });
    }
    // benches along the avenues
    for (const [bx, bz, along] of [[4.3, 24, 'z'], [4.3, -24, 'z'], [-4.3, 18, 'z'], [-4.3, -30, 'z'], [4.3, 36, 'z'], [-24, 4.3, 'x'], [24, 4.3, 'x'], [-30, -4.3, 'x'], [42, -4.3, 'x']]) {
      const g = new THREE.Group();
      const seat = new THREE.Mesh(new THREE.BoxGeometry(2, 0.45, 0.6), benchMat); seat.position.y = 0.32; seat.castShadow = true; g.add(seat);
      const back = new THREE.Mesh(new THREE.BoxGeometry(2, 0.5, 0.12), benchMat); back.position.set(0, 0.75, 0.26); g.add(back);
      // face the avenue: the sitter looks towards the path
      const face = along === 'z' ? (bx > 0 ? -Math.PI / 2 : Math.PI / 2) : (bz > 0 ? Math.PI : 0);
      g.position.set(bx, 0, bz); g.rotation.y = face + Math.PI;
      this.scene.add(g);
      const fx = bx - Math.sin(face) * -1.2, fz = bz - Math.cos(face) * -1.2;
      this.addSeat({ x: bx, z: bz, face, kind: 'bench', label: 'a bench', from: [fx, fz] });
    }
    // Fountain in the middle of the square.
    const basin = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 2.6, 0.7, 24), new THREE.MeshLambertMaterial({ color: '#b7b0a2' }));
    basin.position.y = 0.4; basin.castShadow = true; this.scene.add(basin);
    const water = new THREE.Mesh(new THREE.CylinderGeometry(2.1, 2.1, 0.1, 24), new THREE.MeshLambertMaterial({ color: '#4fa3d9', emissive: '#1d4f73', emissiveIntensity: 0.3 }));
    water.position.y = 0.72; this.scene.add(water);
    this.fountain = { x: 0, z: 0, r: 2.8 };

    // A red bus waiting at the stop.
    const bus = new THREE.Group();
    const red = new THREE.MeshLambertMaterial({ color: '#c8102e' }), glass = new THREE.MeshLambertMaterial({ color: '#1b2433', emissive: '#ffd98a', emissiveIntensity: 0.05 });
    this.windowMats.push(glass);
    const body = new THREE.Mesh(new THREE.BoxGeometry(9.5, 4, 2.6), red); body.position.y = 2.3; body.castShadow = true; bus.add(body);
    for (const y of [1.9, 3.5]) { const w = new THREE.Mesh(new THREE.BoxGeometry(9.6, 0.8, 2.65), glass); w.position.y = y; bus.add(w); }
    const wheelGeo = new THREE.CylinderGeometry(0.5, 0.5, 2.7, 12), tyre = new THREE.MeshLambertMaterial({ color: '#111' });
    for (const x of [-3.2, 3.2]) { const wh = new THREE.Mesh(wheelGeo, tyre); wh.rotation.x = Math.PI / 2; wh.position.set(x, 0.5, 0); bus.add(wh); }
    const dest = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 0.5), new THREE.MeshBasicMaterial({ map: this.signTexture("207 Shepherd's Bush", '#111', '#ffb000') }));
    dest.position.set(0, 4.1, 1.31); bus.add(dest);
    bus.position.set(52, 0, -11.6);
    this.scene.add(bus);
    this.bus = bus;

    // A train waiting at the station.
    const train = new THREE.Group();
    const livery = new THREE.MeshLambertMaterial({ color: '#2b2f6b' }), stripe = new THREE.MeshLambertMaterial({ color: '#ffcf3d' });
    const tglass = new THREE.MeshLambertMaterial({ color: '#1b2433', emissive: '#ffd98a', emissiveIntensity: 0.05 });
    this.windowMats.push(tglass);
    for (const cx of [-3.6, 3.6]) {
      const car = new THREE.Mesh(new THREE.BoxGeometry(7, 3, 2.8), livery); car.position.set(cx, 1.9, 0); car.castShadow = true; train.add(car);
      const win = new THREE.Mesh(new THREE.BoxGeometry(6.4, 0.8, 2.85), tglass); win.position.set(cx, 2.3, 0); train.add(win);
      const band = new THREE.Mesh(new THREE.BoxGeometry(7.02, 0.25, 2.86), stripe); band.position.set(cx, 1.3, 0); train.add(band);
      for (const wx of [-2.4, 2.4]) { const bogie = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.5, 2.4), new THREE.MeshLambertMaterial({ color: '#111' })); bogie.position.set(cx + wx, 0.3, 0); train.add(bogie); }
    }
    // the track runs off the west edge (Ealing Broadway is the end of the Central line)
    const rail = new THREE.Mesh(new THREE.BoxGeometry(80, 0.08, 2.2), new THREE.MeshLambertMaterial({ color: '#6b5440' })); rail.position.set(-82, 0.04, -12); this.scene.add(rail);
    for (const dz of [-0.7, 0.7]) { const r = new THREE.Mesh(new THREE.BoxGeometry(80, 0.1, 0.1), new THREE.MeshLambertMaterial({ color: '#9aa0a6' })); r.position.set(-82, 0.12, -12 + dz); this.scene.add(r); }
    // the platform edge, with a yellow line
    const plat = new THREE.Mesh(new THREE.BoxGeometry(16, 0.3, 1.2), new THREE.MeshLambertMaterial({ color: '#b7b0a2' })); plat.position.set(-50, 0.15, -9.9); this.scene.add(plat);
    const yline = new THREE.Mesh(new THREE.BoxGeometry(16, 0.02, 0.15), new THREE.MeshLambertMaterial({ color: '#ffcf3d' })); yline.position.set(-50, 0.31, -10.35); this.scene.add(yline);
    train.position.set(-50, 0, -12);
    this.scene.add(train);
    this.train = train;

    // Five-a-side pitch next to the Sports Centre.
    const pitch = new THREE.Mesh(new THREE.BoxGeometry(16, 0.06, 11), new THREE.MeshLambertMaterial({ color: '#3f9a4a' }));
    pitch.position.set(49, 0.03, -48); pitch.receiveShadow = true; this.scene.add(pitch);
    const lineMat = new THREE.MeshBasicMaterial({ color: '#f4f4f4' });
    const line = (x, z, w, d) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, 0.07, d), lineMat); m.position.set(x, 0.05, z); this.scene.add(m); };
    line(49, -53.4, 15.4, 0.12); line(49, -42.6, 15.4, 0.12); line(41.3, -48, 0.12, 10.9); line(56.7, -48, 0.12, 10.9); line(49, -48, 0.12, 10.9);
    const postMat = new THREE.MeshLambertMaterial({ color: '#ffffff' });
    for (const gx of [41.3, 56.7]) {
      for (const gz of [-49.3, -46.7]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 1.6), postMat); p.position.set(gx, 0.8, gz); this.scene.add(p); }
      const bar = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.16, 2.8), postMat); bar.position.set(gx, 1.6, -48); this.scene.add(bar);
    }
  }

  // ---------- walkable grid ----------
  buildGrid() {
    const n = Math.round((X_MAX - X_MIN) / CELL);
    this.n = n;
    this.blocked = new Uint8Array(n * n);
    const mark = (x0, z0, x1, z1) => {
      for (let z = z0; z <= z1; z += CELL * 0.5) for (let x = x0; x <= x1; x += CELL * 0.5) {
        const [i, j] = this.cell(x, z);
        if (i >= 0 && j >= 0 && i < n && j < n) this.blocked[j * n + i] = 1;
      }
    };
    const pad = 0.7;
    for (const p of PLACES) mark(p.x - p.w / 2 - pad, p.z - p.d / 2 - pad, p.x + p.w / 2 + pad, p.z + p.d / 2 + pad);
    for (const [x, z] of this.treeSpots) mark(x - 0.6, z - 0.6, x + 0.6, z + 0.6);
    mark(-this.fountain.r, -this.fountain.r, this.fountain.r, this.fountain.r);
    for (const q of this.zones) if (q.solid) mark(q.x - q.w / 2 - pad, q.z - q.d / 2 - pad, q.x + q.w / 2 + pad, q.z + q.d / 2 + pad);
    // only west London (campus + city) and Marble Arch are walkable
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
      const [x, z] = this.cellCentre(i, j);
      if (!this.inBounds(x, z, 0.5)) this.blocked[j * n + i] = 1;
    }
    // keep doors walkable
    for (const p of PLACES) { const [i, j] = this.cell(p.door[0], p.door[1]); if (i >= 0 && j >= 0) this.blocked[j * n + i] = 0; }
  }

  cell(x, z) { return [Math.floor((x - X_MIN) / CELL), Math.floor((z + WORLD_HALF) / CELL)]; }
  cellCentre(i, j) { return [i * CELL + X_MIN + CELL / 2, j * CELL - WORLD_HALF + CELL / 2]; }
  isBlocked(i, j) { return i < 0 || j < 0 || i >= this.n || j >= this.n || this.blocked[j * this.n + i] === 1; }

  /** Used while placing trees: is there a building near this point? */
  blockedAt(x, z, margin) {
    for (const p of PLACES) {
      if (Math.abs(x - p.x) < p.w / 2 + margin && Math.abs(z - p.z) < p.d / 2 + margin) return true;
      if (Math.hypot(x - p.door[0], z - p.door[1]) < 4) return true;
    }
    return false;
  }

  /** Solid things the player collides with when steering with WASD. */
  collides(x, z, r = 0.45) {
    for (const p of PLACES) if (Math.abs(x - p.x) < p.w / 2 + r && Math.abs(z - p.z) < p.d / 2 + r) return true;
    if (Math.hypot(x - this.fountain.x, z - this.fountain.z) < this.fountain.r + r) return true;
    for (const q of this.zones) if (q.solid && Math.abs(x - q.x) < q.w / 2 + r && Math.abs(z - q.z) < q.d / 2 + r) return true;
    if (!this.inBounds(x, z, 1)) return true;
    return false;
  }
  inBounds(x, z, m = 1) {
    if (x >= X_MIN + m && x <= X_MAX - m && Math.abs(z) <= WORLD_HALF - m) return true;
    return x >= MA.x0 + m && x <= MA.x1 - m && z >= MA.z0 + m && z <= MA.z1 - m;
  }
}

export function mulberry(a) {
  return () => {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
