// 모의 월드와 모의 봇. 진짜 게임에는 접속하지 않습니다. 진짜 봇도 같은 차례(joined → got → progress → result)로 보고하면 됩니다.
import { itemOf } from './plan.js'
const near = [[0, -1, 0], [1, 0, 0], [-1, 0, 0], [0, 0, 1], [0, 0, -1], [0, 1, 0]], key = (x, y, z) => x + ',' + y + ',' + z, sleep = ms => new Promise(r => setTimeout(r, ms))
export class World {
  constructor({ mode = 'survival', slip = 0, seed = 7 } = {}) { Object.assign(this, { mode, slip, blocks: new Map(), bag: {}, back: {}, open: true, seed }) }
  rnd() { return (this.seed = this.seed * 48271 % 2147483647) / 2147483647 }
  give(id, n) { this.bag[id] = (this.bag[id] || 0) + n }
}
export const cellsOf = h => { const out = []; for (let i = 0; i < h.cells.length; i += 4) out.push({ x: h.cells[i], y: h.cells[i + 1], z: h.cells[i + 2], p: h.cells[i + 3], e: h.pal[h.cells[i + 3]] }); return out }
// 아래에서 위로, 이미 놓인 것에 붙는 칸부터. 매달린 것은 위가 놓인 다음에.
export function order(cells, ground = 0) {
  const at = new Map(cells.map(c => [key(c.x, c.y, c.z), c])), done = new Set(), out = [], wait = [...cells].sort((a, b) => a.y - b.y || a.z - b.z || a.x - b.x), line = []
  const put = c => { const k = key(c.x, c.y, c.z); if (done.has(k)) return; done.add(k); out.push(c); for (const d of near) { const v = at.get(key(c.x + d[0], c.y + d[1], c.z + d[2])); if (v && !done.has(key(v.x, v.y, v.z)) && v.y <= c.y) line.push(v) } }
  for (const c of wait) { if (c.y <= ground || near.some(d => done.has(key(c.x + d[0], c.y + d[1], c.z + d[2])))) put(c); while (line.length) put(line.pop()) }
  for (let more = true; more;) { more = false; for (const c of wait) if (!done.has(key(c.x, c.y, c.z)) && near.some(d => done.has(key(c.x + d[0], c.y + d[1], c.z + d[2])))) { put(c); more = true } }
  return { list: out, lost: cells.length - out.length }
}
export function inspect(world, cells) { const missing = []; let wrong = 0; for (const c of cells) { const v = world.blocks.get(key(c.x, c.y, c.z)); if (v === undefined) missing.push({ x: c.x, y: c.y, z: c.z, id: c.e.b }); else if (v !== JSON.stringify(c.e)) wrong++ } return { placed: cells.length - missing.length, miss: missing.length, missing: missing.slice(0, 200), wrong } }
export async function build(job, report, world, { step = 40, delay = 0, wait = 300 } = {}) {
  const cells = cellsOf(job.house), need = new Map(job.need.map(m => [m.id, m.need])), home = () => { for (const [k, n] of Object.entries(world.bag)) if (n > 0) world.back[k] = (world.back[k] || 0) + n; world.bag = {} } // 남은 재료는 돌려줍니다.
  const stop = d => d === 'stop' || d === 'leave' || d === 'end'
  if (!world.open) { await report({ step: 'fail', back: true, why: '봇이 월드를 못 찾았습니다. 월드가 켜져 있는지, 봇과 친구인지, "초대 전용"이 아닌지 확인해 주세요.' }); return 'fail' }
  const mineNow = new Set(cells.map(c => key(c.x, c.y, c.z))), other = [...world.blocks].filter(([k, v]) => mineNow.has(k) && v === '남의 블록').length
  if (other) { await report({ step: 'fail', back: true, why: '지을 자리에 다른 블록이 ' + other + '개 있습니다. 부수지 않고 나왔습니다. 자리를 비우고 다시 초대해 주세요.' }); return 'fail' }
  let a = await report({ step: 'joined', mode: world.mode })
  const list = order(cells, job.house.ground)
  const names = new Map(job.need.map(m => [m.item, m.id])), useOf = c => names.get(itemOf(c.e))
  while (a.do === 'wait') { a = await report({ step: 'got', items: { ...world.bag } }); if (a.do === 'wait') await sleep(wait) }
  if (stop(a.do)) { home(); return 'stop' }
  for (let round = 0; ; round++) {
    let n = 0; const todo = list.list.filter(c => world.blocks.get(key(c.x, c.y, c.z)) !== JSON.stringify(c.e))
    for (const c of todo) {
      const slip = round < 2 && world.rnd() < world.slip // 가끔 안 놓이는 것을 흉내 냅니다.
      if (!slip) { const id = useOf(c); if (id && need.has(id)) { if (!(world.bag[id] > 0)) { await report({ step: 'fail', why: id + ' 재료가 떨어졌습니다.' }); home(); return 'fail' } world.bag[id]-- } world.blocks.set(key(c.x, c.y, c.z), JSON.stringify(c.e)) }
      if (++n % step === 0) { a = await report({ step: 'progress', done: cells.length - todo.length + n, again: round > 0 }); if (stop(a.do)) { home(); return 'stop' } if (delay) await sleep(delay) }
    }
    a = await report({ step: 'result', ...inspect(world, cells) }); if (a.do !== 'again') { home(); return a.do }
  }
}
