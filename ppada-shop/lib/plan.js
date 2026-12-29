// 도면 검사, 재료표, 봇에게 넘길 모양 만들기. 칸은 [x, y, z, 블록, 상태] 이고 X는 오른쪽, Y는 위, Z는 뒤쪽입니다.
import { convert, sound, kind } from './house.js'
import { look, nameOf, BANNED } from './blocks.js'
export const LIMIT = { side: 64, high: 64, own: 6000, shop: 30000 } // 직접 설계와 영상은 6,000칸까지(봇이 40분쯤 걸리는 크기)
const NAME = /^[a-z][a-z0-9_]{0,59}$/, STATE = /^[a-z0-9_+.-]{0,60}$/
export class Bad extends Error { constructor(m, code = 400) { super(m); this.code = code } }
export function check(plan, max = LIMIT.own) {
  if (!plan || typeof plan !== 'object' || !Array.isArray(plan.cells)) throw new Bad('도면을 읽을 수 없습니다.')
  if (!plan.cells.length) throw new Bad('도면이 비어 있습니다. 블록을 놓아 주세요.')
  if (plan.cells.length > max) throw new Bad('블록이 너무 많습니다. ' + max.toLocaleString('ko-KR') + '개까지 됩니다.')
  const seen = new Set(), cells = [], ground = plan.ground ?? 0
  for (const c of plan.cells) {
    if (!Array.isArray(c) || c.length < 4) throw new Bad('도면 칸이 잘못됐습니다.')
    const [x, y, z, name, state = ''] = c
    if (![x, y, z].every(Number.isInteger) || x < 0 || y < 0 || z < 0 || x >= Math.max(LIMIT.side, max > LIMIT.own ? 128 : 0) || z >= Math.max(LIMIT.side, max > LIMIT.own ? 128 : 0) || y >= LIMIT.high) throw new Bad('도면 크기가 너무 큽니다.')
    if (typeof name !== 'string' || !NAME.test(name) || typeof state !== 'string' || !STATE.test(state)) throw new Bad('모르는 블록이 들어 있습니다.')
    if (BANNED.test(name)) throw new Bad(nameOf(name) + '은(는) 지을 수 없는 블록입니다.')
    const k = x + ',' + y + ',' + z; if (seen.has(k)) throw new Bad('같은 자리에 블록이 두 개 있습니다.'); seen.add(k); cells.push([x, y, z, name, state])
  }
  if (!Number.isInteger(ground) || ground < 0 || ground > 40) throw new Bad('땅 높이가 잘못됐습니다.')
  const title = String(plan.title ?? '').replace(/[\x00-\x1f\x7f]/g, ' ').trim().slice(0, 40) || '이름 없는 집'
  return { title, ground, cells }
}
// 원래 집은 그대로 두고 블록만 더합니다. extra는 원래 도면의 좌표라 앞쪽이나 왼쪽으로 나가면 음수가 될 수 있습니다.
export function extend(plan, extra, max) {
  if (!Array.isArray(extra)) throw new Bad('더한 블록을 읽을 수 없습니다.')
  if (extra.length > max) throw new Bad('체험에서는 블록을 ' + max + '개까지 더할 수 있습니다.')
  if (extra.some(c => !Array.isArray(c) || ![c[0], c[1], c[2]].every(Number.isInteger) || Math.abs(c[0]) > 99 || Math.abs(c[2]) > 99 || c[1] < plan.ground)) throw new Bad('더한 블록의 자리가 잘못됐습니다.')
  const all = [...plan.cells, ...extra.map(c => c.slice(0, 5))], x = Math.min(0, ...extra.map(c => c[0])), z = Math.min(0, ...extra.map(c => c[2]))
  const p = check({ title: plan.title, ground: plan.ground, cells: all.map(c => [c[0] - x, c[1], c[2] - z, c[3], c[4] || '']) }) // 원래 블록과 겹치면 여기서 거절됩니다.
  const f = floating(p) - floating(plan); if (f > 0) throw new Bad('떠 있는 블록이 ' + f + '개 있습니다. 집이나 땅에 이어 주세요.')
  return p
}
export const size = cells => cells.reduce((m, c) => [Math.max(m[0], c[0] + 1), Math.max(m[1], c[1] + 1), Math.max(m[2], c[2] + 1)], [0, 0, 0])
// 떠 있는 덩어리. 땅이나 다른 블록에 전혀 이어지지 않은 칸 수입니다.
export function floating(plan) {
  const at = new Map(plan.cells.map(c => [c[0] + ',' + c[1] + ',' + c[2], c])), done = new Set(), go = []
  for (const c of plan.cells) if (c[1] <= plan.ground) { const k = c[0] + ',' + c[1] + ',' + c[2]; done.add(k); go.push(c) }
  while (go.length) { const [x, y, z] = go.pop(); for (const [a, b, d] of [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]]) { const k = (x + a) + ',' + (y + b) + ',' + (z + d), v = at.get(k); if (v && !done.has(k)) { done.add(k); go.push(v) } } }
  return plan.cells.length - done.size
}
// 베드락에서는 이름이 다른 계단. 봇의 변환표(house.js)에 빠져 있어 여기서 고쳐 보냅니다.
const FIX = { cobblestone_stairs: 'stone_stairs', stone_stairs: 'normal_stone_stairs', end_stone_brick_stairs: 'end_brick_stairs', prismarine_brick_stairs: 'prismarine_bricks_stairs' }
export const forBot = plan => { const h = convert({ title: plan.title, ground: plan.ground, cells: plan.cells.map(c => [c[0], c[1], c[2], c[3], c[4] || '', 0, 'seen', '']) }); for (const e of h.pal) if (FIX[e.b]) e.b = FIX[e.b]; if (!sound(h)) throw new Bad('봇이 지을 수 없는 도면입니다.'); return h }
// 손님이 챙길 재료. 문은 두 칸이 한 개, 물은 양동이입니다.
export function* cellMaterials(plan) {
  const at = new Map(plan.cells.map(c => [c[0] + ',' + c[1] + ',' + c[2], c[3]]))
  for (const [x, y, z, name, state = ''] of plan.cells) {
    if (/_door$/.test(name) && state.split('+').includes('upper')) continue
    if (/^(rose_bush|lilac|peony|sunflower|large_fern|tall_grass)$/.test(name) && at.get(x + ',' + (y - 1) + ',' + z) === name) continue
    const cost = [[name, name.endsWith('_slab') && state.includes('double') ? 2 : 1]]
    if (name === 'flower_pot' && state && NAME.test(state)) cost.push([state, 1])
    yield [[x, y, z].join(), cost]
  }
}
export function materials(plan) {
  const n = new Map()
  for (const [, cost] of cellMaterials(plan)) for (const [id, count] of cost) n.set(id, (n.get(id) || 0) + count)
  return [...n].map(([id, need]) => ({ id, name: id === 'water' ? '물양동이' : nameOf(id), need })).sort((a, b) => b.need - a.need || a.id.localeCompare(b.id))
}
// 봇이 손에 드는 베드락 물건 이름. 재료표의 이름과 짝을 지어 봇에게 함께 보냅니다.
export const itemOf = e => e.k === 'water' ? 'water_bucket' : (e.i || e.b) + (e.m ? ':' + e.m : '')
export function needs(plan) { const h = forBot(plan), at = new Map(plan.cells.map(c => [c[0] + ',' + c[1] + ',' + c[2], c[3]])), item = new Map(); for (let i = 0; i < h.cells.length; i += 4) item.set(at.get(h.cells.slice(i, i + 3).join()), itemOf(h.pal[h.cells[i + 3]])); return materials(plan).map(m => ({ id: m.id, item: item.get(m.id) || m.id, need: m.need })) }
export const stacks = n => { const s = Math.floor(n / 64), r = n % 64; return s ? s + '세트' + (r ? ' ' + r + '개' : '') : n + '개' }
export const minutes = plan => Math.max(1, Math.round(plan.cells.length / 150)) // 봇이 1분에 150칸쯤 놓습니다(사이트의 안내와 같은 기준).
export const summary = plan => { const [w, h, d] = size(plan.cells); return { title: plan.title, w, h, d, blocks: plan.cells.length, minutes: minutes(plan) } }

