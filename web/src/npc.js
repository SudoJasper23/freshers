// Students who walk around campus between places. Tap one to chat (once a day each).
import * as THREE from 'three';
import { AMBIENT_LINES, HAIR_COLOURS, PLACES, SKIN_TONES, STUDENT_NAMES, TIPS } from './data.js';
import { makeCharacter, makeLabel } from './character.js';
import { findPath } from './path.js';
import { mulberry } from './world.js';

const HOODIES = ['#d93636', '#262626', '#34995a', '#f2bf33', '#8c59bf', '#e6e6e6', '#f2802a', '#4cb3d9', '#121214'];
const TROUSERS = ['#26304a', '#3b3b3b', '#5a4a3a', '#1f2a44'];
const hitGeo = new THREE.CylinderGeometry(0.7, 0.7, 2.2, 8);
const hitMat = new THREE.MeshBasicMaterial({ visible: false });

export class Students {
  constructor(scene, world) {
    this.scene = scene;
    this.world = world;
    this.list = [];
    this.hitMeshes = [];
    const rng = mulberry(42);
    STUDENT_NAMES.forEach((name, i) => {
      const look = {
        skin: SKIN_TONES[Math.floor(rng() * SKIN_TONES.length)], hair: HAIR_COLOURS[Math.floor(rng() * 4)],
        hairStyle: Math.floor(rng() * 4), suit: HOODIES[i % HOODIES.length], piping: '#f0f0f0',
        trousers: TROUSERS[Math.floor(rng() * TROUSERS.length)],
      };
      const char = makeCharacter(look);
      const start = this.randomSpot(rng);
      char.position.set(start[0], 0, start[1]);
      scene.add(char);
      const hit = new THREE.Mesh(hitGeo, hitMat);
      hit.position.y = 1.1;
      char.add(hit);
      const st = { name, char, path: [], wait: rng() * 4, speed: 1.6 + rng() * 0.8, bubble: null, bubbleUntil: 0, nextLine: 5 + rng() * 25, rng };
      hit.userData.student = st;
      this.hitMeshes.push(hit);
      this.list.push(st);
    });
  }

  randomSpot(rng) {
    for (let k = 0; k < 30; k++) {
      if (rng() < 0.55) {
        const p = PLACES[Math.floor(rng() * PLACES.length)];
        const side = rng() < 0.5 ? -1 : 1;
        const x = p.door[0] + side * (2.5 + rng() * 2), z = p.door[1] + (p.door[1] > 0 ? -1.5 : 1.5) * rng();
        if (!this.world.collides(x, z, 0.6)) return [x, z];
      } else {
        const onNS = rng() < 0.5;
        const t = (rng() * 2 - 1) * 48;
        const x = onNS ? (rng() * 4 - 2) : t, z = onNS ? t : (rng() * 4 - 2);
        if (!this.world.collides(x, z, 0.6)) return [x, z];
      }
    }
    return [0, -10];
  }

  say(st, text, seconds = 5) {
    if (st.bubble) st.char.remove(st.bubble);
    st.bubble = makeLabel(`${st.name}: ${text}`, { bg: 'rgba(255,255,255,0.92)', fg: '#111', size: 30, maxWidth: 420 });
    st.bubble.position.y = 2.75;
    st.char.add(st.bubble);
    st.bubbleUntil = performance.now() + seconds * 1000;
  }

  update(dt, playerPos, time) {
    for (const st of this.list) {
      let speed = 0;
      if (st.following) {
        // walking with you: main.js moves them
        continue;
      } else if (st.talkUntil && time < st.talkUntil) {
        // stand still and face the player while chatting
        st.char.lookAt(playerPos.x, 0, playerPos.z);
      } else if (st.wait > 0) {
        st.wait -= dt;
      } else if (!st.path.length) {
        const dest = this.randomSpot(st.rng);
        st.path = findPath(this.world, [st.char.position.x, st.char.position.z], dest) || [];
        if (!st.path.length) st.wait = 2;
      } else {
        const [tx, tz] = st.path[0];
        const p = st.char.position;
        const dx = tx - p.x, dz = tz - p.z;
        const d = Math.hypot(dx, dz);
        if (d < 0.2) {
          st.path.shift();
          if (!st.path.length) st.wait = 3 + st.rng() * 9;
        } else {
          const step = Math.min(d, st.speed * dt);
          p.x += (dx / d) * step; p.z += (dz / d) * step;
          const yaw = Math.atan2(dx, dz);
          st.char.rotation.y = lerpAngle(st.char.rotation.y, yaw, Math.min(1, dt * 8));
          speed = st.speed;
        }
      }
      st.char.animate(dt, speed);

      if (st.bubble && performance.now() > st.bubbleUntil) { st.char.remove(st.bubble); st.bubble = null; }
      st.nextLine -= dt;
      if (st.nextLine <= 0) {
        st.nextLine = 20 + st.rng() * 30;
        if (st.char.position.distanceTo(playerPos) < 22) this.say(st, AMBIENT_LINES[Math.floor(st.rng() * AMBIENT_LINES.length)], 4.5);
      }
    }
  }

  /** Called when the player reaches a student they tapped. */
  chat(st, game, playerName) {
    st.talkUntil = performance.now() + 5000;
    if (!game.chatWith(st.name)) return;
    const tip = TIPS[Math.floor(Math.random() * TIPS.length)];
    this.say(st, `Alright ${playerName}! ${tip}`, 6);
    game.notify(`${st.name}: "${tip}" (Rep +1)`, 'good');
  }
}

export function lerpAngle(a, b, t) {
  let d = ((b - a + Math.PI) % (Math.PI * 2)) - Math.PI;
  if (d < -Math.PI) d += Math.PI * 2;
  return a + d * t;
}
