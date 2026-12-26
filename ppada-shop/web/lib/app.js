// 주문 서비스의 규칙 전부. 서버와 브라우저 시연이 같은 파일을 씁니다.
// 금액, 상태, 권한은 모두 여기서 정하고 화면이 보낸 값은 믿지 않습니다.
import { check, materials, needs, forBot, summary, read, floating, Bad, LIMIT } from './plan.js'
export { Bad }
export const PRICE = 5000, DRAW = 2000, BUILD = 3000 // 영상 주문은 도면 몫과 건축 몫으로 나눠 환불을 계산합니다.
export const TERMS = '2026-12-26-초안'
export const STATE = {
  awaiting_payment: '결제 기다리는 중', extracting: '영상에서 도면 뽑는 중', review: '사람이 도면 검수 중', confirm: '도면 확인해 주세요', invite: '봇을 초대해 주세요', queued: '봇 차례 기다리는 중', joining: '봇이 들어가는 중',
  materials: '재료 받는 중', ready: '시작 버튼을 눌러 주세요', building: '짓는 중', done: '완료', problem: '문제 확인 중', refunding: '환불 처리 중', refunded: '환불 완료', canceled: '취소됨' }
const NEXT = {
  awaiting_payment: ['extracting', 'invite', 'canceled'], extracting: ['review', 'problem', 'refunding'], review: ['confirm', 'problem', 'refunding'], confirm: ['invite', 'review', 'refunding', 'problem'], invite: ['queued', 'refunding', 'problem'],
  queued: ['joining', 'invite', 'refunding', 'problem'], joining: ['materials', 'ready', 'invite', 'queued', 'refunding', 'problem'], materials: ['ready', 'invite', 'queued', 'refunding', 'problem'], ready: ['building', 'materials', 'invite', 'queued', 'refunding', 'problem'],
  building: ['done', 'problem', 'queued', 'refunding'], done: ['problem', 'refunding'], problem: ['extracting', 'review', 'confirm', 'invite', 'done', 'refunding'], refunding: ['refunded', 'problem'], refunded: [], canceled: [] }
const hex = b => [...b].map(v => v.toString(16).padStart(2, '0')).join('')
export const token = (n = 16) => hex(crypto.getRandomValues(new Uint8Array(n)))
export const sha = async s => hex(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s))))
const text = (v, n) => String(v ?? '').replace(/[\x00-\x09\x0b-\x1f\x7f]/g, ' ').trim().slice(0, n)
const no = (m, c = 400) => { throw new Bad(m, c) }
const LEASE = 90000, IDLE = 30 * 60000, HOLD = ['joining', 'materials', 'ready', 'building']
const FRAMES = 24, FRAME = 400000

