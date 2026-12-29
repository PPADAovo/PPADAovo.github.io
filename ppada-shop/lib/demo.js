// 눌러 보는 시연. 서버 없이 이 브라우저 안에서 진짜와 같은 규칙(app.js)을 돌립니다. 새로고침하면 처음으로 돌아갑니다.
import { App, sha } from './app.js'
import { Memory } from './store.js'
import { FakePay } from './fakepay.js'
import { HOUSES } from './houses.js'
import { World, build } from './mockbot.js'
export async function demo() {
  const pg = new FakePay(), store = new Memory(), worlds = new Map(), draws = []
  const app = new App({ store, pg, cfg: { requirePreflight: true, admins: ['ppada@demo.local'], bot: '빠다봇', contact: '', devLogin: true, workers: { [await sha('demo')]: { id: '모의 PC', kinds: ['draw', 'build'] }, [await sha('demo2')]: { id: '모의 PC (도면)', kinds: ['draw'] } } }, log: (...a) => console.error(...a) })
  for (const h of HOUSES) app.addHouse(h.title, h.plan, { id: h.id, tag: h.tag, about: h.about, state: 'on', rights: 'own', from: 'own' })
  // 혼자 보는 시연을 만들 때만 있는 파일입니다(demo.sh). 저장소에는 없습니다.
  if (document.documentElement.dataset.studio === '1') app.syncStudio((await import('./studio-houses.js')).houses())
  const call = (bearer) => async (path, body = {}) => { const r = await app.handle({ method: 'POST', path, body, bearer }); if (r.status !== 200) throw Error(r.body.error); return r.body }, wait = ms => new Promise(r => setTimeout(r, ms))
  const worldOf = o => { if (!worlds.has(o.no)) worlds.set(o.no, new World({ mode: o.world.mode, slip: .012 })); return worlds.get(o.no) }
  const reportDraw = () => call('demo2')('/api/worker/draw-status', { ready: true })
  await reportDraw()
  setInterval(() => reportDraw().catch(console.error), 30000)
  const reportBuild = () => Promise.all(['friend', 'realm'].map(worldKind =>
    call('demo')('/api/worker/bot', { worldKind, connected: false, status: 'idle' })))
  await reportBuild()
  setInterval(() => reportBuild().catch(console.error), 30000)
  // 모의 도면 담당: 진짜 AI를 부르지 않고 미리 만들어 둔 예시 집을 돌려줍니다. 요금은 예상값을 보여 줍니다.
  ;(async () => { const c = call('demo2'); for (;;) { await wait(700); try { const { job } = await c('/api/worker/claim', { kinds: ['draw'] }); if (!job) continue; const rep = b => c('/api/worker/jobs/' + job.id, b), a = await rep({ step: 'ai-ask', model: 'claude-haiku-5-5', won: 17 }); if (a.call && job.frames.length) {
    const cells = [...HOUSES[0].plan.cells].sort((a,b) => a[1]-b[1])
    for (let i = 1; i <= 14; i++) {
      await wait(750)
      const r = await rep({ step: 'preview', call: a.call, cells: cells.slice(0, Math.ceil(cells.length*i/14)) })
      if (r.do === 'stop') break
    }
  } else await wait(2600); if (a.call) await rep({ step: 'ai-used', call: a.call, won: 14, in: 31000, out: 12400 }); await rep({ step: 'plan', plan: HOUSES[job.frames.length ? 0 : 1 + draws.push(1) % 5].plan, sure: 74, note: '예시 결과입니다. 이 시연에서는 진짜 AI를 부르지 않습니다. / 확인할 곳: 뒤쪽 벽은 장면에 안 나와 짐작했습니다.' }) } catch (e) { console.error(e) } } })()
  ;(async () => { const c = call('demo'); for (;;) { await wait(700); try { const { job } = await c('/api/worker/claim', { kinds: ['build'] }); if (job) await build(job, b => c('/api/worker/jobs/' + job.id, b), worldOf(job), { delay: 240, wait: 500, step: Math.max(8, Math.round(job.house.total / 40)) }) } catch (e) { console.error(e) } } })()
  let session = ''
  return { app, pg, world: worldOf, async api(method, path, body) { await wait(30); const r = await app.handle({ method, path, body, session }); if (r.session !== undefined) session = r.session; return r }, window: async (orderId, amount) => pg.approveWindow(orderId, amount) }
}