// 건축실의 도면 JSON(8개짜리 칸)이나 봇의 houses.json 한 채를 이 서비스의 도면으로 읽습니다.
export function read(any) {
  if (any?.pal && Array.isArray(any.cells)) return fromBot(any)
  if (Array.isArray(any?.cells)) return { title: any.title, ground: any.ground || 0, cells: any.cells.map(c => c.slice(0, 5)) }
  throw new Bad('도면 파일이 아닙니다.')
}
const BACK = { normal_stone_stairs: 'stone_stairs', end_brick_stairs: 'end_stone_brick_stairs', noteblock: 'note_block', iron_chain: 'chain', web: 'cobweb', normal_stone_slab: 'stone_slab', trapdoor: 'oak_trapdoor', wooden_door: 'oak_door', fence_gate: 'oak_fence_gate', wooden_button: 'oak_button', wooden_pressure_plate: 'oak_pressure_plate', waterlily: 'lily_pad', snow: 'snow_block', brick_block: 'bricks', nether_brick: 'nether_bricks', red_nether_brick: 'red_nether_bricks', end_bricks: 'end_stone_bricks', hardened_clay: 'terracotta', lit_pumpkin: 'jack_o_lantern', grass_path: 'dirt_path', deadbush: 'dead_bush', azalea_leaves_flowered: 'flowering_azalea_leaves', melon_block: 'melon', reeds: 'sugar_cane', golden_rail: 'powered_rail', mob_spawner: 'spawner' }
const DYE = ['black', 'red', 'green', 'brown', 'blue', 'purple', 'cyan', 'light_gray', 'gray', 'pink', 'lime', 'yellow', 'light_blue', 'magenta', 'orange', 'white']
function fromBot(h) {
  const pal = h.pal.map(e => {
    const w = []; let name = BACK[e.b] || e.b
    if (e.k === 'banner') name = DYE[e.m || 0] + '_banner'
    if (e.k === 'sign') name = e.i
    if (e.f) w.push(e.f); if (e.h) w.push(e.h); if (e.o) w.push('open'); if (e.up) w.push('hanging'); if (e.k === 'pillar' && e.a) w.push('axis_' + e.a); if (e.k === 'door') w.push('lower'); if (e.pot) w.push(BACK[e.pot] || e.pot)
    return [name, w.join('+')]
  }), cells = [], at = new Set()
  for (let i = 0; i < h.cells.length; i += 4) { const [x, y, z, p] = h.cells.slice(i, i + 4); cells.push([x, y, z, ...pal[p]]); at.add(x + ',' + y + ',' + z) }
  for (const c of [...cells]) if (/_door$/.test(c[3]) && !at.has(c[0] + ',' + (c[1] + 1) + ',' + c[2])) cells.push([c[0], c[1] + 1, c[2], c[3], c[4].replace('lower', 'upper')])
  return { title: h.title, ground: h.ground, cells }
}

