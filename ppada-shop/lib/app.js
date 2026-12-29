import { topic } from '../preflight.js'
import { VIDEO_PAUSED_MESSAGE } from './draw-status.js'
import { REALM_ID } from './realm-id.js'
// 주문 서비스의 규칙 전부. 서버와 브라우저 시연이 같은 파일을 씁니다.
// 금액, 상태, 권한은 모두 여기서 정하고 화면이 보낸 값은 믿지 않습니다.
import { rawName, raws, reservePreparation, survivalPreparation, survivalPreparationDetails } from './raw.js'
import { check, cellMaterials, materials, needs, forBot, summary, read, floating, extend, Bad, LIMIT } from './plan.js'
export { Bad }

const BUILD_BILLING_INTERVAL_MS = 10 * 60 * 1000
const BUILD_INTERVAL_PRICE = 2000
const MINIMUM_TIMED_PRICE = 8000

export function buildFee(elapsedMs, { timed = false } = {}) {
  if (!timed) return PRICE
  if (!Number.isFinite(elapsedMs) || elapsedMs < 0) {
    throw new RangeError('Build duration must be a finite, non-negative number of milliseconds')
  }
  return Math.ceil(elapsedMs / BUILD_BILLING_INTERVAL_MS) * BUILD_INTERVAL_PRICE
}
export const PRICE = 5000, DRAW = 2000, BUILD = 3000 // 영상 주문은 도면 몫과 건축 몫으로 나눠 환불을 계산합니다.
export const TERMS = '2026-12-26-초안'
export const STATE = {
  awaiting_payment: '결제 기다리는 중', extracting: '영상에서 도면 뽑는 중', review: '사람이 도면 검수 중', confirm: '도면 확인해 주세요', invite: '봇을 초대해 주세요', queued: '봇 차례 기다리는 중', joining: '봇이 들어가는 중',
  materials: '재료 받는 중', ready: '시작 버튼을 눌러 주세요', building: '짓는 중', done: '완료', problem: '문제 확인 중', refunding: '환불 처리 중', refunded: '환불 완료', canceled: '취소됨' }
const NEXT = {
  awaiting_payment: ['extracting', 'invite', 'canceled'], extracting: ['review', 'problem', 'refunding'], review: ['confirm', 'problem', 'refunding'], confirm: ['invite', 'review', 'refunding', 'problem'], invite: ['queued', 'refunding', 'problem'],
  queued: ['joining', 'invite', 'refunding', 'problem'], joining: ['materials', 'ready', 'invite', 'queued', 'refunding', 'problem'], materials: ['ready', 'invite', 'queued', 'refunding', 'problem'], ready: ['building', 'materials', 'invite', 'queued', 'refunding', 'problem'],
  building: ['done', 'problem', 'queued', 'invite', 'refunding'], done: ['problem', 'refunding'], problem: ['extracting', 'review', 'confirm', 'invite', 'done', 'refunding'], refunding: ['refunded', 'problem'], refunded: [], canceled: [] }
const hex = b => [...b].map(v => v.toString(16).padStart(2, '0')).join('')
const normalizePlayer = player => player.toLowerCase()
export const token = (n = 16) => hex(crypto.getRandomValues(new Uint8Array(n)))
export const sha = async s => hex(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s))))
const text = (v, n) => String(v ?? '').replace(/[\x00-\x09\x0b-\x1f\x7f]/g, ' ').trim().slice(0, n)
const no = (m, c = 400) => { throw new Bad(m, c) }
const checkedRealmId = value => {
  const realmId = typeof value === 'string' ? value.trim() : ''
  if (!REALM_ID.test(realmId)) no('렐름 ID를 다시 확인해 주세요.')
  return realmId
}
const LEASE = 90000, IDLE = 30 * 60000, HOLD = ['joining', 'materials', 'ready', 'building']
const BOT_REPORT_TTL = 60000
const BOT_WORLD_KINDS = ['friend', 'realm']
const botReportTable = worldKind => worldKind === undefined ? 'bot-connection' : 'bot-connection-' + worldKind
const DRAW_REPORT_TTL = 60000
const FRAMES = 24, FRAME = 400000
const validBuildDuration = ms => Number.isFinite(ms) && ms >= 0

