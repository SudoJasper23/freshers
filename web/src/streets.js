// Street life in the open world: hidden DEGESH tags, the street event of the moment,
// speed cameras and red lights, and the police who come after you when your Heat is high.
import * as THREE from 'three';
import { STREET_EVENTS, TAG_SPOTS } from './content.js';
import { JUNCTIONS } from './city.js';
import { drawTag } from './art.js';
import { SKIN_TONES, HAIR_COLOURS } from './data.js';

const CAMERAS = [[80, -5.6], [136, 5.6], [150, -20]];
const CAM_LIMIT = 13.4; // m/s = 30 mph
const POLICE_HEAT = 40;

export function setupStreets({ scene, world, game, player, sfx, car, makeVehicle, makeLabel, makeCharacter, ui, onNearby }) {
  // ---------- DEGESH tags: an electric box with the DGH tag sprayed on both sides ----------
  const tagC = document.createElement('canvas'); tagC.width = 256; tagC.height = 256;
  drawTag(tagC.getContext('2d'), 256, 256, '#2f5bff');
  const tagTex = new THREE.CanvasTexture(tagC); tagTex.colorSpace = THREE.SRGBColorSpace;
  const tagMat = new THREE.MeshBasicMaterial({ map: tagTex, transparent: true, depthWrite: false });
  const boxMat = new THREE.MeshLambertMaterial({ color: '#7d8590' });
  const tags = TAG_SPOTS.map(([x, z], i) => {
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    g.rotation.y = Math.atan2(-x * 0.2, -z) ; // roughly facing the middle of the map
    const b = new THREE.Mesh(new THREE.BoxGeometry(1, 1.35, 0.55), boxMat); b.position.y = 0.68; b.castShadow = true; g.add(b);
    for (const side of [1, -1]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(0.95, 0.95), tagMat); p.position.set(0, 0.75, side * 0.29); if (side < 0) p.rotation.y = Math.PI; g.add(p); }
    scene.add(g);
    return { i, x, z, g };
  });
  const syncTags = () => tags.forEach(t => { t.g.children.slice(1).forEach(p => { p.visible = !game.s.tags.includes(t.i); }); });

  // ---------- speed cameras ----------
  for (const [x, z] of CAMERAS) {
    const pole = new THREE.Mesh(new THREE.BoxGeometry(0.18, 3.2, 0.18), new THREE.MeshLambertMaterial({ color: '#2b2f36' })); pole.position.set(x, 1.6, z); scene.add(pole);
    const cam = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.8, 0.6), new THREE.MeshLambertMaterial({ color: '#ffcf3d' })); cam.position.set(x, 3.4, z); scene.add(cam);
  }
  const flash = new THREE.PointLight('#ffffff', 0, 30); scene.add(flash);

  // ---------- street event: a crowd, a sign and a ring ----------
  const ev = new THREE.Group(); ev.visible = false; scene.add(ev);
  const ring = new THREE.Mesh(new THREE.RingGeometry(1.6, 2.1, 32), new THREE.MeshBasicMaterial({ color: '#ff3df0', transparent: true, opacity: 0.7, depthWrite: false }));
  ring.rotation.x = -Math.PI / 2; ring.position.y = 0.12; ev.add(ring);
  const crowd = [];
  for (let k = 0; k < 5; k++) {
    const c = makeCharacter({ skin: SKIN_TONES[k % SKIN_TONES.length], hair: HAIR_COLOURS[k % 4], hairStyle: k % 6, suit: ['#e5484d', '#121214', '#39d98a', '#ffcf3d', '#8a3dff'][k], piping: '#fff', top: k % 2 ? 'hoodie' : 'track', trousers: '#26304a' });
    const a = (k / 5) * Math.PI * 2;
    c.position.set(Math.cos(a) * 2.8, 0, Math.sin(a) * 2.8); c.rotation.y = Math.atan2(-Math.cos(a), -Math.sin(a));
    ev.add(c); crowd.push(c);
  }
  let evLabel = null, evId = null, evCheck = 0;
  const showEvent = e => {
    evId = e?.id || null;
    ev.visible = !!e;
    if (!e) return;
    ev.position.set(e.at[0], 0, e.at[1]);
    if (evLabel) ev.remove(evLabel);
    evLabel = makeLabel(`${e.icon} ${e.name}`, { size: 30, bg: 'rgba(255,61,240,0.92)', fg: '#fff' });
    evLabel.position.y = 3.4; ev.add(evLabel);
  };

  // ---------- police ----------
  let police = null, sirenT = 0, cooldown = {};
  function makePolice() {
    const m = makeVehicle('car', '#f4f6fb');
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(1.95, 0.25, 3.9), new THREE.MeshLambertMaterial({ color: '#2747ff' })); stripe.position.y = 0.75; m.add(stripe);
    const chk = new THREE.Mesh(new THREE.BoxGeometry(1.96, 0.12, 3.92), new THREE.MeshLambertMaterial({ color: '#ffcf3d' })); chk.position.y = 0.92; m.add(chk);
    const red = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.2, 0.3), new THREE.MeshLambertMaterial({ color: '#400', emissive: '#ff1f4b', emissiveIntensity: 1 }));
    const blue = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.2, 0.3), new THREE.MeshLambertMaterial({ color: '#004', emissive: '#2747ff', emissiveIntensity: 1 }));
    red.position.set(-0.3, 1.75, 0); blue.position.set(0.3, 1.75, 0); m.add(red, blue);
    const lab = makeLabel('POLICE', { size: 24, bg: 'rgba(39,71,255,0.95)', fg: '#fff' }); lab.position.y = 2.6; m.add(lab);
    return { mesh: m, red, blue };
  }
  function spawnPolice() {
    police = { ...makePolice(), v: 0, heading: Math.PI / 2, near: 0, far: 0 };
    police.mesh.position.set(139, 0, -2.2);
    scene.add(police.mesh);
    game.notify('🚓 Police are after you! Lose them (get far away) or pull over.', 'bad');
  }
  function despawn() { if (police) { scene.remove(police.mesh); police = null; } }

  const heatEl = document.getElementById('heatBar');
  const driving = () => game.s.riding === 'car';

  function offences(dt, inside) {
    if (inside || !driving()) return;
    const p = player.position, v = Math.abs(car.v);
    const now = performance.now();
    // red lights: entering a junction box on the wrong axis
    const ls = world.city.lightState();
    const along = Math.abs(Math.sin(car.heading)) > 0.7 ? 'x' : 'z';
    for (const [jx, jz] of JUNCTIONS) {
      if (Math.abs(p.x - jx) < 3.5 && Math.abs(p.z - jz) < 3.5 && v > 4) {
        const key = 'j' + jx + ',' + jz;
        if ((along !== ls.axis || ls.amber) && !(cooldown[key] > now)) {
          cooldown[key] = now + 9000;
          if (along !== ls.axis) { game.trafficOffence('red'); sfx.bad(); }
        } else cooldown[key] = Math.max(cooldown[key] || 0, now + 2500);
      }
    }
    for (const [cx, cz] of CAMERAS) {
      const key = 'c' + cx;
      if (Math.hypot(p.x - cx, p.z - cz) < 6 && v > CAM_LIMIT && !(cooldown[key] > now)) {
        cooldown[key] = now + 10000;
        flash.position.set(cx, 3.5, cz); flash.intensity = 40;
        game.trafficOffence('speed');
      }
    }
    flash.intensity = Math.max(0, flash.intensity - dt * 160);
  }

  function updatePolice(dt, now, inside) {
    if (!police) {
      if (!inside && game.s.heat >= POLICE_HEAT && driving() && player.position.x > 50) spawnPolice();
      return;
    }
    const m = police.mesh, p = player.position;
    police.red.material.emissiveIntensity = Math.sin(now / 90) > 0 ? 1.8 : 0.1;
    police.blue.material.emissiveIntensity = Math.sin(now / 90) > 0 ? 0.1 : 1.8;
    const dx = p.x - m.position.x, dz = p.z - m.position.z, d = Math.hypot(dx, dz);
    if (inside) { police.far += dt; if (police.far > 4) { despawn(); game.escapedPolice(); } return; }
    const want = Math.atan2(dx, dz);
    let diff = want - police.heading; while (diff > Math.PI) diff -= Math.PI * 2; while (diff < -Math.PI) diff += Math.PI * 2;
    police.heading += THREE.MathUtils.clamp(diff, -dt * 2.4, dt * 2.4);
    const top = d < 8 ? Math.max(2, d * 1.4) : 14.5;
    police.v += (top - police.v) * Math.min(1, dt * 1.5);
    const nx = m.position.x + Math.sin(police.heading) * police.v * dt, nz = m.position.z + Math.cos(police.heading) * police.v * dt;
    if (!world.collides(nx, nz, 1.1)) m.position.set(nx, 0, nz);
    else if (!world.collides(nx, m.position.z, 1.1)) m.position.x = nx;
    else if (!world.collides(m.position.x, nz, 1.1)) m.position.z = nz;
    else police.v *= 0.5;
    m.rotation.y = police.heading;
    sirenT -= dt;
    if (sirenT <= 0 && d < 70) { sirenT = 0.7; sfx.siren?.(); }
    if (d < 4.2) { police.near += dt; if (police.near > 1.3) { despawn(); car.v = 0; game.pulledOver(); return; } } else police.near = Math.max(0, police.near - dt);
    if (d > 55) { police.far += dt; if (police.far > 6) { despawn(); game.escapedPolice(); return; } } else police.far = 0;
    if (game.s.heat < 20) { despawn(); game.notify('🚓 The police gave up.'); }
  }

  function updateHud(inside) {
    const h = Math.round(game.s.heat);
    const show = !inside && (police || (h >= 20 && player.position.x > 50));
    heatEl.classList.toggle('hidden', !show);
    heatEl.classList.toggle('chase', !!police);
    if (!show) return;
    if (police) {
      const d = Math.round(Math.hypot(player.position.x - police.mesh.position.x, player.position.z - police.mesh.position.z));
      heatEl.textContent = `🚨 Police ${d} m behind · get 55 m away for 6 s · Heat ${h}`;
    } else heatEl.textContent = `🚔 Heat ${h} · ${h >= POLICE_HEAT ? 'police will chase you if you drive' : 'slow down, stop at red lights'}`;
  }

  let last = 0;
  return {
    sync() { syncTags(); },
    get police() { return police; },
    event() { return evId ? STREET_EVENTS.find(e => e.id === evId) : null; },
    update(dt, now, inside) {
      if (!game.state) return;
      offences(dt, inside);
      updatePolice(dt, now, inside);
      updateHud(inside);
      if (inside) { onNearby(null); return; }
      // street event of the hour
      evCheck -= dt;
      if (evCheck <= 0) { evCheck = 1; const e = game.streetEvent(); if ((e?.id || null) !== evId) showEvent(e); }
      if (ev.visible) {
        ring.rotation.z += dt;
        crowd.forEach((c, k) => { c.animate(dt, evId === 'battle' || evId === 'carshow' ? 0 : 0); if (evId === 'battle' && k === Math.floor(now / 2500) % 5) { c.rotation.y += dt * 4; c.position.y = Math.abs(Math.sin(now / 150)) * 0.3; } else c.position.y = 0; });
      }
      // nearby: street event prompt and tag pickup (checked a few times a second)
      if (now - last < 250) return;
      last = now;
      const p = player.position;
      for (const t of tags) {
        if (game.s.tags.includes(t.i)) continue;
        if (Math.abs(p.x - t.x) < 2.4 && Math.abs(p.z - t.z) < 2.4) { if (game.collectTag(t.i)) { sfx.mission(); syncTags(); } }
      }
      const e = ev.visible && Math.hypot(p.x - ev.position.x, p.z - ev.position.z) < 4.5 ? STREET_EVENTS.find(x => x.id === evId) : null;
      onNearby(e);
    },
    minimap(ctx, X, Z) {
      if (ev.visible) { ctx.font = '16px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(STREET_EVENTS.find(x => x.id === evId)?.icon || '★', X(ev.position.x), Z(ev.position.z)); }
      if (police) { ctx.fillStyle = Math.sin(performance.now() / 120) > 0 ? '#ff1f4b' : '#2747ff'; ctx.beginPath(); ctx.arc(X(police.mesh.position.x), Z(police.mesh.position.z), 6, 0, 7); ctx.fill(); }
    },
  };
}
