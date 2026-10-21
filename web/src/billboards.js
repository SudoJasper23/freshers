// Billboards around campus and the city. Each one rotates through slides: DEGESH drops (with
// real product photos from the drop feed), the DEGESH TikTok live, tonight's show, sponsor ads,
// players' own ads from the AdSpace Agency, and house ads. Tap one to open its link.
import * as THREE from 'three';
import { BILLBOARDS } from './content.js';
import { drawCover, drawProduct, loadImage } from './art.js';

const W = 1024, H = 512, ROTATE = 9000;

export class Billboards {
  constructor(scene, slides) {
    this.slides = slides; // () => [slide]
    this.boards = [];
    this.meshes = [];
    const pole = new THREE.MeshLambertMaterial({ color: '#2b2f36' });
    BILLBOARDS.forEach(([x, z, rot, y, w, wall], i) => {
      const h = w / 2;
      const g = new THREE.Group();
      g.position.set(x, 0, z); g.rotation.y = rot;
      if (!wall) {
        for (const px of [-w * 0.3, w * 0.3]) { const p = new THREE.Mesh(new THREE.BoxGeometry(0.3, y, 0.3), pole); p.position.set(px, y / 2, -0.25); p.castShadow = true; g.add(p); }
      }
      const frame = new THREE.Mesh(new THREE.BoxGeometry(w + 0.4, h + 0.4, 0.3), pole);
      frame.position.set(0, y + h / 2, -0.2); frame.castShadow = true; g.add(frame);
      const c = document.createElement('canvas'); c.width = W; c.height = H;
      const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
      const panel = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }));
      panel.position.set(0, y + h / 2, -0.04);
      g.add(panel);
      scene.add(g);
      const b = { i, x, z, w, mesh: panel, ctx: c.getContext('2d'), tex, slide: null, key: '' };
      panel.userData.billboard = b;
      this.boards.push(b); this.meshes.push(panel);
    });
    this.t = -1;
  }

  /** Redraw every board now (new content arrived). */
  refresh() { this.t = -1; for (const b of this.boards) b.key = ''; }

  update(now) {
    const tick = Math.floor(now / ROTATE);
    if (tick === this.t) return;
    this.t = tick;
    const list = this.slides();
    if (!list.length) return;
    for (const b of this.boards) {
      const s = list[(tick + b.i * 3) % list.length];
      const key = JSON.stringify(s).slice(0, 300) + (s.countdown ? Math.floor(now / 60000) : '');
      if (key === b.key) continue;
      b.key = key; b.slide = s;
      this.draw(b, s);
    }
  }

  async draw(b, s) {
    const g = b.ctx;
    const done = () => { b.tex.needsUpdate = true; };
    g.textAlign = 'left'; g.textBaseline = 'alphabetic';
    if (s.kind === 'drop') {
      const d = s.drop;
      g.fillStyle = '#0b0b10'; g.fillRect(0, 0, W, H);
      drawProduct(g, d, 0, 0, 470, H, '#f2efe8');
      g.fillStyle = '#1a38d9'; g.fillRect(470, 0, 10, H);
      txt(g, s.upcoming ? 'DROPPING SOON' : 'NEW DROP', 520, 110, 46, '#ffcf3d', 900);
      txt(g, d.name.toUpperCase(), 520, 190, 58, '#ffffff', 900, 470);
      txt(g, d.line + (d.tag ? ` · ${d.tag}` : ''), 520, 245, 30, '#b9c1d6', 600, 470);
      txt(g, s.upcoming ? s.countdown : `£${(d.price / 100).toFixed(0)}`, 520, 345, 72, '#39d98a', 900);
      txt(g, 'degeshfashions.com', 520, 440, 34, '#ffffff', 700);
      txt(g, 'DGH', 900, 470, 40, '#2747ff', 900);
      done();
      const im = await loadImage(d.image);
      if (im && b.slide === s) { drawCover(g, im, 0, 0, 470, H); done(); }
    } else if (s.kind === 'live') {
      g.fillStyle = '#05060a'; g.fillRect(0, 0, W, H);
      g.fillStyle = '#ff1f4b'; g.beginPath(); g.roundRect(60, 70, 240, 90, 20); g.fill();
      txt(g, '● LIVE', 95, 135, 54, '#ffffff', 900);
      txt(g, s.title || 'DEGESH is live on TikTok', 60, 270, 60, '#ffffff', 900, 900);
      txt(g, 'Tap this billboard to watch', 60, 350, 38, '#25f4ee', 700);
      txt(g, 'DEGESH', 60, 450, 50, '#ffcf3d', 900);
      done();
    } else if (s.kind === 'show') {
      const sh = s.show;
      const grad = g.createLinearGradient(0, 0, W, H); grad.addColorStop(0, '#2a0845'); grad.addColorStop(1, '#c8102e');
      g.fillStyle = grad; g.fillRect(0, 0, W, H);
      txt(g, sh.icon, 60, 170, 120, '#fff', 400);
      txt(g, s.when.toUpperCase(), 230, 110, 38, '#ffcf3d', 900);
      txt(g, sh.act.toUpperCase(), 230, 200, 74, '#ffffff', 900, 760);
      txt(g, `${sh.name} · ${s.venue}`, 230, 260, 36, '#ffe1ea', 600, 760);
      txt(g, `Tickets £${(sh.price / 100).toFixed(0)} · Box Office or your phone`, 60, 400, 36, '#ffffff', 700, 900);
      txt(g, 'Doors 20:00', 60, 460, 30, '#ffcf3d', 700);
      done();
    } else if (s.kind === 'sponsor' || s.kind === 'player') {
      g.fillStyle = s.colour || '#121214'; g.fillRect(0, 0, W, H);
      const im = s.image ? await loadImage(s.image) : null;
      if (b.slide !== s) return;
      if (im) drawCover(g, im, 0, 0, W, H);
      else {
        txt(g, (s.headline || '').toUpperCase(), 60, 210, 78, '#ffffff', 900, 900);
        if (s.sub) txt(g, s.sub, 60, 290, 38, 'rgba(255,255,255,0.85)', 600, 900);
        txt(g, s.kind === 'player' ? `Ad by ${s.by}${s.online ? ' 🟢' : ''}` : s.brand || '', 60, 430, 40, '#ffcf3d', 800, 700);
      }
      g.fillStyle = 'rgba(0,0,0,0.55)'; g.fillRect(W - 120, H - 50, 110, 40);
      txt(g, s.link ? 'Ad ↗' : 'Ad', W - 105, H - 20, 26, '#fff', 700);
      done();
    } else {
      g.fillStyle = s.colour || '#2747ff'; g.fillRect(0, 0, W, H);
      txt(g, s.icon || '', 60, 190, 120, '#fff', 400);
      txt(g, (s.title || '').toUpperCase(), 230, 180, 70, '#ffffff', 900, 760);
      txt(g, s.sub || '', 60, 330, 40, 'rgba(255,255,255,0.9)', 600, 900);
      if (s.foot) txt(g, s.foot, 60, 440, 36, '#ffcf3d', 800, 900);
      done();
    }
  }
}

function txt(g, t, x, y, size, colour, weight = 700, max = 900) {
  g.font = `${weight} ${size}px Inter, "Segoe UI", Arial, sans-serif`;
  g.fillStyle = colour;
  g.fillText(String(t), x, y, max);
}
