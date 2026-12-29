import { createLivePreview } from './live-preview.js'
import { inspect, topic, youtubeId } from './preflight.js'
import { Voxel, picture } from './voxel.js'
import { editor, el } from './editor.js'
import { rawName, raws, reservePreparation, survivalPreparation } from './lib/raw.js'
import { materials, stacks, summary, forBot, size, extend, check } from './lib/plan.js'
import { order as buildOrder, cellsOf } from './lib/mockbot.js'
import { POLICY } from './lib/policy.js'
import { adminOrderGroups, adminSummary, adminTodoSections, findAdminOrderByNumber } from './lib/admin-orders.js'
import { buildMinutes, paymentQuote } from './lib/payment-quote.js'
import { VIDEO_PAUSED_MESSAGE } from './lib/draw-status.js'
import { REALM_ID } from './lib/realm-id.js'
import { arrived, toStudio } from './lib/trade.js'
const $ = id => document.getElementById(id), main = $('main'), DEMO = document.documentElement.dataset.demo === '1', num = n => Number(n || 0).toLocaleString('ko-KR'), won = n => num(n) + '원'
const sim = DEMO ? await (await import('./lib/demo.js')).demo() : null
let me = null, info = {}, shop = [], cart = null, timer = 0, live = [], page = 0
let firstPaymentFailure
const paymentStorageKey = 'ppada-shop.payment-return'
let paymentReturn = null
try { paymentReturn = JSON.parse(sessionStorage.getItem(paymentStorageKey)) } catch {}
function rememberPayment(payment, id) {
  paymentReturn = payment ? { payment, id } : null
  try {
    if (payment) sessionStorage.setItem(paymentStorageKey, JSON.stringify(paymentReturn))
    else sessionStorage.removeItem(paymentStorageKey)
  } catch {}
}
async function checkPayment(action, payment) {
  const saved = paymentReturn
  try {
    const order = await post('/api/pay/' + action, payment)
    if (paymentReturn === saved) rememberPayment(null)
    return order
  } catch (e) {
    const terminal = [400, 402, 404].includes(e.code) || (action === 'recheck' && e.code === 409)
    if (paymentReturn === saved && terminal) rememberPayment(null)
    throw e
  }
}
function paymentRecheck() {
  return band(el('p', { role: 'status' }, '결제 결과를 확인하지 못했어요.'), btn('결제 상태 다시 확인', async () => {
    const saved = paymentReturn
    if (!saved) return
    try {
      const order = await checkPayment('recheck', saved.payment)
      go('order-' + order.id)
    } catch (e) {
      if (!paymentReturn) await route()
      throw e
    }
  }, 'main'))
}
async function api(method, path, body) {
  if (sim) { const r = await sim.api(method, path, body); if (r.status !== 200) throw Object.assign(Error(r.body.error), { code: r.status }); return r.body }
  let r; try { r = await fetch(path, { method, headers: method === 'GET' ? {} : { 'content-type': 'application/json', 'x-ppada': '1' }, ...(method !== 'GET' && { body: JSON.stringify(body || {}) }) }) } catch { throw Error('서버에 연결하지 못했어요. 잠시 뒤 다시 해 주세요.') } const d = await r.json().catch(() => ({})); if (r.status !== 200) throw Object.assign(Error(d.error || '문제가 생겼어요.'), { code: r.status }); return d
}
const get = p => api('GET', p), post = (p, b) => api('POST', p, b), del = p => api('DELETE', p)
const isPaymentClosed = code => code === 'USER_CANCEL' || code === 'PAY_PROCESS_CANCELED'
let tt; const toast = t => { $('toast').textContent = t; $('toast').className = 'on'; clearTimeout(tt); tt = setTimeout(() => $('toast').className = '', 3400) }
const btn = (t, f, cls = '', o = {}) => el('button', { type: 'button', className: cls, ...o, on: { click: async e => { const b = e.currentTarget; if (b.dataset.busy) return; b.dataset.busy = 1; try { await f(e) } catch (x) { toast(x.message) } finally { delete b.dataset.busy } } } }, t)
const band = (...k) => el('section', { className: 'band' }, el('div', { className: 'in' }, ...k)), go = h => { if (location.hash === '#' + h) route(); else location.hash = h }
const keepGet = k => { try { return JSON.parse(localStorage.getItem('ppada-shop.' + k)) } catch { return null } }, keepPut = (k, v) => { try { v === null ? localStorage.removeItem('ppada-shop.' + k) : localStorage.setItem('ppada-shop.' + k, JSON.stringify(v)) } catch {} }
function scene(plan, { spin = false, yaw = .6 } = {}) { const c = el('canvas', { 'aria-label': (plan.title || '집') + ' 입체 모습. 끌어서 돌려 보세요.' }), box = el('div', { className: 'scene' }, c); requestAnimationFrame(() => { let v; try { v = new Voxel(c) } catch (e) { box.replaceChildren(el('p', { className: 'loading' }, e.message)); return } live.push(v); const [w, , d] = size(plan.cells); v.yaw = yaw; v.set(plan.cells, { area: [w, d], base: plan.ground || 0 }).control().fit(); box.voxel = v; box.ready?.(v); if (spin && !matchMedia('(prefers-reduced-motion:reduce)').matches) { let on = true, last = 0; c.addEventListener('pointerdown', () => on = false); const t = n => { if (!on || !c.isConnected) return; if (n - last > 33) { v.yaw += .0035; last = n; v.draw() } requestAnimationFrame(t) }; requestAnimationFrame(t) } }); return box }
// 집이 많아도 버벅이지 않게, 화면에 들어온 그림만 한 장씩 그립니다.
const shots = new Map(), jobs = [], shoot = () => { const f = jobs.shift(); if (!f) return; f(); requestAnimationFrame(shoot) }
const eye = new IntersectionObserver(l => { for (const e of l) if (e.isIntersecting) { eye.unobserve(e.target); jobs.push(e.target.paint); if (jobs.length === 1) requestAnimationFrame(shoot) } }, { rootMargin: '300px' })
const thumb = h => { const k = h.id + ':' + h.blocks + ':' + h.title, c = el('canvas', { width: 560, height: 400, 'aria-hidden': 'true' }); c.paint = () => { if (!c.isConnected && !shots.has(k)) return; const src = shots.get(k) || picture(h.plan); shots.set(k, src); c.getContext('2d').drawImage(src, 0, 0) }; shots.has(k) ? c.paint() : eye.observe(c); return c }
const matList = (list, got) => el('div', { className: 'mats' }, list.map(m => { const h = got?.[m.id] || 0; return el('div', { className: got && h < m.need ? 'less' : '' }, el('span', {}, m.name), el('b', {}, got ? num(Math.min(h, m.need)) + ' / ' + num(m.need) : stacks(m.need))) }))
// 주문서와 같은 견적을 주문 전에도 보여 줍니다. 금액은 여기에 적지 않고 서버(app.js)의 값을 그대로 씁니다.
const priceLine = source => {
  const line = el('p', { className: 'price', hidden: true })
  post('/api/orders/quote', { source }).then(quote => {
    line.replaceChildren('주문 금액 ', el('b', {}, paymentQuote(quote)))
    line.hidden = false
  }).catch(() => {})
  return line
}
const RAWNOTE = '판자, 계단, 문, 상자처럼 만들 수 있는 것은 봇이 알아서 만들어요.'
const facts = (s, estimatedBuildMs = s.estimatedBuildMs) => el('p', { className: 'facts' }, el('span', {}, '크기 ', el('b', {}, s.w + '×' + s.d + '칸')), el('span', {}, '높이 ', el('b', {}, s.h + '칸')), el('span', {}, '블록 ', el('b', {}, num(s.blocks) + '개')), el('span', {}, '짓는 시간 ', el('b', {}, '약 ' + num(buildMinutes(estimatedBuildMs) ?? s.minutes) + '분')))
function box(title, ...k) { const b = $('box'); b.replaceChildren(el('div', { className: 'sheet' }, el('h3', { id: 'box-title' }, title), ...k)); if (!b.open) b.showModal(); return b } const shut = () => $('box').close()
const ask = (title, text, yes, cls = 'main') => new Promise(ok => {
  let confirmed = false
  const b = box(title, el('p', {}, text), el('div', { className: 'row' },
    btn('아니요', shut),
    btn(yes, () => {
      confirmed = true
      shut()
    }, cls)
  ))
  b.addEventListener('close', () => ok(confirmed), { once: true })
})
const write = (title, text, yes) => new Promise(ok => { const t = el('textarea', { id: 'ask-text', rows: 4, maxLength: 300, 'aria-label': title }), b = box(title, el('p', { className: 'hint' }, text), t, el('div', { className: 'row' }, btn('닫기', () => { ok(''); shut() }), btn(yes, () => { ok(t.value.trim()); shut() }, 'main'))); b.addEventListener('close', () => ok(''), { once: true }) })
// 로그인
async function refresh() { info = await get('/api/me'); me = info.user; $('test').hidden = !info.test; $('test').textContent = DEMO ? '체험 모드 · 실제 결제와 건축은 진행되지 않아요. 새로고침하면 초기화돼요.' : '시험 모드예요. 진짜 돈은 나가지 않아요.'; $('contact').textContent = !info.contact && document.documentElement.dataset.public === '1' ? '' : '문의: ' + (info.contact || '팔기 전에 메일 주소를 적어야 하는 자리'); menu() }
function menu() { const here = location.hash.slice(1).split('-')[0] || 'home', L = me && here !== 'order' ? [['orders', '내 주문']] : []; if (me?.admin) L.push(['admin', '운영']); $('nav').replaceChildren(...L.map(([h, t]) => { const a = el('a', { href: '#' + h }, t); if (h === here || h === 'home' && here === 'house' || h === 'orders' && here === 'order') a.setAttribute('aria-current', 'page'); return a })); $('me').replaceChildren(...(me ? [el('span', {}, me.name), btn('나가기', async () => { await post('/api/logout'); written = {}; await refresh(); go('home') }, 'plain')] : [])) }
async function withdraw() {
  const confirmed = await ask('회원 탈퇴', '탈퇴하면 계정과 주문 화면을 더 이상 이용할 수 없어요. 회원 탈퇴를 진행할까요?', '탈퇴하기')
  if (!confirmed) return

  await post('/api/withdraw')
  me = info.user = null
  info.trial.used = ''
  cart = null
  written = {}
  videoDraft = undefined
  history.replaceState(null, '', '#home')
  await route()
  box('회원 탈퇴가 완료됐어요.',
    el('p', {}, '결제 내역이 있다면 관련 법령에 따라 필요한 기록만 보관 기간 동안 별도로 보관해요.'),
    el('div', { className: 'row' }, btn('확인', shut, 'main')))
}
const enter = async (email, name) => { await post('/api/login/dev', { email, name }); await refresh() }
function login(stay = false) { return new Promise(ok => { let done = false; const fin = async f => { await f(); done = true; shut(); if (!stay) route() }, mail = el('input', { id: 'login-mail', type: 'email', placeholder: 'me@example.com', autocomplete: 'email', 'aria-label': '메일' }), k = []
  if (DEMO) k.push(el('p', {}, '누구로 눌러 볼까요? 언제든 바꿀 수 있어요.'), btn('손님으로 들어가기', () => fin(() => enter('guest@demo.local', '손님')), 'main'), document.documentElement.dataset.public !== '1' && btn('빠다씨(운영자)로 들어가기', () => fin(() => enter('ppada@demo.local', '빠다씨')))); else { if (info.google) k.push(googleButton(fin)); if (info.devLogin) k.push(el('label', { className: 'field' }, '시험용 로그인 (이 컴퓨터에서만)', mail), btn('들어가기', () => fin(() => enter(mail.value)), info.google ? '' : 'main')); if (!info.google && !info.devLogin) k.push(el('p', {}, '로그인이 아직 준비되지 않았어요.')) }
  box('로그인 · 회원가입', !DEMO && el('p', { className: 'hint' }, '처음이면 로그인할 때 바로 가입돼요.'), ...k).addEventListener('close', () => ok(done), { once: true }) }) }
