// A* on the campus grid + line-of-sight smoothing, for tap/click-to-walk.

export function findPath(world, from, to) {
  const n = world.n;
  let [si, sj] = world.cell(from[0], from[1]);
  let [gi, gj] = world.cell(to[0], to[1]);
  if (world.isBlocked(gi, gj)) [gi, gj] = nearestFree(world, gi, gj);
  if (world.isBlocked(si, sj)) [si, sj] = nearestFree(world, si, sj);
  if (gi < 0) return null;

  const idx = (i, j) => j * n + i;
  const start = idx(si, sj), goal = idx(gi, gj);
  const g = new Float32Array(n * n).fill(Infinity);
  const came = new Int32Array(n * n).fill(-1);
  const closed = new Uint8Array(n * n);
  const heap = new MinHeap();
  const h = (i, j) => { const dx = Math.abs(i - gi), dz = Math.abs(j - gj); return Math.max(dx, dz) + 0.414 * Math.min(dx, dz); };

  g[start] = 0;
  heap.push(start, h(si, sj));
  const dirs = [[1, 0, 1], [-1, 0, 1], [0, 1, 1], [0, -1, 1], [1, 1, 1.414], [1, -1, 1.414], [-1, 1, 1.414], [-1, -1, 1.414]];
  let steps = 0;
  while (heap.size && steps++ < 40000) {
    const cur = heap.pop();
    if (cur === goal) break;
    if (closed[cur]) continue;
    closed[cur] = 1;
    const ci = cur % n, cj = (cur / n) | 0;
    for (const [di, dj, cost] of dirs) {
      const ni = ci + di, nj = cj + dj;
      if (world.isBlocked(ni, nj)) continue;
      if (di && dj && (world.isBlocked(ci + di, cj) || world.isBlocked(ci, cj + dj))) continue; // no corner cutting
      const k = idx(ni, nj);
      const ng = g[cur] + cost;
      if (ng < g[k]) { g[k] = ng; came[k] = cur; heap.push(k, ng + h(ni, nj)); }
    }
  }
  if (came[goal] === -1 && goal !== start) return null;

  const cells = [];
  for (let k = goal; k !== -1; k = came[k]) { cells.push(k); if (k === start) break; }
  cells.reverse();
  const pts = cells.map(k => world.cellCentre(k % n, (k / n) | 0));
  pts[pts.length - 1] = [to[0], to[1]];
  if (world.isBlocked(...world.cell(to[0], to[1]))) pts[pts.length - 1] = world.cellCentre(gi, gj);
  return smooth(world, [[from[0], from[1]], ...pts]);
}

function nearestFree(world, i, j) {
  for (let r = 1; r < 12; r++)
    for (let dj = -r; dj <= r; dj++) for (let di = -r; di <= r; di++)
      if (Math.max(Math.abs(di), Math.abs(dj)) === r && !world.isBlocked(i + di, j + dj)) return [i + di, j + dj];
  return [-1, -1];
}

function clear(world, a, b) {
  const d = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const steps = Math.ceil(d / 0.35);
  for (let s = 1; s < steps; s++) {
    const t = s / steps;
    const x = a[0] + (b[0] - a[0]) * t, z = a[1] + (b[1] - a[1]) * t;
    // check a little either side so the character's width fits
    for (const [ox, oz] of [[0, 0], [0.35, 0], [-0.35, 0], [0, 0.35], [0, -0.35]]) {
      if (world.isBlocked(...world.cell(x + ox, z + oz))) return false;
    }
  }
  return true;
}

function smooth(world, pts) {
  if (pts.length < 3) return pts.slice(1);
  const out = [];
  let anchor = 0;
  while (anchor < pts.length - 1) {
    let far = anchor + 1;
    for (let k = pts.length - 1; k > anchor + 1; k--) if (clear(world, pts[anchor], pts[k])) { far = k; break; }
    out.push(pts[far]);
    anchor = far;
  }
  return out;
}

class MinHeap {
  constructor() { this.k = []; this.p = []; }
  get size() { return this.k.length; }
  push(key, pri) {
    const k = this.k, p = this.p;
    k.push(key); p.push(pri);
    let i = k.length - 1;
    while (i > 0) {
      const par = (i - 1) >> 1;
      if (p[par] <= p[i]) break;
      [k[i], k[par]] = [k[par], k[i]]; [p[i], p[par]] = [p[par], p[i]];
      i = par;
    }
  }
  pop() {
    const k = this.k, p = this.p;
    const top = k[0];
    const lk = k.pop(), lp = p.pop();
    if (k.length) {
      k[0] = lk; p[0] = lp;
      let i = 0;
      for (;;) {
        const l = 2 * i + 1, r = l + 1;
        let m = i;
        if (l < k.length && p[l] < p[m]) m = l;
        if (r < k.length && p[r] < p[m]) m = r;
        if (m === i) break;
        [k[i], k[m]] = [k[m], k[i]]; [p[i], p[m]] = [p[m], p[i]];
        i = m;
      }
    }
    return top;
  }
}
