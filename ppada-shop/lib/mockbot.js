// 모의 월드와 모의 봇. 진짜 게임에는 접속하지 않습니다. 진짜 봇도 같은 차례(joined → got → progress → result)로 보고하면 됩니다.
import { itemOf } from './plan.js'
import { craft, reservePreparation } from './raw.js'
import { runBuild, shouldStop } from './build-runner.js'
const near = [[0, -1, 0], [1, 0, 0], [-1, 0, 0], [0, 0, 1], [0, 0, -1], [0, 1, 0]], key = (x, y, z) => x + ',' + y + ',' + z
function sleep(ms, signal) {
  if (signal?.aborted) return
  return new Promise(resolve => {
    const timer = setTimeout(finish, ms)
    function finish() {
      clearTimeout(timer)
      signal?.removeEventListener('abort', finish)
      resolve()
    }
    signal?.addEventListener('abort', finish, { once: true })
  })
}
export class World {
  #open = true
  #connected = false
  #connectionListeners = new Set()

  constructor({ mode = 'survival', slip = 0, seed = 7 } = {}) { Object.assign(this, { mode, slip, blocks: new Map(), bag: {}, back: {}, seed }) }

  get open() { return this.#open }
  set open(value) {
    this.#open = value
    if (!value) this.#setConnected(false)
  }

  get connected() { return this.#connected }

  onConnectionChange(listener) {
    this.#connectionListeners.add(listener)
    return () => this.#connectionListeners.delete(listener)
  }

  markJoined() {
    if (this.open) this.#setConnected(true)
  }

  #setConnected(connected) {
    if (this.#connected === connected) return
    this.#connected = connected
    for (const listener of this.#connectionListeners) listener(connected)
  }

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
export function buildStages(job, report, world, { step = 40, delay = 0, wait = 300, signal, supply } = {}) {
  const cells = cellsOf(job.house), make = job.make || []
  const extra = world.mode === 'survival' ? job.extra ?? [] : []
  let pending, remaining, matches, costOf, matched

  async function join() {
    if (!world.open) { await report({ step: 'fail', back: true, why: '봇이 월드를 못 찾았습니다. 월드가 켜져 있는지, 봇과 친구인지, "초대 전용"이 아닌지 확인해 주세요.' }); return { do: 'fail' } }
    const mineNow = new Set(cells.map(c => key(c.x, c.y, c.z))), other = [...world.blocks].filter(([k, v]) => mineNow.has(k) && v === '남의 블록').length
    if (other) { await report({ step: 'fail', back: true, why: '지을 자리에 다른 블록이 ' + other + '개 있습니다. 부수지 않고 나왔습니다. 자리를 비우고 다시 초대해 주세요.' }); return { do: 'fail' } }
    matches = c => world.blocks.get(key(c.x, c.y, c.z)) === JSON.stringify(c.e)
    matched = cells.filter(matches).length
    const list = order(cells, job.house.ground)
    pending = list.list.filter(c => !matches(c))
    const names = new Map(make.map(m => [m.item, m.id]))
    const costs = job.costs && new Map(job.costs)
    costOf = c => {
      if (!make.length) return []
      if (costs) return costs.get(key(c.x, c.y, c.z)) || []
      const id = names.get(itemOf(c.e))
      return id ? [[id, 1]] : []
    }
    const counts = new Map()
    for (const c of pending) for (const [id, count] of costOf(c)) counts.set(id, (counts.get(id) || 0) + count)
    remaining = make.filter(m => counts.has(m.id)).map(m => ({ ...m, need: counts.get(m.id) }))
    for (const { id, need } of extra) counts.set(id, (counts.get(id) || 0) + need)
    world.markJoined()
    return report({ step: 'joined', mode: world.mode, remaining: Object.fromEntries(counts), matched })
  }

  async function materials(reply) {
    if ((remaining.length || extra.length) && supply) {
      const { available, missing } = reservePreparation(world.bag, extra)
      const { raw } = craft(remaining, available)
      for (const [id, need] of missing) raw.set(id, (raw.get(id) || 0) + need)
      await supply(raw)
    }
    while (reply.do === 'wait' && !signal?.aborted) {
      reply = await report({ step: 'got', items: world.bag })
      if (reply.do === 'wait') await sleep(wait, signal)
    }
    if (shouldStop(reply.do, signal)) return 'stop'
    if (remaining.length || extra.length) {
      const { available, missing } = reservePreparation(world.bag, extra)
      const { raw, left } = craft(remaining, available)
      for (const [id, need] of missing) raw.set(id, (raw.get(id) || 0) + need)
      if (raw.size) { await report({ step: 'fail', why: '재료가 모자라 만들 수 없는 것이 있습니다.' }); return 'fail' }
      world.bag = left
      for (const { id, need } of extra) world.give(id, need)
      for (const { id, need } of remaining) world.give(id, id === 'water' ? Math.min(need, 2) : need)
    }
  }

  async function place(round, reportProgress = report) {
    let n = 0
    const todo = round === 0 ? pending : pending.filter(c => !matches(c))
    for (const c of todo) {
      if (signal?.aborted) return 'stop'
      const slip = round < 2 && world.rnd() < world.slip // 가끔 안 놓이는 것을 흉내 냅니다.
      if (!slip) {
        for (const [id, count] of costOf(c)) {
          if ((world.bag[id] || 0) < (id === 'water' ? 1 : count)) { await report({ step: 'fail', why: id + ' 재료가 떨어졌습니다.' }); return 'fail' }
          if (id !== 'water') world.bag[id] -= count
        }
        if (!matches(c)) matched++
        world.blocks.set(key(c.x, c.y, c.z), JSON.stringify(c.e))
      }
      if (++n % step === 0) {
        const a = await reportProgress({ step: 'progress', done: cells.length - todo.length + n, again: round > 0, matched })
        if (shouldStop(a.do, signal)) return 'stop'
        if (delay) await sleep(delay, signal)
        if (signal?.aborted) return 'stop'
      }
    }
  }

  function returnItems() {
    for (const [id, count] of Object.entries(world.bag)) {
      if (count > 0) world.back[id] = (world.back[id] || 0) + count
    }
    world.bag = {}
  }

  return { join, materials, place, inspect: () => inspect(world, cells), returnItems }
}

export function build(job, report, world, options) {
  return runBuild(buildStages(job, report, world, options), report, options)
}
