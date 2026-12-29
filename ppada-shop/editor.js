// 직접 설계하는 화면. 왼쪽 단추는 부수기, 오른쪽 단추는 놓기, 끌면 돌리기, 휠은 확대·축소입니다.
import { Voxel } from './voxel.js'
import { BLOCKS, GROUPS, look, nameOf } from './lib/blocks.js'
import { raws } from './lib/raw.js'
import { materials, stacks, floating, LIMIT, minutes } from './lib/plan.js'
const el = (t, p = {}, ...k) => { const { on, ...q } = p, e = Object.assign(document.createElement(t), q); for (const [n, f] of Object.entries(on || {})) e.addEventListener(n, f); for (const [n, v] of Object.entries(q)) if (n.startsWith('aria-') || n.startsWith('data-')) e.setAttribute(n, v); e.append(...k.flat().filter(v => v || v === 0)); return e }
export { el }
const DIR = ['front', 'right', 'back', 'left'], START = ['oak_planks', 'oak_log', 'cobblestone', 'stone_bricks', 'glass_pane', 'oak_stairs', 'oak_slab', 'oak_door', 'lantern']
const num = n => n.toLocaleString('ko-KR')
const reflectState = state => state.replace(/left|right/, direction => direction === 'left' ? 'right' : 'left')
// lock: { max, extra } 이면 원래 집은 부술 수 없고 블록을 max개까지 더하기만 합니다(무료 체험).
export function editor(root, { plan, lock = null, onchange = () => {} } = {}) {
  let side = 24, bar = [...START], hand = 0, tool = 'one', way = 'full', tall = 4, turn = 0, twin = false, touch = 'put', first = null, spot = null, group = '나무', find = '', undo = [], redo = []
  let selectionStart = null, selection = null, clipboard = []
  const canvas = el('canvas', { id: 'pad', tabIndex: 0, 'aria-label': '설계 화면. 왼쪽 단추는 부수기, 오른쪽 단추는 놓기' }), at = new Map(), k = (x, y, z) => x + ',' + y + ',' + z
  const tip = el('div', { className: 'tip', role: 'status' }), top = el('div', { className: 'tools' }), hot = el('div', { className: 'hot' }), held = el('div', { className: 'held' }), pal = el('div', { className: 'pal' }), groups = el('div', { className: 'groups' }), count = el('div', { className: 'count' }), list = el('div', { className: 'mats' }), ex = el('div', { className: 'extra' })
  const search = el('input', { id: 'block-find', type: 'search', placeholder: '블록 찾기', 'aria-label': '블록 찾기', autocomplete: 'off', on: { input: () => { find = search.value.trim(); palette() } } })
  const cut = el('input', { id: 'cut', type: 'range', min: 0, max: 24, value: 24, 'aria-label': '보이는 높이', on: { input: () => { v.cut = +cut.value >= +cut.max ? 999 : +cut.value; cutName.textContent = v.cut === 999 ? '전체' : v.cut + 1 + '층까지'; v.build() } } }), cutName = el('output', { textContent: '전체' })
  root.replaceChildren(el('div', { className: 'editor' }, el('div', { className: 'stage' }, canvas, top, ex, tip, el('label', { className: 'cut' }, '보이는 높이', cut, cutName), held, hot), el('div', { className: 'side' }, count, search, groups, pal, el('details', { className: 'matbox' }, el('summary', {}, '야생에서 모을 재료'), list))))
  const v = new Voxel(canvas); v.grid = true; let said = 0
  const say = (t, bad) => { tip.textContent = t; tip.className = 'tip on' + (bad ? ' bad' : ''); clearTimeout(said); said = setTimeout(() => tip.className = 'tip', 2600) }
  const cells = () => [...at.values()]
  const out = () => { const c = cells(); if (!c.length) return { title: '', ground: 0, cells: [] }; const x = c.reduce((m, q) => Math.min(m, q[0]), 99), z = c.reduce((m, q) => Math.min(m, q[2]), 99); return { title: '', ground: 0, cells: c.map(q => [q[0] - x, q[1], q[2] - z, q[3], q[4]]) } }
  let base = new Set(), move = [0, 0]; const more = () => cells().filter(c => !base.has(k(c[0], c[1], c[2])))
  function change(list, note, mirror = twin) { // [x, y, z, 새 칸 또는 null]을 한 번에 바꾸고 되돌리기에 남깁니다.
    const did = []; const seen = new Set(); if (mirror) list = list.flatMap(q => { const X = side - 1 - q[0], n = q[3] && [X, q[1], q[2], q[3][3], reflectState(q[3][4])]; return X === q[0] ? [q] : [q, [X, q[1], q[2], n]] })
    if (lock) { const n = list.length; list = list.filter(q => !base.has(k(q[0], q[1], q[2]))); if (n && !list.length) return say('원래 집은 그대로 두고, 블록을 더하기만 할 수 있어요.', true) }
    for (const [x, y, z, n] of list) { const key = k(x, y, z); if (seen.has(key) || x < 0 || z < 0 || y < 0 || x >= side || z >= side || y >= LIMIT.high - 1) continue; seen.add(key); const old = at.get(key) || null; if (JSON.stringify(old) === JSON.stringify(n)) continue; did.push([x, y, z, old, n]) }
    if (!did.length) return; const grow = did.reduce((s, d) => s + (d[4] ? 1 : 0) - (d[3] ? 1 : 0), 0); if (lock && at.size - base.size + grow > lock.max) return say('체험에서는 블록을 ' + lock.max + '개까지 더할 수 있어요.', true); if (at.size + grow > LIMIT.own) return say('블록은 ' + num(LIMIT.own) + '개까지 놓을 수 있어요.', true)
    apply(did, 4); undo.push(did); if (undo.length > 200) undo.shift(); redo = []; done(); if (note) say(note)
  }
  function apply(did, i) { for (const d of did) { const n = d[i], key = k(d[0], d[1], d[2]); n ? at.set(key, n) : at.delete(key); v.change(d[0], d[1], d[2], n) } }
  function done() { const h = cells().reduce((m, q) => Math.max(m, q[1] + 1), 0); if (+cut.max !== Math.max(8, h + 2)) { const all = v.cut === 999; cut.max = Math.max(8, h + 2); if (all) cut.value = cut.max } v.build(); info(); tools(); onchange() }
  const back = () => { const d = undo.pop(); if (!d) return; apply(d, 3); redo.push(d); done() }, again = () => { const d = redo.pop(); if (!d) return; apply(d, 4); undo.push(d); done() }
  // 보는 방향과 누른 면에 따라 계단, 문, 원목의 방향을 정합니다. R 키로 더 돌릴 수 있습니다.
  const seenFrom = () => ((Math.round(v.yaw / (Math.PI / 2)) % 4) + 4) % 4
  function stateFor(name, p) {
    const see = seenFrom(), far = DIR[(see + 2 + turn) % 4], near = DIR[(see + turn) % 4], f = p?.face || [0, 1, 0], up = f[1] === -1 || f[1] === 0 && p && p.hit[1] - Math.floor(p.hit[1]) > .5, by = f[2] < 0 ? 'front' : f[2] > 0 ? 'back' : f[0] < 0 ? 'left' : f[0] > 0 ? 'right' : near
    if (/_stairs$/.test(name)) return far + '+' + (up ? 'top' : 'bottom'); if (/_slab$/.test(name)) return up ? 'top' : 'bottom'; if (/trapdoor$/.test(name)) return near + '+' + (up ? 'top' : 'bottom'); if (/_door$/.test(name)) return near + '+lower'
    if (/_log$/.test(name)) return 'axis_' + (turn ? ['y', 'x', 'z', 'y'][turn] : f[0] ? 'x' : f[2] ? 'z' : 'y'); if (/^(chest|furnace|barrel|campfire)$/.test(name)) return near; if (name === 'ladder') return by; if (/lantern$/.test(name) && !/sea|jack/.test(name)) return f[1] === -1 ? 'hanging' : ''; if (/_gate$/.test(name)) return near; return ''
  }
  const make = (name, x, y, z, p) => { const s = stateFor(name, p); return /_door$/.test(name) && !/trapdoor/.test(name) ? [[x, y, z, [x, y, z, name, s]], [x, y + 1, z, [x, y + 1, z, name, s.replace('lower', 'upper')]]] : [[x, y, z, [x, y, z, name, s]]] }
  const ok = (x, y, z) => x >= 0 && z >= 0 && y >= 0 && x < side && z < side
  function put(p) { if (!p) return; const [x, y, z] = p.next; if (!ok(x, y, z)) return say('밝은 바닥 안에만 놓을 수 있어요.', true); if (at.has(k(x, y, z))) return; const n = bar[hand]; if (/_door$/.test(n) && !/trapdoor/.test(n) && at.has(k(x, y + 1, z))) return say('문은 위로 두 칸이 비어 있어야 해요.', true); if (n === 'ladder' && p.face[1]) return say('사다리는 벽 옆면에 붙여 주세요.', true); if (look(n).look === 'plant' && !(y === 0 || /grass_block|dirt|podzol|moss_block/.test(at.get(k(x, y - 1, z))?.[3] || ''))) return say('꽃은 땅이나 잔디 위에만 심을 수 있어요.', true); change(make(n, x, y, z, p)) }
  function dig(p) { if (!p?.cell) return; const [x, y, z, n, s] = p.cell, l = [[x, y, z, null]]; if (/_door$/.test(n) && !/trapdoor/.test(n)) l.push([x, y + (s.includes('upper') ? -1 : 1), z, null]); change(l) }
  const area = (a, b) => ({ x: Math.min(a[0], b[0]), z: Math.min(a[2], b[2]), y: Math.min(a[1], b[1]), X: Math.max(a[0], b[0]), Z: Math.max(a[2], b[2]), Y: Math.max(Math.max(a[1], b[1]), Math.min(a[1], b[1]) + tall - 1) })
  function fill(p, wipe) {
    if (!p) return; const c = wipe && p.cell ? p.cell.slice(0, 3) : p.next; if (!ok(...c)) return say('밝은 바닥 안을 눌러 주세요.', true)
    if (!first) { first = { c, wipe }; say('반대쪽 모서리를 눌러 주세요. Esc를 누르면 그만둡니다.'); return hover(null) }
    const b = area(first.c, c), l = [], n = bar[hand], gone = first.wipe; first = null; if (!gone && /_door$|ladder/.test(n) && !/trapdoor/.test(n)) return say('문과 사다리는 하나씩 놓아 주세요.', true)
    for (let y = b.y; y <= b.Y; y++) for (let x = b.x; x <= b.X; x++) for (let z = b.z; z <= b.Z; z++) { if (way === 'wall' && !gone && x > b.x && x < b.X && z > b.z && z < b.Z) continue; l.push([x, y, z, gone ? null : [x, y, z, n, stateFor(n, null)]]) }
    v.ghost([]); change(l, num(l.length) + '칸을 ' + (gone ? '비웠어요.' : '채웠어요.'))
  }
  const selectionCell = hit => {
    const cell = hit?.cell ?? hit?.next
    return cell && ok(...cell) ? cell.slice(0, 3) : null
  }
  const bounds = (a, b) => ({
    x: Math.min(a[0], b[0]), y: Math.min(a[1], b[1]), z: Math.min(a[2], b[2]),
    X: Math.max(a[0], b[0]), Y: Math.max(a[1], b[1]), Z: Math.max(a[2], b[2])
  })
  function selectCorner(hit) {
    const cell = selectionCell(hit)
    if (!cell) return
    if (selectionStart) {
      selection = bounds(selectionStart, cell)
      selectionStart = null
      say('복사를 누르면 선택한 블록을 복사해요.')
    } else {
      selectionStart = cell
      selection = null
      say('반대쪽 모서리를 눌러 주세요.')
    }
    tools()
    hover(null)
  }
  function copySelection() {
    if (!selection) return
    const { x, y, z, X, Y, Z } = selection
    clipboard = cells()
      .filter(([a, b, c]) => a >= x && a <= X && b >= y && b <= Y && c >= z && c <= Z)
      .map(([a, b, c, name, state]) => [a - x, b - y, c - z, name, state])
    tools()
    say('블록 ' + num(clipboard.length) + '개를 복사했어요.')
  }
  function flipSelection() {
    if (!selection) return
    const { x, y, z, X, Y, Z } = selection
    const selected = cells().filter(([a, b, c]) =>
      a >= x && a <= X && b >= y && b <= Y && c >= z && c <= Z)
    const edits = new Map(selected.map(([a, b, c]) => [k(a, b, c), [a, b, c, null]]))
    for (const [a, b, c, name, state] of selected) {
      const reflected = x + X - a
      edits.set(k(reflected, b, c), [reflected, b, c, [reflected, b, c, name, reflectState(state)]])
    }
    change([...edits.values()], '선택한 영역을 좌우로 뒤집었어요.', false)
  }
  function paste(origin) {
    if (!origin || !clipboard.length) return
    const [x, y, z] = origin
    const translated = clipboard.map(([dx, dy, dz, name, state]) => [x + dx, y + dy, z + dz, name, state])
    if (translated.some(([a, b, c]) => !ok(a, b, c) || b >= LIMIT.high - 1)) {
      return say('붙일 블록이 건축 범위를 벗어나요.', true)
    }
    if (translated.some(([a, b, c]) => at.has(k(a, b, c)))) {
      return say('붙일 곳에 이미 블록이 있어요. 빈자리를 눌러 주세요.', true)
    }
    change(translated.map(cell => [cell[0], cell[1], cell[2], cell]), '블록 ' + num(translated.length) + '개를 붙였어요.', false)
  }
  function hover(p) {
    spot = p
    const h = p && v.pick(...p)
    if (tool === 'paste') {
      const cell = h?.next
      return v.ghost(cell && ok(...cell) ? [{ x: cell[0], y: cell[1], z: cell[2], color: '#1766bf' }] : [])
    }
    if (tool === 'select') {
      const cell = selectionCell(h)
      const range = selection ?? (selectionStart ? bounds(selectionStart, cell ?? selectionStart) : cell && bounds(cell, cell))
      return v.ghost(range ? [{ ...range, color: '#1766bf' }] : [])
    }
    if (!h) return v.ghost(first ? [{ x: first.c[0], y: first.c[1], z: first.c[2], color: '#111111' }] : [])
    const [x, y, z] = h.next
    if (tool === 'box') {
      const c = first?.wipe && h.cell ? h.cell : h.next
      const b = first ? area(first.c, c) : { x: c[0], y: c[1], z: c[2] }
      return v.ghost(ok(...c) ? [{ ...b, color: first?.wipe ? '#777777' : '#111111' }] : [])
    }
    const n = bar[hand]
    v.ghost(ok(x, y, z) ? [{ x, y, z, color: '#111111', name: n, state: stateFor(n, h) }] : h.cell ? [{ x: h.cell[0], y: h.cell[1], z: h.cell[2], color: '#777777' }] : [])
  }
  v.control({ hover, click: (p, b, finger) => {
    canvas.focus({ preventScroll: true })
    const h = v.pick(...p)
    if (b === 1) { if (h?.cell) hold(h.cell[3]); return }
    if (tool === 'select') return selectCorner(h)
    if (tool === 'paste') return paste(h?.next)
    const wipe = finger ? touch === 'dig' : b === 0
    if (tool === 'box') fill(h, wipe); else wipe ? dig(h) : put(h)
    if (!finger) hover(p)
  } })
  const hold = n => { const i = bar.indexOf(n); if (i >= 0) hand = i; else bar[hand] = n; hotbar(); palette(); say(nameOf(n)) }
  const chip = (n, cls, f, extra) => { const l = look(n), b = el('button', { type: 'button', className: cls, title: l.name, 'aria-label': l.name, on: { click: f } }, el('i', {}), extra); b.firstChild.style.background = l.color; b.dataset.look = l.look; b.dataset.shape = /_stairs$/.test(n) ? 'stairs' : /_slab$|carpet$/.test(n) ? 'slab' : /_fence$|_wall$|pane$|ladder|_gate$/.test(n) ? 'thin' : /_door$/.test(n) && !/trap/.test(n) ? 'door' : ''; return b }
  function hotbar() { held.textContent = nameOf(bar[hand]); hot.replaceChildren(...bar.map((n, i) => { const b = chip(n, 'slot' + (i === hand ? ' on' : ''), () => { hand = i; hotbar(); palette(); say(nameOf(n)) }, el('small', {}, i + 1)); b.setAttribute('aria-pressed', i === hand); return b })) }
  function palette() { groups.replaceChildren(...GROUPS.map(g => el('button', { type: 'button', className: g === group && !find ? 'on' : '', 'aria-pressed': g === group && !find, on: { click: () => { group = g; find = search.value = ''; palette() } } }, g))); const l = [...BLOCKS.values()].filter(b => find ? b.name.replaceAll(' ', '').includes(find.replaceAll(' ', '')) || b.id.includes(find.toLowerCase()) : b.group === group); pal.replaceChildren(...l.map(b => { const c = chip(b.id, 'block' + (bar[hand] === b.id ? ' on' : ''), () => { bar[hand] = b.id; hotbar(); palette() }, el('span', {}, b.name)); return c })); if (!l.length) pal.append(el('p', {}, '그런 블록은 없어요.')) }
  function info() { const p = out(), n = p.cells.length, f = n ? floating(p) : 0; count.replaceChildren(...(lock ? ['더한 블록 ', el('b', {}, num(n - base.size)), ' / ' + lock.max + '개'] : [el('b', {}, num(n)), ' / ' + num(LIMIT.own) + '개']), el('span', {}, n ? '짓는 데 약 ' + minutes(p) + '분' : matchMedia('(pointer:coarse)').matches ? '바닥을 눌러 시작하세요' : '바닥을 오른쪽 단추로 눌러 시작하세요'), f ? el('em', {}, '떠 있는 블록 ' + f + '개') : ''); list.replaceChildren(...(n ? raws(materials(p)).map(m => el('div', {}, el('span', {}, m.name), el('b', {}, stacks(m.need)))) : [el('p', {}, '아직 없어요.')])) }
  const btn = (t, f, o = {}) => el('button', { type: 'button', ...o, on: { click: f } }, t)
  function tools() {
    const selectionButtons = lock ? [] : [
      btn('영역 선택', () => {
        if (tool !== 'select') {
          tool = 'select'
          first = null
          selectionStart = selection = null
          hover(null)
          tools()
        }
        if (!selection) say(selectionStart ? '반대쪽 모서리를 눌러 주세요.' : '두 모서리를 차례로 눌러 주세요.')
      }, { className: tool === 'select' ? 'on' : '', 'aria-pressed': tool === 'select' }),
      btn('복사', copySelection, { disabled: tool !== 'select' || !selection }),
      btn('좌우 뒤집기', flipSelection, { disabled: tool !== 'select' || !selection }),
      btn('붙이기', () => {
        tool = 'paste'
        first = null
        hover(null)
        tools()
        say('붙일 위치를 눌러 주세요. Esc를 누르면 붙이기를 끝내요.')
      }, { disabled: !clipboard.length, className: tool === 'paste' ? 'on' : '', 'aria-pressed': tool === 'paste' })
    ]
    top.replaceChildren(el('div', { className: 'seg' }, btn('하나씩', () => { tool = 'one'; first = null; tools(); hover(null) }, { className: tool === 'one' ? 'on' : '' }), btn('상자 채우기', () => { if (tool === 'select') v.ghost([]); tool = 'box'; tools(); say('두 모서리를 차례로 누르면 그 사이가 채워져요.') }, { className: tool === 'box' ? 'on' : '' }), ...selectionButtons), el('div', { className: 'seg finger' }, btn('놓기', () => { touch = 'put'; tools() }, { className: touch === 'put' ? 'on' : '' }), btn('부수기', () => { touch = 'dig'; tools() }, { className: touch === 'dig' ? 'on' : '' })),
      btn('되돌리기', back, { disabled: !undo.length, title: 'Ctrl+Z' }), btn('다시', again, { disabled: !redo.length, title: 'Ctrl+Y' }), btn('돌리기' + (turn ? ' ' + turn * 90 + '°' : ''), spin, { title: 'R', className: turn ? 'on' : '' }), btn('좌우 똑같이', () => { twin = !twin; tools(); say(twin ? '반대쪽에도 똑같이 놓여요.' : '한쪽만 놓여요.') }, { className: twin ? 'on' : '', 'aria-pressed': twin }), btn('한눈에', () => v.fit()), btn(lock ? '더한 것 지우기' : '다 지우기', wipeAll, { disabled: at.size === base.size }))
    ex.hidden = tool !== 'box'; ex.replaceChildren(el('div', { className: 'seg' }, btn('꽉 채우기', () => { way = 'full'; tools() }, { className: way === 'full' ? 'on' : '' }), btn('벽만', () => { way = 'wall'; tools() }, { className: way === 'wall' ? 'on' : '' })), el('span', { className: 'step' }, '높이', btn('−', () => { tall = Math.max(1, tall - 1); tools() }, { 'aria-label': '높이 줄이기' }), el('b', {}, tall + '칸'), btn('＋', () => { tall = Math.min(40, tall + 1); tools() }, { 'aria-label': '높이 늘리기' })))
  }
  const spin = () => { turn = (turn + 1) % 4; tools(); if (spot) hover(spot) }; let sure = 0; const wipeAll = () => { if (Date.now() - sure > 3000) { sure = Date.now(); return say('한 번 더 누르면 모두 지웁니다. 되돌리기로 살릴 수 있어요.', true) } sure = 0; const t = twin; twin = false; change(cells().map(c => [c[0], c[1], c[2], null])); twin = t }
  canvas.addEventListener('keydown', e => { const n = e.key.toLowerCase(); if ((e.ctrlKey || e.metaKey) && n === 'z') { e.preventDefault(); return e.shiftKey ? again() : back() } if ((e.ctrlKey || e.metaKey) && n === 'y') { e.preventDefault(); return again() } if (e.ctrlKey || e.metaKey || e.altKey) return; if (/^[1-9]$/.test(n)) { hand = +n - 1; hotbar(); palette(); say(nameOf(bar[hand])) } else if (e.code === 'KeyR') spin(); else if (n === 'escape') { first = null; selectionStart = selection = null; if (tool === 'paste') { tool = 'one'; tools() } hover(null); if (tool === 'select') tools() } else if (n === '+' || n === '=') v.zoom(.88); else if (n === '-') v.zoom(1.14); else if (n.startsWith('arrow')) { e.preventDefault(); if (n === 'arrowleft') v.yaw += .15; if (n === 'arrowright') v.yaw -= .15; if (n === 'arrowup') v.pitch = Math.min(1.54, v.pitch + .1); if (n === 'arrowdown') v.pitch = Math.max(-.2, v.pitch - .1); v.draw() } })
  function open(p) { at.clear(); undo = []; redo = []; first = null; selectionStart = selection = null; const s = p?.cells?.length ? p.cells.reduce((m, c) => Math.max(m, c[0] + 1, c[2] + 1), 0) : 0; side = s <= 20 ? 24 : Math.min(LIMIT.side, s + 6); const w = s && p.cells.reduce((m, c) => Math.max(m, c[0] + 1), 0), d = s && p.cells.reduce((m, c) => Math.max(m, c[2] + 1), 0), dx = Math.floor((side - w) / 2), dz = Math.floor((side - d) / 2); for (const c of p?.cells || []) at.set(k(c[0] + dx, c[1], c[2] + dz), [c[0] + dx, c[1], c[2] + dz, c[3], c[4] || '']); if (lock) { base = new Set(at.keys()); move = [dx, dz]; for (const c of lock.extra || []) at.set(k(c[0] + dx, c[1], c[2] + dz), [c[0] + dx, c[1], c[2] + dz, c[3], c[4] || '']) } v.set(cells(), { area: [side, side] }); done(); undo = []; tools(); if (tool === 'select') hover(null); v.fit() }
  hotbar(); palette(); open(plan); return { plan: out, extra: () => more().map(c => [c[0] - move[0], c[1], c[2] - move[1], c[3], c[4]]), open, say, view: v, free: () => v.free() }
}