// AI가 적은 줄("블록 x y z X Y Z 초 seen|guess 메모")을 칸으로 폅니다. 건축실 model.py와 같은 규칙입니다.
export function compile(ops, max = LIMIT.own) {
  const at = new Map(), bad = []; let cost = 0
  ops.forEach((op, i) => {
    const p = String(op).trim().split(/\s+/), [token, state = ''] = (p[0] || '').replace(/^minecraft:/, '').split('@'), v = p.slice(1, 7).map(Number)
    if (!NAME.test(token) || BANNED.test(token) && token !== 'air' || !STATE.test(state) || v.length < 6 || !v.every(Number.isInteger)) return bad.push(i + 1)
    const [x, y, z, X, Y, Z] = v; if (x < 0 || y < 0 || z < 0 || X < x || Y < y || Z < z || X >= LIMIT.side || Z >= LIMIT.side || Y >= LIMIT.high) return bad.push(i + 1)
    cost += (X - x + 1) * (Y - y + 1) * (Z - z + 1); if (cost > 200000) throw new Bad('도면이 너무 큽니다.')
    for (let a = x; a <= X; a++) for (let b = y; b <= Y; b++) for (let c = z; c <= Z; c++) { const k = a + ',' + b + ',' + c; token === 'air' ? at.delete(k) : at.set(k, [a, b, c, token, state, p[8] === 'seen' ? 'seen' : 'guess']) }
  })
  if (at.size > max) throw new Bad('도면이 너무 큽니다.')
  return { cells: [...at.values()], bad }
}
export { kind }
