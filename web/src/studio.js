// A small photo studio: renders 3D models of things you can buy (outfits on your character, your
// accessories, bikes/scooters/cars, Store packs) into thumbnail images, and a spinning 3D preview.
// One extra WebGL renderer, shared by everything, so it's light on phones.
import * as THREE from 'three';
import { makeCharacter, makeVehicle } from './character.js';

export class Studio {
  constructor() {
    this.canvas = document.createElement('canvas');
    this.r = new THREE.WebGLRenderer({ canvas: this.canvas, alpha: true, antialias: true, preserveDrawingBuffer: true });
    this.r.setPixelRatio(1);
    this.r.outputColorSpace = THREE.SRGBColorSpace;
    this.r.toneMapping = THREE.ACESFilmicToneMapping;
    this.scene = new THREE.Scene();
    this.scene.add(new THREE.HemisphereLight('#ffffff', '#6b7a99', 1.4));
    const key = new THREE.DirectionalLight('#fff4e0', 2.4); key.position.set(2.5, 4, 3.5); this.scene.add(key);
    const rim = new THREE.DirectionalLight('#9fb4ff', 1.2); rim.position.set(-3, 2.5, -3); this.scene.add(rim);
    const disc = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.2, 0.08, 40), new THREE.MeshLambertMaterial({ color: '#e8ebf5' }));
    disc.position.y = -0.04; this.scene.add(disc); this.disc = disc;
    this.cam = new THREE.PerspectiveCamera(30, 0.8, 0.1, 50);
    this.holder = new THREE.Group(); this.scene.add(this.holder);
    this.cache = new Map();
    this.char = null; this.vehicles = {};
  }

  subject(spec) {
    this.holder.clear();
    if (spec.vehicle) {
      const v = (this.vehicles[spec.vehicle + (spec.colour || '')] ||= makeVehicle(spec.vehicle, spec.colour || null));
      this.holder.add(v);
      this.disc.scale.setScalar(spec.vehicle === 'car' ? 2.3 : 1.3);
      return spec.vehicle === 'car' ? { pos: [4.2, 2.6, 5.4], at: [0, 0.6, 0] } : { pos: [2.6, 1.6, 3.2], at: [0, 0.6, 0] };
    }
    if (spec.cash) {
      const g = new THREE.Group();
      const note = new THREE.MeshLambertMaterial({ color: '#3fae5c' }), band = new THREE.MeshLambertMaterial({ color: '#ffcf3d' });
      const n = Math.min(10, 2 + Math.round(spec.cash / 20000));
      for (let i = 0; i < n; i++) {
        const st = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.12, 0.45), note);
        st.position.set((i % 3) * 0.32 - 0.32, 0.06 + Math.floor(i / 3) * 0.13, (i % 2) * 0.1); st.rotation.y = (i * 0.37) % 0.6 - 0.3; g.add(st);
        const b = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.125, 0.46), band); b.position.copy(st.position); b.rotation.copy(st.rotation); g.add(b);
      }
      this.holder.add(g);
      this.disc.scale.setScalar(0.9);
      return { pos: [1.4, 1.5, 2.2], at: [0, 0.25, 0] };
    }
    // a character wearing the look
    if (!this.char) this.char = makeCharacter(spec.look);
    else this.char.setLook(spec.look);
    this.char.rotation.y = 0;
    this.char.animate?.(0.016, 0);
    this.holder.add(this.char);
    this.disc.scale.setScalar(1);
    if (spec.frame === 'head') return { pos: [0.55, 1.78, 1.25], at: [0, 1.62, 0] };
    if (spec.frame === 'feet') return { pos: [0.9, 0.55, 1.6], at: [0, 0.2, 0] };
    return { pos: [1.1, 1.35, 4.3], at: [0, 0.95, 0] };
  }

  shot(spec, w, h, spin = 0.5) {
    const f = this.subject(spec);
    this.holder.rotation.y = spin;
    this.r.setSize(w, h, false);
    this.cam.aspect = w / h; this.cam.updateProjectionMatrix();
    this.cam.position.set(...f.pos); this.cam.lookAt(...f.at);
    this.r.render(this.scene, this.cam);
  }

  /** A cached thumbnail image (data URL) of a 3D model. */
  thumb(spec, w = 120, h = 150) {
    const key = JSON.stringify(spec) + w + 'x' + h;
    if (this.cache.has(key)) return this.cache.get(key);
    this.shot(spec, w, h);
    const url = this.canvas.toDataURL('image/png');
    this.cache.set(key, url);
    return url;
  }

  /** Fill every element with data-thumb3d (a JSON spec) with its 3D thumbnail, a few per frame. */
  fill(root, specOf) {
    const els = [...root.querySelectorAll('[data-thumb3d]')];
    const step = () => {
      const t0 = performance.now();
      while (els.length && performance.now() - t0 < 14) {
        const el = els.shift();
        if (!el.isConnected) continue;
        const spec = specOf(el.dataset.thumb3d);
        if (spec) { el.style.backgroundImage = `url(${this.thumb(spec)}), radial-gradient(circle at 50% 30%, #ffffff 0%, #d9deef 75%)`; el.style.backgroundSize = 'cover'; el.classList.add('has3d'); }
      }
      if (els.length) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  /** A spinning 3D preview inside an element. Returns { set(spec), stop() }. */
  stage(el, spec) {
    const out = document.createElement('canvas');
    out.className = 'stage3d-canvas';
    el.appendChild(out);
    const ctx = out.getContext('2d');
    let cur = spec, a = 0.6, run = true, drag = null;
    out.addEventListener('pointerdown', e => { drag = e.clientX; out.setPointerCapture(e.pointerId); });
    out.addEventListener('pointermove', e => { if (drag !== null) { a += (e.clientX - drag) * 0.015; drag = e.clientX; } });
    out.addEventListener('pointerup', () => { drag = null; });
    const tick = () => {
      if (!run || !out.isConnected) return;
      const w = Math.max(80, out.clientWidth), h = Math.max(80, out.clientHeight);
      if (out.width !== w) { out.width = w; out.height = h; }
      if (drag === null) a += 0.012;
      this.shot(cur, w, h, a);
      ctx.clearRect(0, 0, w, h); ctx.drawImage(this.canvas, 0, 0, w, h);
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    return { set: s => { cur = s; }, stop: () => { run = false; } };
  }
}
