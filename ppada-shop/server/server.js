// 빠다 건축소 서버. 켜기: node server/server.js  (설정은 .env, 없으면 시험 모드로 켜집니다)
import http from 'node:http'
import { readFile, mkdir } from 'node:fs/promises'
import { existsSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { App, sha } from '../web/lib/app.js'
import { FakePay } from '../web/lib/fakepay.js'
import { Sqlite } from './sqlite.js'
import { Toss } from './toss.js'
import { google } from './google.js'
import { HOUSES } from '../web/lib/houses.js'
const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url))), WEB = path.join(ROOT, 'web')
export function settings(file = path.join(ROOT, '.env'), env = process.env) {
  const o = {}; if (existsSync(file)) for (const l of readFileSync(file, 'utf8').split(/\r?\n/)) { const m = l.match(/^\s*([A-Z_]+)\s*=\s*(.*?)\s*$/); if (m) o[m[1]] = m[2] }
  for (const k of ['PORT', 'HOST', 'SITE', 'ADMINS', 'BOT_NAME', 'CONTACT', 'AI_CAP', 'GOOGLE_CLIENT', 'TOSS_CLIENT', 'TOSS_SECRET', 'LIVE_PAYMENT', 'WORKER_TOKEN', 'TEST_MODE', 'DATA']) if (env[k] !== undefined) o[k] = env[k]
  return o
}
export async function start(s = settings(), over = {}) {
  const test = s.TEST_MODE !== '끄기', host = s.HOST || '127.0.0.1', local = ['127.0.0.1', 'localhost', '::1'].includes(host)
  if (test && !local) throw Error('시험 모드는 이 컴퓨터 안(127.0.0.1)에서만 켤 수 있습니다.')
  const pg = over.pg || (s.TOSS_SECRET ? new Toss({ secret: s.TOSS_SECRET, client: s.TOSS_CLIENT, live: s.LIVE_PAYMENT === '켜기' }) : test ? new FakePay() : null); if (!pg) throw Error('결제사 키가 없습니다.')
  if (pg.name === 'fake' && !test) throw Error('가짜 결제는 시험 모드에서만 됩니다.')
  if (!test && (!s.GOOGLE_CLIENT || !s.ADMINS || !s.CONTACT)) throw Error('실제로 켜려면 GOOGLE_CLIENT, ADMINS, CONTACT가 모두 있어야 합니다.')
  if (!test && String(s.WORKER_TOKEN || '').length < 32) throw Error('WORKER_TOKEN은 32자 이상이어야 합니다.')
  const store = over.store || new Sqlite((await mkdir(path.join(ROOT, s.DATA || 'data'), { recursive: true }), path.join(ROOT, s.DATA || 'data', 'shop.db')))
  const app = new App({ store, pg, google: over.google || (s.GOOGLE_CLIENT ? google({ client: s.GOOGLE_CLIENT }) : null), log: (...a) => console.error(new Date().toISOString(), ...a.map(v => v?.stack || v)), cfg: { admins: (s.ADMINS || (test ? 'admin@test.local' : '')).split(',').map(v => v.trim().toLowerCase()).filter(Boolean), bot: s.BOT_NAME || '(봇 게임 이름)', contact: s.CONTACT || '', aiCap: Number(s.AI_CAP) || 700, devLogin: test, googleClient: s.GOOGLE_CLIENT || '', workers: { [await sha(s.WORKER_TOKEN || 'test-worker')]: { id: '빠다씨 PC', kinds: ['draw', 'build'] } } } })
  if (!store.list('shop').length) for (const h of HOUSES) app.addHouse(h.title, h.plan, { id: h.id, tag: h.tag, about: h.about, state: 'on', rights: 'own', from: 'own' })
  const hits = new Map(), slow = (k, n, ms = 60000) => { const t = Date.now(), v = hits.get(k); if (!v || t > v.until) { hits.set(k, { n: 1, until: t + ms }); if (hits.size > 5000) for (const [a, b] of hits) if (t > b.until) hits.delete(a); return false } return ++v.n > n }
  const type = { html: 'text/html; charset=utf-8', js: 'text/javascript; charset=utf-8', css: 'text/css; charset=utf-8', svg: 'image/svg+xml', json: 'application/json', mp4: 'video/mp4', jpg: 'image/jpeg' }
  const server = http.createServer(async (q, r) => {
    const url = new URL(q.url, 'http://x'), secure = (s.SITE || '').startsWith('https://')
    const head = { 'x-content-type-options': 'nosniff', 'referrer-policy': 'no-referrer', 'x-frame-options': 'DENY', 'content-security-policy': "default-src 'none'; script-src 'self' https://js.tosspayments.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' data: blob:; media-src 'self' blob:; connect-src 'self' https://*.tosspayments.com; frame-src https://*.tosspayments.com; base-uri 'none'; form-action 'self' https://*.tosspayments.com; frame-ancestors 'none'", ...(secure && { 'strict-transport-security': 'max-age=31536000' }) }
    const send = (code, body, more = {}) => { r.writeHead(code, { ...head, 'content-type': type.json, 'cache-control': 'no-store', ...more }); r.end(typeof body === 'string' || Buffer.isBuffer(body) ? body : JSON.stringify(body)) }
    try {
      if (!url.pathname.startsWith('/api/')) {
        if (q.method !== 'GET' && q.method !== 'HEAD') return send(405, { error: '안 됩니다.' })
        let f = decodeURIComponent(url.pathname); if (['/', '/login', '/pay/ok', '/pay/fail'].includes(f)) f = '/index.html'
        const full = path.normalize(path.join(WEB, f)); if (!full.startsWith(WEB + path.sep) || !type[path.extname(full).slice(1)]) return send(404, { error: '없는 주소입니다.' })
        let b; try { b = await readFile(full) } catch { return send(404, { error: '없는 주소입니다.' }) } const kind = { 'content-type': type[path.extname(full).slice(1)], 'cache-control': 'no-cache', 'accept-ranges': 'bytes' }, part = (q.headers.range || '').match(/^bytes=(\d+)-(\d*)$/) // 아이폰은 영상을 조각으로 나눠 달라고 합니다.
        if (part) { const from = +part[1], to = Math.min(b.length - 1, part[2] ? +part[2] : b.length - 1); if (from > to) return send(416, '', { 'content-range': 'bytes */' + b.length }); return send(206, b.subarray(from, to + 1), { ...kind, 'content-range': `bytes ${from}-${to}/${b.length}` }) } return send(200, b, kind)
      }
      const bearer = (q.headers.authorization || '').match(/^Bearer (.+)$/)?.[1] || '', ip = q.socket.remoteAddress, hook = url.pathname === '/api/pay/webhook'
      // 다른 사이트가 손님 몰래 요청을 보내지 못하게 막습니다. 작업자는 쿠키가 아니라 열쇠로 확인합니다.
      if (!['GET', 'HEAD'].includes(q.method) && !bearer && !hook) { const ok = [s.SITE, 'http://' + q.headers.host].filter(Boolean); if (!ok.includes(q.headers.origin) || q.headers['x-ppada'] !== '1') return send(403, { error: '다른 곳에서 보낸 요청입니다.' }) }
      if (slow(ip + (bearer ? ':w' : ''), bearer ? 1200 : 400) || /login/.test(url.pathname) && slow(ip + ':login', 20) || hook && slow('hook', 30)) return send(429, { error: '요청이 너무 많습니다. 잠시 뒤 다시 해 주세요.' })
      const big = /^\/api\/(orders|designs|admin\/shop|admin\/orders\/\w+\/plan|admin\/shop\/\w+|worker\/jobs\/\w+)$/.test(url.pathname) ? 12e6 : 20000; let n = 0; const parts = []
      for await (const c of q) { if ((n += c.length) > big) { send(413, { error: '보낸 내용이 너무 큽니다.' }); q.destroy(); return } parts.push(c) }
      let body = {}; if (n) try { body = JSON.parse(Buffer.concat(parts)) } catch { return send(400, { error: '보낸 내용을 읽을 수 없습니다.' }) }
      const session = (q.headers.cookie || '').match(/(?:^|;\s*)ppada=([0-9a-f]{64})/)?.[1] || ''
      if (over.window !== false && test && pg.name === 'fake' && url.pathname === '/api/test/window' && q.method === 'POST') { if (!session || !await app.who(session)) return send(401, { error: '로그인이 필요합니다.' }); return send(200, { paymentKey: pg.approveWindow(String(body.orderId), Number(body.amount)) }) } // 시험 결제창
      const a = await app.handle({ method: q.method, path: url.pathname, body, session, bearer })
      send(a.status, a.body, a.session === undefined ? {} : { 'set-cookie': 'ppada=' + a.session + '; Path=/; HttpOnly; SameSite=Lax' + (secure ? '; Secure' : '') + (a.session ? '; Max-Age=1209600' : '; Max-Age=0') })
    } catch (e) { console.error(e); if (!r.headersSent) send(500, { error: '서버에 문제가 생겼습니다.' }) }
  })
  await new Promise((ok, bad) => { server.on('error', bad); server.listen(Number(s.PORT ?? 18500), host, ok) })
  const tick = setInterval(() => { app.sweep(); app.reconcile().catch(e => console.error(e)) }, 15000); tick.unref(); await app.reconcile(0).catch(() => {})
  return { app, server, pg, store, url: 'http://' + host + ':' + server.address().port, stop: () => { clearInterval(tick); server.closeAllConnections?.(); return new Promise(ok => server.close(() => { store.close?.(); ok() })) } }
}
if (process.argv[1] === fileURLToPath(import.meta.url)) start().then(v => console.log('\n빠다 건축소가 켜졌습니다 → ' + v.url + (v.app.cfg.devLogin ? '\n시험 모드입니다. 진짜 돈은 움직이지 않습니다. 운영자로 들어가려면 admin@test.local 로 로그인하세요.' : '') + '\n끄려면 이 창을 닫으세요.\n')).catch(e => { console.error('켜지 못했습니다: ' + e.message); process.exit(1) })
