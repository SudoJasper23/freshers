// Visual upgrade for the whole world: a gradient sky dome with a sun glow, drifting low-poly
// clouds, and subtle textures on grass, pavements and roads so nothing looks like flat colour.
import * as THREE from 'three';

function noiseTexture(size, base, spread, seed = 1, speckle = 0) {
  const c = document.createElement('canvas'); c.width = c.height = size;
  const g = c.getContext('2d'), img = g.createImageData(size, size);
  let s = seed;
  const r = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
  for (let i = 0; i < size * size; i++) {
    let v = base + (r() - 0.5) * spread;
    if (speckle && r() < speckle) v -= 40;
    img.data[i * 4] = img.data[i * 4 + 1] = img.data[i * 4 + 2] = Math.max(0, Math.min(255, v)); img.data[i * 4 + 3] = 255;
  }
  g.putImageData(img, 0, 0);
  // soften
  g.globalAlpha = 0.5; g.drawImage(c, 1, 0); g.drawImage(c, 0, 1); g.globalAlpha = 1;
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}
function pavingTexture() {
  const size = 256, c = document.createElement('canvas'); c.width = c.height = size;
  const g = c.getContext('2d');
  g.fillStyle = '#f2f2f2'; g.fillRect(0, 0, size, size);
  for (let i = 0; i < 1800; i++) { const v = 215 + Math.random() * 40; g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(Math.random() * size, Math.random() * size, 2, 2); }
  g.strokeStyle = 'rgba(0,0,0,.16)'; g.lineWidth = 3;
  for (let k = 0; k <= 4; k++) { g.beginPath(); g.moveTo(k * 64, 0); g.lineTo(k * 64, size); g.stroke(); g.beginPath(); g.moveTo(0, k * 64); g.lineTo(size, k * 64); g.stroke(); }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}

export function applyLook(scene, world, opts = {}) {
  const hi = opts.quality !== 'low';

  // ---------- sky dome ----------
  const skyMat = new THREE.ShaderMaterial({
    uniforms: { top: { value: new THREE.Color('#3f7fd9') }, horizon: { value: new THREE.Color('#bfe3ff') }, sunDir: { value: new THREE.Vector3(0.3, 0.6, -0.7).normalize() }, sunCol: { value: new THREE.Color('#fff2c9') }, sunAmt: { value: 1 } },
    vertexShader: 'varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `uniform vec3 top; uniform vec3 horizon; uniform vec3 sunDir; uniform vec3 sunCol; uniform float sunAmt; varying vec3 vDir;
      void main(){ float h = clamp(vDir.y, 0.0, 1.0); vec3 c = mix(horizon, top, pow(h, 0.55));
        float s = max(dot(normalize(vDir), normalize(sunDir)), 0.0);
        c += sunCol * (pow(s, 600.0) * 1.4 + pow(s, 12.0) * 0.25) * sunAmt;
        if (vDir.y < 0.0) c = horizon;
        gl_FragColor = vec4(c, 1.0); }`,
    side: THREE.BackSide, depthWrite: false, fog: false,
  });
  const sky = new THREE.Mesh(new THREE.SphereGeometry(hi ? 560 : 240, 32, 16), skyMat);
  sky.renderOrder = -10; sky.frustumCulled = false;
  scene.add(sky);

  // ---------- clouds ----------
  const clouds = new THREE.Group(); scene.add(clouds);
  const cloudMat = new THREE.MeshLambertMaterial({ color: '#ffffff', emissive: '#ffffff', emissiveIntensity: 0.35, fog: false, transparent: true, opacity: 0.95, flatShading: true });
  const puff = new THREE.IcosahedronGeometry(1, 1);
  let seed = 3; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  for (let i = 0; i < (hi ? 22 : 12); i++) {
    const c = new THREE.Group();
    const n = 4 + Math.floor(rnd() * 4);
    for (let k = 0; k < n; k++) {
      const m = new THREE.Mesh(puff, cloudMat);
      const sc = 6 + rnd() * 7;
      m.scale.set(sc * 1.4, sc * 0.7, sc);
      m.position.set((k - n / 2) * 7 + rnd() * 4, rnd() * 3, rnd() * 6 - 3);
      c.add(m);
    }
    c.position.set(-250 + rnd() * 600, 95 + rnd() * 40, -260 + rnd() * 560);
    c.userData.v = 1.2 + rnd() * 1.5;
    clouds.add(c);
  }

  // ---------- textures on the ground ----------
  const grass = noiseTexture(256, 236, 46, 11, 0.02);
  grass.repeat.set(70, 70);
  if (world.ground?.material) { world.ground.material.map = grass; world.ground.material.needsUpdate = true; }
  const paving = pavingTexture(), asphalt = noiseTexture(128, 228, 50, 5, 0.04);
  const PAVE = new Set(['bdb7aa', 'c9c3b6', 'cfc8b8', 'd8d0c0', 'd9cfb8', 'b7b0a2']), ROAD = new Set(['34373e']), GRASS = new Set(['5f9b4c', '3f9a4a', '2f7d3b']);
  const texFor = new Map();
  scene.traverse(m => {
    if (!m.isMesh || !m.geometry?.parameters || Array.isArray(m.material) || !m.material?.color || m.material.map) return;
    const hex = m.material.color.getHexString(), p = m.geometry.parameters;
    if (!p.width || !p.depth || (p.height || 0) > 0.4) return;
    const base = PAVE.has(hex) ? paving : ROAD.has(hex) ? asphalt : GRASS.has(hex) ? grass : null;
    if (!base) return;
    const tile = base === paving ? 4 : base === asphalt ? 6 : 5;
    const key = `${hex}|${Math.round(p.width / tile)}|${Math.round(p.depth / tile)}`;
    let t = texFor.get(key);
    if (!t) { t = base.clone(); t.needsUpdate = true; t.repeat.set(Math.max(1, p.width / tile), Math.max(1, p.depth / tile)); texFor.set(key, t); }
    if (m.material.userData.shared === undefined) m.material = m.material.clone();
    m.material.map = t; m.material.needsUpdate = true;
  });

  const tmp = new THREE.Color();
  return {
    /** Call every frame: keeps the sky behind the camera and in step with the time of day. */
    update(dt, camera, sun, show = true) {
      sky.visible = clouds.visible = show;
      if (!show) return;
      sky.position.copy(camera.position);
      const fogCol = scene.fog.color;
      skyMat.uniforms.horizon.value.copy(fogCol).lerp(tmp.set('#ffffff'), 0.12);
      skyMat.uniforms.top.value.copy(fogCol).multiplyScalar(0.62).lerp(tmp.set('#1c4fb8'), 0.35);
      if (sun) {
        skyMat.uniforms.sunDir.value.copy(sun.position).sub(sun.target.position).normalize();
        skyMat.uniforms.sunAmt.value = THREE.MathUtils.clamp(sun.intensity - 0.6, 0, 1.6);
        cloudMat.emissiveIntensity = 0.15 + THREE.MathUtils.clamp(sun.intensity - 0.55, 0, 1.8) * 0.25;
        cloudMat.color.copy(fogCol).lerp(tmp.set('#ffffff'), 0.75);
      }
      for (const c of clouds.children) { c.position.x += c.userData.v * dt; if (c.position.x > 380) c.position.x = -280; }
      clouds.position.set(camera.position.x * 0.6, 0, camera.position.z * 0.6);
    },
  };
}
