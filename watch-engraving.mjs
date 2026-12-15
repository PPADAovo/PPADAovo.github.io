// Engraved lettering laid along an arc (for the rotor band). Our own words only: no
// third-party marks. A tiny stroke font (4 x 6 grid) keeps this geometry-only, so it runs the
// same in the browser and in the Node tests.

const G = {
  P: [[0,0,0,6],[0,6,3,6],[3,6,4,5],[4,5,4,4],[4,4,3,3],[3,3,0,3]],
  A: [[0,0,2,6],[2,6,4,0],[1,2.4,3,2.4]],
  D: [[0,0,0,6],[0,6,2.5,6],[2.5,6,4,4.5],[4,4.5,4,1.5],[4,1.5,2.5,0],[2.5,0,0,0]],
  U: [[0,6,0,1],[0,1,1,0],[1,0,3,0],[3,0,4,1],[4,1,4,6]],
  T: [[0,6,4,6],[2,6,2,0]],
  O: [[1,0,3,0],[3,0,4,1],[4,1,4,5],[4,5,3,6],[3,6,1,6],[1,6,0,5],[0,5,0,1],[0,1,1,0]],
  M: [[0,0,0,6],[0,6,2,3],[2,3,4,6],[4,6,4,0]],
  I: [[2,0,2,6],[1,0,3,0],[1,6,3,6]],
  C: [[4,5,3,6],[3,6,1,6],[1,6,0,5],[0,5,0,1],[0,1,1,0],[1,0,3,0],[3,0,4,1]],
  J: [[1,6,4,6],[3,6,3,1],[3,1,2,0],[2,0,1,0],[1,0,0,1]],
  E: [[4,0,0,0],[0,0,0,6],[0,6,4,6],[0,3,3,3]],
  W: [[0,6,1,0],[1,0,2,3],[2,3,3,0],[3,0,4,6]],
  L: [[0,6,0,0],[0,0,4,0]],
  S: [[4,5,3,6],[3,6,1,6],[1,6,0,5],[0,5,0,4],[0,4,1,3],[1,3,3,3],[3,3,4,2],[4,2,4,1],[4,1,3,0],[3,0,1,0],[1,0,0,1]],
  0: [[1,0,3,0],[3,0,4,1],[4,1,4,5],[4,5,3,6],[3,6,1,6],[1,6,0,5],[0,5,0,1],[0,1,1,0]],
  2: [[0,5,1,6],[1,6,3,6],[3,6,4,5],[4,5,4,4],[4,4,0,0],[0,0,4,0]],
  3: [[0,5,1,6],[1,6,3,6],[3,6,4,5],[4,5,4,4],[4,4,3,3],[3,3,1.5,3],[3,3,4,2],[4,2,4,1],[4,1,3,0],[3,0,1,0],[1,0,0,1]],
  1: [[1,5,2,6],[2,6,2,0],[1,0,3,0]],
  ' ': [],
};

// Text centred on angle `at` (radians) at radius `radius`, letters `height` tall, read with
// their tops pointing outward. `mirror` flips the reading direction for a face seen from behind.
export function arcTextGeometry(T, text, { radius, at, height = 1.1, stroke = 0.16, depth = 0.02, gap = 1.4, mirror = false }) {
  const u = height / 6, advance = (4 + gap) * u, width = text.length * advance - gap * u;
  const shapes = [];
  [...text.toUpperCase()].forEach((ch, k) => {
    for (const [x1, y1, x2, y2] of G[ch] || []) {
      const ax = k * advance + x1 * u, ay = y1 * u, bx = k * advance + x2 * u, by = y2 * u;
      const dx = bx - ax, dy = by - ay, l = Math.hypot(dx, dy) || 1, nx = (-dy / l) * stroke / 2, ny = (dx / l) * stroke / 2;
      const ex = (dx / l) * stroke / 2, ey = (dy / l) * stroke / 2; // square caps join strokes cleanly
      shapes.push(new T.Shape([
        new T.Vector2(ax - ex + nx, ay - ey + ny), new T.Vector2(ax - ex - nx, ay - ey - ny),
        new T.Vector2(bx + ex - nx, by + ey - ny), new T.Vector2(bx + ex + nx, by + ey + ny),
      ]));
    }
  });
  const g = new T.ExtrudeGeometry(shapes, { depth, bevelEnabled: false });
  // Bend the flat line of text onto the arc: x runs along the arc, y outward from the baseline.
  const p = g.attributes.position, base = radius - height / 2;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i) - width / 2, y = p.getY(i);
    const r = base + y, a = at + (mirror ? 1 : -1) * x / radius;
    p.setXYZ(i, r * Math.cos(a), r * Math.sin(a), p.getZ(i));
  }
  if (mirror) {
    // Mirroring the layout flips triangle winding; restore outward-facing faces.
    const idx = g.index;
    if (idx) for (let i = 0; i < idx.count; i += 3) { const t = idx.getX(i + 1); idx.setX(i + 1, idx.getX(i + 2)); idx.setX(i + 2, t); }
    else for (let i = 0; i < p.count; i += 3) for (const att of Object.values(g.attributes)) {
      for (let c = 0; c < att.itemSize; c++) { const t = att.array[(i + 1) * att.itemSize + c]; att.array[(i + 1) * att.itemSize + c] = att.array[(i + 2) * att.itemSize + c]; att.array[(i + 2) * att.itemSize + c] = t; }
    }
  }
  g.computeVertexNormals();
  return g;
}