const need = async () => me || await login(true) && me // 쓰던 화면을 그대로 두고 로그인만 합니다.
let googleScript
function loadGoogle() {
  googleScript ??= new Promise((resolve, reject) => {
    const script = document.createElement('script')
    script.src = 'https://accounts.google.com/gsi/client'
    script.referrerPolicy = 'strict-origin-when-cross-origin'
    const unavailable = () => {
      script.remove()
      reject(Error('구글 로그인 버튼을 불러오지 못했어요.'))
    }
    script.onerror = unavailable
    script.onload = () => {
      const identity = window.google?.accounts?.id
      if (identity) resolve(identity)
      else unavailable()
    }
    document.head.append(script)
  }).catch(error => {
    googleScript = undefined
    throw error
  })
  return googleScript
}
function googleButton(finish) {
  const loading = el('p', { role: 'status' }, '구글 로그인 준비 중…')
  const target = el('div', {}, loading)
  const active = () => target.isConnected && $('box').open
  Promise.all([loadGoogle(), post('/api/login/google/nonce')]).then(([identity, { nonce }]) => {
    if (!active()) return
    identity.initialize({
      client_id: info.google,
      nonce,
      callback: async ({ credential }) => {
        if (!active() || !credential) return
        try {
          await finish(async () => {
            await post('/api/login/google', { token: credential, nonce })
            await refresh()
          })
        } catch (error) {
          toast(error.message)
        }
      }
    })
    loading.remove()
    identity.renderButton(target, { theme: 'outline', size: 'large', locale: 'ko' })
  }).catch(error => {
    if (active()) target.replaceChildren(el('p', { role: 'status' }, error.message))
  })
  return target
}
async function returned() { // 결제창에서 돌아왔을 때
  if (location.pathname === '/pay/ok') {
    const q = new URLSearchParams(location.search), id = q.get('order')
    const payment = { paymentKey: q.get('paymentKey'), orderId: q.get('orderId'), amount: Number(q.get('amount')) }
    rememberPayment(payment, /^\w+$/.test(id ?? '') ? id : null)
    history.replaceState(null, '', '/#orders')
    try {
      const o = await checkPayment('confirm', payment)
      history.replaceState(null, '', '/#order-' + o.id)
    } catch (e) { toast(e.message) }
  }
  if (location.pathname === '/pay/fail') {
    const q = new URLSearchParams(location.search), id = q.get('order')
    history.replaceState(null, '', id && /^\w+$/.test(id) ? '/#order-' + id : '/#orders')
    if (!isPaymentClosed(q.get('code'))) toast('결제하지 않았어요. ' + (q.get('message') || ''))
  }
}
// 첫 화면과 집 고르기
// 화면 가득 봇이 집 짓는 영상을 깔고, 반투명 막 위에 글자를 한 줄씩 띄웁니다. 영상은 film.mp4만 바꾸면 됩니다.
const LINES = ['설계도를 선택하면', '봇이 알아서 짓습니다.']
function home() {
  const calm = location.hash === '#services' || matchMedia('(prefers-reduced-motion:reduce)').matches, film = el('video', { src: new URL('./film.mp4?v=20261227-services', import.meta.url).href, poster: new URL('./film.jpg?v=20261227', import.meta.url).href, muted: true, loop: false, playsInline: true, autoplay: !calm, preload: 'auto', tabIndex: -1, 'aria-hidden': 'true' }), stop = el('button', { type: 'button', className: 'pause', on: { click: () => film.paused ? film.play().catch(() => {}) : film.pause() } }, calm ? '영상 재생' : '영상 멈춤')
  const choices = el('section', { id: 'list', className: 'services', 'aria-labelledby': 'service-title' },
    el('h2', { id: 'service-title' }, '빠다 건축소'),
    el('div', { className: 'options' },
      option('build', '건축만 맡기기', '이미 있는 설계도로 건축만 맡기기'),
      option('video', '설계까지 시키기', '영상 링크로 설계도 만들기')))
  const jump = () => choices.scrollIntoView({ behavior: calm ? 'instant' : 'smooth', block: 'start' })
  const down = el('button', { className: 'down', type: 'button', 'aria-label': '서비스 선택으로 이동', on: { click: jump } })
  const hero = el('section', { className: 'hero' + (home.seen || calm ? ' still' : '') },
    film, el('div', { className: 'veil' }),
    el('div', { className: 'words' },
      el('h1', { 'aria-label': LINES.join(' ') }, LINES.map(t => el('span', { 'aria-hidden': 'true' }, t))),
      el('p', { className: 'modes' }, '서바이벌, 크리에이티브 둘 다 가능.')), down, stop)
  home.seen = true
  let advance = !calm
  const events = new AbortController()
  home.cleanup = () => { events.abort(); film.pause() }
  window.addEventListener('scroll', () => { if (scrollY > 4) advance = false }, { passive: true, signal: events.signal })
  film.onplay = () => { stop.textContent = '영상 멈춤' }
  film.onpause = () => {
    if (!film.ended) advance = false
    stop.textContent = film.ended ? '다시 재생' : '영상 재생'
  }
  film.ontimeupdate = () => {
    if (!advance || film.paused || !film.isConnected || !Number.isFinite(film.duration)) return
    if (film.currentTime < film.duration - 1.05) return
    advance = false
    if (scrollY <= 4 && !document.hidden && !$('box').open && !matchMedia('(prefers-reduced-motion:reduce)').matches) jump()
  }
  film.onended = () => { stop.textContent = '다시 재생' }
  if (!calm) requestAnimationFrame(() => film.isConnected && film.play().catch(() => { stop.textContent = '영상 재생' }))
  return [hero, choices]
}
function option(kind, title, detail) {
  const art = el('div', { className: 'service-art', 'aria-hidden': 'true' })
  if (kind === 'build' && shop.length) {
    try { art.append(picture((shop.find(h => h.id === 'teahouse') || shop[0]).plan, 960, 720)) }
    catch { /* WebGL이 꺼져 있으면 영상의 정지 화면을 사용합니다. */ }
  }
  return el('a', { href: '#' + kind, className: 'service ' + kind, onclick: e => { if (!e.ctrlKey && !e.metaKey && !e.shiftKey && !e.altKey) history.replaceState(null, '', '#services') } }, art,
    el('div', { className: 'service-copy' }, el('h3', {}, title), el('p', {}, detail)),
    el('span', { className: 'arrow', 'aria-hidden': 'true' }, '↗'))
}
const cards = l => el('div', { className: 'shop' }, l.map(h => el('a', { className: 'house', href: '#house-' + h.id, on: { click: e => {
  if (e.defaultPrevented || e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return
  e.preventDefault()
  go('house-' + h.id)
} } }, thumb(h), el('h3', {}, h.title, h.trial && el('span', { className: 'tag try' }, '무료 체험')), el('p', {}, h.w + '×' + h.d + '칸 · 블록 ' + num(h.blocks) + '개 · 약 ' + num(buildMinutes(h.estimatedBuildMs) ?? h.minutes) + '분'), el('span', { className: 'detail-link' }, '설계도 보기 →'))))
function build() {
  return [band(el('h1', {}, '건축만 맡기기'), el('p', { className: 'guide' }, '집을 선택하면 3D로 둘러보고 필요한 재료를 확인할 수 있어요.'),
    shop.some(h => h.trial) && el('p', { className: 'trybar' }, el('b', {}, info.trial.used ? '무료 체험을 신청했어요. ' : '가입하면 한 번은 무료예요. '), info.trial.used ? el('a', { href: '#order-' + info.trial.used }, '내 체험 보기') : '“무료 체험” 표시가 있는 집에 블록을 ' + info.trial.blocks + '개까지 더해서, 내 월드에 봇을 불러 지어 볼 수 있어요.'),
    cards(shop.filter(h => h.state !== 'show')),
    ...['나무집', '콘크리트 집', '그 밖의 집'].flatMap(t => { const l = shop.filter(h => h.state === 'show' && h.tag === t); return l.length ? [el('h2', { className: 'kind' }, t, el('span', { className: 'tag wait' }, '구경만 가능')), cards(l)] : [] }),
    !shop.length && el('p', {}, '아직 올라온 집이 없어요.'))]
}
function house(id) { const h = shop.find(v => v.id === id); if (!h) return [band(el('h2', {}, '지금은 팔지 않는 집이에요.'), el('p', {}, el('a', { href: '#build' }, '다른 집 보기')))]; const first = h.trial && !info.trial.used; return [band(el('div', { className: 'two' }, scene(h.plan), el('div', { className: 'stackv' }, el('h1', {}, h.title), h.about && el('p', {}, h.about), facts(h), h.state !== 'show' && priceLine({ type: 'shop', id: h.id }), first && tryBox(h), h.state === 'show' ? el('p', { className: 'hint' }, '판매 준비 중이라 아직 주문할 수 없어요. 3D로 먼저 둘러보세요.') : el('div', { className: 'row' }, btn('이 집 지어 주세요', () => { cart = { type: 'shop', id: h.id, plan: h.plan, title: h.title, price: h.price }; go('checkout') }, first ? '' : 'main'), btn('고쳐서 내 설계로', () => { keepPut('draft', { title: h.title, plan: h.plan }); go('design') }), btn('건축실에서 보기 ↗', () => toBuildRoom(h))), h.trial && !first && tryBox(h), el('h3', {}, '야생에서 모을 재료'), el('p', { className: 'hint' }, RAWNOTE), matList(raws(materials(h.plan))))))] }
// 도면을 주소 뒤에 담아 건축실에서 엽니다. 새 창을 막은 브라우저에서는 이 창에서 엽니다.
async function toBuildRoom(h) { const to = await toStudio({ ...h.plan, id: h.id, title: h.title }); if (!open(to, 'ppada-build')) location.href = to }
// 건축실에서 「건축소에서 주문」으로 넘어온 도면을 직접 설계 화면에 엽니다. 그리던 설계가 있으면 먼저 묻습니다.
async function receive() {
  if (!location.hash.startsWith('#plan=')) return
  let got
  try { got = await arrived() } catch { got = null }
  if (!got) { history.replaceState(null, '', location.pathname + location.search + '#build'); return toast('건축실에서 온 도면을 읽지 못했어요.') }
  const { title, ground, cells } = got.plan
  let plan
  try { plan = check({ title, ground, cells }) } catch (e) { history.replaceState(null, '', location.pathname + location.search + '#build'); return toast(e.message) }
  sent = plan
  history.replaceState(null, '', location.pathname + location.search + '#sent')
}
// 넘어온 설계도를 주문하는 화면. 바로 맡기거나, 고치고 싶으면 설계 화면으로 가져갑니다.
let sent = null
function arrival() {
  if (!sent) return [band(el('h2', {}, '설계도를 다시 보내 주세요.'), el('p', {}, '건축실에서 「건축소에서 주문하기」를 한 번 더 누르면 돼요. '), el('p', {}, el('a', { href: '#build' }, '다른 집 보기')))]
  const plan = sent
  const order = async () => {
    if (!await need()) return
    const saved = await post('/api/designs', { id: plan.saved, plan: { title: plan.title, ground: plan.ground, cells: plan.cells } })
    plan.saved = saved.id
    if (saved.floating) return toast('떠 있는 블록이 ' + saved.floating + '개 있어요. 「고쳐서 내 설계로」에서 땅이나 다른 블록에 이어 주세요.')
    cart = { type: 'design', id: saved.id, plan, title: saved.title, price: info.price, from: 'sent' }
    go('checkout')
  }
  const change = async () => {
    const old = keepGet('draft')
    if (old?.plan?.cells?.length && old.title !== plan.title && !await ask('이 설계도를 고칠까요?', '지금 그리던 「' + (old.title || '이름 없는 집') + '」은(는) 저장하지 않았다면 사라져요.', '새 도면 열기')) return
    keepPut('draft', { id: plan.saved, title: plan.title, plan: { title: plan.title, ground: plan.ground, cells: plan.cells } })
    go('design')
  }
  return [band(el('div', { className: 'two' }, scene(plan), el('div', { className: 'stackv' },
    el('p', { className: 'hint' }, '건축실에서 가져온 설계도'), el('h1', {}, plan.title), facts(summary(plan)),
    el('div', { className: 'row' }, btn('이 집 지어 주세요', order, 'main'), btn('고쳐서 내 설계로', change)),
    el('p', { className: 'hint' }, '금액은 다음 주문서에서 보여 드려요. 확인하기 전에는 결제되지 않아요.'),
    el('h3', {}, '야생에서 모을 재료'), el('p', { className: 'hint' }, RAWNOTE), matList(raws(materials(plan))))))]
}
const stepBar = (names, now) => el('ol', { className: 'stepper', 'aria-label': '진행 단계' }, names.map((t, i) => el('li', { className: i < now ? 'done' : i === now ? 'now' : '', ...(i === now && { 'aria-current': 'step' }) }, el('b', {}, i < now ? '✓' : i + 1), el('span', {}, t))))
const TRY = ['블록 더하기', '신청서', '봇 초대', '짓는 중', '완료']
// 무료 체험: 원래 집은 그대로 두고 블록을 조금 더한 다음, 내 월드에 봇을 불러 한 번 지어 봅니다.
function tryBox(h) {
  const used = info.trial.used
  return el('div', { className: 'now-box' }, el('h2', {}, '무료로 한 번 지어 보기'), el('p', {}, used ? '무료 체험은 한 사람에 한 번이에요. 이미 신청한 체험이 있어요.' : '이 집에 블록을 ' + info.trial.blocks + '개까지 더하고, 내 월드에 봇을 초대해서 짓는 모습을 볼 수 있어요. 결제하지 않아요.' + (me ? '' : ' 시작할 때 로그인하면 바로 가입돼요.')),
    used ? btn('내 체험 보기', () => go('order-' + used), 'dark') : btn('무료 체험 시작', async () => { if (!await need()) return; go(info.trial.used ? 'order-' + info.trial.used : 'trial-' + h.id) }, 'dark'))
}
function trial(id) {
  const h = shop.find(v => v.id === id && v.trial); if (!h) return [band(el('h2', {}, '체험할 수 없는 집이에요.'), el('p', {}, el('a', { href: '#build' }, '다른 집 보기')))]
  if (!me) return [band(el('h1', {}, h.title + ' 무료 체험'), el('p', { style: 'margin-block:12px' }, '로그인하면 바로 가입되고, 한 번 무료로 지어 볼 수 있어요.'), btn('로그인하고 시작', () => login(), 'main'))]
  if (info.trial.used) return [band(el('h1', {}, '무료 체험은 한 번이에요.'), el('p', { style: 'margin-top:12px' }, el('a', { href: '#order-' + info.trial.used }, '내 체험 보기')))]
  const root = el('div'), count = () => { const n = ed ? ed.extra().length : kept.length; go1.textContent = n ? '블록 ' + n + '개 더해서 짓기' : '그대로 짓기' }; let ed; const kept = cart?.type === 'trial' && cart.id === id ? cart.extra : []
  setTimeout(() => { try { ed = editor(root, { plan: h.plan, lock: { max: info.trial.blocks, extra: kept }, onchange: () => ed && count() }); live.push(ed); count(); globalThis.ppadaEditor = DEMO ? ed : undefined } catch (e) { root.append(el('p', { className: 'loading' }, e.message)) } })
  const next = () => { if (!ed) return; const extra = ed.extra(); let plan; try { plan = extend(h.plan, extra, info.trial.blocks) } catch (e) { return toast(e.message) } cart = { type: 'trial', id, extra, plan: { ...plan, title: h.title }, title: h.title, price: 0 }; go('checkout') }
  const go1 = btn('그대로 짓기', next, 'main')
  return [el('section', { className: 'band', style: 'padding-block:14px 26px' }, stepBar(TRY, 0), el('div', { className: 'saver' }, el('div', { className: 'grow' }, el('h1', { style: 'font-size:22px' }, h.title), el('p', { className: 'hint' }, '원하면 블록을 ' + info.trial.blocks + '개까지 더해 보세요. 안 더해도 돼요.')), go1), root)]
}
// 직접 설계
async function design() {
  const root = el('div'), name = el('input', { id: 'design-name', maxLength: 40, placeholder: '집 이름', 'aria-label': '집 이름', autocomplete: 'off' }), draft = keepGet('draft'); let ed, id = draft?.id || '', saves = 0
  name.value = draft?.title || ''; const keep = () => { clearTimeout(saves); saves = setTimeout(() => keepPut('draft', { id, title: name.value, plan: ed.plan() }), 400) }; name.oninput = keep
  const save = async () => { if (!await need()) return null; const r = await post('/api/designs', { id: id || undefined, plan: { ...ed.plan(), title: name.value } }).catch(e => { if (e.code === 404 && id) { id = ''; return post('/api/designs', { plan: { ...ed.plan(), title: name.value } }) } throw e }); id = r.id; keep(); return r }
  const load = async () => {
    if (!await need()) return
    const show = designs => {
      if (!designs.length) {
        shut()
        toast('저장한 설계가 없어요.')
        return
      }
      const rows = designs.map(d => el('div', { className: 'row' },
        btn(d.plan.title + ' · 블록 ' + num(d.plan.cells.length) + '개', () => {
          id = d.id
          name.value = d.plan.title
          ed.open(d.plan)
          keep()
          shut()
        }, 'plain'),
        btn('삭제', async () => {
          if (!await ask('「' + d.plan.title + '」 설계를 지울까요?', '지운 설계는 되돌릴 수 없어요.', '지우기')) {
            show(designs)
            return
          }
          try {
            await del('/api/designs/' + encodeURIComponent(d.id))
          } catch (e) {
            show(designs)
            throw e
          }
          if (id === d.id) {
            id = ''
            keep()
          }
          show(await get('/api/designs'))
        })
      ))
      box('저장한 설계', el('div', { className: 'orders' }, rows), el('div', { className: 'row' }, btn('닫기', shut)))
    }
    show(await get('/api/designs'))
  }
  setTimeout(() => { try { ed = editor(root, { plan: draft?.plan, onchange: () => ed && keep() }); live.push(ed); globalThis.ppadaEditor = DEMO ? ed : undefined } catch (e) { root.append(el('p', { className: 'loading' }, e.message)) } })
  return [el('section', { className: 'band', style: 'padding-block:14px 26px' }, el('div', { className: 'saver' }, name, btn('저장', async () => { if (await save()) toast('저장했어요.') }), btn('불러오기', load), btn('새로', async () => { if (!ed.plan().cells.length || await ask('새로 시작할까요?', '저장하지 않은 설계는 사라져요.', '새로 시작')) { id = ''; name.value = ''; ed.open(null); keepPut('draft', null) } }), el('span', { className: 'grow' }), btn('이 집 지어 주세요', async () => { const p = ed.plan(); if (!p.cells.length) return toast('먼저 블록을 놓아 주세요.'); const r = await save(); if (!r) return; if (r.floating) return toast('떠 있는 블록이 ' + r.floating + '개 있어요. 땅이나 다른 블록에 이어 주세요.'); cart = { type: 'design', id, plan: { ...p, title: name.value }, title: r.title, price: info.price }; go('checkout') }, 'main')), root, el('p', { className: 'hint', style: 'padding-top:10px' }, '오른쪽 단추: 놓기 · 왼쪽 단추: 부수기 · 끌기: 돌리기 · Shift를 누르고 끌기: 옮기기 · 휠: 확대와 축소 · 휠 단추: 같은 블록 집기 · 1~9: 블록 바꾸기 · R: 방향 돌리기'))]
}
// 영상에서 가져오기. 영상 파일은 이 기기 밖으로 나가지 않고, 고른 장면 사진만 보냅니다.
function video() {
  let film, meta, report
  const details = el('div', { className: 'precheck' })
  const name = el('input', { maxLength: 160, placeholder: '원본 영상 제목' })
  const description = el('textarea', { rows: 2, maxLength: 800, placeholder: '영상 설명이 없으면 건축 내용을 입력하세요.' })
  const quote = el('div', { className: 'quote', hidden: true })
  function validate() {
    if (!report) return
    meta.name = name.value.trim(); meta.description = description.value.trim()
    const ok = topic(meta.name,meta.description) && !!meta.name
    next.disabled = !ok; quote.hidden = !ok
    state.textContent = ok ? '기본 검사 통과 · 제목과 설명에 건축 관련 단어가 있고, 장면 변화가 확인됐어요.' : '제목과 설명에서 마인크래프트 건축 영상인지 확인할 수 없어요.'
  }
  name.oninput = description.oninput = validate
  function clear() {
    film?.dispatchEvent(new Event('abort'))
    frames = []; report = null; details.replaceChildren(); next.disabled = quote.hidden = true
  }
  async function finish(video, duration, label, desc='', locked=false) {
    if (film !== video) return
    name.value = label.slice(0,160); description.value = desc.slice(0,800)
    name.readOnly = description.readOnly = locked
    details.replaceChildren(el('b', {}, '영상 길이 · '+Math.floor(duration/60)+'분 '+Math.floor(duration%60)+'초'),
      el('label',{className:'field'},'영상 제목',name),el('label',{className:'field'},'설명',description))
    if (frames.length !== 12) { state.textContent='마인크래프트 건축 관련 영상을 선택해 주세요.'; return }
    const check = await inspect(frames)
    if (film !== video) return
    if (check.usable < 4 || check.changes < 2) { state.textContent='화면이 어둡거나 변화가 너무 적어요. 건축 과정이 보이는 영상을 넣어 주세요.'; return }
    report = check; meta = { duration, ...check }
    quote.replaceChildren(el('small',{},'예상 견적 · 현재 정액제'),el('strong',{},won(info.price)),
      el('p',{},'설계 '+won(info.drawPrice)+' + 건축 '+won(info.buildPrice)),el('small',{},'결제 승인 후에만 AI 설계를 시작해요.'))
    validate()
  }
  async function youtube(id) {
    clear()
    const token = film = new EventTarget()
    state.textContent = '유튜브 영상 정보와 장면을 확인하고 있어요. 잠시 기다려 주세요.'
    try {
      const res = await fetch('/api/youtube-sample',{method:'POST',headers:{'content-type':'application/json','x-ppada':'1'},body:JSON.stringify({id})})
      const data = await res.json()
      if (!res.ok) throw Error(data.error)
      if (film !== token) return
      frames = data.frames
      await finish(token,data.duration,data.title,data.description,true)
    } catch (e) { if (film===token) state.textContent=e instanceof SyntaxError?'유튜브 분석 서버에서 열거나 파일을 선택해 주세요.':e.message }
  }
  const file = el('input', { id: 'film-file', type: 'file', accept: 'video/*' }), state = el('p', { className: 'hint', role: 'status' }, '파일은 기기에서, 유튜브 영상은 서버에서 임시로 읽고 장면을 추출해요.'), title = el('input', { id: 'film-title', maxLength: 40, placeholder: '예: 언덕 위 나무집' }), hint = el('textarea', { id: 'film-hint', rows: 3, maxLength: 300, placeholder: '예: 가로 11칸, 2층, 지붕은 짙은 참나무' }); let frames = []
  const next = btn('주문서로 이동 →', () => {
    cart = { type: 'video', frames, meta: {...meta}, title: title.value || meta.name.slice(0,40) || '영상 속 집', hint: hint.value, price: info.price }
    go('checkout')
  }, 'main', { disabled: true })
  const shoot = () => { const k = Math.min(1, 1280 / Math.max(film.videoWidth, film.videoHeight)), w = Math.round(film.videoWidth * k), h = Math.round(film.videoHeight * k); if (!w) throw Error('영상을 아직 못 읽었어요.'); const c = el('canvas', { width: w, height: h }); c.getContext('2d').drawImage(film, 0, 0, w, h); for (let q = .82; q > .3; q -= .12) { const data = c.toDataURL('image/jpeg', q).split(',')[1]; if (data.length < 390000) return { data, w, h, at: Math.round(film.currentTime * 10) / 10 } } throw Error('장면이 너무 커요.') }
  const url = el('input', { type: 'url', placeholder: '유튜브 링크 또는 MP4 주소', 'aria-label': '영상 직접 링크' })
  const loadFilm = async (src,label) => {
    clear()
    const video = film = el('video', { muted: true, playsInline: true, crossOrigin: 'anonymous', preload: 'auto' })
    frames = []; next.disabled = true
    state.textContent = '영상을 불러오는 중이에요.'
    const wait = event => new Promise((resolve, reject) => {
      const controller = new AbortController()
      const finish = ok => { clearTimeout(timeout); controller.abort(); if (ok) resolve(); else reject(Error('영상 읽기 실패')) }
      const timeout = setTimeout(() => finish(false), 20000)
      for (const name of [event, 'error', 'abort']) video.addEventListener(name, () => finish(name === event), { signal: controller.signal })
    })
    try {
      const ready = wait('loadeddata')
      video.src = src
      await ready
      if (!(video.duration >= 5 && video.duration <= 10800)) { state.textContent='5초 이상 3시간 이하 영상만 가능해요.'; return }
      for (let i = 0; i < 12; i++) {
        if (film !== video) return
        state.textContent = '결제 전 장면 검사 · ' + Math.round(i / 12 * 100) + '%'
        const done = wait('seeked')
        video.currentTime = video.duration * (i + .5) / 12
        await done
        if (film !== video) return
        frames.push(shoot())
      }
      await finish(video,video.duration,label)
    } catch {
      if (film === video) state.textContent = '영상을 읽지 못했어요. 다른 직접 링크나 MP4 파일을 선택해 주세요.'
    } finally {
      video.removeAttribute('src'); video.load()
      if (src.startsWith('blob:')) URL.revokeObjectURL(src)
    }
  }
  file.onchange = () => { if (file.files[0]) { url.value = ''; loadFilm(URL.createObjectURL(file.files[0]),file.files[0].name); file.value = '' } }
  const source = el('div', { className: 'source' },
    el('h2', {}, '1. 영상 불러오기'),
    el('div', { className: 'url-row' }, url, btn('불러오기', () => {
      if (!/^https:\/\//i.test(url.value.trim()) || !url.checkValidity()) throw Error('https로 시작하는 영상 주소를 입력해 주세요.')
      const id = youtubeId(url.value.trim())
      if (DEMO && (id || document.documentElement.dataset.public === '1')) { state.textContent = '체험판은 인터넷 주소의 영상을 읽지 않아요. 「예시 영상으로 체험하기」를 누르거나 내 기기의 영상을 골라 주세요.'; return }
      if (id) return youtube(id)
      file.value = ''; loadFilm(url.value.trim(), new URL(url.value).pathname.split('/').pop())
    }, 'main')),
    el('small', {}, '공개 유튜브 영상 또는 외부 재생이 허용된 MP4 링크를 넣어 주세요.'),
    el('label', { className: 'field' }, '또는 내 기기에서 선택', file),
    DEMO && btn('예시 영상으로 체험하기', () => {
      url.value = ''
      return loadFilm(new URL('./film.mp4', import.meta.url).href,'마인크래프트 건축 타임랩스')
    }))
  return [band(el('h1', {}, '설계까지 시키기'),
    el('p', { className: 'guide' }, '영상 정보와 12개 장면을 먼저 검사해요. 이 단계에서는 결제되지 않아요.'),
    el('div', { className: 'two', style: 'margin-top:22px' },
      el('div', { className: 'stackv' }, source, details, state),
      el('form', { on: { submit: e => e.preventDefault() } },
        el('h2', {}, '2. 설계 정보 (선택)'),
        el('label', { className: 'field' }, '집 이름', title),
        el('label', { className: 'field' }, '요청 사항', hint), quote, next)))]
}
// 주문서
// 약관을 읽고 오거나 뒤로 갔다 와도 적은 내용이 남게 합니다. 이 창을 닫거나 나가면 사라집니다.
let written = {}
const DRAFTNOTE = '초안이에요. 팔기 전에 빈칸을 채우고 전문가 확인을 받아야 해요.'
const policySheet = k => box(POLICY[k].title, el('p', { className: 'draft' }, DRAFTNOTE), ...POLICY[k].body.map(([h, l]) => el('section', {}, el('h4', {}, h), ...l.map(t => el('p', {}, t)))), el('div', { className: 'row' }, btn('닫기', shut, 'main')))
function checkout() {
  if (!cart) { // 새로고침해도 고르던 집은 이어 갑니다.
    let id; try { id = sessionStorage.getItem('ppada-shop.house') } catch {}
    const h = id && shop.find(v => v.id === id && v.state === 'on')
    if (h) cart = { type: 'shop', id: h.id, plan: h.plan, title: h.title, price: h.price }
  }
  try { cart?.type === 'shop' ? sessionStorage.setItem('ppada-shop.house', cart.id) : sessionStorage.removeItem('ppada-shop.house') } catch {}
  if (!cart) return [band(el('h2', {}, '먼저 집을 골라 주세요.'), el('p', {}, el('a', { href: '#build' }, '집 고르러 가기')), me && el('p', {}, '방금 주문했다면 ', el('a', { href: '#orders' }, '내 주문'), '에 있어요.'))]
  const free = cart.type === 'trial', c = cart, v = {}, err = el('p', { className: 'err', role: 'alert' }), radio = (n, val, t, s, on) => el('label', {}, el('input', { type: 'radio', name: n, id: n + '-' + val, value: val, checked: v[n] === val, on: { change: () => { v[n] = val; on?.() } } }), el('span', {}, t, el('small', {}, s))), tick = (id, ...t) => el('label', { className: 'check' }, el('input', { type: 'checkbox', id: 'agree-' + id }), el('span', {}, ...t)), xyz = el('div', { className: 'xyz', hidden: true }, ...['x', 'y', 'z'].map(k => el('input', { id: 'at-' + k, inputMode: 'numeric', placeholder: k.toUpperCase(), 'aria-label': k.toUpperCase() + ' 좌표', autocomplete: 'off' }))), player = el('input', { id: 'player', maxLength: 20, autocomplete: 'off', placeholder: '게임에서 보이는 이름' }), link = (h, t) => el('a', { href: '#' + h, target: '_blank', on: { click: e => { if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return; e.preventDefault(); policySheet(h) } } }, t)
  v.place = written.place || 'here'; v.mode = written.mode || (free ? 'creative' : undefined); v.kind = written.kind || (free ? 'friend' : undefined)
  xyz.hidden = v.place !== 'coords'; player.value = written.player || ''
  for (const input of xyz.children) input.value = written[input.id] || ''
  const rawMaterials = c.plan && raws(materials(c.plan))
  const need1 = c.plan && el('details', { className: 'matbox', hidden: v.mode !== 'survival' },
    el('summary', {}, '모아서 봇에게 줄 재료 ' + rawMaterials.length + '가지 보기'),
    el('p', { className: 'hint' }, RAWNOTE),
    matList(rawMaterials),
    el('section', { 'data-survival-preparation': '' },
      el('h3', {}, '봇이 쓰고 돌려주는 것'),
      matList(survivalPreparation(c.plan, 'survival').map(item => ({ ...item, name: rawName(item.id) })))
    )
  )
  const onMode = () => { if (need1) need1.hidden = v.mode !== 'survival' }
  const realmInput = el('input', {
    id: 'realm-id', maxLength: 128, autocomplete: 'off', disabled: v.kind !== 'realm', value: written.realm || '',
    'aria-describedby': 'realm-id-format'
  })
  const realmField = el('div', { hidden: v.kind !== 'realm' },
    el('label', { className: 'field' }, '렐름 ID', realmInput,
      el('small', { id: 'realm-id-format' }, '초대에 표시된 렐름 ID를 입력해 주세요. 글자, 숫자(0–9), 밑줄(_), 하이픈(-)을 1~128자까지 쓸 수 있어요.')))
  const amount = el('p', { className: 'checkout-amount', role: 'status' }, free ? '' : '결제 금액을 확인하고 있어요.')
  const action = el('button', { type: 'submit', className: 'main', disabled: true }, free ? '무료로 신청하기' : '결제하기')
  const buildNotice = el('p', {
    className: 'hint', role: 'status', hidden: true, 'data-build-status': ''
  })
  let buildReady = !free
  let buildCheckId = 0
  let updateAction = () => {}
  const checkBuild = async (quiet = false) => {
    const id = ++buildCheckId
    if (!quiet) {
      buildNotice.hidden = true
      buildNotice.textContent = ''
    }
    const { ready, message } = await get('/api/orders/build-status/' + v.kind)
      .catch(e => ({ ready: false, message: e.message }))
    if (id !== buildCheckId) return false
    buildReady = !!ready
    buildNotice.hidden = ready
    buildNotice.textContent = ready ? '' : free
      ? '선택한 ' + (v.kind === 'realm' ? '렐름' : '친구 월드') + '를 맡을 봇이 꺼져 있어요. 봇이 돌아올 때까지 기다려야 해요. 입력한 내용은 그대로 두고, 돌아오면 신청 버튼을 눌러 주세요.' + (message ? ' (' + message + ')' : '')
      : message || ''
    updateAction()
    return !!ready
  }
  const onWorld = () => {
    realmField.hidden = realmInput.disabled = v.kind !== 'realm'
    if (free) buildReady = false
    updateAction()
    checkBuild()
  }
  const drawNotice = c.type === 'video' && el('p', {
    className: 'hint', role: 'status', 'data-draw-status': ''
  }, '영상 주문이 가능한지 확인하고 있어요.')
  let quote
  let submitting = false
  let drawReady = !drawNotice
  let drawCheck
  updateAction = () => {
    action.disabled = submitting || (!free && !quote) || !drawReady || (free && !buildReady)
  }
  const pollBuild = () => {
    setTimeout(async () => {
      if (!buildNotice.isConnected) return
      if (!submitting) await checkBuild(true)
      pollBuild()
    }, 2000)
  }
  const checkDraw = () => drawCheck ||= (async () => {
    const { ready, message } = await get('/api/orders/draw-status').catch(() => ({
      ready: false, message: VIDEO_PAUSED_MESSAGE
    }))
    drawNotice.textContent = ready ? '' : message
    drawNotice.hidden = ready
    drawReady = ready
    updateAction()
    return ready
  })().finally(() => { drawCheck = null })
  const pollDraw = () => {
    setTimeout(async () => {
      if (!drawNotice.isConnected) return
      if (!submitting) await checkDraw()
      pollDraw()
    }, 2000)
  }
  const planSummary = c.plan && summary(c.plan)
  let planFacts = planSummary && facts(planSummary)
  const showQuote = next => {
    quote = next
    amount.textContent = paymentQuote(next)
    if (planFacts) {
      const updatedFacts = facts(planSummary, next.estimatedBuildMs)
      planFacts.replaceWith(updatedFacts)
      planFacts = updatedFacts
    }
    updateAction()
  }
  if (drawNotice) {
    checkDraw()
    pollDraw()
  }
  if (free) {
    checkBuild()
    pollBuild()
  }
  if (!free) {
    post('/api/orders/quote', { source: { type: c.type, id: c.id } })
      .then(showQuote)
      .catch(e => { amount.textContent = ''; err.textContent = e.message })
  }
  // 빠진 칸 바로 아래에 까닭을 적고 그 칸으로 데려갑니다.
  const lacking = (text, node) => {
    (node.closest('fieldset, .field') || node).after(err)
    err.textContent = text
    node.focus({ preventScroll: true })
    err.scrollIntoView({ block: 'center', behavior: 'instant' })
  }
  const submit = async () => {
    if (action.disabled) return
    submitting = true
    updateAction()
    err.textContent = ''
    action.before(err)
    let orderId
    try {
      if (drawNotice && !await checkDraw()) return
      const field = id => document.getElementById(id)
      if (!v.mode) return lacking('야생인지 크리에이티브인지 골라 주세요.', field('mode-survival'))
      if (!v.kind) return lacking('봇이 갈 월드를 골라 주세요.', field('kind-friend'))
      if (!await checkBuild()) return
      if (v.kind === 'realm' && !REALM_ID.test(realmInput.value.trim())) return lacking('렐름 ID와 입력 형식을 확인해 주세요.', realmInput)
      const wrong = v.place === 'coords' && [...xyz.children].find(input => !/^-?\d+$/.test(input.value.trim()))
      if (wrong) return lacking(wrong.placeholder + ' 좌표를 숫자로 적어 주세요.', wrong)
      if (!player.value.trim()) return lacking('게임 이름을 적어 주세요.', player)
      const unchecked = ['terms', 'age', 'start'].map(id => field('agree-' + id)).find(input => !input.checked)
      if (unchecked) return lacking('확인할 항목에 모두 체크해 주세요.', unchecked)
      const signInRequired = !me
      if (signInRequired && !await need()) return
      if (drawNotice && signInRequired && !await checkDraw()) return
      if (signInRequired && !await checkBuild()) return
      const at = i => { const n = document.getElementById('at-' + i).value.trim(); return /^-?\d+$/.test(n) ? +n : null }
      const on = i => document.getElementById('agree-' + i)?.checked === true
      const world = { mode: v.mode, kind: v.kind }
      if (world.kind === 'realm') {
        world.realmId = realmInput.value.trim()
      }
      const source = free ? { type: 'trial', id: c.id, extra: c.extra }
        : c.type === 'video' ? { type: 'video', frames: c.frames, meta: c.meta, title: c.title, hint: c.hint }
        : { type: c.type, id: c.id }
      const o = await post('/api/orders', {
        expectedPrice: quote?.price,
        source,
        world,
        place: v.place === 'coords' ? { how: 'coords', x: at('x'), y: at('y'), z: at('z') } : { how: 'here' },
        player: player.value,
        agree: { terms: on('terms'), privacy: on('terms'), age14: on('age'), adult: !free && on('age'), start: on('start') }
      })
      if (o.quote) {
        showQuote(o.quote)
        err.textContent = '금액이 바뀌었어요. 새 금액을 확인하고 다시 결제하기를 눌러 주세요.'
        return
      }
      orderId = o.id
      cart = null
      try { sessionStorage.removeItem('ppada-shop.house') } catch {} // 주문한 뒤 뒤로 가도 같은 주문서가 다시 열리지 않게 합니다.
      if (free) {
        await refresh()
        toast('무료 체험을 신청했어요.')
        go('order-' + o.id)
      } else {
        await pay(o.id, quote.price)
      }
    } catch (e) {
      if (orderId && e.code === 503) {
        firstPaymentFailure = { id: orderId, message: e.message }
        go('order-' + orderId)
      } else if (orderId) { go('order-' + orderId); toast(e.message) }
      else {
        err.textContent = e.message
        if (free && e.code === 503) { buildReady = false; await checkBuild() }
      }
    } finally {
      submitting = false
      updateAction()
    }
  }
  const remember = () => {
    written = { place: v.place, mode: v.mode, kind: v.kind, realm: realmInput.value, player: player.value, ...Object.fromEntries([...xyz.children].map(input => [input.id, input.value])) }
    c.agreed = [...form.querySelectorAll('.check input:checked')].map(input => input.id)
  }
  const form = el('form', { on: { input: () => remember(), change: () => remember(), submit: e => { e.preventDefault(); submit() } } },
    el('fieldset', {}, el('legend', {}, '어떤 월드인가요?'), el('div', { className: 'pick' }, radio('mode', 'survival', '야생', '재료를 봇에게 건네주세요.', onMode), radio('mode', 'creative', '크리에이티브', '재료가 없어도 돼요.', onMode)), need1),
    el('fieldset', {}, el('legend', {}, '봇이 어디로 갈까요?'), el('div', { className: 'pick' }, radio('kind', 'friend', '내 월드', '봇을 친구로 추가하고 월드를 켜 두세요.', onWorld), radio('kind', 'realm', '렐름', '렐름 멤버에 봇을 추가해 주세요.', onWorld)), realmField),
    el('fieldset', {}, el('legend', {}, '지을 자리'), el('div', { className: 'pick' }, radio('place', 'here', '내가 서 있는 곳', '바라보는 쪽 3칸 앞에 지어요.', () => xyz.hidden = true), radio('place', 'coords', '좌표로 정하기', 'Y는 발이 놓이는 높이예요.', () => xyz.hidden = false)), xyz, el('p', { className: 'hint' }, '평평하고 비어 있어야 해요. 다른 블록이 있으면 부수지 않고 그냥 나와요.')),
    el('label', { className: 'field' }, '게임 이름', player, el('small', {}, '마인크래프트에서 내 머리 위에 보이는 이름이에요. 띄어쓰기까지 똑같이 적어 주세요.')),
    el('fieldset', {}, el('legend', {}, '확인해 주세요'), tick('terms', link('terms', '이용약관'), '과 ', link('privacy', '개인정보처리방침'), '에 동의해요.'), tick('age', free ? '만 14세 이상이에요.' : '만 14세 이상이고, 미성년자라면 보호자가 이 결제에 동의했어요.'), tick('start', free ? '무료 체험은 한 번이고, 짓기 시작하면 다시 신청할 수 없는 것을 확인했어요.' : c.type === 'video' ? '도면을 받은 뒤에는 도면 몫이, 짓기 시작한 뒤에는 전액이 단순 변심으로 환불되지 않는 것을 확인했어요.' : '짓기 시작한 뒤에는 단순 변심으로 환불되지 않는 것을 확인했어요.')), !free && amount, buildNotice, drawNotice, err, action)
  for (const id of c.agreed || []) form.querySelector('#' + id).checked = true
  return [band(free && stepBar(TRY, 1), el('h1', {}, free ? '무료 체험 신청' : '주문하기'), el('div', { className: 'two sheet2', style: 'margin-top:22px' }, form,
    el('div', { className: 'stackv' }, c.plan ? scene(c.plan) : el('div', { className: 'shots' }, c.frames.slice(0, 6).map(f => el('img', { src: 'data:image/jpeg;base64,' + f.data, alt: '고른 장면', style: 'border-radius:8px' }))), el('h3', {}, c.title), free && el('h2', {}, '무료'), free && el('p', { className: 'hint' }, c.extra.length ? '내가 더한 블록 ' + num(c.extra.length) + '개가 들어 있어요.' : '원래 설계도 그대로 지어요.'), planFacts)))]
}
async function pay(id, expectedPrice) {
  if (paymentReturn?.id === id) {
    go('order-' + id)
    return
  }
  const p = await post('/api/orders/' + id + '/pay', { expectedPrice })
  if (p.quote) {
    go('order-' + id)
    toast('금액이 바뀌었어요. 새 금액을 확인하고 다시 결제하기를 눌러 주세요.')
    return
  }
  if (location.hash !== '#order-' + id) go('order-' + id)
  if (p.provider === 'toss') {
    if (!globalThis.TossPayments) await new Promise((ok, no) => document.head.append(el('script', { src: 'https://js.tosspayments.com/v2/standard', onload: ok, onerror: () => no(Error('결제창을 불러오지 못했어요.')) })))
    const failUrl = new URL('/pay/fail', location.origin)
    failUrl.searchParams.set('order', id)
    try {
      await TossPayments(p.clientKey).payment({ customerKey: p.customer }).requestPayment({ method: 'CARD', amount: { currency: 'KRW', value: p.amount }, orderId: p.payNo, orderName: p.name, successUrl: location.origin + '/pay/ok?order=' + encodeURIComponent(id), failUrl: failUrl.href })
    } catch (e) {
      if (!isPaymentClosed(e?.code)) throw e
    }
    return
  }
  const key = async a => sim ? sim.window(p.payNo, a) : (await post('/api/test/window', { orderId: p.payNo, amount: a })).paymentKey, conf = (k, a) => post('/api/pay/confirm', { paymentKey: k, orderId: p.payNo, amount: a }), res = el('p', { className: 'err', role: 'status' })
  box('시험 결제창', el('p', {}, '진짜 결제사 화면이 아니에요. 카드 정보를 묻지 않고, 돈도 나가지 않아요.'), el('p', {}, p.name), el('h2', {}, won(p.amount)), res, el('div', { className: 'row' }, btn('그만두기', shut), btn('시험 결제 승인', async () => { try { const paymentKey = await key(p.amount); const payment = { paymentKey, orderId: p.payNo, amount: p.amount }; rememberPayment(payment, id); const o = await checkPayment('confirm', payment); shut(); toast('결제가 끝났어요.'); go('order-' + o.id) } catch (e) { res.textContent = e.message; if (paymentReturn?.id === id) { shut(); go('order-' + id); toast(e.message) } } }, 'main')), document.documentElement.dataset.public !== '1' && el('details', {}, el('summary', {}, '속임수를 막는지 시험해 보기'), el('p', { className: 'hint' }, '손님이 금액을 바꿔 보내면 서버가 승인하지 않아야 해요.'), btn('100원으로 바꿔 보내기', async () => { try { await conf(await key(100), 100); res.textContent = '막지 못했어요!' } catch (e) { res.textContent = '막았어요: ' + e.message } })))
}
// 내 주문
async function orders() { if (!me) return [band(el('h2', {}, '로그인하면 주문을 볼 수 있어요.'), el('p', { style: 'margin-top:14px' }, btn('로그인', () => login(), 'main')))]; const l = await get('/api/orders'); return [band(el('h1', {}, '내 주문'), l.length ? el('div', { className: 'orders' }, l.map(o => el('a', { href: '#order-' + o.id }, el('b', {}, o.source.title), el('span', { className: 'state' }, o.label), el('small', {}, o.no + ' · ' + (o.world.mode === 'survival' ? '야생' : '크리에이티브'))))) : el('p', { style: 'margin-top:16px' }, '아직 주문이 없어요. ', el('a', { href: '#home' }, '집 고르러 가기')), btn('회원 탈퇴', withdraw, 'plain orders-withdraw'))] }
const STEP = { awaiting_payment: '결제', extracting: '설계도', review: '설계도', confirm: '설계도', invite: '봇 초대', queued: '봇 초대', joining: '봇 초대', materials: '봇 초대', ready: '봇 초대', building: '짓는 중' }, clock = t => new Date(t).toLocaleString('ko-KR', { month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' })
async function orderPage(id, paymentFailure) {
  if (!me) return [band(el('h2', {}, '로그인하면 주문을 볼 수 있어요.'), btn('로그인', () => login(), 'main'))]
  const generation = page
  let preview, pending = false
  let all = false, o = await get('/api/orders/' + id), view = null, seq = null, shown = '', key = ''; const top = el('div'), act = el('div', { className: 'stackv' }), pic = el('div'), log = el('ul', { className: 'log' }), more = btn('기록 모두 보기', () => { all = !all; show() }, 'plain'), game = el('div'), path = '/api/orders/' + id
  const doit = async (what, body) => { o = { ...o, ...await post(path + '/' + what, body) }; await tick(true) }
  const needsBuild = () => o.state === 'awaiting_payment' && !o.payStatus
  const needsDraw = () => needsBuild() && o.source.type === 'video'
  let buildStatus = { ready: false }
  let checkingBuild = false
  let drawStatus = { ready: false, message: '영상 주문이 가능한지 확인하고 있어요.' }
  let checkingDraw = false
  const blockPayment = message => {
    if (needsDraw() && message === VIDEO_PAUSED_MESSAGE) {
      drawStatus = { ready: false, message }
    } else {
      buildStatus = { ready: false, message }
    }
  }
  if (paymentFailure) blockPayment(paymentFailure)
  const retryPayment = async () => {
    try {
      await pay(id, o.price)
    } catch (e) {
      if (e.code !== 503 || !needsBuild()) throw e
      if (generation !== page) return
      blockPayment(e.message)
      show()
    }
  }
  async function checkBuild() {
    if (!needsBuild() || checkingBuild) return
    checkingBuild = true
    const previousStatus = buildStatus
    const kind = o.world.kind
    try {
      const status = await get('/api/orders/build-status/' + kind)
        .catch(e => ({ ready: false, message: previousStatus.message || e.message }))
      if (generation !== page || !needsBuild() || o.world.kind !== kind || buildStatus !== previousStatus) return
      buildStatus = status
      show()
    } finally {
      checkingBuild = false
    }
  }
  async function checkDraw() {
    if (!needsDraw() || checkingDraw) return
    checkingDraw = true
    const previousStatus = drawStatus
    try {
      const status = await get('/api/orders/draw-status').catch(() => ({
        ready: false, message: VIDEO_PAUSED_MESSAGE
      }))
      if (generation !== page || !needsDraw() || drawStatus !== previousStatus) return
      drawStatus = status
      show()
    } finally {
      checkingDraw = false
    }
  }
  function acts(modeRetry) {
    const S = o.state, b = [], free = o.source.type === 'trial', cancel = o.canDrop ? btn('체험 그만두기', async () => { if (await ask('체험을 그만둘까요?', '짓기 전이라 나중에 다시 신청할 수 있어요.', '그만두기', 'bad')) { await post(path + '/cancel'); await refresh(); key = ''; await tick(true) } }, 'plain') : o.refundable || S === 'awaiting_payment' ? btn(S === 'awaiting_payment' ? '주문 취소' : '취소하고 환불받기', async () => { if (await ask(S === 'awaiting_payment' ? '주문을 취소할까요?' : won(o.refundable) + '을 돌려받을까요?', S === 'awaiting_payment' ? '결제하지 않은 주문이 사라져요.' : o.refundable < o.paid ? '도면을 이미 드려서 도면 몫 ' + won(o.parts.draw) + '을 빼고 돌려드려요.' : '결제하신 전액을 돌려드려요.', '취소하기', 'bad')) await doit('cancel') }, 'plain') : null, trouble = btn('문제 알리기', async () => { const t = await write('어떤 문제인가요?', '운영자가 보고 다시 짓거나 환불해 드려요.', '보내기'); if (t) await doit('report', { text: t }) }, 'plain')
    const planVersion = o.planVersion ?? 0
    let calm = '', t = o.label, k = []
    if (S === 'awaiting_payment') k = [el('p', {}, o.payStatus === 'mismatch' ? '결제 정보가 달라 전액 취소를 확인하고 있어요. 다시 결제하지 마세요.' : o.payStatus ? '결제사에 확인하고 있어요. 돈이 나갔다면 자동으로 이어져요.' : '아직 돈이 나가지 않았어요. 결제하면 시작해요.'), el('p', {}, paymentQuote(o, o.timedBilling ? o.plan?.minutes : undefined)), !o.payStatus && btn('결제하기', retryPayment, 'dark')]
    else if (S === 'canceled' && o.payStatus === 'canceled') { calm = ' calm'; k = [el('p', {}, '결제사가 전액 취소를 확인했어요. 카드사 화면에는 며칠 뒤 보일 수 있어요.')] }
    else if (S === 'extracting') k = [el('p', {}, '분석한 부분부터 입체로 표시해요. 도면이 수정되면 이미 놓인 블록도 바뀔 수 있어요.')]; else if (S === 'review') k = [el('p', {}, '초안이 준비됐어요. 검수가 끝난 후 건축 여부를 결정할 수 있어요.')]
    else if (S === 'confirm') k = [el('p', {}, '도면을 돌려 보고 내 집이 맞는지 확인해 주세요.'), el('div', { className: 'row' }, btn('맞아요, 이대로 지어 주세요', () => doit('accept', { planVersion }), 'dark'), btn('고칠 곳이 있어요', async () => { const x = await write('어디를 고칠까요?', '두 번까지 고쳐 드려요. 지금까지 ' + o.fixes + '번.', '보내기'); if (x) await doit('fix', { text: x }) }))]
    else if (S === 'invite') k = [el('div', { className: 'botname' }, el('span', {}, '봇 이름'), el('b', {}, info.bot), btn('복사', async () => { try { await navigator.clipboard.writeText(info.bot); toast('봇 이름을 복사했어요.') } catch { toast('이름을 길게 눌러 복사해 주세요.') } })), el('ol', {}, ...(o.world.kind === 'friend' ? ['게임에서 이 이름을 찾아 친구로 추가해 주세요.', '월드 설정의 멀티플레이를 켜고 “친구만” 이상으로 열어 주세요. “초대 전용”이면 봇이 못 들어가요.', '월드를 켜 두고 아래 단추를 눌러 주세요.'] : ['렐름 멤버에 이 이름을 추가해 주세요. 초대 링크는 보내지 마세요.', '봇이 블록을 놓을 수 있게 “멤버” 권한으로 해 주세요.', '렐름에 들어가서 아래 단추를 눌러 주세요.']).map(x => el('li', {}, x))), modeRetry && el('p', { role: 'status', 'data-mode-retry': '' }, modeRetry), btn('초대했어요, 봇 불러 주세요', () => doit('invited'), 'dark'), free && el('p', { className: 'hint' }, '짓기 전에는 그만둬도 다시 신청할 수 있어요.')]
    else if (S === 'queued') k = [el('p', {}, o.line ? '앞에 ' + o.line + '채가 있어요. 차례가 되면 봇이 들어가요. 월드를 켜 두세요.' : '바로 다음 차례예요. 월드를 켜 두세요.')]; else if (S === 'joining') k = [el('p', {}, '곧 월드에 나타나요.')]
    else if (S === 'materials') {
      const extra = o.extra ?? []
      const { available, missing } = reservePreparation(o.got, extra)
      const extraGot = Object.fromEntries(extra.map(({ id, need }) => [id, need - (missing.get(id) ?? 0)]))
      k = [
        el('p', {}, o.short.length ? '아직 ' + o.short.length + '가지가 모자라요. 봇 앞에서 물건을 던져 주면 봇이 주워서 세어요.' : '세고 있어요.'),
        el('p', { className: 'hint' }, RAWNOTE),
        matList(o.materials, available),
        extra.length > 0 && el('section', { 'data-survival-preparation': '' },
          el('h3', {}, '봇이 쓰고 돌려주는 것'),
          matList(extra.map(item => ({ ...item, name: rawName(item.id) })), extraGot))
      ]
    }
    else if (S === 'ready') k = [el('p', {}, (o.place.how === 'here' ? '지을 곳을 바라보고 서 주세요. 3칸 앞부터 지어요.' : '좌표 ' + [o.place.x, o.place.y, o.place.z].join(', ') + '에 지어요.') + (free ? ' 시작하면 봇이 짓는 모습을 볼 수 있어요.' : ' 시작한 뒤에는 단순 변심으로 환불되지 않아요.')), btn('짓기 시작', async () => { if (await ask('지금 지을까요?', free ? '무료 체험은 한 번이라 시작하면 다시 신청할 수 없어요.' : '시작하면 단순 변심으로는 환불되지 않아요. 저희 잘못으로 못 끝내면 전액 돌려드려요.', '시작')) await doit('start') }, 'dark')]
    else if (S === 'building') { const p = o.progress || { done: 0, all: 1 }, pct = Math.floor(p.done / p.all * 100); t = p.again ? '빠진 블록을 다시 놓는 중' : '짓는 중 ' + pct + '%'; k = [el('div', { className: 'bar', role: 'progressbar', 'aria-valuenow': pct, 'aria-valuemin': 0, 'aria-valuemax': 100 }, el('i', { style: 'width:' + pct + '%' })), el('p', {}, num(p.done) + ' / ' + num(p.all) + '칸' + (o.left == null ? '' : ' · ' + (o.left < 60 ? '1분 안에 끝나요' : '약 ' + Math.ceil(o.left / 60) + '분 남았어요'))), el('p', { className: 'hint' }, '월드를 켜 두고, 집 지을 자리에서 비켜 서 주세요.')] }
    else if (S === 'done') k = [free && el('div', { className: 'kpi' }, [[num(o.plan.blocks) + '칸', '지은 블록'], [num(o.source.extra) + '개', '내가 더한 블록'], ['0원', '결제']].map(([a, b]) => el('div', {}, el('b', {}, a), b))), el('p', {}, '도면의 모든 칸을 하나씩 확인했어요. ' + num(o.plan.blocks) + '칸 가운데 빠진 칸이 없어요.'), free && el('p', {}, '체험이 끝났어요. 마음에 들면 다른 집도 맡겨 주세요.'), btn('다른 집 보기', () => go('build'), free ? 'dark' : '')]; else if (S === 'problem') { calm = ' calm'; k = [el('p', {}, o.why || ''), el('p', { className: 'hint' }, free ? '운영자가 확인하고 이어서 지어 드릴게요.' : '운영자가 확인하고 있어요. 다시 짓거나 돌려드릴게요.')] } else if (S === 'refunded' || S === 'refunding' || S === 'canceled') { calm = ' calm'; const back = o.refunds.filter(r => r.status === 'done').reduce((s, r) => s + r.amount, 0); k = [el('p', {}, back ? won(back) + '을 돌려드렸어요. 카드사 화면에는 며칠 뒤 보일 수 있어요.' : S === 'canceled' ? free ? '짓기 전에 그만뒀어요. 언제든 다시 신청할 수 있어요.' : '돈은 나가지 않았어요.' : '결제사에 환불을 요청했어요.'), free && !info.trial.used && btn('다시 체험하기', () => go('house-' + o.source.id), 'dark')] }
    if (o.entryBlocked === 'build-bot-offline') {
      k = [
        el('p', { role: 'status', 'data-entry-blocked': '' },
          '담당 시공 봇이 꺼져 지금은 입장할 수 없어요. 봇이 돌아오면 같은 주문에서 다시 시도할 수 있어요.'),
        modeRetry && el('p', { 'data-mode-retry': '' }, modeRetry)
      ]
    }
    if (S === 'invite' && o.canEditRealmId) {
      const input = el('input', { type: 'text', value: o.world.realmId ?? '', 'data-realm-id-input': '' })
      const save = btn('ID 저장', async () => {
        const realmId = input.value.trim()
        if (!REALM_ID.test(realmId)) {
          input.focus()
          toast('렐름 ID를 다시 확인해 주세요.')
          return
        }
        await doit('realm-id', { realmId })
        input.value = o.world.realmId
      }, '', { 'data-realm-id-save': '' })
      k.unshift(el('div', { className: 'stackv' }, el('label', { className: 'field' }, '렐름 ID', input), save))
    }
    const buildBlocked = needsBuild() && !buildStatus.ready
    const drawBlocked = needsDraw() && !drawStatus.ready
    if (buildBlocked || drawBlocked) {
      const payment = k.pop()
      payment.disabled = true
      if (buildBlocked && buildStatus.message) {
        k.push(el('p', { className: 'hint', role: 'status', 'data-build-status': '' }, buildStatus.message))
      }
      if (drawBlocked) {
        k.push(el('p', { className: 'hint', role: 'status', 'data-draw-status': '' }, drawStatus.message))
      }
      k.push(payment)
    }
    act.replaceChildren(el('div', { className: 'now-box' + calm }, el('h2', {}, t), ...k), el('div', { className: 'row' }, cancel, ['confirm', 'invite', 'queued', 'materials', 'ready', 'building', 'done'].includes(S) && trouble))
  }
  const materialBox = el('details', { className: 'matbox' }, el('summary', {}, '재료표'))
  let materialKey = ''
  function show() {
    pic.dataset.state = o.state
    const names = o.source.type === 'trial' ? TRY : o.source.type === 'video' ? ['결제', '설계도', '봇 초대', '짓는 중', '완료'] : ['결제', '봇 초대', '짓는 중', '완료'], i = o.state === 'done' ? names.length : names.indexOf(STEP[o.state])
    top.replaceChildren(...[i >= 0 && stepBar(names, i), el('h1', {}, o.source.title), el('p', { className: 'hint' }, o.no + ' · ' + (o.world.mode === 'survival' ? '야생' : '크리에이티브') + ' · ' + (o.world.kind === 'friend' ? '내 월드' : '렐름'))].filter(Boolean))
    if (o.world.kind === 'realm' && o.world.realmId) {
      top.append(el('p', { className: 'hint', 'data-order-realm': '' }, '지정한 렐름 · ' + o.world.realmId))
    }
    if (o.partialRefund) {
      top.append(
        el('p', { className: 'hint' }, '원래 결제액 ' + won(o.paid)),
        el('p', { className: 'hint' }, '돌려받은 금액 ' + won(o.partialRefund.refunded)),
        el('p', { className: 'hint' }, '남은 결제액 ' + won(o.partialRefund.netPaid))
      )
    } else if (o.payStatus === 'paid' && o.paid > 0 && !['canceled', 'refunding', 'refunded'].includes(o.state)) {
      top.append(el('p', { className: 'hint' }, '결제 완료 · ' + won(o.paid)))
    }
    const readiness = [needsBuild() ? buildStatus : null, needsDraw() ? drawStatus : null]
    const targetMode = o.world.mode === 'survival' ? '야생' : '크리에이티브'
    const guidance = `월드 모드를 ${targetMode} 모드로 바꾼 뒤 현재 주문에서 봇을 다시 초대해 주세요.`
    const modeRetry = o.state === 'invite' && o.events.findLast(event => event.by === '시스템')?.text === guidance
      ? guidance : ''
    const k = JSON.stringify([o.state, o.got, o.materials, o.extra, o.short, o.progress, o.line, o.refunds, o.payStatus, o.fixes, o.why, o.planVersion, o.left, readiness, modeRetry, o.entryBlocked, o.canEditRealmId, o.world.realmId]); if (k !== key) { key = k; acts(modeRetry) }
    more.hidden = o.events.length <= 3; more.textContent = all ? '접기' : '기록 모두 보기'; log.replaceChildren(...[...o.events].reverse().slice(0, all ? 30 : 3).map(e => el('li', {}, el('time', {}, clock(e.at)), el('span', {}, (e.by === '시스템' ? '' : e.by + ': ') + e.text))))
    if (o.source.type === 'video' && !o.drawing && ['extracting','review'].includes(o.state)) {
      if (!preview) {
        preview = createLivePreview({host:pic,scene,demo:DEMO})
        orderPage.cleanup = () => preview?.dispose()
      }
      preview.update(o)
      return
    }
    if (preview) { preview.dispose(); preview=null; pic.replaceChildren() }
    const drawingKey = o.drawing && JSON.stringify([o.planVersion, o.plan.blocks, o.drawing.title, o.fixes])
    if (!o.drawing) { shown = ''; view = seq = null; pic.replaceChildren() }
    else if (shown !== drawingKey) { shown = drawingKey; grown = -1; view = scene(o.drawing); const h = forBot(o.drawing), byKey = new Map(o.drawing.cells.map(c => [c.slice(0, 3).join(), c])); seq = buildOrder(cellsOf(h), o.drawing.ground).list.map(c => byKey.get([c.x, c.y, c.z].join())); view.ready = () => grow(); pic.replaceChildren(view, facts(o.plan, o.estimatedBuildMs), materialBox) } else grow()
    const nextMaterialKey = JSON.stringify([o.materials, o.extra, o.smeltingMinutes])
    if (o.drawing && materialKey !== nextMaterialKey) {
      materialKey = nextMaterialKey
      const list = matList(o.materials)
      if (o.extra?.length) {
        const preparation = el('section', { 'data-survival-preparation': '' },
          el('h3', {}, '봇이 쓰고 돌려주는 것'),
          el('div', { className: 'mats' }, o.extra.map(({ id, need }) =>
            el('div', {}, el('span', {}, rawName(id)), el('b', {}, num(need) + '개')))),
          o.smeltingMinutes && el('p', { className: 'hint', 'data-smelting-time': '' },
            `굽는 데 약 ${num(o.smeltingMinutes)}분`))
        materialBox.replaceChildren(materialBox.firstElementChild, list, preparation)
      } else materialBox.replaceChildren(materialBox.firstElementChild, list)
    }
    if (sim) gameBox()
  }
  let grown = -1; const grow = () => { const v = view?.voxel; if (!v || !seq) return; const n = o.state === 'building' && o.progress ? Math.round(seq.length * o.progress.done / o.progress.all) : seq.length; if (n === grown) return; grown = n; const [w, , d] = size(o.drawing.cells); v.set(n >= seq.length ? o.drawing.cells : seq.slice(0, n), { area: [w, d], base: o.drawing.ground || 0 }) }
  let gk = ''; function gameBox() { // 시연에서만: 게임 속에서 할 일을 단추로 대신합니다.
    const w = ['invite', 'queued', 'joining', 'materials', 'ready', 'building'].includes(o.state) && sim.world(o), k = w ? o.state + w.open + JSON.stringify(o.got) + w.blocked : ''; if (k === gk) return; gk = k; if (!w) return game.replaceChildren()
    const lack = m => Math.max(0, m.need - (w.bag[m.id] || 0)), first = o.materials?.length && o.drawing.cells[0]
    const supplies = new Map()
    for (const { id, need } of [...(o.materials ?? []), ...(o.extra ?? [])]) {
      supplies.set(id, (supplies.get(id) || 0) + need)
    }
    const give = fraction => {
      for (const [id, need] of supplies) w.give(id, Math.floor(lack({ id, need }) * fraction))
    }
    game.replaceChildren(el('div', { className: 'game' }, el('b', {}, '게임 속 흉내 내기 (시연에만 있어요)'), o.state === 'materials' ? el('div', { className: 'row' }, btn('재료 절반만 건네기', () => give(0.5)), btn('재료 모두 건네기', () => give(1))) : ['invite', 'queued'].includes(o.state) ? el('div', { className: 'row' }, btn(w.open ? '월드를 초대 전용으로 닫기' : '월드 다시 열기', () => { w.open = !w.open; gameBox() }), btn(w.blocked ? '막은 블록 치우기' : '지을 자리에 다른 블록 놓기', () => { const at = first.slice(0, 3).join(); w.blocked ? w.blocks.delete(at) : w.blocks.set(at, '남의 블록'); w.blocked = !w.blocked; gameBox() })) : el('p', { className: 'hint' }, o.state === 'building' ? '가끔 블록이 안 놓이게 해 두었어요. 봇이 검사에서 찾아 다시 놓는지 보세요.' : '봇이 모의 월드에 있어요.')))
  }
  async function tick(force=false) {
    if (pending && !force) return
    const request = pending = {}
    try {
      const fresh = await get(path)
      if (generation !== page || pending !== request) return
      o = fresh; show()
      void checkBuild()
      void checkDraw()
    } catch (e) { if (generation===page) toast(e.message) }
    finally { if (pending===request) pending=false }
  }
  if (generation!==page) return []
  show(); timer = setInterval(() => document.hidden || tick(), DEMO ? 450 : 1000)
  void checkBuild()
  void checkDraw()
  const detail = band(top, el('div', { className: 'two watch', style: 'margin-top:18px' }, el('div', { className: 'stackv' }, act, game, el('div', { className: 'past' }, el('h3', { style: 'margin-bottom:8px' }, '진행 기록'), log, more)), pic))
  detail.dataset.view = 'order'
  return [detail]
}
// 운영
let tab = 'orders'
function operationsSummary(data) {
  return el('div', { className: 'kpi' }, ...adminSummary(data, won).map(([value, label]) =>
    el('div', {}, el('b', {}, value), label)))
}
function adminOrderSearch(findOrder) {
  const input = el('input', { id: 'admin-order-no', type: 'search', autocomplete: 'off', spellcheck: false })
  const result = el('p', { id: 'admin-order-search-result', role: 'status' })
  const submit = event => {
    event.preventDefault()
    const order = findOrder(input.value)
    result.replaceChildren(order
      ? el('a', { href: '#admin-' + order.id }, order.no + ' · ' + order.source.title)
      : '일치하는 주문이 없어요.')
  }
  return el('form', { on: { submit }, style: 'margin-bottom:24px' },
    el('label', { className: 'field' }, '주문번호', input),
    el('button', { className: 'btn', type: 'submit' }, '검색'),
    result)
}
async function admin() {
  if (!me?.admin) return [band(el('h2', {}, '운영자만 볼 수 있어요.'), !me && btn('로그인', () => login(), 'main'))]
  const body = el('div'), head = el('div'); let d, last = ''; const T = [['orders', '주문'], ['queue', '대기줄과 봇'], ['shop', '판매 목록'], !DEMO && ['todo', '열기 전 할 일']].filter(Boolean), tabs = el('div', { className: 'tabs', role: 'tablist' })
  const paint = force => { const live = d.orders.filter(o => !['done', 'refunded', 'canceled', 'awaiting_payment'].includes(o.state)), mine = d.orders.filter(o => ['review', 'problem'].includes(o.state)); head.replaceChildren(operationsSummary(d), el('div', { className: 'kpi' }, ...[[mine.length + '건', '내가 볼 주문'], [live.length + '건', '진행 중']].map(([a, b]) => el('div', {}, el('b', {}, a), b)))); tabs.replaceChildren(...T.map(([k, t]) => btn(t, () => { tab = k; last = ''; paint(true) }, k === tab ? 'on' : '', { role: 'tab', 'aria-selected': k === tab }))); const k = tab + JSON.stringify(tab === 'orders' ? [d.orders.map(o => [o.id, o.state]), d.jobs.map(j => [j.no, j.state])] : tab === 'queue' ? [d.jobs, d.workers.map(w => [w.id, w.on, w.job])] : tab === 'shop' ? d.shop : 0); if (k !== last || force) { last = k; body.replaceChildren(...({ orders: aOrders, queue: aQueue, shop: aShop, todo: aTodo }[tab])(d, load)) } }
  const search = adminOrderSearch(input => findAdminOrderByNumber(d.orders, input))
  const load = async () => {
    d = await get('/api/admin/all')
    paint()
  }
  tabs.addEventListener('click', () => { search.hidden = tab !== 'orders' })
  search.hidden = tab !== 'orders'
  await load()
  timer = setInterval(() => document.hidden || $('box').open || load().catch(() => {}), DEMO ? 1000 : 4000)
  return [band(el('h1', {}, '운영'), head, tabs, search, body)]
}
const aOrders = d => {
  const { waiting, problems, other } = adminOrderGroups(d)
  const row = o => el('a', { href: '#admin-' + o.id }, el('b', {}, o.source.title), el('span', { className: ['review', 'problem'].includes(o.state) ? 'tag wait' : 'state' }, o.label), el('small', {}, o.no + ' · ' + o.email + ' · ' + ({ shop: '목록', design: '직접 설계', video: '영상', trial: '무료 체험' })[o.source.type] + ' · ' + (o.world.mode === 'survival' ? '야생' : '크리에이티브') + ' · ' + clock(o.at)))
  const list = (title, orders) => el('section', { style: 'margin-bottom:24px' },
    el('h3', {}, title),
    orders.length ? el('div', { className: 'orders', style: 'margin:0' }, orders.map(row)) : el('p', { className: 'hint' }, '없음'))
  return [list('대기 주문', waiting), list('문제 주문', problems), ...(other.length ? [list('그 밖의 주문', other)] : [])]
}
const aQueue = d => [el('h3', {}, '작업자'), d.workers.length ? el('ul', { className: 'todo' }, d.workers.map(w => el('li', {}, el('span', {}, el('i', { className: 'dot' + (w.on ? ' on' : '') }), el('b', {}, w.id), ' · ' + (w.on ? w.job ? '일하는 중' : '기다리는 중' : '꺼짐')), el('small', {}, '맡은 일: ' + w.kinds.map(k => k === 'draw' ? '도면' : '건축').join(', ') + ' · 마지막 연락 ' + clock(w.seen))))) : el('p', { className: 'hint' }, 'PC에서 작업자를 켜면 여기에 나타나요.'), el('h3', { style: 'margin-top:26px' }, '기다리는 일'), d.jobs.length ? el('div', { className: 'scroll' }, el('table', {}, el('thead', {}, el('tr', {}, ...['순서', '일', '주문', '상태', '시도'].map(t => el('th', {}, t)))), el('tbody', {}, d.jobs.map((j, i) => el('tr', {}, el('td', {}, i + 1), el('td', {}, j.kind === 'draw' ? '도면' : '건축'), el('td', {}, j.no), el('td', {}, j.state === 'leased' ? '하는 중 · ' + j.worker : '대기'), el('td', {}, j.tries + '번')))))) : el('p', { className: 'hint' }, '기다리는 일이 없어요.')]
const SHOPSTATE = { on: '판매 중', show: '구경만 가능', wait: '판매 대기', off: '판매 멈춤', drawing: 'AI가 설계하는 중', failed: '설계 실패' }
function aShop(d, load) {
  const file = el('input', { id: 'shop-file', type: 'file', accept: '.json,application/json', on: { change: async () => { try { const r = await post('/api/admin/shop', { file: JSON.parse(await file.files[0].text()) }); toast(r.length + '채를 판매 대기로 넣었어요.'); await load() } catch (e) { toast(e instanceof SyntaxError ? '도면 파일이 아니에요.' : e.message) } file.value = '' } } })
  const sell = async h => { let rights = ['own', 'permitted'].includes(h.rights) ? h.rights : ''; const proof = el('textarea', { id: 'sell-proof', rows: 2, maxLength: 300, placeholder: '예: 2026-12-27 채널 주인이 메일로 판매를 허락함', value: h.proof || '' }), pr = el('label', { className: 'field', hidden: rights !== 'permitted' }, '누구에게 어떻게 허락받았나요?', proof), r = (v, t) => el('label', { className: 'check' }, el('input', { type: 'radio', name: 'sell', id: 'sell-' + v, checked: rights === v, on: { change: () => { rights = v; pr.hidden = v !== 'permitted' } } }), t); box('이 집을 팔아도 되나요?', el('p', { className: 'hint' }, '남의 영상을 보고 옮긴 도면은 만든 사람에게 판매 허락을 받아야 해요.'), r('own', '처음부터 내가 설계했어요'), r('permitted', '만든 사람에게 판매 허락을 받았어요'), pr, el('div', { className: 'row' }, btn('닫기', shut), btn('판매 시작', async () => { await post('/api/admin/shop/' + h.id, { on: true, rights, proof: proof.value }); shut(); await fresh(); await load(); toast('판매를 시작했어요.') }, 'main'))) }
  const idea = () => { const t = el('input', { id: 'idea-title', maxLength: 40, placeholder: '예: 눈 덮인 산장' }), b = el('textarea', { id: 'idea-brief', rows: 4, maxLength: 600, placeholder: '예: 중세 느낌, 2층, 가로 13칸, 가문비나무와 조약돌, 뾰족지붕, 굴뚝' }); box('AI로 새 집 설계', el('p', { className: 'hint' }, '분위기만 적어 주세요. 특정 영상이나 남의 집을 그대로 옮기지 않고 새로 설계해요.'), el('label', { className: 'field' }, '집 이름', t), el('label', { className: 'field' }, '분위기, 크기, 재료', b), el('div', { className: 'row' }, btn('닫기', shut), btn('설계 맡기기', async () => { await post('/api/admin/idea', { title: t.value, brief: b.value }); shut(); await load(); toast('설계를 맡겼어요. 끝나면 판매 대기로 들어와요.') }, 'main'))) }
  const edit = async h => { const p = await get('/api/admin/shop/' + h.id); if (!p.plan) throw Error('이 시연에는 도면이 들어 있지 않아요.'); const root = el('div'), done = btn('저장', async () => { await post('/api/admin/shop/' + h.id, { plan: ed.plan() }); await fresh(); toast('저장했어요.'); go('admin') }, 'main'); let ed; main.replaceChildren(el('section', { className: 'band', style: 'padding-block:14px' }, el('div', { className: 'saver' }, el('h3', {}, h.title), el('span', { className: 'grow' }), btn('닫기', () => go('admin')), done), root)); clearInterval(timer); ed = editor(root, { plan: p.plan }); live.push(ed) }
  return [el('div', { className: 'row', style: 'margin-bottom:10px' }, btn('AI로 새 집 설계', idea, 'main'), el('label', { className: 'btn file' }, '도면 파일 가져오기', file)), el('p', { className: 'hint' }, '건축실에서 내보낸 도면 JSON이나 봇 폴더의 houses.json을 넣을 수 있어요. 가져온 도면은 모두 판매 대기로 들어가요. 블록이 6,000개를 넘는 집은 오래 걸려요.'), ...d.shop.map(h => { const on = shop.find(v => v.id === h.id); return el('div', { className: 'item' }, on ? thumb(on) : el('div', { className: 'none' }), el('div', {}, el('h3', {}, h.title), el('p', {}, el('span', { className: 'tag' + (h.state === 'on' ? ' on' : ['wait', 'show'].includes(h.state) ? ' wait' : '') }, SHOPSTATE[h.state]), h.blocks ? ' 블록 ' + num(h.blocks) + '개 · 약 ' + h.minutes + '분' : ''), el('small', {}, h.note || (h.rights === 'own' ? '직접 설계한 집' : h.proof || ''))), el('div', { className: 'row' }, h.blocks && h.blocks <= 6000 && btn('도면 고치기', () => edit(h)), h.state === 'on' ? btn('판매 멈춤', async () => { await post('/api/admin/shop/' + h.id, { on: false }); await fresh(); await load() }) : h.blocks && btn('판매 시작', () => sell(h), 'main'))) })]
}
const aTodo = () => adminTodoSections().map(s => el('section', { 'data-todo-section': s.key }, el('h3', {}, s.title), el('span', { className: 'tag' }, s.tag), el('ol', { className: 'todo' }, ...s.items.map(([a, b]) => el('li', {}, el('b', {}, a), el('span', { className: 'hint' }, b))))))
async function adminOrder(id, updated) {
  if (!me?.admin) return admin(); const o = updated?.id === id ? updated : await get('/api/orders/' + id); let ed = null; const p = '/api/admin/orders/' + id, again = async f => { await f; route() }, film = o.source.type === 'video' ? await get('/api/admin/frames/' + id) : [], root = el('div'), fix = ['review', 'problem'].includes(o.state) && o.source.type === 'video' && o.drawing, left = o.paid - o.refunds.filter(r => r.status !== 'failed').reduce((s, r) => s + r.amount, 0), amount = el('input', { id: 'refund-amount', inputMode: 'numeric', value: left, 'aria-label': '환불 금액', style: 'width:120px' }), why = el('input', { id: 'refund-why', placeholder: '사유', 'aria-label': '환불 사유', maxLength: 100 })
  if (fix) setTimeout(() => { ed = editor(root, { plan: o.drawing }); live.push(ed) })
  const save = async () => { if (ed) await post(p + '/plan', { plan: ed.plan() }) }
  return [band(el('p', {}, el('a', { href: '#admin' }, '← 주문 목록')), el('div', { className: 'head', style: 'margin-block:10px 18px' }, el('h1', {}, o.source.title), el('span', { 'data-state': o.state, className: 'tag' + (['review', 'problem'].includes(o.state) ? ' wait' : '') }, o.label)), el('p', {}, o.no + ' · ' + o.email + ' · 게임 이름 ' + o.player + ' · ' + (o.world.mode === 'survival' ? '야생' : '크리에이티브') + (o.place.how === 'coords' ? ' · ' + [o.place.x, o.place.y, o.place.z].join(', ') : ' · 손님이 서 있는 곳')), o.partialRefund && el('div', { 'data-admin-partial-refund': '' }, el('p', { className: 'hint' }, '돌려준 금액 ' + won(o.partialRefund.refunded)), el('p', { className: 'hint' }, '남은 결제액 ' + won(o.partialRefund.netPaid))), o.why && o.state === 'problem' && el('p', { className: 'err' }, o.why), o.source.rights && el('p', {}, '영상 권리: ' + (o.source.rights === 'own' ? '본인 영상' : '허락받음 · ' + o.source.proof)), o.source.hint && el('p', {}, '손님 설명: ' + o.source.hint), o.fix && el('p', { className: 'err' }, '고쳐 달라는 말: ' + o.fix), o.draft && el('p', { className: 'hint' }, 'AI 자신감 ' + o.draft.sure + '점 · ' + o.draft.note), o.ai.calls.length > 0 && el('p', { className: 'hint' }, 'AI 요금 ' + won(Math.round(o.ai.used)) + ' / 한도 ' + won(o.ai.cap) + ' · ' + o.ai.calls.map(c => c.model + ' ' + won(Math.round(c.won))).join(', ')),
    film.length > 0 && el('div', { className: 'shots', style: 'margin-block:16px;grid-template-columns:repeat(auto-fill,minmax(220px,1fr))' }, film.map(f => el('img', { src: 'data:image/jpeg;base64,' + f.data, alt: f.at + '초 장면', style: 'border-radius:8px;height:auto' }))), fix ? root : o.drawing && el('div', { style: 'max-width:640px;margin-block:16px' }, scene(Object.assign(o.drawing)), facts(o.plan)),
    el('div', { className: 'row', style: 'margin-block:18px' }, fix && btn('고친 도면 저장', async () => { await save(); toast('저장했어요.') }), o.state === 'review' && btn('영상과 맞아요, 손님에게 보내기', async () => { await save(); await again(post(p + '/approve')) }, 'main'), o.state === 'problem' && btn('다시 이어서 하기', () => again(post(p + '/back')), 'main'), o.state === 'problem' && o.doneAt && btn('문제없음, 완료로 돌리기', () => again(post(p + '/finish')))),
    left > 0 && !['refunding'].includes(o.state) && el('fieldset', { style: 'max-width:640px' }, el('legend', {}, '환불'), el('div', { className: 'row' }, amount, why, btn('돌려주기', async () => {
      const request = { amount: Number(amount.value), reason: why.value }
      box(won(request.amount) + '을 돌려줄까요?',
        el('p', {}, '한 번 돌려주면 되돌릴 수 없어요. 하던 작업도 멈춰요.'),
        el('div', { className: 'row' }, btn('아니요', shut), btn('돌려주기', async () => {
          await post(p + '/refund', request)
          if (location.hash === '#admin-' + id) await route()
        }, 'bad')))
    }, 'bad'))), el('h3', { style: 'margin-block:26px 8px' }, '기록'), el('ul', { className: 'log' }, [...o.events].reverse().map(e => el('li', {}, el('time', {}, clock(e.at)), el('span', {}, e.by + ': ' + e.text)))))]
}
const policy = k => [band(el('div', { className: 'doc' }, el('h1', {}, POLICY[k].title), el('p', { className: 'draft' }, DRAFTNOTE), ...POLICY[k].body.map(([h, l]) => el('section', {}, el('h3', {}, h), ...l.map(t => el('p', {}, t))))))]
const fresh = async () => { shop = await get('/api/shop') }
let videoDraft
function backLink(h) {
  const prev = h === 'house' ? ['build', '설계도 목록']
    : h === 'checkout' && cart?.type === 'shop' ? ['house-' + cart.id, '설계도 상세']
    : h === 'checkout' && cart?.type === 'trial' ? ['trial-' + cart.id, '블록 더하기']
    : h === 'trial' ? ['house-' + location.hash.slice(7), '설계도 상세']
    : h === 'checkout' && cart?.type === 'video' ? ['video', '영상 입력']
    : h === 'checkout' && cart?.from === 'sent' ? ['sent', '설계도 확인']
    : h === 'checkout' && cart ? ['design', '설계 편집']
    : h === 'order' ? ['orders', '내 주문']
    : ['services', '서비스 선택']
  document.querySelector('#top .back')?.remove()
  $('top').prepend(el('a', { className: 'back', href: '#' + prev[0] }, '← ' + prev[1]))
}
async function route(updatedOrder) {
  orderPage.cleanup?.(); orderPage.cleanup=null
  main.querySelector('.film')?.pause()
  home.cleanup?.(); home.cleanup = null
  const mine = ++page; clearInterval(timer); for (const v of live) v.free(); live = []; const [h, ...r] = (location.hash.slice(1) || 'home').split('-'), id = r.join('-'); menu(); if ($('box').open && h !== 'order') shut(); let k
  const paymentFailure = h === 'order' && firstPaymentFailure?.id === id ? firstPaymentFailure.message : undefined
  firstPaymentFailure = undefined
  try { k = await ({ home, services: home, build, house: () => house(id), trial: () => trial(id), design, sent: arrival, video: () => videoDraft ||= video(), checkout, orders, order: () => orderPage(id, paymentFailure), admin: () => id ? adminOrder(id, updatedOrder) : admin(), refund: () => policy('refund'), terms: () => policy('terms'), privacy: () => policy('privacy') }[h] || home)() } catch (e) { k = [band(el('h2', {}, e.message), el('p', { style: 'margin-top:12px' }, el('a', { href: '#home' }, '처음으로')))] }
  if (mine !== page) return; document.body.classList.toggle('front', !!k[0]?.classList?.contains('hero')); document.body.dataset.view = h === 'sent' ? 'house' : h // 넘어온 설계도는 집 상세와 같은 모양으로 보입니다.
  if (me && paymentReturn && (h === 'orders' || h === 'order' && paymentReturn.id === id)) k.unshift(paymentRecheck())
  backLink(h)
  main.replaceChildren(...k)
  if (h === 'services' && $('list')) {
    $('list').scrollIntoView({ behavior: 'instant' })
    $('list').tabIndex = -1
    $('list').focus({ preventScroll: true })
  } else if (route.was !== location.hash) {
    scrollTo({ top: 0, behavior: 'instant' })
    main.focus({ preventScroll: true })
  }
  route.was = location.hash
}
try { await returned(); await refresh(); await fresh(); await receive(); addEventListener('hashchange', async () => { await receive(); await route() }); await route() } catch (e) { main.replaceChildren(el('p', { className: 'loading' }, e.message)) }