export class App {
  // cfg: {admins, bot, contact, aiCap, workers:{해시:{id,kinds}}, devLogin, google}. pg: 결제사 연결. google: 구글 증명서 확인 함수.
  constructor({ store, pg, cfg = {}, google = null, now = () => Date.now(), log = () => {} }) {
    Object.assign(this, { store, pg, google, now, log, cfg: { admins: [], bot: '빠다봇', contact: '', aiCap: 700, workers: {}, devLogin: false, ...cfg }, busy: new Set() })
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
  async enter(email, name) {
    const id = (await sha('user:' + email)).slice(0, 20), t = token(32)
    if (!this.store.get('user', id)) this.store.put('user', id, { id, email, name: text(name, 30), at: this.now() })
    this.store.put('session', await sha(t), { user: id, until: this.now() + 14 * 864e5 })
    const u = await this.who(t); return { session: t, body: { user: { email: u.email, name: u.name, admin: u.admin } } }
  }
  // ── 주문 ──
  order(id, who) { const o = this.store.get('order', id || ''); if (!o || !who.admin && o.user !== who.id) no('없는 주문입니다.', 404); return o } // 남의 주문은 있는지조차 알려 주지 않습니다.
  save(o, note, by = '시스템') { o.updated = this.now(); if (note) o.events.push({ at: this.now(), by, text: note }); this.store.put('order', o.id, o); return o }
  go(o, to, note, by) { if (!NEXT[o.state]?.includes(to)) no('지금은 할 수 없습니다. 현재 상태: ' + STATE[o.state], 409); if (to !== 'canceled' && o.pay?.status !== 'paid') no('결제가 끝나지 않은 주문입니다.', 409); o.state = to; if (to === 'problem') o.why = note; return this.save(o, note, by) }
  plan(o) { return this.store.get('plan', o.id) }
  setPlan(o, plan) { this.store.put('plan', o.id, plan); o.plan = summary(plan); o.materials = materials(plan) }
  make(who, b) {
    const mine = this.store.list('order').filter(o => o.user === who.id && o.state === 'awaiting_payment'); if (mine.length >= 5) no('결제하지 않은 주문이 5건 있습니다. 먼저 정리해 주세요.')
    const a = b.agree || {}; if (a.terms !== true || a.privacy !== true || a.age14 !== true || a.adult !== true || a.start !== true) no('확인할 항목에 모두 체크해 주세요.')
    const w = b.world || {}; if (!['survival', 'creative'].includes(w.mode)) no('야생인지 크리에이티브인지 골라 주세요.'); if (!['friend', 'realm'].includes(w.kind)) no('어디에 지을지 골라 주세요.')
    const place = b.place?.how === 'coords' ? { how: 'coords' } : { how: 'here' }
    if (place.how === 'coords') for (const [k, lo, hi] of [['x', -3e7, 3e7], ['y', -60, 300], ['z', -3e7, 3e7]]) { const v = b.place[k]; if (!Number.isInteger(v) || v < lo || v > hi) no('좌표를 다시 확인해 주세요.'); place[k] = v }
    const player = text(b.player, 20); if (!/^[\p{L}\p{N}][\p{L}\p{N} _#-]{1,19}$/u.test(player)) no('게임 이름(게이머태그)을 적어 주세요.')
    const o = { id: token(8), no: 'PPADA-' + new Date(this.now()).toISOString().slice(2, 10).replaceAll('-', '') + '-' + token(5).toUpperCase(), user: who.id, email: who.email, player, world: { mode: w.mode, kind: w.kind }, place, state: 'awaiting_payment', price: PRICE, at: this.now(), events: [], agree: { ...a, terms: TERMS, at: this.now() }, got: {}, pay: null, refunds: [], fixes: 0, ai: { cap: this.cfg.aiCap, used: 0, calls: [] } }
    let plan = null, frames = null; const s = b.source || {}
    if (s.type === 'shop') { const h = this.store.get('shop', String(s.id)); if (!h || h.state !== 'on') no('지금 팔지 않는 집입니다.', 404); plan = this.store.get('shop-plan', h.id); o.source = { type: 'shop', id: h.id, title: h.title }; o.price = h.price }
    else if (s.type === 'design') { const d = this.store.get('design', String(s.id)); if (!d || d.user !== who.id) no('없는 설계입니다.', 404); plan = check(d.plan); const f = floating(plan); if (f) no('공중에 떠 있는 블록이 ' + f + '개 있습니다. 땅이나 다른 블록에 이어 주세요.'); o.source = { type: 'design', id: d.id, title: plan.title } }
    else if (s.type === 'video') {
      if (!['own', 'permitted'].includes(s.rights) || a.rights !== true) no('내 영상이거나 허락받은 영상만 가져올 수 있습니다.')
      if (s.rights === 'permitted' && text(s.proof, 300).length < 5) no('누구에게 어떻게 허락받았는지 적어 주세요.')
      frames = Array.isArray(s.frames) ? s.frames.slice(0, FRAMES + 1) : []; if (frames.length < 3) no('장면이 3장 이상 필요합니다.'); if (frames.length > FRAMES) no('장면은 ' + FRAMES + '장까지 됩니다.')
      for (const f of frames) if (typeof f?.data !== 'string' || f.data.length > FRAME || !/^\/9j\/[A-Za-z0-9+/]+=*$/.test(f.data) || !Number.isFinite(f.at) || !Number.isInteger(f.w) || !Number.isInteger(f.h) || f.w < 64 || f.h < 64 || f.w > 1600 || f.h > 1600) no('장면 사진을 읽을 수 없습니다.')
      o.source = { type: 'video', title: text(s.title, 40) || '영상 속 집', rights: s.rights, proof: text(s.proof, 300), hint: text(s.hint, 300), frames: frames.length }
    } else no('어떤 집을 지을지 골라 주세요.')
    if (plan) { forBot(plan); this.setPlan(o, plan) }
    return this.store.tx(() => { if (frames) this.store.put('frames', o.id, frames.map(f => ({ data: f.data, at: f.at, w: f.w, h: f.h }))); return this.show(this.save(o, '주문을 만들었습니다.', '손님'), who) })
  }
  parts(o) { return o.source.type === 'video' ? { draw: Math.round(o.price * DRAW / PRICE), build: o.price - Math.round(o.price * DRAW / PRICE) } : { draw: 0, build: o.price } }
  paidLeft(o) { return (o.pay?.status === 'paid' ? o.pay.amount : 0) - o.refunds.filter(r => r.status !== 'failed').reduce((s, r) => s + r.amount, 0) }
  // 손님이 스스로 그만둘 때 돌려줄 돈. 우리 잘못이면 운영자가 전액 환불합니다.
  refundable(o) {
    const left = this.paidLeft(o); if (left <= 0) return 0
    if (['extracting', 'review'].includes(o.state) && !o.delivered) return left
    if (['confirm', 'review', 'invite', 'queued', 'joining', 'materials', 'ready'].includes(o.state)) return Math.min(left, o.delivered ? this.parts(o).build : left)
    return 0
  }
  show(o, who) {
    const { ai, user, email, pay, ...v } = o, line = this.line(o)
    v.label = STATE[o.state]; v.refundable = this.refundable(o); v.parts = this.parts(o); v.paid = pay?.status === 'paid' ? pay.amount : 0; v.payStatus = pay?.status || ''; v.test = pay ? !!pay.test : undefined; v.line = line
    v.short = o.world.mode === 'survival' && o.materials ? o.materials.filter(m => (o.got[m.id] || 0) < m.need).map(m => ({ ...m, lack: m.need - (o.got[m.id] || 0) })) : []
    if (who.admin) Object.assign(v, { ai, email }); return v
  }
  line(o) { // 앞에 기다리는 건축이 몇 건인지
    const j = o.job && this.store.get('job', o.job); if (!j || j.kind !== 'build' || j.state !== 'queued') return 0
    return this.store.list('job').filter(k => k.kind === 'build' && (k.state === 'leased' || k.state === 'queued' && k.at < j.at)).length
  }
  // ── 결제 ──
  startPay(who, id) {
    const o = this.order(id, who); if (o.state !== 'awaiting_payment') no('이미 결제했거나 끝난 주문입니다.', 409)
    if (o.source.type === 'shop' && this.store.get('shop', o.source.id)?.state !== 'on') no('지금 팔지 않는 집입니다.', 409)
    return { payNo: o.no, amount: o.price, name: ('빠다 건축소 · ' + o.source.title).slice(0, 100), provider: this.pg.name, test: this.pg.test, clientKey: this.pg.clientKey || '', customer: 'c_' + who.id }
  }
  async confirmPay(who, { paymentKey, orderId, amount }) {
    const o = this.store.list('order').find(v => v.no === orderId); if (!o || o.user !== who.id) no('없는 주문입니다.', 404)
    if (typeof paymentKey !== 'string' || !/^[A-Za-z0-9_-]{6,200}$/.test(paymentKey)) no('결제 정보가 올바르지 않습니다.')
    if (o.pay?.status === 'paid') { if (o.pay.key === paymentKey) return this.show(o, who); no('이미 결제된 주문입니다. 돈이 두 번 나가지 않습니다.', 409) }
    if (o.state !== 'awaiting_payment') no('결제할 수 없는 주문입니다.', 409)
    if (amount !== o.price) { this.save(o, '결제 금액이 맞지 않아 승인하지 않았습니다. 보낸 값 ' + text(amount, 12)); no('결제 금액이 주문 금액과 다릅니다. 승인하지 않았습니다.', 400) }
    if (o.pay && ['confirming', 'unknown'].includes(o.pay.status)) no('결제를 확인하는 중입니다. 잠시 뒤 새로고침해 주세요.', 409)
    if (!this.store.add('payment', paymentKey, { order: o.id, at: this.now() })) no('이미 쓴 결제 정보입니다.', 409)
    o.pay = { status: 'confirming', key: paymentKey, at: this.now(), test: this.pg.test }; this.save(o)
    let r; try { r = await this.pg.confirm({ paymentKey, orderId: o.no, amount: o.price, idem: 'confirm-' + o.no + '-' + (await sha(paymentKey)).slice(0, 16) }) } catch (e) { r = { unknown: true, message: e.message } }
    return this.show(await this.settle(o.id, r), who)
  }
  // 결제사가 준 답을 주문과 맞춰 봅니다. 하나라도 다르면 지어 주지 않습니다.
  async settle(id, r) {
    const o = this.store.get('order', id); if (!o.pay || !['confirming', 'unknown'].includes(o.pay.status)) return o
    if (r.unknown) { o.pay.status = 'unknown'; this.save(o, '결제사 답이 늦어 다시 확인하고 있습니다.'); no('결제를 확인하는 중입니다. 돈이 나갔다면 자동으로 이어집니다.', 202) }
    if (r.error) { this.store.del('payment', o.pay.key); o.pay = null; this.save(o, '결제가 승인되지 않았습니다. ' + text(r.error, 80)); no('결제가 승인되지 않았습니다. ' + text(r.error, 80), 402) }
    if (r.status !== 'DONE' || r.orderId !== o.no || r.paymentKey !== o.pay.key || r.totalAmount !== o.price) {
      o.pay.status = 'mismatch'; this.save(o, '승인된 내용이 주문과 달라 자동으로 취소합니다.')
      await this.pg.cancel({ paymentKey: o.pay.key, amount: null, reason: '주문 금액 불일치', idem: 'mismatch-' + o.no }).catch(() => {}); this.go(this.store.get('order', id), 'canceled', '금액이 맞지 않아 취소했습니다.'); no('승인된 금액이 주문과 달라 취소했습니다.', 409)
    }
    if (o.state !== 'awaiting_payment') { o.pay.status = 'paid'; o.pay.amount = r.totalAmount; this.save(o, '취소한 주문에 결제가 들어와 돌려줍니다.'); await this.refund(o.id, r.totalAmount, '취소한 주문', '시스템'); return this.store.get('order', id) }
    return this.store.tx(() => {
      Object.assign(o.pay, { status: 'paid', amount: r.totalAmount, method: text(r.method, 20), paidAt: this.now() })
      if (o.source.type === 'video') { this.job(o, 'draw'); return this.go(o, 'extracting', '결제가 끝났습니다. 도면을 뽑기 시작합니다.') }
      return this.go(o, 'invite', '결제가 끝났습니다.')
    })
  }
  // 돌려줄 돈은 낸 돈을 넘을 수 없고, 같은 환불은 결제사에 한 번만 들어갑니다.
  async refund(id, amount, reason, by) {
    let o = this.store.get('order', id); const left = this.paidLeft(o)
    if (!Number.isInteger(amount) || amount <= 0 || amount > left) no('돌려줄 수 있는 돈은 ' + Math.max(0, left).toLocaleString('ko-KR') + '원까지입니다.')
    const r = { id: token(8), amount, reason: text(reason, 100) || '사유 없음', by, at: this.now(), status: 'asking', full: amount === left && !o.refunds.some(v => v.status === 'done') }
    this.store.tx(() => { this.dropJob(o); o.refunds.push(r); if (NEXT[o.state]?.includes('refunding') && (o.state !== 'done' || amount === left)) this.go(o, 'refunding', amount.toLocaleString('ko-KR') + '원 환불을 요청했습니다. ' + r.reason, by); else this.save(o, amount.toLocaleString('ko-KR') + '원 환불을 요청했습니다. ' + r.reason, by) })
    return this.pushRefund(id, r.id)
  }
  async pushRefund(id, rid) {
    let o = this.store.get('order', id); const r = o.refunds.find(v => v.id === rid)
    if (this.busy.has(rid)) return o; this.busy.add(rid)
    let a; try { a = await this.pg.cancel({ paymentKey: o.pay.key, amount: r.full ? null : r.amount, reason: r.reason, idem: 'refund-' + rid }) } catch (e) { a = { unknown: true } } finally { this.busy.delete(rid) }
    o = this.store.get('order', id); const v = o.refunds.find(x => x.id === rid); if (v.status === 'done') return o
    if (a.unknown) return this.save(o, '결제사 답이 늦어 환불을 다시 확인하고 있습니다.')
    if (a.error) { v.status = 'failed'; this.log('환불 실패', a.error); return o.state === 'refunding' ? this.go(o, 'problem', '환불이 안 됐습니다. 운영자가 확인합니다. ' + text(a.error, 60)) : this.save(o, '환불이 안 됐습니다. ' + text(a.error, 60)) }
    v.status = 'done'; const note = v.amount.toLocaleString('ko-KR') + '원을 돌려드렸습니다.'; this.store.del('frames', o.id)
    return o.state === 'refunding' ? this.go(o, 'refunded', note) : this.save(o, note)
  }
  async cancel(who, id) {
    const o = this.order(id, who); if (o.state === 'awaiting_payment') { if (o.pay) no('결제를 확인하는 중이라 지금은 취소할 수 없습니다.', 409); this.store.del('frames', o.id); return this.show(this.go(o, 'canceled', '주문을 취소했습니다.', '손님'), who) }
    const back = this.refundable(o); if (!back) no(o.state === 'building' ? '짓기 시작한 뒤에는 스스로 취소할 수 없습니다. 문제가 있으면 "문제 알리기"를 눌러 주세요.' : '지금은 취소할 수 없습니다.', 409)
    return this.show(await this.refund(id, back, '손님 취소', '손님'), who)
  }
  // ── 작업 대기줄. 서버는 PC에 먼저 연결하지 않고, PC의 작업자가 와서 일을 가져갑니다 ──
  job(o, kind, extra = {}) { const j = { id: token(8), kind, order: o?.id || '', state: 'queued', at: this.now(), tries: 0, stop: false, ...extra }; this.store.put('job', j.id, j); if (o) o.job = j.id; return j }
  dropJob(o) { const j = o.job && this.store.get('job', o.job); if (j && j.state === 'queued') { j.state = 'canceled'; this.store.put('job', j.id, j) } else if (j?.state === 'leased') { j.stop = true; this.store.put('job', j.id, j) } }
  sweep() {
    const t = this.now()
    for (const j of this.store.list('job')) if (j.state === 'leased' && j.until < t) {
      const o = j.order && this.store.get('order', j.order)
      if (j.stop || o && ['refunding', 'refunded', 'canceled'].includes(o.state)) { j.state = 'canceled'; this.store.put('job', j.id, j); continue }
      if (j.tries >= 3) { j.state = 'failed'; this.store.put('job', j.id, j); if (o && NEXT[o.state].includes('problem')) this.go(o, 'problem', '작업자가 세 번 끊겨 운영자가 확인합니다.'); continue }
      j.state = 'queued'; delete j.worker; this.store.put('job', j.id, j); if (o && HOLD.includes(o.state)) this.go(o, 'queued', '봇 연결이 끊겨 다시 줄을 섰습니다. 지은 곳은 그대로 이어서 합니다.')
    }
    const live = new Set(this.store.list('order').filter(o => ['extracting', 'review', 'confirm', 'problem', 'awaiting_payment'].includes(o.state)).map(o => o.id))
    for (const o of this.store.list('order')) { if (o.state === 'awaiting_payment' && !o.pay && t - o.at > 864e5) { this.store.del('frames', o.id); this.go(o, 'canceled', '하루 동안 결제하지 않아 취소했습니다.') } if (!live.has(o.id) && this.store.get('frames', o.id)) this.store.del('frames', o.id) }
  }
  // 답을 못 들은 결제와 환불을 결제사에 다시 물어봅니다. 서버가 꺼졌다 켜져도 돈이 어긋나지 않게 합니다.
  async reconcile(age = 20000) {
    for (const o of this.store.list('order')) {
      if (o.pay && ['confirming', 'unknown'].includes(o.pay.status) && this.now() - o.pay.at > age) { let r; try { r = await this.pg.lookup(o.no) } catch { continue } if (r.unknown) continue; await this.settle(o.id, r.status === 'DONE' ? r : { error: '승인되지 않은 결제입니다.' }).catch(e => { if (!(e instanceof Bad)) throw e }) }
      for (const r of o.refunds) if (r.status === 'asking' && this.now() - r.at > age) await this.pushRefund(o.id, r.id)
    }
  }
  claim(w, kinds) {
    this.sweep(); this.store.put('worker', w.id, { ...(this.store.get('worker', w.id) || {}), id: w.id, kinds: w.kinds, seen: this.now() })
    const want = (Array.isArray(kinds) ? kinds : []).filter(k => w.kinds.includes(k)); const jobs = this.store.list('job')
    if (jobs.some(j => j.state === 'leased' && j.worker === w.id && !(j.stop && j.until < this.now()))) return { job: null } // 봇은 한 번에 한 집만 짓습니다.
    const j = jobs.filter(k => k.state === 'queued' && want.includes(k.kind)).sort((a, b) => a.at - b.at)[0]; if (!j) return { job: null }
    Object.assign(j, { state: 'leased', worker: w.id, until: this.now() + LEASE, tries: j.tries + 1, idle: this.now() }); this.store.put('job', j.id, j)
    if (j.kind === 'draw') { const o = j.order && this.store.get('order', j.order), a = o ? o.ai : j.ai; return { job: { id: j.id, kind: 'draw', brief: j.brief || '', title: o ? o.source.title : j.title, hint: o ? o.source.hint + (o.fix ? '\n고쳐 달라는 말: ' + o.fix : '') : '', frames: o ? this.store.get('frames', o.id) || [] : [], left: a.cap - a.used } } }
    const o = this.store.get('order', j.order), p = this.plan(o); this.go(o, 'joining', '봇이 월드로 들어가고 있습니다.')
    return { job: { id: j.id, kind: 'build', no: o.no, player: o.player, world: o.world, place: o.place, house: forBot(p), need: o.world.mode === 'survival' ? needs(p) : [], got: o.got } }
  }
  report(w, id, b) {
    const j = this.store.get('job', id || ''); if (!j || j.worker !== w.id) no('내 작업이 아닙니다.', 404); if (j.state !== 'leased') return { do: 'stop' }
    if (j.until < this.now()) { this.sweep(); return { do: 'stop' } }
    j.until = this.now() + LEASE; this.store.put('worker', w.id, { ...(this.store.get('worker', w.id) || {}), id: w.id, kinds: w.kinds, seen: this.now(), job: j.id })
    const o = j.order && this.store.get('order', j.order), end = s => { j.state = s; this.store.put('job', j.id, j) }
    if (j.stop || o && ['refunding', 'refunded', 'canceled'].includes(o.state)) { end('canceled'); return { do: 'stop' } }
    this.store.put('job', j.id, j)
    return j.kind === 'draw' ? this.drawing(j, o, b, end) : this.building(j, o, b, end)
  }
  // AI 요금은 부르기 전에 가장 비쌀 때 값으로 먼저 잡아 두고, 끝나면 실제 값으로 바꿉니다. 그래서 한도를 넘을 수 없습니다.
  drawing(j, o, b, end) {
    const a = o ? o.ai : j.ai, keep = () => o ? this.save(o) : this.store.put('job', j.id, j)
    if (b.step === 'ai-ask') { const won = Number(b.won); if (!(won > 0) || !/^claude-/.test(b.model)) no('AI 요청이 잘못됐습니다.'); if (a.used + won > a.cap) return { ok: false, left: a.cap - a.used }; const c = { id: token(6), model: text(b.model, 40), won, open: true, at: this.now() }; a.used += won; a.calls.push(c); keep(); return { ok: true, call: c.id } }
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
  building(j, o, b, end) {
    const survival = o.world.mode === 'survival', enough = () => o.materials.every(m => (o.got[m.id] || 0) >= m.need)
    if (b.step === 'joined') { if (b.mode && b.mode !== o.world.mode) { end('failed'); this.go(o, 'problem', '월드가 주문과 달리 ' + (b.mode === 'survival' ? '야생' : '크리에이티브') + '입니다.'); return { do: 'leave' } } if (o.state === 'joining') { j.idle = this.now(); this.store.put('job', j.id, j); if (survival && !enough()) this.go(o, 'materials', '봇이 들어왔습니다. 재료를 건네주세요.'); else this.go(o, 'ready', '봇이 들어왔습니다. 자리를 확인하고 시작을 눌러 주세요.') } }
    else if (b.step === 'got' && survival && ['materials', 'ready'].includes(o.state)) { // 봇이 가방에 실제로 들고 있는 수
      const got = {}; for (const m of o.materials) { const n = b.items?.[m.id]; if (Number.isInteger(n) && n > 0) got[m.id] = Math.min(n, 100000) }
      if (JSON.stringify(got) !== JSON.stringify(o.got)) { o.got = got; j.idle = this.now(); this.store.put('job', j.id, j); this.save(o) }
      if (o.state === 'materials' && enough()) this.go(o, 'ready', '재료를 다 받았습니다. 자리를 확인하고 시작을 눌러 주세요.'); else if (o.state === 'ready' && !enough()) this.go(o, 'materials', '재료가 모자라게 됐습니다.')
    } else if (b.step === 'progress' && o.state === 'building') { const all = o.plan.blocks; o.progress = { done: Math.max(0, Math.min(all, b.done | 0)), all, again: !!b.again }; this.save(o) }
    else if (b.step === 'result' && o.state === 'building') {
      const miss = Array.isArray(b.missing) ? b.missing.slice(0, 200).map(v => ({ x: v.x | 0, y: v.y | 0, z: v.z | 0, id: text(v.id, 60) })) : [], n = Math.max(miss.length, b.miss | 0), wrong = Math.max(0, b.wrong | 0), sum = (b.placed | 0) + n
      const total = forBot(this.plan(o)).cells.length / 4; o.check = { placed: b.placed | 0, miss: n, wrong, total, missing: miss.slice(0, 50), at: this.now() }
      if (sum !== total) { end('failed'); this.go(o, 'problem', '검사한 칸 수가 도면과 맞지 않습니다.'); return { do: 'leave' } }
      if (n || wrong) { if ((j.again = (j.again || 0) + 1) <= 2) { this.store.put('job', j.id, j); this.save(o, '검사에서 빠진 칸 ' + n + '개' + (wrong ? ', 다른 칸 ' + wrong + '개' : '') + '를 찾아 다시 놓습니다.'); return { do: 'again' } } end('failed'); this.go(o, 'problem', '빠진 칸 ' + n + '개, 다른 칸 ' + wrong + '개가 남았습니다. 운영자가 확인합니다.'); return { do: 'leave' } }
      end('done'); o.progress = { done: o.plan.blocks, all: o.plan.blocks }; o.doneAt = this.now(); this.go(o, 'done', '모든 칸을 확인했습니다. 집이 완성됐습니다.'); return { do: 'leave' }
    } else if (b.step === 'fail') { const why = text(b.why, 160) || '알 수 없는 문제'; end('failed'); if (b.back && NEXT[o.state].includes('invite')) this.go(o, 'invite', why); else this.go(o, 'problem', why); return { do: 'leave' } }
    if (['materials', 'ready'].includes(o.state) && this.now() - (j.idle || 0) > IDLE) { end('canceled'); o.got = {}; this.go(o, 'invite', '30분 동안 기다려도 소식이 없어 봇이 재료를 돌려주고 나왔습니다. 준비되면 다시 초대해 주세요.'); return { do: 'leave' } }
    return { do: o.state === 'building' ? 'build' : 'wait' }
  }
  // ── 판매 목록 ──
  addHouse(title, plan, extra = {}) { const id = extra.id || token(6), p = check({ ...plan, title }, LIMIT.shop); forBot(p); const v = { id, state: 'wait', price: PRICE, rights: 'unknown', from: '', tag: '', at: this.now(), ...extra, ...summary(p) }; this.store.put('shop-plan', id, p); this.store.put('shop', id, v); return v }
}
const mine = (a, who, id) => { const d = a.store.get('design', id); if (!d || d.user !== who.id) no('없는 설계입니다.', 404); return d }
const ROUTES = [
  ['GET', /^\/api\/me$/, 'any', function ({ who }) { return { user: who && { email: who.email, name: who.name, admin: who.admin }, price: PRICE, bot: this.cfg.bot, contact: this.cfg.contact, devLogin: this.cfg.devLogin, google: this.cfg.googleClient || '', test: this.pg.test } }],
  ['POST', /^\/api\/login\/dev$/, 'any', function ({ body }) { if (!this.cfg.devLogin) no('시험 로그인은 꺼져 있습니다.', 403); const e = text(body.email, 100).toLowerCase(); if (!/^[^\s@]+@[^\s@]+\.[a-z]+$/.test(e)) no('이메일을 확인해 주세요.'); return this.enter(e, body.name || e.split('@')[0]) }],
  ['POST', /^\/api\/login\/google$/, 'any', async function ({ body }) { if (!this.google) no('구글 로그인이 아직 설정되지 않았습니다.', 503); const g = await this.google(String(body.token || ''), String(body.nonce || '')); if (!g) no('구글 로그인을 확인하지 못했습니다.', 401); return this.enter(g.email.toLowerCase(), g.name || g.email.split('@')[0]) }],
  ['POST', /^\/api\/logout$/, 'user', async function ({ session }) { this.store.del('session', await sha(session)); return { session: '', body: { ok: true } } }],
  ['GET', /^\/api\/shop$/, 'any', function () { return this.store.list('shop').filter(h => h.state === 'on').sort((a, b) => a.at - b.at).map(({ note, rights, proof, from, ...h }) => ({ ...h, plan: this.store.get('shop-plan', h.id) })) }],
  ['GET', /^\/api\/designs$/, 'user', function ({ who }) { return this.store.list('design').filter(d => d.user === who.id).sort((a, b) => b.updated - a.updated) }],
  ['POST', /^\/api\/designs$/, 'user', function ({ who, body }) {
    const plan = check(body.plan); let d; if (body.id) d = mine(this, who, String(body.id)); else { if (this.store.list('design').filter(v => v.user === who.id).length >= 30) no('설계는 30개까지 저장됩니다.'); d = { id: token(8), user: who.id, at: this.now() } }
    Object.assign(d, { plan, updated: this.now() }); this.store.put('design', d.id, d); return { id: d.id, ...summary(plan), materials: materials(plan), floating: floating(plan) } }],
  ['DELETE', /^\/api\/designs\/(\w+)$/, 'user', function ({ who, id }) { mine(this, who, id); this.store.del('design', id) }],
  ['POST', /^\/api\/orders$/, 'user', function ({ who, body }) { return this.make(who, body) }],
  ['GET', /^\/api\/orders$/, 'user', function ({ who }) { this.sweep(); return this.store.list('order').filter(o => o.user === who.id).sort((a, b) => b.at - a.at).map(o => this.show(o, { ...who, admin: false })) }],
  ['GET', /^\/api\/orders\/(\w+)$/, 'user', function ({ who, id }) { this.sweep(); const o = this.order(id, who), open = who.admin || o.source.type !== 'video' || o.delivered; return { ...this.show(o, who), drawing: open ? this.plan(o) : null } }],
  ['POST', /^\/api\/orders\/(\w+)\/pay$/, 'user', function ({ who, id }) { return this.startPay(who, id) }],
  ['POST', /^\/api\/pay\/confirm$/, 'user', function ({ who, body }) { return this.confirmPay(who, body) }],
  ['POST', /^\/api\/pay\/webhook$/, 'any', async function () { await this.reconcile(0) }], // 알림 내용은 믿지 않고 결제사에 직접 다시 물어봅니다.
  ['POST', /^\/api\/orders\/(\w+)\/cancel$/, 'user', function ({ who, id }) { return this.cancel(who, id) }],
  ['POST', /^\/api\/orders\/(\w+)\/accept$/, 'user', function ({ who, id }) { const o = this.order(id, who); if (o.state !== 'confirm') no('지금은 도면을 확인할 차례가 아닙니다.', 409); return this.show(this.go(o, 'invite', '도면을 확인했습니다.', '손님'), who) }],
  ['POST', /^\/api\/orders\/(\w+)\/fix$/, 'user', function ({ who, id, body }) { const o = this.order(id, who); if (o.state !== 'confirm') no('지금은 고쳐 달라고 할 수 없습니다.', 409); if (o.fixes >= 2) no('두 번 고쳤습니다. 아래 "문제 알리기"로 알려 주시면 운영자가 환불까지 도와드립니다.', 409); const t = text(body.text, 300); if (t.length < 2) no('어디가 다른지 적어 주세요.'); o.fixes++; o.fix = t; return this.show(this.go(o, 'review', '고쳐 주세요: ' + t, '손님'), who) }],
  ['POST', /^\/api\/orders\/(\w+)\/invited$/, 'user', function ({ who, id }) { const o = this.order(id, who); if (o.state !== 'invite') no('지금은 봇을 부를 수 없습니다.', 409); return this.store.tx(() => { this.job(o, 'build'); return this.show(this.go(o, 'queued', '봇을 초대했습니다.', '손님'), who) }) }],
  ['POST', /^\/api\/orders\/(\w+)\/start$/, 'user', function ({ who, id }) { const o = this.order(id, who); if (o.state !== 'ready') no(o.state === 'materials' ? '아직 재료가 모자랍니다.' : '지금은 시작할 수 없습니다.', 409); o.progress = { done: 0, all: o.plan.blocks }; return this.show(this.go(o, 'building', '짓기 시작했습니다.', '손님'), who) }],
  ['POST', /^\/api\/orders\/(\w+)\/report$/, 'user', function ({ who, id, body }) { const o = this.order(id, who), t = text(body.text, 300); if (t.length < 2) no('무슨 문제인지 적어 주세요.'); if (!NEXT[o.state].includes('problem')) no('이미 접수했거나 끝난 주문입니다.', 409); if (o.state === 'done' && this.now() - o.doneAt > 90 * 864e5) no('완성된 지 90일이 지나 메일로 문의해 주세요.', 409); this.dropJob(o); return this.show(this.go(o, 'problem', t, '손님'), who) }],
  // 운영자
  ['GET', /^\/api\/admin\/all$/, 'admin', function ({ who }) {
    this.sweep(); const orders = this.store.list('order').sort((a, b) => b.at - a.at), jobs = this.store.list('job')
    return { orders: orders.map(o => this.show(o, who)), jobs: jobs.filter(j => ['queued', 'leased'].includes(j.state)).sort((a, b) => a.at - b.at).map(j => ({ id: j.id, kind: j.kind, state: j.state, tries: j.tries, at: j.at, no: j.order ? orders.find(o => o.id === j.order)?.no : '새 집 설계: ' + j.title, worker: j.worker || '' })),
      workers: this.store.list('worker').map(w => ({ id: w.id, kinds: w.kinds, seen: w.seen, on: this.now() - w.seen < 60000, job: jobs.find(j => j.state === 'leased' && j.worker === w.id)?.order || '' })), shop: this.store.list('shop').sort((a, b) => b.at - a.at),
      money: { paid: orders.reduce((s, o) => s + (o.pay?.status === 'paid' ? o.pay.amount : 0), 0), back: orders.reduce((s, o) => s + o.refunds.filter(r => r.status === 'done').reduce((x, r) => x + r.amount, 0), 0), ai: Math.round(orders.reduce((s, o) => s + o.ai.used, 0) + jobs.reduce((s, j) => s + (j.ai?.used || 0), 0)) } } }],
  ['GET', /^\/api\/admin\/frames\/(\w+)$/, 'admin', function ({ id }) { return this.store.get('frames', id) || [] }],
  ['POST', /^\/api\/admin\/orders\/(\w+)\/plan$/, 'admin', function ({ who, id, body }) { const o = this.order(id, who); if (!['review', 'problem'].includes(o.state) || o.source.type !== 'video') no('검수 중인 주문만 고칠 수 있습니다.', 409); const p = check({ ...body.plan, title: o.source.title }); forBot(p); this.setPlan(o, p); return this.show(this.save(o, '도면을 고쳤습니다.', '운영자'), who) }],
  ['POST', /^\/api\/admin\/orders\/(\w+)\/approve$/, 'admin', function ({ who, id }) { const o = this.order(id, who); if (o.state !== 'review') no('검수 중인 주문만 보낼 수 있습니다.', 409); if (!o.plan) no('도면이 없습니다.', 409); const f = floating(this.plan(o)); if (f) no('떠 있는 블록이 ' + f + '개 있습니다. 먼저 고쳐 주세요.', 409); o.delivered = true; return this.show(this.go(o, 'confirm', '사람이 도면을 확인했습니다. 손님이 볼 차례입니다.', '운영자'), who) }],
  ['POST', /^\/api\/admin\/orders\/(\w+)\/back$/, 'admin', function ({ who, id }) { const o = this.order(id, who); if (o.state !== 'problem') no('문제 확인 중인 주문만 됩니다.', 409); if (o.plan) return this.show(this.go(o, o.source.type === 'video' && !o.delivered ? 'review' : 'invite', '다시 이어서 합니다.', '운영자'), who); if (!this.store.get('frames', o.id)) no('장면 사진이 지워져 다시 뽑을 수 없습니다. 환불해 주세요.', 409); return this.store.tx(() => { this.job(o, 'draw'); return this.show(this.go(o, 'extracting', '도면을 다시 뽑습니다.', '운영자'), who) }) }],
  ['POST', /^\/api\/admin\/orders\/(\w+)\/finish$/, 'admin', function ({ who, id }) { const o = this.order(id, who); if (!o.doneAt) no('지은 적 없는 주문은 완료로 바꿀 수 없습니다.', 409); return this.show(this.go(o, 'done', '문제를 확인하고 마무리했습니다.', '운영자'), who) }],
  ['POST', /^\/api\/admin\/orders\/(\w+)\/refund$/, 'admin', async function ({ who, id, body }) { const o = this.order(id, who); return this.show(await this.refund(o.id, body.amount ?? this.paidLeft(o), body.reason, '운영자'), who) }],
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
  ['POST', /^\/api\/worker\/claim$/, 'worker', function ({ who, body }) { return this.claim(who, body.kinds) }],
  ['POST', /^\/api\/worker\/jobs\/(\w+)$/, 'worker', function ({ who, id, body }) { return this.report(who, id, body) }],
]
