// Milled mainplate levels.
//
// A real mainplate is a thick blank milled from the bridge side: every wheel, pinion and lever
// sits in its own pocket, so the plate shows several stepped levels instead of one flat disc.
// We reproduce that from the parts themselves: for each height slab we rasterise every moving or
// fixed part that passes through it, dilate by a running clearance, and keep the remaining metal.
// A level can only exist on top of the level below it (the blank is solid from the dial side), so
// each level is the previous one minus its own occupants. Contours come from marching squares on
// a lightly blurred field, which gives round, machined-looking pocket walls.

export function milledLevels({ radius, cell = 0.08, clearance = 0.15, slabs, triangles }) {
  const n = Math.ceil((2 * radius) / cell) + 3;
  const x0 = -radius - cell;
  const idx = (i, j) => j * n + i;
  // Free metal, refined slab by slab (nested: each level sits on the one below).
  let free = new Uint8Array(n * n);
  for (let j = 0; j < n; j++)
    for (let i = 0; i < n; i++) {
      const x = x0 + i * cell, y = x0 + j * cell;
      free[idx(i, j)] = x * x + y * y <= (radius - cell) * (radius - cell) ? 1 : 0;
    }
  const k = Math.max(1, Math.round(clearance / cell));
  const levels = [];
  for (const slab of slabs) {
    const occ = new Uint8Array(n * n);
    for (const t of triangles) {
      const zmin = Math.min(t[2], t[5], t[8]), zmax = Math.max(t[2], t[5], t[8]);
      if (zmax < slab.bottom || zmin > slab.top) continue;
      rasterise(t, occ, n, x0, cell);
    }
    // Dilate occupants by the clearance (square structuring element, separable).
    const dil = dilate(occ, n, k);
    const next = new Uint8Array(n * n);
    for (let q = 0; q < n * n; q++) next[q] = free[q] && !dil[q] ? 1 : 0;
    if (slab.recess) {
      // Shallow machined recess: this level keeps no metal inside the [r0, r1] ring.
      const [r0, r1] = slab.recess;
      for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
        const x = x0 + i * cell, y = x0 + j * cell, r = Math.hypot(x, y);
        if (r > r0 && r < r1) next[j * n + i] = 0;
      }
    }
    if (slab.minRadius) {
      // Rim step: this level only keeps metal outside minRadius (a raised seat ring).
      const r2 = slab.minRadius * slab.minRadius;
      for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
        const x = x0 + i * cell, y = x0 + j * cell;
        if (x * x + y * y < r2) next[j * n + i] = 0;
      }
    }
    free = next;
    levels.push({ ...slab, loops: contours(blur(free, n), n, x0, cell) });
  }
  return levels;
}

function rasterise(t, occ, n, x0, cell) {
  const ax = t[0], ay = t[1], bx = t[3], by = t[4], cx = t[6], cy = t[7];
  const minI = Math.max(0, Math.floor((Math.min(ax, bx, cx) - x0) / cell));
  const maxI = Math.min(n - 1, Math.ceil((Math.max(ax, bx, cx) - x0) / cell));
  const minJ = Math.max(0, Math.floor((Math.min(ay, by, cy) - x0) / cell));
  const maxJ = Math.min(n - 1, Math.ceil((Math.max(ay, by, cy) - x0) / cell));
  const d = (bx - ax) * (cy - ay) - (by - ay) * (cx - ax);
  if (Math.abs(d) < 1e-12) {
    // Edge-on triangle (a wall seen from above): mark the cells along its longest edge.
    for (let i = minI; i <= maxI; i++) for (let j = minJ; j <= maxJ; j++) {
      const px = x0 + i * cell, py = x0 + j * cell;
      if (segDist(px, py, ax, ay, bx, by) < cell || segDist(px, py, bx, by, cx, cy) < cell || segDist(px, py, cx, cy, ax, ay) < cell) occ[j * n + i] = 1;
    }
    return;
  }
  for (let j = minJ; j <= maxJ; j++) {
    const py = x0 + j * cell;
    for (let i = minI; i <= maxI; i++) {
      const px = x0 + i * cell;
      const w1 = ((bx - px) * (cy - py) - (by - py) * (cx - px)) / d;
      const w2 = ((cx - px) * (ay - py) - (cy - py) * (ax - px)) / d;
      const w3 = 1 - w1 - w2;
      const e = 0.5 * cell / Math.max(1e-9, Math.sqrt(Math.abs(d)));
      if (w1 >= -e && w2 >= -e && w3 >= -e) occ[j * n + i] = 1;
    }
  }
}

function segDist(px, py, ax, ay, bx, by) {
  const dx = bx - ax, dy = by - ay, l = dx * dx + dy * dy;
  const t = l ? Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / l)) : 0;
  return Math.hypot(px - ax - t * dx, py - ay - t * dy);
}

function dilate(a, n, k) {
  const h = new Uint8Array(n * n), v = new Uint8Array(n * n);
  for (let j = 0; j < n; j++) {
    let run = -1e9;
    for (let i = 0; i < n; i++) { if (a[j * n + i]) run = i; if (i - run <= k) h[j * n + i] = 1; }
    run = 1e9;
    for (let i = n - 1; i >= 0; i--) { if (a[j * n + i]) run = i; if (run - i <= k) h[j * n + i] = 1; }
  }
  for (let i = 0; i < n; i++) {
    let run = -1e9;
    for (let j = 0; j < n; j++) { if (h[j * n + i]) run = j; if (j - run <= k) v[j * n + i] = 1; }
    run = 1e9;
    for (let j = n - 1; j >= 0; j--) { if (h[j * n + i]) run = j; if (run - j <= k) v[j * n + i] = 1; }
  }
  return v;
}

