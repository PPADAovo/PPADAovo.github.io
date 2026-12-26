import test from 'node:test'
import assert from 'node:assert/strict'
import { shop, World, build, HOUSES, frames, AGREE } from './helpers.js'
import { check, forBot, materials, floating, compile, read, needs } from '../web/lib/plan.js'
import { cellsOf, inspect, order as seq } from '../web/lib/mockbot.js'
const until = async (f, n = 400) => { for (let i = 0; i < n; i++) { if (await f()) return; await new Promise(r => setTimeout(r, 5)) } throw Error('기다려도 안 됨') }
test('야생: 목록 주문 → 시험 결제 → 대기줄 → 재료 → 짓기 → 검사 → 완료', async () => {
  const S = await shop(), u = await S.user('a@x.kr'); let o = await S.order(u); assert.equal(o.state, 'awaiting_payment'); assert.equal(o.price, 5000)
  o = await S.pay(u, o); assert.equal(o.state, 'invite'); assert.equal(o.paid, 5000)
  o = await u.post(`/api/orders/${o.id}/invited`); assert.equal(o.state, 'queued')
  const { job } = await S.pc()('/api/worker/claim', { kinds: ['build'] }); assert.equal(job.kind, 'build'); assert.deepEqual(job.need.find(m => m.id === 'oak_planks').item, 'oak_planks')
  const w = new World({ mode: 'survival', slip: .03 }), run = build(job, b => S.pc()('/api/worker/jobs/' + job.id, b), w, { wait: 4 }), now = () => u.get('/api/orders/' + o.id)
  await until(async () => (await now()).state === 'materials')
  await assert.rejects(u.post(`/api/orders/${o.id}/start`), /409 아직 재료가 모자랍니다/)
  for (const m of job.need) w.give(m.id, Math.floor(m.need / 2)); await until(async () => Object.keys((await now()).got).length > 5); const half = await now(); assert.equal(half.state, 'materials'); assert.ok(half.short.length > 0)
  for (const m of job.need) w.give(m.id, m.need - Math.floor(m.need / 2) + 3); await until(async () => (await now()).state === 'ready'); await u.post(`/api/orders/${o.id}/start`); assert.equal(await run, 'leave')
  const end = await now(); assert.equal(end.state, 'done'); assert.equal(end.check.miss, 0); assert.equal(end.check.wrong, 0); assert.ok(end.events.some(e => /빠진 칸/.test(e.text)), '일부러 빠뜨린 칸을 검사가 찾아야 함')
  const g = inspect(w, cellsOf(job.house)); assert.equal(g.miss + g.wrong, 0); assert.ok(Object.values(w.back).some(n => n >= 3), '남은 재료를 돌려줌'); assert.deepEqual(w.bag, {})
})
test('크리에이티브: 직접 설계 → 재료 없이 짓기', async () => {
  const S = await shop(), u = await S.user('b@x.kr'), cells = []; for (let x = 0; x < 5; x++) for (let y = 0; y < 3; y++) for (let z = 0; z < 4; z++) if (x % 4 === 0 || z % 3 === 0) cells.push([x, y, z, 'oak_planks', ''])
  const d = await u.post('/api/designs', { plan: { title: '내 집', cells } }); let o = await S.order(u, { type: 'design', id: d.id }, { world: { mode: 'creative', kind: 'realm' }, place: { how: 'coords', x: 10, y: 64, z: -20 } }); await S.pay(u, o); await u.post(`/api/orders/${o.id}/invited`)
  const { job } = await S.pc()('/api/worker/claim', { kinds: ['build'] }); assert.deepEqual(job.need, []); assert.deepEqual(job.place, { how: 'coords', x: 10, y: 64, z: -20 }); const w = new World({ mode: 'creative' }), run = build(job, b => S.pc()('/api/worker/jobs/' + job.id, b), w, { wait: 4 })
  await until(async () => (await u.get('/api/orders/' + o.id)).state === 'ready'); await u.post(`/api/orders/${o.id}/start`); await run; assert.equal((await u.get('/api/orders/' + o.id)).state, 'done')
})
test('영상 주문: AI 초안 → 사람 검수 → 손님 확인 → 고치기 두 번까지', async () => {
  const S = await shop(), u = await S.user('c@x.kr'), b = await S.user('boss@x.kr'); let o = await S.order(u, { type: 'video', frames: frames(4), rights: 'own', title: '언덕집', hint: '2층' }); o = await S.pay(u, o); assert.equal(o.state, 'extracting')
  const { job } = await S.pc()('/api/worker/claim', { kinds: ['draw'] }), rep = v => S.pc()('/api/worker/jobs/' + job.id, v); assert.equal(job.frames.length, 4); assert.equal(job.left, 700); await rep({ step: 'plan', plan: HOUSES[0].plan, sure: 70, note: '확인할 곳: 뒤쪽' })
  let v = await u.get('/api/orders/' + o.id); assert.equal(v.state, 'review'); assert.equal(v.drawing, null, '검수 전 도면은 손님에게 보이지 않음'); assert.equal(v.ai, undefined); assert.equal((await b.get('/api/admin/frames/' + o.id)).length, 4)
  await b.post(`/api/admin/orders/${o.id}/approve`); v = await u.get('/api/orders/' + o.id); assert.equal(v.state, 'confirm'); assert.ok(v.drawing.cells.length); assert.equal(v.refundable, 3000)
  for (let i = 0; i < 2; i++) { await u.post(`/api/orders/${o.id}/fix`, { text: '창문이 하나 빠졌어요' }); await b.post(`/api/admin/orders/${o.id}/plan`, { plan: HOUSES[1].plan }); await b.post(`/api/admin/orders/${o.id}/approve`) } await assert.rejects(u.post(`/api/orders/${o.id}/fix`, { text: '또요' }), /409/)
  await u.post(`/api/orders/${o.id}/accept`); assert.equal((await b.get('/api/admin/frames/' + o.id)).length, 4); S.app.sweep(); assert.equal((await b.get('/api/admin/frames/' + o.id)).length, 0, '도면이 확정되면 장면 사진을 지움')
})
test('영상 권리 확인이 없으면 주문을 받지 않음', async () => { const S = await shop(), u = await S.user('c@x.kr'); await assert.rejects(S.order(u, { type: 'video', frames: frames(4), rights: 'other' }), /허락받은 영상만/); await assert.rejects(S.order(u, { type: 'video', frames: frames(4), rights: 'permitted', proof: '' }), /어떻게 허락/); await assert.rejects(S.order(u, { type: 'video', frames: frames(4), rights: 'own' }, { agree: { ...AGREE, rights: false } }), /허락받은 영상만/); await assert.rejects(S.order(u, { type: 'video', frames: [...frames(3), { data: '<svg>', at: 1, w: 100, h: 100 }], rights: 'own' }), /장면 사진/) })
test('초대 전용이거나 자리가 막혀 있으면 부수지 않고 나와서 다시 초대를 기다림', async () => {
  const S = await shop(), u = await S.user('d@x.kr'), o = await S.order(u); await S.pay(u, o); const w = new World({ mode: 'survival' }); w.open = false
  for (const why of [/초대 전용/, /다른 블록이 1개/]) { await u.post(`/api/orders/${o.id}/invited`); const { job } = await S.pc()('/api/worker/claim', { kinds: ['build'] }); assert.equal(await build(job, b => S.pc()('/api/worker/jobs/' + job.id, b), w, { wait: 2 }), 'fail'); const v = await u.get('/api/orders/' + o.id); assert.equal(v.state, 'invite'); assert.match(v.events.at(-1).text, why); assert.equal(v.refundable, 5000); w.open = true; const c = cellsOf(job.house)[0]; w.blocks.set([c.x, c.y, c.z].join(), '남의 블록') } assert.equal(w.blocks.size, 1)
})
test('한 봇은 한 집씩, 먼저 온 순서대로. 다른 봇이 있으면 동시에', async () => {
  const S = await shop(), u = await S.user('e@x.kr'), l = []; for (let i = 0; i < 3; i++) { const o = await S.order(u); await S.pay(u, o); S.t.v += 1000; await u.post(`/api/orders/${o.id}/invited`); l.push(o) }
  assert.equal((await u.get('/api/orders/' + l[2].id)).line, 2); const a = await S.pc()('/api/worker/claim', { kinds: ['build'] }); assert.equal(a.job.no, l[0].no); assert.equal((await S.pc()('/api/worker/claim', { kinds: ['build'] })).job, null); assert.equal((await S.pc('pc2')('/api/worker/claim', { kinds: ['build'] })).job.no, l[1].no); assert.equal((await S.pc('only-draw')('/api/worker/claim', { kinds: ['build'] })).job, null)
})
test('봇이 끊기면 다시 줄을 서고 세 번 끊기면 운영자에게 넘김', async () => {
  const S = await shop(), u = await S.user('f@x.kr'), o = await S.order(u); await S.pay(u, o); await u.post(`/api/orders/${o.id}/invited`)
  for (let i = 0; i < 3; i++) { const { job } = await S.pc()('/api/worker/claim', { kinds: ['build'] }); await S.pc()('/api/worker/jobs/' + job.id, { step: 'joined', mode: 'survival' }); S.t.v += 91000; assert.equal((await S.pc()('/api/worker/jobs/' + job.id, { step: 'progress' })).do, 'stop'); assert.equal((await u.get('/api/orders/' + o.id)).state, i < 2 ? 'queued' : 'problem') }
})
test('30분 동안 재료가 안 오면 봇이 나와 다음 손님을 받음', async () => { const S = await shop(), u = await S.user('g@x.kr'), o = await S.order(u); await S.pay(u, o); await u.post(`/api/orders/${o.id}/invited`); const { job } = await S.pc()('/api/worker/claim', { kinds: ['build'] }), rep = b => S.pc()('/api/worker/jobs/' + job.id, b); await rep({ step: 'joined', mode: 'survival' }); let a; for (let i = 0; i < 32; i++) { S.t.v += 60000; a = await rep({ step: 'got', items: {} }); if (a.do === 'leave') break } assert.equal(a.do, 'leave'); assert.equal((await u.get('/api/orders/' + o.id)).state, 'invite') })
test('도면 검사: 위험한 블록, 겹침, 크기, 떠 있는 블록, 모르는 이름', async () => {
  for (const [c, why] of [[[[0, 0, 0, 'tnt']], /지을 수 없는/], [[[0, 0, 0, 'lava']], /지을 수 없는/], [[[0, 0, 0, 'command_block']], /지을 수 없는/], [[[0, 0, 0, 'stone'], [0, 0, 0, 'dirt']], /두 개/], [[[99, 0, 0, 'stone']], /너무 큽니다/], [[[-1, 0, 0, 'stone']], /너무 큽니다/], [[[0, 0, 0, '<b>x']], /모르는 블록/], [[[0.5, 0, 0, 'stone']], /너무/], [[], /비어/], [Array.from({ length: 6001 }, (_, i) => [i % 60, Math.floor(i / 3600), Math.floor(i / 60) % 60, 'stone']), /너무 많습니다/]]) assert.throws(() => check({ cells: c }), why)
  assert.equal(floating({ ground: 0, cells: [[0, 0, 0, 'stone'], [5, 5, 5, 'stone']] }), 1); const S = await shop(), u = await S.user('h@x.kr'), d = await u.post('/api/designs', { plan: { cells: [[0, 0, 0, 'stone'], [5, 5, 5, 'stone']] } }); assert.equal(d.floating, 1); await assert.rejects(S.order(u, { type: 'design', id: d.id }), /떠 있는 블록이 1개/)
})
test('재료표: 문은 두 칸에 한 개, 재료 수와 봇이 놓는 수가 맞음', () => { for (const h of HOUSES) { const p = check({ ...h.plan, title: h.title }), b = forBot(p), n = needs(p); assert.equal(n.reduce((s, m) => s + m.need, 0), b.cells.length / 4 + p.cells.filter(c => /double/.test(c[4])).length, h.title); assert.equal(seq(cellsOf(b)).lost, 0); assert.ok(n.every(m => m.item)) } assert.equal(materials(check({ cells: [[0, 0, 0, 'oak_door', 'front+lower'], [0, 1, 0, 'oak_door', 'front+upper']] }))[0].need, 1) })
test('AI가 적은 줄을 칸으로 펴고 잘못된 줄은 셈', () => { const r = compile(['minecraft:stone 0 0 0 2 0 2 1.5 seen 바닥', 'air 1 0 1 1 0 1 2 seen 구멍', 'oak_stairs@back+bottom 0 1 0 2 1 0 3 guess 지붕', 'tnt 0 0 0 1 1 1 0 seen', '헛소리', 'stone 5 0 0 1 0 0 0 seen']); assert.equal(r.cells.length, 11); assert.deepEqual(r.bad, [4, 5, 6]) })
test('30분보다 큰 집도 판매 목록에는 도면 파일로 넣을 수 있지만 판매 대기로만 들어감', async () => { const S = await shop(), b = await S.user('boss@x.kr'), cells = []; for (let i = 0; i < 7000; i++) cells.push([i % 60, Math.floor(i / 3600), Math.floor(i / 60) % 60, 'stone', '', 0, 'seen', '']); const [h] = await b.post('/api/admin/shop', { file: { title: '큰 집', cells } }); assert.equal(h.state, 'wait'); assert.ok(!(await b.get('/api/shop')).some(v => v.id === h.id)); await assert.rejects(b.post('/api/admin/shop/' + h.id, { on: true }), /직접 만든 도면인지/); await assert.rejects(b.post('/api/admin/shop/' + h.id, { on: true, rights: 'permitted' }), /어떻게 허락/); await b.post('/api/admin/shop/' + h.id, { on: true, rights: 'permitted', proof: '2026-12-27 메일로 허락', price: 9000 }); const u = await S.user('i@x.kr'), o = await S.order(u, { type: 'shop', id: h.id }); assert.equal(o.price, 9000) })
