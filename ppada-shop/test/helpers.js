import { App, sha } from '../web/lib/app.js'
import { Memory } from '../web/lib/store.js'
import { FakePay } from '../web/lib/fakepay.js'
import { HOUSES } from '../web/lib/houses.js'
import { World, build } from '../web/lib/mockbot.js'
export const AGREE = { terms: true, privacy: true, age14: true, adult: true, start: true, rights: true }
export const JPG = '/9j/' + 'A'.repeat(400)
export const frames = n => Array.from({ length: n }, (_, i) => ({ data: JPG, at: i, w: 1280, h: 720 }))
export async function shop({ store = new Memory(), pg = new FakePay(), cfg = {}, t = { v: Date.UTC(2026, 11, 26, 6) } } = {}) {
  const app = new App({ store, pg, now: () => t.v, log: () => {}, cfg: { admins: ['boss@x.kr'], devLogin: true, aiCap: 700, workers: { [await sha('pc')]: { id: 'PC', kinds: ['draw', 'build'] }, [await sha('pc2')]: { id: 'PC2', kinds: ['build'] }, [await sha('only-draw')]: { id: 'D', kinds: ['draw'] } }, ...cfg } })
  if (!store.list('shop').length) for (const h of HOUSES) app.addHouse(h.title, h.plan, { id: h.id, state: 'on', rights: 'own' })
  const user = async email => { const r = await app.handle({ method: 'POST', path: '/api/login/dev', body: { email } }), s = r.session; const f = (method, path, body) => app.handle({ method, path, body, session: s }); return { s, raw: f, get: async p => { const r = await f('GET', p); if (r.status !== 200) throw Error(r.status + ' ' + r.body.error); return r.body }, post: async (p, b) => { const r = await f('POST', p, b); if (r.status !== 200) throw Error(r.status + ' ' + r.body.error); return r.body } } }
  const pc = (key = 'pc') => async (path, body = {}) => { const r = await app.handle({ method: 'POST', path, body, bearer: key }); if (r.status !== 200) throw Error(r.status + ' ' + r.body.error); return r.body }
  const order = (u, source = { type: 'shop', id: 'cabin' }, more = {}) => u.post('/api/orders', { source, world: { mode: 'survival', kind: 'friend' }, place: { how: 'here' }, player: '손님1', agree: AGREE, ...more })
  const pay = async (u, o) => { const p = await u.post('/api/orders/' + o.id + '/pay'); return u.post('/api/pay/confirm', { paymentKey: pg.approveWindow(p.payNo, p.amount), orderId: p.payNo, amount: p.amount }) }
  return { app, pg, store, t, user, pc, order, pay }
}
export { World, build, HOUSES, Memory, FakePay, App, sha }
