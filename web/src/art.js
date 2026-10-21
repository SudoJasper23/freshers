// Canvas artwork shared by the billboards, the DEGESH drop wall and the shop: product shots
// (a drawn tracksuit when a drop has no photo), the DGH tag, and image loading with caching.
const cache = new Map();

/** Load an image (CORS-safe for WebGL). Resolves to the Image or null. */
export function loadImage(url) {
  if (!url) return Promise.resolve(null);
  if (cache.has(url)) return cache.get(url);
  const p = new Promise(res => {
    const im = new Image();
    im.crossOrigin = 'anonymous';
    im.onload = () => res(im);
    im.onerror = () => res(null);
    im.src = url;
  });
  cache.set(url, p);
  return p;
}

/** Draw a drawn product shot of a drop into ctx at (x, y, w, h). */
export function drawProduct(ctx, d, x, y, w, h, bg = '#f2efe8') {
  ctx.save();
  ctx.fillStyle = bg; ctx.fillRect(x, y, w, h);
  const cx = x + w / 2, s = Math.min(w, h) / 10;
  ctx.fillStyle = 'rgba(0,0,0,0.12)';
  ctx.beginPath(); ctx.ellipse(cx, y + h * 0.9, s * 2.6, s * 0.4, 0, 0, 7); ctx.fill();
  const col = d.colour || '#1a38d9', pip = d.piping || '#fff';
  const top = y + h * 0.14;
  if (d.cat === 'cap') {
    ctx.fillStyle = col;
    ctx.beginPath(); ctx.arc(cx, top + s * 4.6, s * 2.6, Math.PI, 0); ctx.fill();
    ctx.fillRect(cx - s * 0.2, top + s * 4.5, s * 4.2, s * 0.5);
    ctx.fillStyle = pip; ctx.font = `900 ${s * 0.8}px Arial`; ctx.textAlign = 'center'; ctx.fillText('DGH', cx, top + s * 3.9);
  } else if (d.cat === 'shoes') {
    for (const ox of [-1.6, 1.6]) {
      ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(cx + ox * s - s * 1.4, top + s * 4, s * 2.8, s * 1.4, s * 0.6); ctx.fill();
      ctx.fillStyle = pip; ctx.fillRect(cx + ox * s - s * 1.4, top + s * 5.1, s * 2.8, s * 0.35);
    }
  } else {
    // jacket / hoodie / tee
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.moveTo(cx - s * 1.6, top); ctx.lineTo(cx + s * 1.6, top);
    ctx.lineTo(cx + s * 3.4, top + s * 0.9); ctx.lineTo(cx + s * 3.9, top + s * (d.cat === 'tee' ? 2.2 : 4.4));
    ctx.lineTo(cx + s * 2.7, top + s * (d.cat === 'tee' ? 2.4 : 4.5)); ctx.lineTo(cx + s * 2.4, top + s * 1.9);
    ctx.lineTo(cx + s * 2.4, top + s * 4.6); ctx.lineTo(cx - s * 2.4, top + s * 4.6); ctx.lineTo(cx - s * 2.4, top + s * 1.9);
    ctx.lineTo(cx - s * 2.7, top + s * (d.cat === 'tee' ? 2.4 : 4.5)); ctx.lineTo(cx - s * 3.9, top + s * (d.cat === 'tee' ? 2.2 : 4.4));
    ctx.lineTo(cx - s * 3.4, top + s * 0.9); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = pip; ctx.lineWidth = s * 0.18;
    if (d.cat === 'track') { ctx.beginPath(); ctx.moveTo(cx, top + s * 0.2); ctx.lineTo(cx, top + s * 4.6); ctx.stroke(); }
    ctx.beginPath(); ctx.moveTo(cx + s * 3.0, top + s * 0.75); ctx.lineTo(cx + s * 3.6, top + s * 4.3); ctx.moveTo(cx - s * 3.0, top + s * 0.75); ctx.lineTo(cx - s * 3.6, top + s * 4.3); ctx.stroke();
    if (d.cat === 'hoodie') { ctx.fillStyle = shade(col, -25); ctx.beginPath(); ctx.arc(cx, top + s * 0.1, s * 1.3, 0, Math.PI); ctx.fill(); }
    ctx.fillStyle = pip; ctx.font = `900 ${s * 0.55}px Arial`; ctx.textAlign = 'center'; ctx.fillText('DGH', cx - s * 1.2, top + s * 1.6);
    // trousers
    if (d.cat === 'track') {
      ctx.fillStyle = col;
      ctx.fillRect(cx - s * 2.1, top + s * 4.8, s * 1.9, s * 3.6); ctx.fillRect(cx + s * 0.2, top + s * 4.8, s * 1.9, s * 3.6);
      ctx.strokeStyle = pip; ctx.beginPath(); ctx.moveTo(cx - s * 2.0, top + s * 4.9); ctx.lineTo(cx - s * 2.0, top + s * 8.3); ctx.moveTo(cx + s * 2.0, top + s * 4.9); ctx.lineTo(cx + s * 2.0, top + s * 8.3); ctx.stroke();
    }
  }
  ctx.restore();
}

/** Draw an image cover-fitted into a rectangle. */
export function drawCover(ctx, im, x, y, w, h) {
  const r = Math.max(w / im.width, h / im.height), iw = im.width * r, ih = im.height * r;
  ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
  ctx.drawImage(im, x + (w - iw) / 2, y + (h - ih) / 2, iw, ih);
  ctx.restore();
}

/** The DGH spray tag. */
export function drawTag(ctx, w, h, colour = '#2747ff') {
  ctx.clearRect(0, 0, w, h);
  ctx.save();
  ctx.translate(w / 2, h / 2); ctx.rotate(-0.12);
  ctx.shadowColor = colour; ctx.shadowBlur = w * 0.06;
  ctx.fillStyle = colour; ctx.font = `900 ${w * 0.32}px "Archivo Black", Impact, Arial`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('DGH', 0, -h * 0.06);
  ctx.shadowBlur = 0;
  ctx.fillStyle = '#ffffff'; ctx.font = `700 ${w * 0.08}px Arial`; ctx.fillText('DEGESH', 0, h * 0.22);
  for (let i = 0; i < 18; i++) { ctx.fillStyle = colour; ctx.globalAlpha = 0.5; ctx.beginPath(); ctx.arc((Math.random() - 0.5) * w * 0.8, (Math.random() - 0.5) * h * 0.7, Math.random() * w * 0.01 + 1, 0, 7); ctx.fill(); }
  ctx.restore();
}

export function shade(hex, amt) {
  const n = parseInt(hex.slice(1), 16);
  const c = v => Math.max(0, Math.min(255, v + amt));
  return '#' + [c(n >> 16), c((n >> 8) & 255), c(n & 255)].map(v => v.toString(16).padStart(2, '0')).join('');
}

/** A product shot as a data URL (for the shop and phone). */
export function productDataUrl(d, w = 240, h = 300) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  drawProduct(c.getContext('2d'), d, 0, 0, w, h);
  return c.toDataURL('image/png');
}