export class App {
  // cfg: {admins, bot, contact, aiCap, timedBilling, workers:{해시:{id,kinds}}, devLogin, google}. pg: 결제사 연결. google: 구글 증명서 확인 함수.
  constructor({ store, pg, cfg = {}, google = null, now = () => Date.now(), log = () => {} }) {
    Object.assign(this, { store, pg, google, now, log, cfg: { admins: [], bot: '빠다봇', contact: '', aiCap: 700, workers: {}, devLogin: false, trialBlocks: 100, trialDay: 20, timedBilling: false, ...cfg }, busy: new Set() })
  }
  // ── 들어오는 요청 ──
  async handle({ method, path, body = {}, session = '', bearer = '' }) {
    try {
      const url = path.split('?')[0]
      for (const [m, re, role, fn] of ROUTES) {
        const hit = m === method && url.match(re); if (!hit) continue
        let who = null
        if (role === 'worker') { who = bearer && this.cfg.workers[await sha(bearer)]; if (!who) no('작업자 인증이 필요합니다.', 401) }
        else { who = session ? await this.who(session) : null; if (role !== 'any' && !who) no('로그인이 필요합니다.', 401); if (role === 'admin' && !who.admin) no('운영자만 할 수 있습니다.', 403) }
        const out = await fn.call(this, { who, id: hit[1] && decodeURIComponent(hit[1]), body: body && typeof body === 'object' ? body : {}, session })
        return { status: 200, body: out?.body ?? out ?? { ok: true }, session: out?.session }
      }
      return { status: 404, body: { error: '없는 주소입니다.' } }
    } catch (e) {
      if (e instanceof Bad) return { status: e.code, body: { error: e.message } }
      this.log('오류', e); return { status: 500, body: { error: '서버에 문제가 생겼습니다. 잠시 뒤 다시 해 주세요.' } }
    }
  }
  // ── 로그인 ──
  async who(session) {
    const s = this.store.get('session', await sha(session)); if (!s || s.until < this.now()) return null
    const u = this.store.get('user', s.user); return u && { ...u, admin: this.cfg.admins.includes(u.email) } // 운영자 여부는 매번 설정에서 다시 봅니다.
  }
  async enter(email, name, googleSub) {
    const legacyId = (await sha('user:' + email)).slice(0, 20)
    const googleKey = googleSub && await sha('google:' + googleSub)
    const t = token(32), sessionKey = await sha(t)
    this.store.tx(() => {
      let id = legacyId
      if (googleKey) {
        const linked = this.store.get('google-user', googleKey)
        const legacy = this.store.get('user', legacyId)
        // Bind the previous email-based account once, keeping its existing ID.
        id = linked?.user ?? (legacy?.email === email && !legacy.googleLinked ? legacyId : googleKey)
        if (!linked) this.store.put('google-user', googleKey, { user: id })
      }
      const user = this.store.get('user', id)
      if (!user || googleKey && (!user.googleLinked || user.email !== email)) {
        this.store.put('user', id, {
          ...(user || { id, name: text(name, 30), at: this.now() }),
          email,
          ...(googleKey && { googleLinked: true })
        })
      }
      this.store.put('session', sessionKey, { user: id, until: this.now() + 14 * 864e5 })
    })
    const u = await this.who(t); return { session: t, body: { user: { email: u.email, name: u.name, admin: u.admin } } }
  }
  // ── 주문 ──
  order(id, who) { const o = this.store.get('order', id || ''); if (!o || !who.admin && o.user !== who.id) no('없는 주문입니다.', 404); return o } // 남의 주문은 있는지조차 알려 주지 않습니다.
  async withdraw(who) {
    // Preserve trial usage from orders created before the history existed.
    const trials = this.store.list('order').filter(o => o.user === who.id && this.usedTrial(o))
    const history = new Map(await Promise.all(trials.map(async o => [o.id, await this.trialKey(o.player)])))
    return this.store.tx(() => {
      const orders = this.store.list('order').filter(o => o.user === who.id)
      if (orders.some(o => o.pay?.status === 'paid' && o.pay.amount > 0 &&
        !['done', 'refunded'].includes(o.state))) no('먼저 주문을 취소해 돈을 돌려받거나, 건축이 끝날 때까지 기다려 주세요', 409)
      if (orders.some(o => ['confirming', 'unknown', 'mismatch'].includes(o.pay?.status) ||
        o.refunds.some(r => r.status === 'asking'))) no('결제 또는 환불 확인이 끝난 뒤 탈퇴해 주세요.', 409)

      const orderIds = new Set(orders.map(o => o.id))
      for (const o of orders) {
        if (history.has(o.id)) this.rememberTrial(history.get(o.id))
        if (o.pay?.amount > 0 && ['paid', 'canceled'].includes(o.pay.status)) {
          const paidAt = o.pay.paidAt ?? o.pay.at
          const canceledAt = o.pay.status === 'canceled' ? o.pay.canceledAt : undefined
          const refunds = o.refunds.filter(r => r.status === 'done').map(({ id, amount, at, doneAt }) => ({ id, amount, at, doneAt }))
          const expiry = new Date(Math.max(paidAt, canceledAt ?? paidAt, o.doneAt ?? paidAt, ...refunds.map(r => r.doneAt ?? r.at)))
          // Five calendar years from the latest recorded financial or supply event.
          const month = expiry.getUTCMonth()
          expiry.setUTCFullYear(expiry.getUTCFullYear() + 5)
          if (expiry.getUTCMonth() !== month) expiry.setUTCDate(0)
          this.store.put('payment-retention', o.id, {
            orderNo: o.no, paymentKey: o.pay.key, amount: o.pay.amount,
            method: o.pay.method, paidAt, canceledAt, suppliedAt: o.doneAt,
            refunds, expiresAt: expiry.getTime()
          })
        }
        for (const kind of ['frames', 'preview', 'plan', 'order']) this.store.del(kind, o.id)
      }
      const jobIds = new Set()
      for (const job of this.store.list('job')) {
        if (!orderIds.has(job.order)) continue
        jobIds.add(job.id)
        this.store.del('job', job.id)
      }
      for (const worker of this.store.list('worker')) {
        if (!jobIds.has(worker.job)) continue
        delete worker.job
        this.store.put('worker', worker.id, worker)
      }
      for (const [key, payment] of this.store.entries('payment')) {
        if (orderIds.has(payment.order)) this.store.del('payment', key)
      }
      for (const kind of ['session', 'google-user', 'design']) {
        for (const [key, record] of this.store.entries(kind)) {
          if (record.user === who.id) this.store.del(kind, key)
        }
      }
      this.store.del('user', who.id)
      return { session: '', body: { ok: true } }
    })
  }
  ownerOrder(id, who) {
    const o = this.order(id, who)
    if (o.user !== who.id) no('주문한 손님만 할 수 있습니다.', 403)
    return o
  }
  save(o, note, by = '시스템') { o.updated = this.now(); if (note) o.events.push({ at: this.now(), by, text: note }); this.store.put('order', o.id, o); return o }
  go(o, to, note, by) { if (!NEXT[o.state]?.includes(to)) no('지금은 할 수 없습니다. 현재 상태: ' + STATE[o.state], 409); if (to !== 'canceled' && o.pay?.status !== 'paid') no('결제가 끝나지 않은 주문입니다.', 409); if (o.state === 'extracting') this.store.del('preview', o.id); o.state = to; if (to === 'problem') o.why = note; return this.save(o, note, by) }
  plan(o) { return this.store.get('plan', o.id) }
  setPlan(o, plan) {
    this.store.put('plan', o.id, plan); o.plan = summary(plan); o.materials = raws(materials(plan)) // 손님에게는 모을 원재료만 알리고, 나머지는 봇이 만듭니다.
    if (o.source.type === 'video') {
      // delivered는 환불 계산에 쓰는 최초 전달 기록입니다. 새 도면의 검수와 동의는 다시 받습니다.
      o.planVersion = (o.planVersion || 0) + 1
      o.planStage = 'review'
      delete o.doneAt; delete o.check; delete o.progress
    }
  }
  async make(who, b) {
    if (b.source?.type !== 'trial') return this.makeOrder(who, b)
    const key = await this.trialKey(text(b.player, 20))
    return this.store.tx(() => this.makeOrder(who, b, key))
  }
  buildQuote(blocks) {
    if (!Number.isSafeInteger(blocks) || blocks <= 0) return { price: PRICE }
    const worker = Object.values(this.cfg.workers).find(worker => worker.kinds.includes('build'))
    if (!worker) return { price: PRICE }

    let recordedBlocks = 0, recordedMs = 0
    for (const record of this.buildSpeedRecords(worker.id)) {
      if (!Number.isSafeInteger(record.blocks) || record.blocks <= 0 ||
          !validBuildDuration(record.elapsedMs) || record.elapsedMs <= 0) continue
      recordedBlocks += record.blocks
      recordedMs += record.elapsedMs
    }
    const duration = blocks * recordedMs / recordedBlocks
    if (!Number.isFinite(duration) || duration <= 0) return { price: PRICE }

    const estimatedBuildMs = Math.ceil(duration)
    const rate = this.cfg.timedBillingRate ?? BUILD_INTERVAL_PRICE
    const minimum = this.cfg.timedBillingMinimum ?? MINIMUM_TIMED_PRICE
    const price = Math.max(minimum, Math.ceil(estimatedBuildMs / BUILD_BILLING_INTERVAL_MS) * rate)
    return Number.isSafeInteger(price) ? { estimatedBuildMs, price } : { price: PRICE }
  }
  checkoutQuote({ price, plan }) {
    return this.cfg.timedBilling === true ? this.buildQuote(plan?.cells.length) : { price }
  }
  previewQuote(who, source) {
    if (source.type === 'shop') {
      const h = this.store.get('shop', String(source.id))
      if (!h || h.state !== 'on') no('현재 팔지 않는 집입니다.', 404)
      return this.checkoutQuote({ price: h.price, plan: this.store.get('shop-plan', h.id) })
    }
    if (source.type === 'design') {
      const d = this.store.get('design', String(source.id))
      if (!d || d.user !== who?.id) no('없는 설계입니다.', 404)
      return this.checkoutQuote({ price: PRICE, plan: check(d.plan) })
    }
    if (source.type === 'video') return this.checkoutQuote({ price: PRICE })
    no('어떤 집을 지을지 골라 주세요.')
  }
  makeOrder(who, b, trialKey) {
    if (trialKey && !this.store.get('user', who.id)) no('로그인이 필요합니다.', 401)
    const mine = this.store.list('order').filter(o => o.user === who.id && o.state === 'awaiting_payment'); if (mine.length >= 5) no('결제하지 않은 주문이 5건 있습니다. 먼저 정리해 주세요.')
    const a = b.agree || {}; if (a.terms !== true || a.privacy !== true || a.age14 !== true || a.adult !== true && b.source?.type !== 'trial' || a.start !== true) no('확인할 항목에 모두 체크해 주세요.')
    const w = b.world || {}; if (!['survival', 'creative'].includes(w.mode)) no('야생인지 크리에이티브인지 골라 주세요.'); if (!['friend', 'realm'].includes(w.kind)) no('어디에 지을지 골라 주세요.')
    const place = b.place?.how === 'coords' ? { how: 'coords' } : { how: 'here' }
    if (place.how === 'coords') for (const [k, lo, hi] of [['x', -3e7, 3e7], ['y', -60, 300], ['z', -3e7, 3e7]]) { const v = b.place[k]; if (!Number.isInteger(v) || v < lo || v > hi) no('좌표를 다시 확인해 주세요.'); place[k] = v }
    const player = text(b.player, 20); if (!/^[\p{L}\p{N}][\p{L}\p{N} _#-]{1,19}$/u.test(player)) no('게임 이름(게이머태그)을 적어 주세요.')
    const o = { id: token(8), no: 'PPADA-' + new Date(this.now()).toISOString().slice(2, 10).replaceAll('-', '') + '-' + token(5).toUpperCase(), user: who.id, email: who.email, player, world: { mode: w.mode, kind: w.kind }, place, state: 'awaiting_payment', price: PRICE, at: this.now(), events: [], agree: { ...a, terms: TERMS, at: this.now() }, got: {}, pay: null, refunds: [], fixes: 0, ai: { cap: this.cfg.aiCap, used: 0, calls: [] } }
    if (w.kind === 'realm' && w.realmId !== undefined) {
      o.world.realmId = checkedRealmId(w.realmId)
    }
    let plan = null, frames = null; const s = b.source || {}
    if (s.type === 'shop') { const h = this.store.get('shop', String(s.id)); if (!h || h.state !== 'on') no('지금 팔지 않는 집입니다.', 404); plan = this.store.get('shop-plan', h.id); o.source = { type: 'shop', id: h.id, title: h.title }; o.price = h.price }
    else if (s.type === 'design') { const d = this.store.get('design', String(s.id)); if (!d || d.user !== who.id) no('없는 설계입니다.', 404); plan = check(d.plan); const f = floating(plan); if (f) no('공중에 떠 있는 블록이 ' + f + '개 있습니다. 땅이나 다른 블록에 이어 주세요.'); o.source = { type: 'design', id: d.id, title: plan.title } }
    else if (s.type === 'video') {
      frames = Array.isArray(s.frames) ? s.frames.slice(0, FRAMES + 1) : []; if (frames.length < 3) no('장면이 3장 이상 필요합니다.'); if (frames.length > FRAMES) no('장면은 ' + FRAMES + '장까지 됩니다.')
      for (const f of frames) if (typeof f?.data !== 'string' || f.data.length > FRAME || !/^\/9j\/[A-Za-z0-9+/]+=*$/.test(f.data) || !Number.isFinite(f.at) || !Number.isInteger(f.w) || !Number.isInteger(f.h) || f.w < 64 || f.h < 64 || f.w > 1600 || f.h > 1600) no('장면 사진을 읽을 수 없습니다.')
      if (s.meta || this.cfg.requirePreflight) {
        const m = s.meta || {}
        if (!text(m.name,160) || !Number.isFinite(m.duration) || m.duration < 5 || m.duration > 10800 || frames.length !== 12 ||
          frames.some((f,i) => Math.abs(f.at - m.duration*(i+.5)/12) > .25) ||
          !topic(text(m.name,160), text(m.description,800)) || !(Number.isInteger(m.usable) && m.usable >= 4 && m.usable <= 12 && Number.isInteger(m.changes) && m.changes >= 2 && m.changes <= 11)) no('영상 사전 검사를 다시 진행해 주세요.')
      }
      o.source = { type: 'video', title: text(s.title, 40) || '영상 속 집', hint: text(s.hint, 300), frames: frames.length, ...(s.meta && { duration: s.meta.duration, videoTitle: text(s.meta.name,160) }) }
    } else if (s.type === 'trial') {
      const h = this.store.get('shop', String(s.id)); if (!h || !this.canTry(h)) no('체험할 수 없는 집입니다.', 404)
      const all = this.store.list('order').filter(o => o.source.type === 'trial'), used = all.filter(o => o.state !== 'canceled')
      if (this.store.get('trial-history', trialKey) ||
        used.some(o => o.user === who.id || normalizePlayer(o.player) === normalizePlayer(player))) no('무료 체험은 한 사람에 한 번입니다.', 409)
      if (all.filter(o => this.now() - o.at < 864e5).length >= this.cfg.trialDay) no('오늘 체험 자리가 다 찼습니다. 내일 다시 와 주세요.', 409)
      plan = extend(this.store.get('shop-plan', h.id), s.extra || [], this.cfg.trialBlocks)
      const build = this.buildStatus(w.kind)
      if (!build.ready) no(build.message, 503)
      o.source = { type: 'trial', id: h.id, title: h.title, extra: (s.extra || []).length }; o.price = 0
    } else no('어떤 집을 지을지 골라 주세요.')
    if (s.type !== 'trial') {
      const quote = this.checkoutQuote({ price: o.price, plan })
      if (b.expectedPrice !== undefined && b.expectedPrice !== quote.price) return { quote }
      Object.assign(o, quote)
    }
    if (plan) { forBot(plan); this.setPlan(o, plan) }
    if (s.type === 'trial') { o.state = 'invite'; o.pay = { status: 'paid', amount: 0, free: true, at: this.now(), test: this.pg.test }; return this.store.tx(() => this.show(this.save(o, '무료 체험을 신청했습니다.' + (o.source.extra ? ' 블록 ' + o.source.extra + '개를 더했습니다.' : ''), '손님'), who)) }
    return this.store.tx(() => { if (frames) this.store.put('frames', o.id, frames.map(f => ({ data: f.data, at: f.at, w: f.w, h: f.h }))); return this.show(this.save(o, '주문을 만들었습니다.', '손님'), who) })
  }
  // ── 무료 체험: 가입한 손님이 직접 설계한 집 한 채를 골라 블록을 조금 더하고, 봇이 짓는 것을 한 번 봅니다 ──
  canTry(h) { return h.state === 'on' && h.from === 'own' }
  async trialKey(player) {
    const secret = this.store.tx(() => {
      const saved = this.store.get('app-secret', 'trial-history')
      if (saved) return saved
      return this.store.put('app-secret', 'trial-history', token(32))
    })
    const encoder = new TextEncoder()
    const key = await crypto.subtle.importKey('raw', encoder.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign'])
    return hex(new Uint8Array(await crypto.subtle.sign('HMAC', key, encoder.encode(normalizePlayer(player)))))
  }
  usedTrial(o) { return o.source.type === 'trial' && (o.startAt != null || o.state === 'done') }
  rememberTrial(key) { this.store.put('trial-history', key, true) }
  trialOf(who) { return this.store.list('order').find(o => o.user === who.id && o.source.type === 'trial' && o.state !== 'canceled')?.id || '' }
  canDrop(o) { return o.source.type === 'trial' && !this.usedTrial(o) && ['invite', 'queued', 'joining', 'materials', 'ready'].includes(o.state) }
  async startBuild(who, id) {
    const order = this.ownerOrder(id, who)
    const key = order.source.type === 'trial' ? await this.trialKey(order.player) : null
    return this.store.tx(() => {
      const o = key ? this.ownerOrder(id, who) : order
      if (o.state !== 'ready') no(o.state === 'materials' ? '아직 재료가 모자랍니다.' : '지금은 시작할 수 없습니다.', 409)
      o.progress = { done: 0, all: o.plan.blocks }; o.startAt ??= this.now()
      this.go(o, 'building', '짓기 시작했습니다.', '손님')
      if (key) this.rememberTrial(key)
      return this.show(o, who)
    })
  }
  parts(o) { return o.source.type === 'video' ? { draw: Math.round(o.price * DRAW / PRICE), build: o.price - Math.round(o.price * DRAW / PRICE) } : { draw: 0, build: o.price } }
  paidLeft(o) { return (o.pay?.status === 'paid' ? o.pay.amount : 0) - o.refunds.filter(r => r.status !== 'failed').reduce((s, r) => s + r.amount, 0) }
  // 손님이 스스로 그만둘 때 돌려줄 돈. 우리 잘못이면 운영자가 전액 환불합니다.
  refundable(o) {
    const left = this.paidLeft(o); if (left <= 0 || o.startAt != null) return 0
    if (['extracting', 'review'].includes(o.state) && !o.delivered) return left
    if (['confirm', 'review', 'invite', 'queued', 'joining', 'materials', 'ready'].includes(o.state)) return Math.min(left, o.delivered ? this.parts(o).build : left)
    return 0
  }
  entryBlocked(o) {
    if (o.pay?.status !== 'paid' || !['invite', 'queued', 'joining', 'materials', 'ready'].includes(o.state)) return
    const job = o.job && this.store.get('job', o.job)
    const assigned = job?.kind === 'build' && job.state === 'leased' ? job.worker : undefined
    if (this.freshBotReports(o.world.kind, this.now(), assigned).next().done) return 'build-bot-offline'
  }
  canEditRealmId(o, who) {
    return o.user === who.id && o.world.kind === 'realm' && o.pay?.status === 'paid' &&
      o.state === 'invite' && o.startAt == null &&
      !this.store.list('job').some(j =>
        j.order === o.id && j.kind === 'build' && ['queued', 'leased'].includes(j.state))
  }
  show(o, who) {
    const { ai, user, email, pay, remaining, ...v } = o, line = this.line(o)
    if (o.world.mode === 'survival' && (who.admin || o.source.type !== 'video' || o.delivered && o.planStage !== 'review')) {
      const plan = this.plan(o)
      if (plan) {
        const { extra, smeltingMinutes } = survivalPreparationDetails(plan, o.world.mode)
        v.extra = extra
        if (smeltingMinutes !== undefined) v.smeltingMinutes = smeltingMinutes
      }
    }
    if (o.state === 'awaiting_payment' && this.cfg.timedBilling === true) v.timedBilling = true
    v.label = STATE[o.state]; v.left = this.leftTime(o); v.refundable = this.refundable(o); v.canDrop = this.canDrop(o); v.parts = this.parts(o); v.paid = pay?.status === 'paid' ? pay.amount : 0; v.payStatus = pay?.status || ''; v.test = pay ? !!pay.test : undefined; v.line = line
    if (v.paid > 0) {
      const refunded = o.refunds.filter(r => r.status === 'done').reduce((sum, r) => sum + r.amount, 0)
      if (refunded > 0 && refunded < v.paid) v.partialRefund = { refunded, netPaid: v.paid - refunded }
    }
    if (o.state === 'awaiting_payment' && pay?.status === 'mismatch') v.label = '자동 취소 확인 중'
    if (remaining && ['materials', 'ready', 'building', 'done'].includes(o.state)) {
      v.materials = remaining.raw
      v.short = remaining.short
    } else v.short = o.world.mode === 'survival' && o.materials ? o.materials.filter(m => (o.got[m.id] || 0) < m.need).map(m => ({ ...m, lack: m.need - (o.got[m.id] || 0) })) : []
    if (who.admin) Object.assign(v, { ai, email }); return v
  }
  leftTime(o) { // 남은 시간(초). 지금까지 실제로 걸린 시간으로만 셈하고, 5%를 넘기 전에는 말하지 않습니다.
    const p = o.progress; if (o.state !== 'building' || !o.startAt || !p || p.again || p.done < p.all * .05) return null
    return Math.round((o.updated - o.startAt) / 1000 / p.done * (p.all - p.done))
  }
  line(o) { // 앞에 기다리는 건축이 몇 건인지
    const j = o.job && this.store.get('job', o.job); if (!j || j.kind !== 'build' || j.state !== 'queued') return 0
    return this.store.list('job').filter(k => k.kind === 'build' && (k.state === 'leased' || k.state === 'queued' && this.before(k, j) < 0)).length
  }
  before(a, b) { return !!a.trial - !!b.trial || a.at - b.at } // 돈을 낸 주문을 먼저 짓고, 체험은 그다음입니다.
  // ── 결제 ──
  startPay(who, id, expectedPrice) {
    const o = this.order(id, who); if (o.state !== 'awaiting_payment') no('이미 결제했거나 끝난 주문입니다.', 409)
    if (o.pay) no('결제사에 확인 중입니다. 다시 결제하지 마세요.', 409)
    if (o.source.type === 'video') {
      const status = this.drawStatus()
      if (!status.ready) no(status.message, 503)
    }
    const build = this.buildStatus(o.world.kind)
    if (!build.ready) no(build.message, 503)
    if (expectedPrice !== undefined && expectedPrice !== o.price) {
      return { quote: { price: o.price, estimatedBuildMs: o.estimatedBuildMs } }
    }
    if (o.source.type === 'shop' && this.store.get('shop', o.source.id)?.state !== 'on') no('지금 팔지 않는 집입니다.', 409)
    return { payNo: o.no, amount: o.price, name: ('빠다 건축소 · ' + o.source.title).slice(0, 100), provider: this.pg.name, test: this.pg.test, clientKey: this.pg.clientKey || '', customer: 'c_' + who.id.slice(0, 48) }
  }
  async confirmPay(who, { paymentKey, orderId, amount }, recheck = false) {
    const o = this.store.list('order').find(v => v.no === orderId); if (!o || o.user !== who.id) no('없는 주문입니다.', 404)
    if (typeof paymentKey !== 'string' || !/^[A-Za-z0-9_-]{6,200}$/.test(paymentKey)) no('결제 정보가 올바르지 않습니다.')
    if (o.pay?.status === 'paid') { if (o.pay.key === paymentKey && amount === o.price) return this.show(o, who); no('이미 결제된 주문입니다. 돈이 두 번 나가지 않습니다.', 409) }
    if (o.state !== 'awaiting_payment') no('결제할 수 없는 주문입니다.', 409)
    if (amount !== o.price) { this.save(o, '결제 금액이 맞지 않아 승인하지 않았습니다. 보낸 값 ' + text(amount, 12)); no('결제 금액이 주문 금액과 다릅니다. 승인하지 않았습니다.', 400) }
    if (o.pay?.key === paymentKey && (o.pay.status === 'unknown' || recheck && o.pay.status === 'confirming')) {
      const recovered = await this.lookupConfirmed(o, paymentKey)
      if (recovered?.pay?.status === 'paid') return this.show(recovered, who)
      no('결제 상태를 확인 중입니다. 잠시 후 다시 확인해 주세요.', 202)
    }
    if (o.pay) no('결제사에 확인 중입니다. 다시 결제하지 마세요.', 409)
    if (recheck) {
      const recovered = await this.lookupConfirmed(o, paymentKey, true)
      if (recovered?.pay?.status === 'paid') return this.show(recovered, who)
    }
    if (!this.reservePayment(o.id, paymentKey)) {
      const current = this.store.get('order', o.id)
      if (current?.pay?.key === paymentKey) {
        if (current.pay.status === 'paid') return this.show(current, who)
        if (['confirming', 'unknown'].includes(current.pay.status)) {
          no('결제 상태를 확인 중입니다. 잠시 후 다시 확인해 주세요.', 202)
        }
      }
      no('이미 쓴 결제 정보입니다.', 409)
    }
    let r; try { r = await this.pg.confirm({ paymentKey, orderId: o.no, amount: o.price, idem: 'confirm-' + o.no + '-' + (await sha(paymentKey)).slice(0, 16) }) } catch (e) { r = { unknown: true, message: e.message } }
    if (r.unknown || r.code === 'ALREADY_PROCESSED_PAYMENT') {
      const recovered = await this.lookupConfirmed(o, paymentKey)
      if (recovered?.pay?.status === 'paid') return this.show(recovered, who)
      r = { unknown: true }
    }
    return this.show(await this.settle(o.id, r, paymentKey), who)
  }
  reservePayment(id, paymentKey) {
    return this.store.tx(() => {
      const current = this.store.get('order', id)
      if (current?.state !== 'awaiting_payment' || current.pay) return false
      const at = this.now()
      if (!this.store.add('payment', paymentKey, { order: id, at })) return false
      current.pay = { status: 'confirming', key: paymentKey, at, test: this.pg.test }
      this.save(current)
      return true
    })
  }
  async lookupConfirmed(o, paymentKey, reserveIfMissing = false) {
    let result
    try { result = await this.pg.lookup(o.no) } catch {}
    const current = this.store.get('order', o.id)
    if (result?.status === 'DONE' && !result.unknown && !result.error &&
        result.orderId === o.no && result.totalAmount === o.price && result.paymentKey === paymentKey) {
      if (current?.pay?.key === paymentKey ||
          (reserveIfMissing && this.reservePayment(o.id, paymentKey))) {
        return this.settle(o.id, result, paymentKey)
      }
    }
    if (current?.pay?.key === paymentKey && current.pay.status === 'paid') return current
  }
  async paymentWebhook(body) {
    const orderId = body.data?.orderId ?? body.orderId
    if (typeof orderId !== 'string' || !orderId) return
    const eligible = o => o?.state === 'awaiting_payment' &&
      (!o.pay || ['confirming', 'unknown'].includes(o.pay.status))
    const order = this.store.list('order').find(o => o.no === orderId)
    if (!eligible(order)) return

    let result
    try { result = await this.pg.lookup(orderId) } catch { result = null }
    if (!result || result.unknown) no('결제사 조회에 실패했습니다. 다시 시도해 주세요.', 503)
    if (result.error || result.status !== 'DONE' || result.orderId !== orderId ||
        typeof result.paymentKey !== 'string' || !/^[A-Za-z0-9_-]{6,200}$/.test(result.paymentKey)) return

    this.store.tx(() => {
      const current = this.store.get('order', order.id)
      if (!eligible(current) || result.totalAmount !== current.price) return
      if (current.pay) {
        if (current.pay.key !== result.paymentKey) return
      } else {
        const at = this.now()
        if (!this.store.add('payment', result.paymentKey, { order: current.id, at })) return
        current.pay = { key: result.paymentKey, at, test: this.pg.test }
      }
      this.recordPaid(current, result)
    })
  }
  recordPaid(o, r) {
    Object.assign(o.pay, { status: 'paid', amount: r.totalAmount, method: text(r.method, 20), paidAt: this.now() })
    if (o.source.type === 'video') { this.job(o, 'draw'); return this.go(o, 'extracting', '결제가 끝났습니다. 도면을 뽑기 시작합니다.') }
    return this.go(o, 'invite', '결제가 끝났습니다.')
  }
  // 결제사가 준 답을 주문과 맞춰 봅니다. 하나라도 다르면 지어 주지 않습니다.
  async settle(id, r, paymentKey) {
    const pending = o => o?.pay?.key === paymentKey && ['confirming', 'unknown'].includes(o.pay?.status)
    const o = this.store.get('order', id); if (!pending(o)) return o
    if (r.unknown) { o.pay.status = 'unknown'; this.save(o, '결제사 답이 늦어 다시 확인하고 있습니다.'); no('결제를 확인하는 중입니다. 돈이 나갔다면 자동으로 이어집니다.', 202) }
    if (r.error) { this.store.del('payment', o.pay.key); o.pay = null; this.save(o, '결제가 승인되지 않았습니다. ' + text(r.error, 80)); no('결제가 승인되지 않았습니다. ' + text(r.error, 80), 402) }
    if (r.status !== 'DONE' || r.orderId !== o.no || r.paymentKey !== o.pay.key || r.totalAmount !== o.price) {
      if (Number.isFinite(r.totalAmount) && r.totalAmount > 0) o.pay.amount = r.totalAmount
      if (r.method) o.pay.method = text(r.method, 20)
      if (r.status === 'DONE') o.pay.paidAt = this.now()
      o.pay.status = 'mismatch'; this.save(o, '승인된 내용이 주문과 달라 자동 취소를 확인 중입니다.')
      if (await this.cancelMismatch(id)) no('승인된 내용이 주문과 달라 취소했습니다.', 409)
      no('자동 취소를 확인 중입니다. 다시 결제하지 마세요.', 202)
    }
    if (o.state !== 'awaiting_payment') { Object.assign(o.pay, { status: 'paid', amount: r.totalAmount, paidAt: this.now() }); this.save(o, '취소한 주문에 결제가 들어와 돌려줍니다.'); await this.refund(o.id, r.totalAmount, '취소한 주문', '시스템'); return this.store.get('order', id) }
    return this.store.tx(() => {
      const current = this.store.get('order', id)
      if (!pending(current) || current.state !== 'awaiting_payment' || current.price !== r.totalAmount) return current
      return this.recordPaid(current, r)
    })
  }
  // 답만 사라졌을 수 있으므로 재시도 전에는 먼저 조회합니다. 같은 주문의 전액 취소만 인정합니다.
  async cancelMismatch(id, retryAge = null) {
    // 다른 주문을 기다리는 동안 별도의 재조회가 이미 이 주문을 마쳤을 수 있습니다.
    const o = this.store.get('order', id)
    if (o.state !== 'awaiting_payment' || o.pay?.status !== 'mismatch') return false
    if (retryAge !== null && this.now() - (o.pay.cancelAt ?? o.pay.at) < retryAge) return false
    const idem = 'mismatch-' + o.no, paymentKey = o.pay.key
    if (this.busy.has(idem)) return false
    this.busy.add(idem)
    const canceled = r => r?.status === 'CANCELED' && !r.error && !r.unknown &&
      r.paymentKey === paymentKey && r.orderId === o.no && r.balanceAmount === 0
    try {
      o.pay.cancelAt = this.now(); this.save(o)
      let reply
      if (retryAge !== null) {
        try { reply = await this.pg.lookup(o.no) } catch { /* 같은 번호로 취소를 다시 요청합니다. */ }
      }
      if (!canceled(reply)) {
        try { reply = await this.pg.cancel({ paymentKey, amount: null, reason: '주문 금액 불일치', idem }) }
        catch { return false }
      }
      if (!canceled(reply)) return false
      const current = this.store.get('order', o.id)
      if (current.state !== 'awaiting_payment' || current.pay?.status !== 'mismatch' || current.pay.key !== paymentKey) return false
      if (Number.isFinite(reply.totalAmount) && reply.totalAmount > 0) current.pay.amount = reply.totalAmount
      if (reply.method) current.pay.method = text(reply.method, 20)
      const cancellationTime = reply.canceledAt ?? reply.cancels?.at(-1)?.canceledAt
      const canceledAt = typeof cancellationTime === 'number' ? cancellationTime : Date.parse(cancellationTime)
      current.pay.canceledAt = Number.isFinite(canceledAt) ? canceledAt : this.now()
      current.pay.status = 'canceled'
      this.go(current, 'canceled', '결제사에서 전액 취소를 확인했습니다.')
      return true
    } finally { this.busy.delete(idem) }
  }
  // 돌려줄 돈은 낸 돈을 넘을 수 없고, 같은 환불은 결제사에 한 번만 들어갑니다.
  async refund(id, amount, reason, by, { keepBuild = false } = {}) {
    let o = this.store.get('order', id); const left = this.paidLeft(o)
    if (!Number.isInteger(amount) || amount <= 0 || amount > left) no('돌려줄 수 있는 돈은 ' + Math.max(0, left).toLocaleString('ko-KR') + '원까지입니다.')
    const r = { id: token(8), amount, reason: text(reason, 100) || '사유 없음', by, at: this.now(), status: 'asking', full: amount === left && !o.refunds.some(v => v.status === 'done') }
    const continueBuild = keepBuild && amount < left && o.plan &&
      ['invite', 'queued', ...HOLD].includes(o.state)
    const note = amount.toLocaleString('ko-KR') + '원 환불을 요청했습니다. ' + r.reason
    this.store.tx(() => {
      o.refunds.push(r)
      if (!continueBuild) {
        this.dropJob(o)
        if (NEXT[o.state]?.includes('refunding') && (o.state !== 'done' || amount === left)) {
          return this.go(o, 'refunding', note, by)
        }
      }
      return this.save(o, note, by)
    })
    return this.pushRefund(id, r.id)
  }
  async pushRefund(id, rid) {
    let o = this.store.get('order', id); const r = o.refunds.find(v => v.id === rid)
    if (this.busy.has(rid)) return o; this.busy.add(rid)
    let a; try { a = await this.pg.cancel({ paymentKey: o.pay.key, amount: r.full ? null : r.amount, reason: r.reason, idem: 'refund-' + rid }) } catch (e) { a = { unknown: true } } finally { this.busy.delete(rid) }
    o = this.store.get('order', id); const v = o.refunds.find(x => x.id === rid); if (v.status === 'done') return o
    if (a.unknown) return this.save(o, '결제사 답이 늦어 환불을 다시 확인하고 있습니다.')
    if (a.error) { v.status = 'failed'; this.log('환불 실패', a.error); return o.state === 'refunding' ? this.go(o, 'problem', '환불이 안 됐습니다. 운영자가 확인합니다. ' + text(a.error, 60)) : this.save(o, '환불이 안 됐습니다. ' + text(a.error, 60)) }
    v.status = 'done'
    v.doneAt = this.now()
    const note = v.amount.toLocaleString('ko-KR') + '원을 돌려드렸습니다.'; this.store.del('frames', o.id)
    return o.state === 'refunding' ? this.go(o, 'refunded', note) : this.save(o, note)
  }
  async cancel(who, id) {
    const o = this.order(id, who); if (o.state === 'awaiting_payment') { if (o.pay) no('결제를 확인하는 중이라 지금은 취소할 수 없습니다.', 409); this.store.del('frames', o.id); return this.show(this.go(o, 'canceled', '주문을 취소했습니다.', '손님'), who) }
    if (this.canDrop(o)) return this.store.tx(() => { this.dropJob(o); o.state = 'canceled'; return this.show(this.save(o, '체험을 그만뒀습니다. 짓기 전이라 다시 신청할 수 있습니다.', '손님'), who) })
    const back = this.refundable(o); if (!back) no(o.state === 'building' ? '짓기 시작한 뒤에는 스스로 취소할 수 없습니다. 문제가 있으면 "문제 알리기"를 눌러 주세요.' : '지금은 취소할 수 없습니다.', 409)
    return this.show(await this.refund(id, back, '손님 취소', '손님'), who)
  }
  // ── 작업 대기줄. 서버는 PC에 먼저 연결하지 않고, PC의 작업자가 와서 일을 가져갑니다 ──
  job(o, kind, extra = {}) { const j = { id: token(8), kind, order: o?.id || '', state: 'queued', at: this.now(), tries: 0, stop: false, ...extra }; this.store.put('job', j.id, j); if (o) o.job = j.id; return j }
  dropJob(o) { const j = o.job && this.store.get('job', o.job); if (j && j.state === 'queued') { j.state = 'canceled'; this.store.put('job', j.id, j) } else if (j?.state === 'leased') { j.stop = true; this.store.put('job', j.id, j) } }
  releaseJob(j, t = this.now(), { workerStopped = false } = {}) {
    const o = j.order && this.store.get('order', j.order)
    if (j.stop || o && ['refunding', 'refunded', 'canceled'].includes(o.state)) {
      j.state = 'canceled'
      delete j.assignment
      delete j.worker
      delete j.until
      delete j.idle
      this.store.put('job', j.id, j)
      return
    }
    const paidBuild = j.kind === 'build' && !j.trial && o?.pay?.status === 'paid'
    const retryingPaidBuild = paidBuild && HOLD.includes(o.state)
    if (retryingPaidBuild) {
      const advanced = (o.buildMatched ?? 0) > (j.buildMatchedAtClaim ?? 0)
      o.buildInterruptions = advanced ? 0 : (o.buildInterruptions ?? 0) + 1
    }
    const exhausted = paidBuild ? retryingPaidBuild && o.buildInterruptions >= 3 : j.tries >= 3
    // World-scoped bots report availability independently of their job lease.
    const needsInvitation = retryingPaidBuild && o.job === j.id && j.worldScoped &&
      (workerStopped || this.freshBotReports(o.world.kind, t, j.worker).next().done)
    this.store.tx(() => {
      delete j.assignment
      delete j.worker
      delete j.until
      delete j.idle
      if (exhausted) {
        j.state = 'failed'
        this.store.put('job', j.id, j)
        if (o && NEXT[o.state].includes('problem')) this.go(o, 'problem', paidBuild
          ? '새로 지은 칸 없이 봇 연결이 세 번 끊겨 운영자가 확인합니다.'
          : '작업자가 세 번 끊겨 운영자가 확인합니다.')
      } else if (needsInvitation) {
        j.state = 'canceled'
        this.store.put('job', j.id, j)
        delete o.job
        this.go(o, 'invite', '시공 봇의 연결이 끊겼습니다. 봇이 돌아오면 같은 주문에서 다시 초대해 주세요.')
      } else {
        j.state = 'queued'
        this.store.put('job', j.id, j)
        if (o && HOLD.includes(o.state)) this.go(o, 'queued', '봇 연결이 끊겨 다시 줄을 섰습니다. 지은 곳은 그대로 이어서 합니다.')
      }
    })
  }
  sweep() {
    const t = this.now()
    for (const [id, record] of this.store.entries('payment-retention')) {
      if (Number.isFinite(record.expiresAt) && record.expiresAt <= t) this.store.del('payment-retention', id)
    }
    for (const j of this.store.list('job')) if (j.state === 'leased' && j.until <= t) {
      this.releaseJob(j, t)
    }
    const live = new Set(this.store.list('order').filter(o => ['extracting', 'review', 'confirm', 'problem', 'awaiting_payment'].includes(o.state)).map(o => o.id))
    for (const o of this.store.list('order')) { if (o.state === 'awaiting_payment' && !o.pay && t - o.at > 864e5) { this.store.del('frames', o.id); this.go(o, 'canceled', '하루 동안 결제하지 않아 취소했습니다.') } if (!live.has(o.id) && this.store.get('frames', o.id)) this.store.del('frames', o.id) }
  }
  // 답을 못 들은 결제와 환불을 결제사에 다시 물어봅니다. 서버가 꺼졌다 켜져도 돈이 어긋나지 않게 합니다.
  async reconcile(age = 20000) {
    for (const o of this.store.list('order')) {
      if (o.pay?.status === 'mismatch' && o.state === 'awaiting_payment') await this.cancelMismatch(o.id, age)
      if (o.pay && ['confirming', 'unknown'].includes(o.pay.status) && this.now() - o.pay.at > age) { let r; try { r = await this.pg.lookup(o.no) } catch { continue } if (r.unknown) continue; await this.settle(o.id, r.status === 'DONE' ? r : { error: '승인되지 않은 결제입니다.' }, o.pay.key).catch(e => { if (!(e instanceof Bad)) throw e }) }
      for (const r of o.refunds) if (r.status === 'asking' && this.now() - r.at > age) await this.pushRefund(o.id, r.id)
    }
  }
  dailyMoney(orders) {
    const day = 864e5, koreaOffset = 9 * 60 * 60 * 1000
    const start = Math.floor((this.now() + koreaOffset) / day) * day - koreaOffset
    const today = at => Number.isFinite(at) && at >= start && at < start + day
    const payments = new Set(), refunds = new Set(), cancellations = new Set()
    let paid = 0, back = 0
    const count = ({ orderNo, paymentKey, amount, paidAt, canceledAt, refunds: completed }) => {
      const key = paymentKey || orderNo
      if (Number.isFinite(amount) && amount > 0) {
        if (today(paidAt) && !payments.has(key)) {
          payments.add(key)
          paid += amount
        }
        if (today(canceledAt) && !cancellations.has(key)) {
          cancellations.add(key)
          back += amount
        }
      }
      for (const refund of completed) {
        if (!today(refund.doneAt ?? refund.at) || !Number.isFinite(refund.amount) || refunds.has(refund.id)) continue
        refunds.add(refund.id)
        back += refund.amount
      }
    }
    for (const o of orders) {
      const pay = o.pay
      const approved = pay && ['paid', 'canceled'].includes(pay.status)
      count({ orderNo: o.no, paymentKey: pay?.key, amount: pay?.amount,
        paidAt: approved ? pay.paidAt ?? pay.at : undefined,
        canceledAt: pay?.status === 'canceled' ? pay.canceledAt : undefined,
        refunds: o.refunds.filter(r => r.status === 'done') })
    }
    for (const record of this.store.list('payment-retention')) count(record)
    return { paid, back }
  }
  *freshBotReports(worldKind, now, workerId, includeStopped = false) {
    for (const worker of Object.values(this.cfg.workers)) {
      if (!worker.kinds.includes('build') || (workerId !== undefined && worker.id !== workerId)) continue
      const report = this.store.get(botReportTable(worldKind), worker.id)
      if (!Number.isFinite(report?.at) || report.at > now || now - report.at >= BOT_REPORT_TTL) continue
      if (!includeStopped && report.status === 'stopped') continue
      yield report
    }
  }
  buildAvailable(worldKind) {
    if (!BOT_WORLD_KINDS.includes(worldKind)) return false
    return !this.freshBotReports(worldKind, this.now()).next().done
  }
  buildStatus(worldKind) {
    if (this.buildAvailable(worldKind)) return { ready: true }
    const worldName = worldKind === 'realm' ? '렐름' : '친구 월드'
    return { ready: false, message: worldName + ' 시공이 현재 어렵습니다. 잠시 후 다시 시도해 주세요.' }
  }
  botStatus(worldKind, now = this.now()) {
    let connected = false
    let stopped = false
    let latest
    for (const report of this.freshBotReports(worldKind, now, undefined, true)) {
      if (report.status === 'stopped') {
        stopped = true
        continue
      }
      connected ||= report.connected === true
      if ((worldKind !== undefined || report.status === 'idle' || report.status === 'building') &&
          (!latest || report.at > latest.at)) latest = report
    }
    const status = latest?.status ?? (stopped ? 'stopped' : 'off')
    return { connected: worldKind === undefined ? connected : Boolean(latest?.status && latest.connected), status }
  }
  drawStatus({ details = false } = {}) {
    const now = this.now()
    let reported = false
    for (const worker of Object.values(this.cfg.workers)) {
      if (!worker.kinds.includes('draw')) continue
      const report = this.store.get('draw-readiness', worker.id)
      if (!Number.isFinite(report?.at) || report.at > now || now - report.at >= DRAW_REPORT_TTL) continue
      if (report.ready === true) return { ready: true }
      reported = true
    }
    const status = { ready: false, message: VIDEO_PAUSED_MESSAGE }
    if (details) {
      status.reason = reported
        ? '설계 작업자에 Claude 키가 설정되지 않아 영상 주문을 받을 수 없어요. 잠시 후 다시 시도해 주세요.'
        : '설계 작업자의 상태를 확인할 수 없어요. 잠시 후 다시 시도해 주세요.'
    }
    return status
  }
  reportDrawReadiness(worker, ready) {
    if (!worker.kinds.includes('draw')) no('설계 작업자만 준비 상태를 알릴 수 있습니다.', 403)
    if (typeof ready !== 'boolean') no('설계 준비 상태를 확인해 주세요.')
    this.store.put('draw-readiness', worker.id, { ready, at: this.now() })
    return { ok: true }
  }
  reportBotConnection(worker, connected, status, worldKind) {
    if (!worker.kinds.includes('build')) no('건축 작업자만 봇 연결을 보고할 수 있습니다.', 403)
    if (typeof connected !== 'boolean') no('봇 연결 상태를 확인해 주세요.')
    if (status !== undefined && status !== 'idle' &&
        !(status === 'building' && connected) && !(status === 'stopped' && !connected)) {
      no('봇 상태를 확인해 주세요.')
    }
    if (worldKind !== undefined && !BOT_WORLD_KINDS.includes(worldKind)) no('월드 종류를 확인해 주세요.')
    // Resolve expired leases using the previous heartbeat before recording a returning bot.
    if (worldKind !== undefined) this.sweep()
    this.store.put(botReportTable(worldKind), worker.id, { connected, status, at: this.now() })
    return { ok: true }
  }
  claim(w, kinds, worldKinds) {
    this.sweep(); this.store.put('worker', w.id, { ...(this.store.get('worker', w.id) || {}), id: w.id, kinds: w.kinds, seen: this.now() })
    const want = (Array.isArray(kinds) ? kinds : []).filter(k => w.kinds.includes(k)); const jobs = this.store.list('job')
    if (jobs.some(j => j.state === 'leased' && j.worker === w.id && !(j.stop && j.until < this.now()))) return { job: null } // 봇은 한 번에 한 집만 짓습니다.
    const j = jobs.filter(k => {
      if (k.state !== 'queued' || !want.includes(k.kind)) return false
      if (k.kind !== 'build' || worldKinds === undefined) return true
      return Array.isArray(worldKinds) && worldKinds.includes(this.store.get('order', k.order)?.world?.kind)
    }).sort((a, b) => this.before(a, b))[0]; if (!j) return { job: null }
    // 대기줄과 주문은 고정 번호로 연결하고, 보고 주소에는 이번 배정에만 쓰는 번호를 붙입니다.
    const assignment = j.id + '_' + token()
    const o = j.order && this.store.get('order', j.order)
    Object.assign(j, { assignment, state: 'leased', worker: w.id, until: this.now() + LEASE, tries: j.tries + 1, idle: this.now() })
    if (j.kind === 'draw') {
      this.store.put('job', j.id, j)
      const a = o ? o.ai : j.ai
      return { job: { id: assignment, kind: 'draw', brief: j.brief || '', title: o ? o.source.title : j.title, hint: o ? o.source.hint + (o.fix ? '\n고쳐 달라는 말: ' + o.fix : '') : '', frames: o ? this.store.get('frames', o.id) || [] : [], left: a.cap - a.used } }
    }
    const p = this.plan(o), survival = o.world.mode === 'survival'
    delete o.remaining
    o.got = {}
    this.store.tx(() => {
      j.worldScoped = worldKinds !== undefined
      j.buildMatchedAtClaim = o.buildMatched ?? 0
      if (survival) j.extra = survivalPreparation(p, o.world.mode)
      delete j.buildSpeedBaseline
      delete j.buildWork
      this.store.put('job', j.id, j)
      this.go(o, 'joining', '봇이 월드로 들어가고 있습니다.')
    })
    const job = { id: assignment, kind: 'build', no: o.no, player: o.player, world: o.world, place: o.place, house: forBot(p), need: survival ? o.materials : [], make: survival ? needs(p) : [], got: o.got, costs: survival ? [...cellMaterials(p)] : [] }
    if (survival) job.extra = j.extra
    return { job }
  }
  report(w, id, b) {
    const j = this.store.get('job', id.split('_', 1)[0])
    if (!j) no('내 작업이 아닙니다.', 404)
    if (j.state !== 'leased' || j.assignment !== id) return { do: 'stop' }
    if (j.worker !== w.id) no('내 작업이 아닙니다.', 404)
    if (j.until <= this.now()) { this.sweep(); return { do: 'stop' } }
    if (j.kind === 'build' && b.step === 'shutdown') {
      this.releaseJob(j, this.now(), { workerStopped: true })
      return { do: 'stop' }
    }
    j.until = this.now() + LEASE; this.store.put('worker', w.id, { ...(this.store.get('worker', w.id) || {}), id: w.id, kinds: w.kinds, seen: this.now(), job: j.id })
    const o = j.order && this.store.get('order', j.order), end = s => { j.state = s; this.store.put('job', j.id, j) }
    if (j.stop || o && ['refunding', 'refunded', 'canceled'].includes(o.state)) { end('canceled'); return { do: 'stop' } }
    if (j.kind === 'build' && b.step === 'fail') {
      return this.store.tx(() => this.building(j, o, b, end))
    }
    this.store.put('job', j.id, j)
    return j.kind === 'draw' ? this.drawing(j, o, b, end) : this.building(j, o, b, end)
  }
  // AI 요금은 부르기 전에 가장 비쌀 때 값으로 먼저 잡아 두고, 끝나면 실제 값으로 바꿉니다. 그래서 한도를 넘을 수 없습니다.
  drawing(j, o, b, end) {
    const a = o ? o.ai : j.ai, keep = () => o ? this.save(o) : this.store.put('job', j.id, j)
    if (b.step === 'ai-ask') { const won = Number(b.won); if (!(won > 0) || !/^claude-/.test(b.model)) no('AI 요청이 잘못됐습니다.'); if (a.used + won > a.cap) return { ok: false, left: a.cap - a.used }; const c = { id: token(6), model: text(b.model, 40), won, open: true, at: this.now() }; a.used += won; a.calls.push(c); keep(); return { ok: true, call: c.id } }
    if (b.step === 'preview') {
      if (!o) return { ok: true }
      if (o.state !== 'extracting' || o.pay?.status !== 'paid' || !a.calls.some(c => c.open && c.id === b.call)) no('진행 중인 분석이 아닙니다.', 409)
      const plan = check({ title: o.source.title, cells: b.cells })
      this.store.put('preview', o.id, { job: j.id, version: token(6), cells: plan.cells, commands: Math.max(0, b.commands | 0), attempt: a.calls.length })
      return { ok: true }
    }
    if (b.step === 'ai-used') { const c = a.calls.find(v => v.id === b.call && v.open); if (!c) no('없는 AI 요청입니다.'); const won = Math.max(0, Math.min(c.won, Number(b.won) || 0)); a.used += won - c.won; Object.assign(c, { won, open: false, in: b.in | 0, out: b.out | 0 }); keep(); return { ok: true, left: a.cap - a.used } }
    if (b.step === 'plan') {
      let plan, note = text(b.note, 400); try { plan = check(b.plan); forBot(plan) } catch (e) { if (!(e instanceof Bad)) throw e; plan = null; note = '도면을 쓸 수 없습니다: ' + e.message }
      end(plan ? 'done' : 'failed')
      if (!o) { if (!plan) this.store.put('shop', j.shop, { ...this.store.get('shop', j.shop), state: 'failed', note }); else { this.store.put('shop-plan', j.shop, plan); this.store.put('shop', j.shop, { ...this.store.get('shop', j.shop), ...summary(plan), state: 'wait', note }) } return { do: 'end' } }
      if (!plan) { this.go(o, 'problem', note); return { do: 'end' } }
      this.setPlan(o, plan); o.draft = { sure: Math.max(0, Math.min(100, b.sure | 0)), note, float: floating(plan) }; this.go(o, 'review', 'AI가 초안을 그렸습니다. 사람이 영상과 맞춰 봅니다.'); return { do: 'end' }
    }
    if (b.step === 'fail') { end('failed'); if (o) this.go(o, 'problem', '도면을 뽑지 못했습니다. ' + text(b.why, 120)); else this.store.put('shop', j.shop, { ...this.store.get('shop', j.shop), state: 'failed', note: text(b.why, 120) }); return { do: 'end' } }
    return { do: 'go' }
  }
  buildSpeedRecords(worker) {
    return this.store.list('build-speed').filter(record => record.worker === worker)
  }
  building(j, o, b, end) {
    const survival = o.world.mode === 'survival'
    const enough = () => o.remaining ? o.remaining.short.length === 0 : o.materials.every(m => (o.got[m.id] || 0) >= m.need)
    const validMatched = matched => Number.isInteger(matched) && matched >= 0 && matched <= o.plan.blocks
    const recordMatched = matched => {
      if (!validMatched(matched)) return
      if (matched > (o.buildMatched ?? -1)) o.buildMatched = matched
    }
    if (b.step === 'joined' && o.state === 'joining' && survival &&
        (!b.mode || b.mode === o.world.mode) && (b.remaining != null || j.extra?.length)) {
      const full = materials(this.plan(o))
      const extra = j.extra ?? []
      const reserved = new Map(extra.map(({ id, need }) => [id, need]))
      const limits = new Map(full.map(m => [m.id, m.need]))
      for (const [id, need] of reserved) limits.set(id, (limits.get(id) || 0) + need)
      const counts = b.remaining ?? Object.fromEntries(limits)
      if (typeof counts !== 'object' || Array.isArray(counts) ||
          Object.entries(counts).some(([id, n]) => !Number.isInteger(n) ||
            n < (reserved.get(id) || 0) || !limits.has(id) || n > limits.get(id)) ||
          extra.some(({ id }) => !Object.hasOwn(counts, id))) no('남은 재료 수량이 잘못됐습니다.')
      const make = full.map(m => ({ ...m, need: (counts[m.id] || 0) - (reserved.get(m.id) || 0) }))
        .filter(m => m.need > 0)
      const raw = raws(make)
      const totals = new Map(raw.map(({ id, need }) => [id, need]))
      for (const { id, need } of extra) totals.set(id, (totals.get(id) || 0) + need)
      const total = [...totals].map(([id, need]) => ({ id, name: rawName(id), need }))
      o.remaining = { make, extra, raw, total, short: total.map(m => ({ ...m, lack: m.need })) }
    }
    if (b.step === 'joined') {
      if (b.mode && b.mode !== o.world.mode) {
        end('failed')
        const targetMode = o.world.mode === 'survival' ? '야생' : '크리에이티브'
        const next = NEXT[o.state].includes('invite') ? 'invite' : 'problem'
        this.go(o, next, `월드 모드를 ${targetMode} 모드로 바꾼 뒤 현재 주문에서 봇을 다시 초대해 주세요.`)
        return { do: 'leave' }
      }
      if (o.state === 'joining') this.store.tx(() => {
        // The world scan can recover progress whose report was lost during the previous disconnect.
        const previous = o.buildMatched
        recordMatched(b.matched)
        if (validMatched(b.matched)) j.buildSpeedBaseline = b.matched
        if (previous !== undefined && o.buildMatched > previous) o.buildInterruptions = 0
        j.buildMatchedAtClaim = o.buildMatched ?? 0
        j.idle = this.now()
        this.store.put('job', j.id, j)
        if (survival && !enough()) this.go(o, 'materials', '봇이 들어왔습니다. 재료를 건네주세요.')
        else this.go(o, 'ready', '봇이 들어왔습니다. 자리를 확인하고 시작을 눌러 주세요.')
      })
    }
    else if (b.step === 'got' && survival && ['materials', 'ready'].includes(o.state)) { // 봇이 가방에 실제로 들고 있는 수
      // 원목 대신 판자나 계단을 줘도 됩니다. 가진 것으로 만들고도 모자라는 원재료를 빼서 셉니다. 원재료를 더 많이 줬으면 준 만큼 그대로 보입니다.
      const bag = {}, got = {}; for (const [k, n] of Object.entries(b.items && typeof b.items === 'object' ? b.items : {}).slice(0, 400)) if (/^[a-z][a-z0-9_]{0,59}$/.test(k) && Number.isInteger(n) && n > 0) bag[k] = Math.min(n, 100000)
      const { available, missing: preparation } = reservePreparation(bag, o.remaining?.extra ?? [])
      const missing = raws(o.remaining?.make ?? materials(this.plan(o)), available)
      const lack = new Map(missing.map(m => [m.id, m.need]))
      for (const [id, need] of preparation) lack.set(id, (lack.get(id) || 0) + need)
      const raw = o.remaining?.total ?? o.remaining?.raw ?? o.materials
      for (const m of raw) {
        const n = Math.max(0, m.need - (lack.get(m.id) || 0))
        if (n) got[m.id] = n
      }
      const short = [...lack].map(([id, count]) => ({
        id, name: rawName(id), need: raw.find(r => r.id === id)?.need ?? count, lack: count
      }))
      if (JSON.stringify(got) !== JSON.stringify(o.got) || o.remaining && JSON.stringify(short) !== JSON.stringify(o.remaining.short)) {
        o.got = got
        if (o.remaining) o.remaining.short = short
        j.idle = this.now()
        this.store.put('job', j.id, j)
        this.save(o)
      }
      if (o.state === 'materials' && enough()) this.go(o, 'ready', '재료를 다 받았습니다. 자리를 확인하고 시작을 눌러 주세요.'); else if (o.state === 'ready' && !enough()) this.go(o, 'materials', '재료가 모자라게 됐습니다.')
    } else if (b.step === 'progress' && o.state === 'building') {
      const all = o.plan.blocks
      recordMatched(b.matched)
      if (j.buildSpeedBaseline !== undefined && validMatched(b.matched) && validBuildDuration(b.elapsedMs) &&
          b.elapsedMs >= (j.buildWork?.elapsedMs ?? 0)) {
        j.buildWork = { blocks: Math.max(0, b.matched - j.buildSpeedBaseline), elapsedMs: b.elapsedMs }
        this.store.put('job', j.id, j)
      }
      o.progress = { done: Math.max(0, Math.min(all, b.done | 0)), all, again: !!b.again }
      this.save(o)
    }
    else if (b.step === 'result' && o.state === 'building') {
      const miss = Array.isArray(b.missing) ? b.missing.slice(0, 200).map(v => ({ x: v.x | 0, y: v.y | 0, z: v.z | 0, id: text(v.id, 60) })) : [], n = Math.max(miss.length, b.miss | 0), wrong = Math.max(0, b.wrong | 0), sum = (b.placed | 0) + n
      const total = forBot(this.plan(o)).cells.length / 4; o.check = { placed: b.placed | 0, miss: n, wrong, total, missing: miss.slice(0, 50), at: this.now() }
      const hasDuration = validBuildDuration(b.elapsedMs)
      if (hasDuration) o.check.elapsedMs = b.elapsedMs
      o.check.buildFee = buildFee(b.elapsedMs, { timed: hasDuration && this.cfg.timedBilling === true })
      if (sum !== total) { end('failed'); this.go(o, 'problem', '검사한 칸 수가 도면과 맞지 않습니다.'); return { do: 'leave' } }
      recordMatched(o.check.placed - wrong)
      if (n || wrong) { if ((j.again = (j.again || 0) + 1) <= 2) { this.store.put('job', j.id, j); this.save(o, '검사에서 빠진 칸 ' + n + '개' + (wrong ? ', 다른 칸 ' + wrong + '개' : '') + '를 찾아 다시 놓습니다.'); return { do: 'again' } } end('failed'); this.go(o, 'problem', '빠진 칸 ' + n + '개, 다른 칸 ' + wrong + '개가 남았습니다. 운영자가 확인합니다.'); return { do: 'leave' } }
      this.store.tx(() => {
        end('done')
        o.progress = { done: o.plan.blocks, all: o.plan.blocks }
        o.doneAt = this.now()
        this.go(o, 'done', '모든 칸을 확인했습니다. 집이 완성됐습니다.')
        const blocks = total - j.buildSpeedBaseline
        if (blocks > 0 && hasDuration && b.elapsedMs > 0 && b.elapsedMs >= (j.buildWork?.elapsedMs ?? 0)) {
          this.store.add('build-speed', o.id, { worker: j.worker, blocks, elapsedMs: b.elapsedMs, at: o.doneAt })
        }
      })
      return { do: 'leave' }
    } else if (b.step === 'fail') { const why = text(b.why, 160) || '알 수 없는 문제'; end('failed'); if (b.back && NEXT[o.state].includes('invite')) this.go(o, 'invite', why); else this.go(o, 'problem', why); return { do: 'leave' } }
    if (['materials', 'ready'].includes(o.state) && this.now() - (j.idle || 0) > IDLE) { end('canceled'); o.got = {}; this.go(o, 'invite', '30분 동안 기다려도 소식이 없어 봇이 재료를 돌려주고 나왔습니다. 준비되면 다시 초대해 주세요.'); return { do: 'leave' } }
    return { do: o.state === 'building' ? 'build' : 'wait' }
  }
  // ── 판매 목록 ──
  addHouse(title, plan, extra = {}) { const id = extra.id || token(6), p = check({ ...plan, title }, LIMIT.shop); forBot(p); const v = { id, state: 'wait', price: PRICE, rights: 'unknown', from: '', tag: '', at: this.now(), ...extra, ...summary(p) }; this.store.put('shop-plan', id, p); this.store.put('shop', id, v); return v }
  // 건축실에서 온 집. 목록과 입체 모습만 보이고(state 'show') 주문은 받지 않습니다. 팔고 있는 집의 도면은 건드리지 않습니다.
  syncStudio(list) {
    return this.store.tx(() => { let n = 0; for (const h of list) {
      const old = this.store.get('shop', h.id); if (old && (old.stamp === h.stamp || old.state === 'on')) continue
      try { this.addHouse(h.title, h.plan, { ...old, id: h.id, tag: h.tag, stamp: h.stamp, from: 'studio', state: old?.state || 'show', rights: old?.rights || 'unknown', about: '유튜브 건축 영상을 보고 블록 단위로 옮긴 도면이에요.', note: '건축실에서 왔습니다. 영상을 보고 옮긴 집이라, 만든 사람에게 허락받은 내용을 적어야 팔 수 있습니다.' }); n++ } catch (e) { this.log('건축실 집을 넣지 못했습니다.', h.title, e.message) }
    } return n })
  }
}
const mine = (a, who, id) => { const d = a.store.get('design', id); if (!d || d.user !== who.id) no('없는 설계입니다.', 404); return d }
const ROUTES = [
  ['GET', /^\/api\/me$/, 'any', function ({ who }) { return { user: who && { email: who.email, name: who.name, admin: who.admin }, price: PRICE, drawPrice: DRAW, buildPrice: BUILD, bot: this.cfg.bot, contact: this.cfg.contact, devLogin: this.cfg.devLogin, google: this.cfg.googleClient || '', test: this.pg.test, trial: { blocks: this.cfg.trialBlocks, used: who ? this.trialOf(who) : '' } } }],
  ['POST', /^\/api\/login\/dev$/, 'any', function ({ body }) { if (!this.cfg.devLogin) no('시험 로그인은 꺼져 있습니다.', 403); const e = text(body.email, 100).toLowerCase(); if (!/^[^\s@]+@[^\s@]+\.[a-z]+$/.test(e)) no('이메일을 확인해 주세요.'); return this.enter(e, body.name || e.split('@')[0]) }],
  ['POST', /^\/api\/login\/google$/, 'any', async function ({ body }) { if (!this.google) no('구글 로그인이 아직 설정되지 않았습니다.', 503); const g = await this.google(String(body.token || ''), String(body.nonce || '')); if (typeof g?.sub !== 'string' || !g.sub.trim()) no('구글 로그인을 확인하지 못했습니다.', 401); return this.enter(g.email.toLowerCase(), g.name || g.email.split('@')[0], g.sub) }],
  ['POST', /^\/api\/logout$/, 'user', async function ({ session }) { this.store.del('session', await sha(session)); return { session: '', body: { ok: true } } }],
  ['POST', /^\/api\/withdraw$/, 'user', function ({ who }) { return this.withdraw(who) }],
  ['GET', /^\/api\/shop$/, 'any', function () {
    return this.store.list('shop').filter(h => h.state === 'on' || h.state === 'show').sort((a, b) => a.at - b.at)
      .map(({ note, rights, proof, from, stamp, ...h }) => {
        const plan = this.store.get('shop-plan', h.id)
        const trial = h.state === 'on' && from === 'own'
        const estimatedBuildMs = h.state === 'on' ? this.checkoutQuote({ price: h.price, plan }).estimatedBuildMs : undefined
        return { ...h, trial, plan, estimatedBuildMs }
      })
  }],
  ['GET', /^\/api\/designs$/, 'user', function ({ who }) { return this.store.list('design').filter(d => d.user === who.id).sort((a, b) => b.updated - a.updated) }],
  ['POST', /^\/api\/designs$/, 'user', function ({ who, body }) {
    const plan = check(body.plan); let d; if (body.id) d = mine(this, who, String(body.id)); else { if (this.store.list('design').filter(v => v.user === who.id).length >= 30) no('설계는 30개까지 저장됩니다. 불러오기 목록에서 필요 없는 설계를 지우면 새로 저장할 수 있어요.'); d = { id: token(8), user: who.id, at: this.now() } }
    Object.assign(d, { plan, updated: this.now() }); this.store.put('design', d.id, d); return { id: d.id, ...summary(plan), materials: raws(materials(plan)), floating: floating(plan) } }],
  ['DELETE', /^\/api\/designs\/(\w+)$/, 'user', function ({ who, id }) { mine(this, who, id); this.store.del('design', id); return { ok: true } }],
  ['POST', /^\/api\/orders\/quote$/, 'any', function ({ who, body }) { return this.previewQuote(who, body.source || {}) }],
  ['GET', /^\/api\/orders\/draw-status$/, 'any', function () { return this.drawStatus() }],
  ['GET', /^\/api\/orders\/build-status\/(friend|realm)$/, 'any', function ({ id }) { return this.buildStatus(id) }],
  ['POST', /^\/api\/orders$/, 'user', function ({ who, body }) { return this.make(who, body) }],
  ['GET', /^\/api\/orders$/, 'user', function ({ who }) { this.sweep(); return this.store.list('order').filter(o => o.user === who.id).sort((a, b) => b.at - a.at).map(o => this.show(o, { ...who, admin: false })) }],
  ['GET', /^\/api\/orders\/(\w+)$/, 'user', function ({ who, id }) { this.sweep(); const o = this.order(id, who), open = who.admin || o.source.type !== 'video' || o.delivered && o.planStage !== 'review'; const draft = o.state === 'extracting' && this.store.get('preview', id)
    const preview = o.pay?.status !== 'paid' ? null : draft && draft.job === o.job ? draft
      : o.state === 'review' && o.plan ? { cells: this.plan(o).cells, version: 'review-' + o.planVersion } : null
    return { ...this.show(o, who), canEditRealmId: this.canEditRealmId(o, who), entryBlocked: this.entryBlocked(o), preview, drawing: open ? this.plan(o) : null } }],
  ['POST', /^\/api\/orders\/(\w+)\/pay$/, 'user', function ({ who, id, body }) { return this.startPay(who, id, body.expectedPrice) }],
  ['POST', /^\/api\/pay\/confirm$/, 'user', function ({ who, body }) { return this.confirmPay(who, body) }],
  ['POST', /^\/api\/pay\/recheck$/, 'user', function ({ who, body }) { return this.confirmPay(who, body, true) }],
  ['POST', /^\/api\/pay\/webhook$/, 'any', function ({ body }) { return this.paymentWebhook(body) }],
  ['POST', /^\/api\/orders\/(\w+)\/cancel$/, 'user', function ({ who, id }) { return this.cancel(who, id) }],
  ['POST', /^\/api\/orders\/(\w+)\/accept$/, 'user', function ({ who, id, body }) {
    const o = this.ownerOrder(id, who)
    if (o.state !== 'confirm') no('지금은 도면을 확인할 차례가 아닙니다.', 409)
    if (body.planVersion !== undefined && body.planVersion !== (o.planVersion ?? 0)) no('도면이 바뀌었습니다. 새 도면을 확인해 주세요.', 409)
    o.planStage = 'accepted'
    return this.show(this.go(o, 'invite', '도면을 확인했습니다.', '손님'), who) }],
  ['POST', /^\/api\/orders\/(\w+)\/fix$/, 'user', function ({ who, id, body }) { const o = this.order(id, who); if (o.state !== 'confirm') no('지금은 고쳐 달라고 할 수 없습니다.', 409); if (o.fixes >= 2) no('두 번 고쳤습니다. 아래 "문제 알리기"로 알려 주시면 운영자가 환불까지 도와드립니다.', 409); const t = text(body.text, 300); if (t.length < 2) no('어디가 다른지 적어 주세요.'); o.fixes++; o.fix = t; o.planStage = 'review'; return this.show(this.go(o, 'review', '고쳐 주세요: ' + t, '손님'), who) }],
  ['POST', /^\/api\/orders\/(\w+)\/realm-id$/, 'user', function ({ who, id, body }) {
    this.sweep()
    return this.store.tx(() => {
      const o = this.ownerOrder(id, who)
      if (!this.canEditRealmId(o, who)) no('지금은 렐름 ID를 수정할 수 없어요.', 409)
      o.world.realmId = checkedRealmId(body.realmId)
      this.save(o)
      return { ...this.show(o, who), canEditRealmId: true }
    })
  }],
  ['POST', /^\/api\/orders\/(\w+)\/invited$/, 'user', function ({ who, id }) {
    this.sweep()
    const o = this.ownerOrder(id, who)
    if (o.state !== 'invite') no('지금은 봇을 부를 수 없습니다.', 409)
    return this.store.tx(() => {
      this.job(o, 'build', { trial: o.source.type === 'trial' })
      return this.show(this.go(o, 'queued', '봇을 초대했습니다.', '손님'), who)
    })
  }],
  ['POST', /^\/api\/orders\/(\w+)\/start$/, 'user', function ({ who, id }) { return this.startBuild(who, id) }],
  ['POST', /^\/api\/orders\/(\w+)\/report$/, 'user', function ({ who, id, body }) { const o = this.order(id, who), t = text(body.text, 300); if (t.length < 2) no('무슨 문제인지 적어 주세요.'); if (!NEXT[o.state].includes('problem')) no('이미 접수했거나 끝난 주문입니다.', 409); if (o.state === 'done' && this.now() - o.doneAt > 90 * 864e5) no('완성된 지 90일이 지나 메일로 문의해 주세요.', 409); this.dropJob(o); return this.show(this.go(o, 'problem', t, '손님'), who) }],
  // 운영자
  ['GET', /^\/api\/admin\/all$/, 'admin', function ({ who }) {
    this.sweep(); const orders = this.store.list('order').sort((a, b) => b.at - a.at), jobs = this.store.list('job')
    const now = this.now()
    const bot = this.botStatus(undefined, now)
    return { bot, orders: orders.map(o => this.show(o, who)), jobs: jobs.filter(j => ['queued', 'leased'].includes(j.state)).sort((a, b) => a.at - b.at).map(j => ({ id: j.id, kind: j.kind, state: j.state, tries: j.tries, at: j.at, no: j.order ? orders.find(o => o.id === j.order)?.no : '새 집 설계: ' + j.title, worker: j.worker || '' })),
      workers: this.store.list('worker').map(w => ({ id: w.id, kinds: w.kinds, seen: w.seen, on: this.now() - w.seen < 60000, job: jobs.find(j => j.state === 'leased' && j.worker === w.id)?.order || '' })), shop: this.store.list('shop').sort((a, b) => b.at - a.at),
      botWorlds: Object.fromEntries(BOT_WORLD_KINDS.map(kind => [kind, this.botStatus(kind, now)])),
      draw: this.drawStatus({ details: true }),
      money: { ...this.dailyMoney(orders), ai: Math.round(orders.reduce((s, o) => s + o.ai.used, 0) + jobs.reduce((s, j) => s + (j.ai?.used || 0), 0)) } } }],
  ['GET', /^\/api\/admin\/frames\/(\w+)$/, 'admin', function ({ id }) { return this.store.get('frames', id) || [] }],
  ['POST', /^\/api\/admin\/orders\/(\w+)\/plan$/, 'admin', function ({ who, id, body }) { const o = this.order(id, who); if (!['review', 'problem'].includes(o.state) || o.source.type !== 'video') no('검수 중인 주문만 고칠 수 있습니다.', 409); const p = check({ ...body.plan, title: o.source.title }); forBot(p)
    return this.store.tx(() => {
      this.setPlan(o, p)
      return this.show(this.save(o, '도면을 고쳤습니다.', '운영자'), who)
    }) }],
  ['POST', /^\/api\/admin\/orders\/(\w+)\/approve$/, 'admin', function ({ who, id }) { const o = this.order(id, who); if (o.state !== 'review') no('검수 중인 주문만 보낼 수 있습니다.', 409); if (!o.plan) no('도면이 없습니다.', 409); const f = floating(this.plan(o)); if (f) no('떠 있는 블록이 ' + f + '개 있습니다. 먼저 고쳐 주세요.', 409); o.delivered = true; o.planStage = 'confirm'; return this.show(this.go(o, 'confirm', '사람이 도면을 확인했습니다. 손님이 볼 차례입니다.', '운영자'), who) }],
  ['POST', /^\/api\/admin\/orders\/(\w+)\/back$/, 'admin', function ({ who, id }) {
    const o = this.order(id, who)
    if (o.state !== 'problem') no('문제 확인 중인 주문만 됩니다.', 409)
    if (o.plan) {
      let next = 'invite'
      if (o.source.type === 'video' && o.planStage !== 'accepted') next = o.planStage === 'confirm' ? 'confirm' : 'review'
      if (next === 'invite' && o.pay?.status === 'paid') o.buildInterruptions = 0
      return this.show(this.go(o, next, '다시 이어서 합니다.', '운영자'), who)
    }
    if (!this.store.get('frames', o.id)) no('장면 사진이 지워져 다시 뽑을 수 없습니다. 환불해 주세요.', 409)
    return this.store.tx(() => { this.job(o, 'draw'); return this.show(this.go(o, 'extracting', '도면을 다시 뽑습니다.', '운영자'), who) }) }],
  ['POST', /^\/api\/admin\/orders\/(\w+)\/finish$/, 'admin', function ({ who, id }) { const o = this.order(id, who); if (!o.doneAt) no('지은 적 없는 주문은 완료로 바꿀 수 없습니다.', 409); return this.show(this.go(o, 'done', '문제를 확인하고 마무리했습니다.', '운영자'), who) }],
  ['POST', /^\/api\/admin\/orders\/(\w+)\/refund$/, 'admin', async function ({ who, id, body }) { const o = this.order(id, who); return this.show(await this.refund(o.id, body.amount ?? this.paidLeft(o), body.reason, '운영자', { keepBuild: true }), who) }],
  ['GET', /^\/api\/admin\/shop\/(\w+)$/, 'admin', function ({ id }) { return { ...(this.store.get('shop', id) || no('없는 집입니다.', 404)), plan: this.store.get('shop-plan', id) } }],
  ['POST', /^\/api\/admin\/shop$/, 'admin', function ({ body }) { // 도면 JSON 한 채 또는 봇의 houses.json 통째로. 올린 것은 모두 판매 대기입니다.
    const list = Array.isArray(body.file?.cells) ? [body.file] : body.file && typeof body.file === 'object' ? Object.values(body.file).slice(0, 50) : []; if (!list.length) no('도면 파일이 아닙니다.')
    return this.store.tx(() => list.map(v => { const p = read(v); return this.addHouse(text(p.title, 40), p, { from: 'import', note: '도면 파일에서 가져왔습니다. 팔아도 되는지 확인해 주세요.' }) })) }],
  ['POST', /^\/api\/admin\/shop\/(\w+)$/, 'admin', function ({ id, body }) {
    const h = this.store.get('shop', id) || no('없는 집입니다.', 404)
    if (body.plan) { const p = check({ ...body.plan, title: h.title }, LIMIT.shop); forBot(p); this.store.put('shop-plan', id, p); Object.assign(h, summary(p)) }
    if (body.title) h.title = text(body.title, 40); if (body.price !== undefined) { if (!Number.isInteger(body.price) || body.price < 1000 || body.price > 100000) no('가격은 1,000원에서 100,000원 사이로 적어 주세요.'); h.price = body.price }
    if (body.on === true) { if (!this.store.get('shop-plan', id)) no('도면이 아직 없습니다.', 409); if (!['own', 'permitted'].includes(body.rights || h.rights)) no('직접 만든 도면인지, 허락받은 도면인지 먼저 골라 주세요.'); if ((body.rights || h.rights) === 'permitted' && text(body.proof ?? h.proof, 300).length < 5) no('누구에게 어떻게 허락받았는지 적어 주세요.'); const f = floating(this.store.get('shop-plan', id)); if (f) no('떠 있는 블록이 ' + f + '개 있습니다. 먼저 고쳐 주세요.', 409); h.rights = body.rights || h.rights; h.proof = text(body.proof ?? h.proof, 300); h.state = 'on' } else if (body.on === false) h.state = 'off'
    this.store.put('shop', id, h); return h }],
  ['POST', /^\/api\/admin\/idea$/, 'admin', function ({ body }) { const brief = text(body.brief, 600), title = text(body.title, 40); if (brief.length < 5 || !title) no('집 이름과 분위기를 적어 주세요.'); const id = token(6); return this.store.tx(() => { this.store.put('shop', id, { id, title, state: 'drawing', price: PRICE, rights: 'own', from: 'ai', note: 'AI가 새로 설계하는 중입니다.', at: this.now() }); this.job(null, 'draw', { shop: id, title, brief, ai: { cap: this.cfg.aiCap, used: 0, calls: [] } }); return { id } }) }],
  // 작업자(PC)
  ['POST', /^\/api\/worker\/bot$/, 'worker', function ({ who, body }) { return this.reportBotConnection(who, body.connected, body.status, body.worldKind) }],
  ['POST', /^\/api\/worker\/draw-status$/, 'worker', function ({ who, body }) { return this.reportDrawReadiness(who, body.ready) }],
  ['POST', /^\/api\/worker\/claim$/, 'worker', function ({ who, body }) { return this.claim(who, body.kinds, body.worldKinds) }],
  ['POST', /^\/api\/worker\/jobs\/(\w+)$/, 'worker', function ({ who, id, body }) { return this.report(who, id, body) }],
]
