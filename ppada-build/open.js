import { viewer, number, orientation } from './view.js?v=p3'
const $ = (id) => document.getElementById(id)
let doc,
  flat = false,
  y = -1,
  W,
  H,
  D,
  chosen
const scene = viewer($('scene'), (c) => {
  chosen = c
  $('read').textContent = c
    ? '#' +
      number(c, W, D) +
      ' ' +
      orientation(c).arrow +
      ' X ' +
      c[0] +
      ' · Y ' +
      c[1] +
      ' · Z ' +
      c[2] +
      '  /  ' +
      c[3] +
      ' ' +
      c[4] +
      '  /  ' +
      c[5] +
      '초 · ' +
      ({ seen: '근거 있음', checked: '검토 완료', guess: '미확정' }[c[6]] || '미확정') +
      ' · ' +
      c[7]
    : ''
  paint()
})
function paint() {
  if (!doc) return
  let cells = y < 0 ? doc.cells : doc.cells.filter((c) => c[1] === y)
  $('level').textContent = y < 0 ? '전체' : 'Y ' + y
  $('corner').textContent =
    cells.length.toLocaleString() + '칸 · ' + new Set(cells.map((c) => c[3])).size + '종 · 외관 미승인'
  $('iso').classList.toggle('on', !flat)
  $('flat').classList.toggle('on', flat)
  scene.set({
    villa: doc.modelRevision === 'villa-3',
    full: y < 0,
    W,
    H: y < 0 ? H : y + 1,
    D,
    cells,
    flat,
    chosen,
  })
}
$('file').onchange = async (e) => {
  const f = e.target.files[0]
  if (!f) return
  try {
    if (f.size > 90000000) throw Error()
    const a = JSON.parse(await f.text())
    if (
      !Array.isArray(a.cells) ||
      !a.cells.length ||
      a.cells.length > 65000 ||
      typeof a.title !== 'string' ||
      a.cells.some(
        (c) =>
          !Array.isArray(c) ||
          c.length !== 8 ||
          c.slice(0, 3).some((n) => !Number.isInteger(n) || n < 0 || n >= 128) ||
          !Number.isFinite(c[5]) ||
          [3, 4, 6, 7].some((i) => typeof c[i] !== 'string' || c[i].length > 240),
      )
    )
      throw Error()
    doc = a
    W = H = D = 1
    for (const [x, b, z] of a.cells) {
      W = Math.max(W, x + 1)
      H = Math.max(H, b + 1)
      D = Math.max(D, z + 1)
    }
    $('range').max = H - 1
    $('range').value = a.modelRevision === 'villa-3' ? 1 : 0
    y = -1
    flat = false
    chosen = null
    $('welcome').hidden = true
    $('another').hidden = false
    $('another').style.display = 'inline-block'
    $('project').textContent = a.title.slice(0, 80)
    $('desc').textContent = W + ' × ' + D + ' × ' + H + ' · 블록을 눌러 근거를 확인하세요.'
    $('read').textContent = ''
    scene.reset()
    paint()
  } catch {
    $('read').textContent = '빠다 건축실에서 내보낸 도면 JSON 파일을 선택하세요.'
  }
}
$('iso').onclick = () => {
  flat = false
  paint()
}
$('flat').onclick = () => {
  flat = true
  if (y < 0) y = +$('range').value
  paint()
}
$('all').onclick = () => {
  flat = false
  y = -1
  paint()
}
$('range').oninput = () => {
  y = +$('range').value
  chosen = null
  $('read').textContent = ''
  paint()
}
$('reset').onclick = scene.reset
$('plus').onclick = () => scene.scale(1.25)
$('minus').onclick = () => scene.scale(0.8)
