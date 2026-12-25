// Plans arrive from another window or a file: everything is checked before it is drawn or kept.
const whole = (n) => Number.isInteger(n) && n >= 0 && n < 128
export const usable = (p) =>
  !!p &&
  typeof p.title === 'string' &&
  typeof p.id === 'string' &&
  p.id.length <= 100 &&
  Array.isArray(p.cells) &&
  p.cells.length > 0 &&
  p.cells.length <= 65000 &&
  p.cells.every(
    (c) =>
      Array.isArray(c) &&
      c.length === 8 &&
      whole(c[0]) &&
      whole(c[1]) &&
      whole(c[2]) &&
      Number.isFinite(c[5]) &&
      [3, 4, 6, 7].every((i) => typeof c[i] === 'string' && c[i].length <= 240),
  )
export const size = (cells) =>
  cells.reduce((m, c) => [Math.max(m[0], c[0] + 1), Math.max(m[1], c[1] + 1), Math.max(m[2], c[2] + 1)], [1, 1, 1])
// The most complete building comes first.
export const order = (plans) =>
  plans
    .map((p) => ({
      id: p.id,
      title: p.title.slice(0, 120),
      cells: p.cells,
      modelRevision: p.modelRevision || '',
      ground: whole(p.ground) ? p.ground : 0,
      limits: String(p.limits || '').slice(0, 600),
    }))
    .sort((a, b) => size(b.cells)[1] - size(a.cells)[1] || b.cells.length - a.cells.length)
export const merge = (old, fresh) => [...new Map([...old, ...fresh].map((p) => [p.id, p])).values()]
export const summary = (cells) => {
  const h = size(cells)[1]
  return (h === 1 ? '바닥 한 단만' : '높이 ' + h + '단') + ' · ' + cells.length.toLocaleString() + '칸'
}