function blur(a, n) {
  let f = Float32Array.from(a);
  for (let pass = 0; pass < 2; pass++) {
    const g = new Float32Array(n * n);
    for (let j = 1; j < n - 1; j++)
      for (let i = 1; i < n - 1; i++) {
        let s = 0;
        for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) s += f[(j + dj) * n + i + di];
        g[j * n + i] = s / 9;
      }
    f = g;
  }
  // Keep metal only where the sharp mask agrees, so blurring never eats into a clearance.
  for (let q = 0; q < n * n; q++) if (!a[q]) f[q] = Math.min(f[q], 0.49);
  return f;
}

// Marching squares at iso 0.5 -> closed loops in model coordinates.
function contours(f, n, x0, cell) {
  const iso = 0.5, segs = new Map();
  const key = (a, b) => (a < b ? a + ',' + b : b + ',' + a);
  const point = new Map();
  const edgePoint = (i1, j1, i2, j2) => {
    const a = j1 * n + i1, b = j2 * n + i2, k = key(a, b);
    if (!point.has(k)) {
      const fa = f[a], fb = f[b], t = (iso - fa) / (fb - fa || 1e-9);
      point.set(k, [x0 + (i1 + (i2 - i1) * t) * cell, x0 + (j1 + (j2 - j1) * t) * cell]);
    }
    return k;
  };
  const link = (p, q) => {
    if (!segs.has(p)) segs.set(p, []);
    if (!segs.has(q)) segs.set(q, []);
    segs.get(p).push(q); segs.get(q).push(p);
  };
  for (let j = 0; j < n - 1; j++)
    for (let i = 0; i < n - 1; i++) {
      const v0 = f[j * n + i] > iso, v1 = f[j * n + i + 1] > iso, v2 = f[(j + 1) * n + i + 1] > iso, v3 = f[(j + 1) * n + i] > iso;
      const c = (v0 ? 1 : 0) | (v1 ? 2 : 0) | (v2 ? 4 : 0) | (v3 ? 8 : 0);
      if (c === 0 || c === 15) continue;
      const B = () => edgePoint(i, j, i + 1, j), R = () => edgePoint(i + 1, j, i + 1, j + 1);
      const Tt = () => edgePoint(i, j + 1, i + 1, j + 1), L = () => edgePoint(i, j, i, j + 1);
      const table = {
        1: [[L, B]], 2: [[B, R]], 3: [[L, R]], 4: [[R, Tt]], 6: [[B, Tt]], 7: [[L, Tt]], 8: [[Tt, L]],
        9: [[Tt, B]], 11: [[Tt, R]], 12: [[R, L]], 13: [[R, B]], 14: [[B, L]],
        5: [[L, Tt], [B, R]], 10: [[L, B], [R, Tt]],
      };
      for (const [a, b] of table[c]) link(a(), b());
    }
  const loops = [], used = new Set();
  for (const start of segs.keys()) {
    if (used.has(start)) continue;
    const loop = [start];
    used.add(start);
    let prev = null, cur = start;
    for (;;) {
      const nb = segs.get(cur).find(x => x !== prev && !used.has(x));
      if (!nb) break;
      used.add(nb); loop.push(nb); prev = cur; cur = nb;
    }
    if (loop.length < 8) continue;
    const pts = [];
    for (const k of loop) {
      const p = point.get(k), last = pts[pts.length - 1];
      if (!last || Math.hypot(p[0] - last[0], p[1] - last[1]) > cell * 0.7) pts.push(p);
    }
    if (pts.length >= 6) loops.push(pts);
  }
  return loops;
}

export function area(loop) {
  let s = 0;
  for (let i = 0; i < loop.length; i++) {
    const a = loop[i], b = loop[(i + 1) % loop.length];
    s += a[0] * b[1] - b[0] * a[1];
  }
  return s / 2;
}

export function inside(p, loop) {
  let ok = false;
  for (let i = 0, j = loop.length - 1; i < loop.length; j = i++) {
    const u = loop[i], v = loop[j];
    if ((u[1] > p[1]) !== (v[1] > p[1]) && p[0] < ((v[0] - u[0]) * (p[1] - u[1])) / (v[1] - u[1]) + u[0]) ok = !ok;
  }
  return ok;
}

// Group loops into outer contours with their holes (containment depth: even = metal outline).
export function nestLoops(loops, minArea = 0.25) {
  const items = loops.map(l => ({ l, a: Math.abs(area(l)) })).filter(o => o.a >= minArea);
  for (const o of items) o.depth = items.filter(p => p !== o && p.a > o.a && inside(o.l[0], p.l)).length;
  const outers = items.filter(o => o.depth % 2 === 0).map(o => ({ outer: o.l, holes: [], a: o.a, depth: o.depth }));
  for (const h of items.filter(o => o.depth % 2 === 1)) {
    const host = outers.filter(o => o.depth === h.depth - 1 && inside(h.l[0], o.outer)).sort((a, b) => a.a - b.a)[0];
    if (host) host.holes.push(h.l);
  }
  return outers;
}
