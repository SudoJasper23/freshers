// The double-decker modelled in Blender (public/models/bus207.glb). Loaded once, merged by material
// (a dozen draw calls instead of seventy) and swapped in for the simple box buses when it arrives.
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

let ready = null;
function load() {
  ready ||= new Promise(res => {
    new GLTFLoader().load('./models/bus207.glb', gltf => {
      const groups = new Map();
      gltf.scene.updateMatrixWorld(true);
      gltf.scene.traverse(o => {
        if (!o.isMesh) return;
        const geo = o.geometry.clone().applyMatrix4(o.matrixWorld);
        for (const k of Object.keys(geo.attributes)) if (!['position', 'normal'].includes(k)) geo.deleteAttribute(k);
        const key = o.material.name || o.material.uuid;
        if (!groups.has(key)) groups.set(key, { mat: o.material, geos: [] });
        groups.get(key).geos.push(geo.index ? geo.toNonIndexed() : geo);
      });
      const parts = [];
      for (const { mat, geos } of groups.values()) {
        const merged = mergeGeometries(geos, false);
        if (!merged) continue;
        // the game's lighting looks best with plain Lambert, like everything else in the city
        const m = new THREE.MeshLambertMaterial({ color: mat.color, emissive: mat.emissive, emissiveIntensity: mat.emissiveIntensity ?? 1 });
        m.name = mat.name;
        parts.push({ geo: merged, mat: m });
      }
      res(parts);
    }, undefined, () => res(null));
  });
  return ready;
}

/** A sign texture for the destination blind (amber dot-matrix style). */
function blind(text, w = 512, h = 96) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d'); g.fillStyle = '#060606'; g.fillRect(0, 0, w, h);
  g.fillStyle = '#ffb000'; g.font = `bold ${h * 0.62}px Arial, sans-serif`; g.textBaseline = 'middle'; g.textAlign = 'left';
  g.fillText(text, 14, h / 2 + 2, w - 28);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

/**
 * Replace the box bus inside `group` with the Blender model. `forward` is the axis the bus drives along
 * in that group ('x' for the 207, 'z' for city buses). Children marked userData.keep (the 207's seats) stay.
 * `own` gives the bus its own materials (so the 207 can go see-through without affecting other buses).
 */
export async function useBusModel(group, { forward = 'x', dest = "207 Shepherd's Bush", own = false, windowMats = null } = {}) {
  const parts = await load();
  if (!parts) return false;
  for (const ch of [...group.children]) if (!ch.userData.keep) group.remove(ch);
  const model = new THREE.Group();
  for (const { geo, mat } of parts) {
    const m = own ? mat.clone() : mat;
    if (/glass/i.test(m.name) && windowMats) { m.emissive = new THREE.Color('#ffd98a'); m.emissiveIntensity = 0.04; windowMats.push(m); }
    const mesh = new THREE.Mesh(geo, m);
    mesh.castShadow = !/glass|light|indicator|plate|seal/i.test(m.name); mesh.receiveShadow = true;
    model.add(mesh);
  }
  // destination blinds, front and back
  const front = new THREE.Mesh(new THREE.PlaneGeometry(1.95, 0.36), new THREE.MeshBasicMaterial({ map: blind(dest) }));
  front.position.set(4.82, 2.3, 0); front.rotation.y = Math.PI / 2; model.add(front);
  const back = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 0.3), new THREE.MeshBasicMaterial({ map: blind(dest.split(' ')[0], 256, 96) }));
  back.position.set(-4.82, 3.95, 0); back.rotation.y = -Math.PI / 2; model.add(back);
  if (forward === 'z') model.rotation.y = -Math.PI / 2;
  model.userData.busModel = true;
  group.add(model);
  return true;
}
