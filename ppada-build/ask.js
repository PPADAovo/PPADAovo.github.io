// 보고 있는 도면을 빠다봇에게 짓게 합니다. 조작실에 로그인한 이 브라우저만 쓸 수 있습니다.
// 로그인과 암호화 연결은 조작실(ppadabot)의 것을 그대로 쓰고, 연결 키는 여기서 다루지 않습니다.
import { Viewer } from '../ppadabot/link.mjs'
import { stayed } from '../ppadabot/google.mjs'
import { bots, chosen, choose } from '../ppadabot/doors.mjs'
import { houseState } from '../ppadabot/plan.mjs?v=turn5'
import { convert, pack, sound } from './house.js?v=p18'
const $ = (id) => document.getElementById(id)
const ROOM = '../ppadabot/control.html'
// 장치는 봇이 회로 도면을 따로 가진 것만 됩니다.
const GEAR = { 'dev-door3': '3x3 문 지어', 'dev-door7': '피스톤 문 지어', 'dev-cobble': '조약돌 생성기 지어' }
let doc, link, online, state, note = '', from = 0, busy = false, looked = false, session = 0, planId
// 짓게 할 봇. 조작실에서 고른 봇과 같은 것을 기억합니다.
// 지을 월드. 비어 있으면 봇이 지금 있는 곳입니다. going은 옮겨 가는 중인 곳입니다.
let place = '', going = '', asked = false
const SHUT = { invite: '초대 전용이라 못 들어감', version: '게임 버전이 다름', full: '자리가 꽉 참', closed: '닫힘', expired: '기간이 끝남' }
let bot = chosen()
// 같이 지을 봇들. bot은 그 가운데 연결해서 말을 전하는 봇이고, 나머지는 그 봇이 게임 안에서 부릅니다. 도면도 봇끼리 나눠 줍니다(빠다봇 team.js).
const team = new Set([bot.id])
const mates = () => bots.filter((b) => b.id !== bot.id && team.has(b.id))
const here1 = (b) => !state?.connected || !state.house?.team || (state.house.mates || []).includes(b.id) // 같은 월드에 있는지. 모르면 있다고 봅니다.
const crew = () => (GEAR[doc?.id] ? [] : mates())
const names = (l) => l.map((b) => b.id).sort().join(', ') + '호'
const withCrew = () => (crew().length ? ' 같이 ' + [bot, ...crew()].map((b) => b.id).sort().join(',') : '')
// 봇이 지금 짓는 중인지, 미리 보기를 띄워 뒀는지. 실시간 소식에서 필요한 것만 둡니다.
let live = {}, liveKey = ''
// 봇이 서 있는 칸. 떠 있으면 집도 공중에 지어지므로, 바닥에 맞출 줄 아는 판에는 Y를 빼고 보냅니다.
const FLY = 256
function here() {
  const p = live.me
  if (!online || !state?.connected || going || !Array.isArray(p) || !p.slice(0, 3).every(Number.isFinite)) return null
  const [x, y, z] = [p[0], p[1] + 0.2, p[2]].map(Math.floor), fly = !!(p[5] & FLY)
  return { at: fly && state.house?.floor && !GEAR[doc?.id] ? x + ' ~ ' + z : x + ' ' + y + ' ' + z, fly }
}
const job = () => (state?.connected ? houseState(state.house, live.zone, state.ask, live.act) : null)
// 도면함은 shop: 접두사도 쓰지만 빠다봇은 영문, 숫자, 밑줄, 붙임표 64자까지만 받는다.
async function transferId(id) {
  if (/^[A-Za-z0-9_-]{1,64}$/.test(id) && !Object.hasOwn(Object.prototype, id)) return id
  const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(id))
  return 'studio-' + [...new Uint8Array(bytes).slice(0, 24)].map(n => n.toString(16).padStart(2, '0')).join('')
}
const el = (tag, props = {}, ...kids) => {
  const e = Object.assign(document.createElement(tag), props)
  e.append(...kids.filter((k) => k || k === 0))
  return e
}
export const can = (d) => !!d && (!d.id.startsWith('dev-') || !!GEAR[d.id])
const box = el('dialog', { id: 'ask' })
box.setAttribute('aria-labelledby', 'ask-title')
document.body.append(box)
box.onclick = (e) => {
  if (e.target !== box) return
  const r = box.getBoundingClientRect()
  if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) box.close()
}
function fitBox() {
  if (!box.open || !window.visualViewport) return
  const {height, offsetTop} = window.visualViewport
  box.style.setProperty('--visible', height + 'px')
  box.style.setProperty('--center', offsetTop + height / 2 + 'px')
  if ($('ask-position')?.contains(document.activeElement)) revealPosition()
}
window.visualViewport?.addEventListener('resize',fitBox)
window.visualViewport?.addEventListener('scroll',fitBox)
box.onclose = () => {
  if (box.open) return
  session++
  busy = false
  link?.stop()
  link = null
  online = false
  state = null
  live = {}
  liveKey = ''
}
addEventListener('focus', () => box.open && !link && look())

export function open(d) {
  const ticket = ++session
  doc = d
  planId = null
  transferId(d.id).then(id => {
    if (ticket !== session) return
    planId = id
    tell()
  }).catch(() => { if(ticket === session){ note = '도면 번호를 확인할 수 없습니다. 다시 열어 주세요.'; tell() } })
  bot = chosen()
  if (!team.has(bot.id)) (team.clear(), team.add(bot.id))
  spot.front = ''
  spot.near = !GEAR[d.id]
  spot.rest = touched = false
  shown = 0
  way = null
  place = going = ''
  asked = false
  note = ''
  from = 0
  looked = false
  if (!box.open) box.showModal()
  draw()
  fitBox()
  look()
}
// 다른 봇으로 바꿉니다. 앞 봇의 연결을 먼저 끊어야 도면이 엉뚱한 봇에게 가지 않습니다.
function turn(b) {
  if (b.id === bot.id) return
  if (busy) return draw() // 도면을 보내는 중에는 바꾸지 않고 표시만 되돌립니다.
  bot = b
  choose(b.id)
  link?.stop()
  link = null
  online = false
  state = null
  live = {}
  liveKey = ''
  looked = touched = false
  shown = 0
  way = null
  place = going = ''
  asked = false
  note = ''
  from = 0
  draw()
  look()
}
// 봇을 누를 때마다 넣고 뺍니다. 한 대는 꼭 남습니다.
function toggle(b) {
  if (busy) return draw()
  if (!team.has(b.id)) {
    team.add(b.id)
    if (looked && !link) return turn(b) // 연결해 둔 봇이 로그인 전이면 새로 누른 봇으로 이어 봅니다.
  } else if (team.size > 1) {
    team.delete(b.id)
    if (b.id === bot.id) return turn(bots.find((v) => team.has(v.id)))
  }
  note = ''
  from = 0
  draw()
  focusBot(b.id)
}
const focusBot = (id) => $('ask-who')?.querySelector('input[value="' + id + '"]')?.focus({ preventScroll: true })
function who() {
  if (bots.length < 2) return []
  const one = !!GEAR[doc.id]
  return [el('div', { id: 'ask-who', className: 'where', role: 'group', ariaLabel: '짓게 할 봇' }, el('p', { textContent: one ? '이 장치는 한 대만 지을 수 있습니다.' : '여러 대를 누르면 알아서 나눠 짓습니다.' }), ...bots.map((b) => el('label', {}, el('input', { type: one ? 'radio' : 'checkbox', name: 'ask-bot', value: b.id, checked: one ? b.id === bot.id : team.has(b.id), disabled: busy, onchange: () => (one ? (team.clear(), team.add(b.id), turn(b)) : toggle(b)) }), el('span', {}, b.name, el('small', { textContent: b.phone + (b.id !== bot.id && !here1(b) ? ' · 이 월드에 없음' : '') })))))]
}
// 봇이 들어갈 수 있는 곳. 지금 있는 곳이 맨 앞입니다. 옛 판의 봇은 목록을 안 보내므로 지금 있는 곳만 보여 줍니다.
function spots() {
  const w = state?.worlds
  if (!state?.realm) return []
  const realms = Array.isArray(w?.realms) ? w.realms : []
  const friends = w?.realms && Array.isArray(w.list) ? w.list : []
  const all = [...realms.filter(r=>r?.key).map((r) => ({ ...r, hint: r.owner && r.owner + '님의 렐름' })), ...friends.filter((m) => m?.key).map((m) => ({ ...m, hint: m.host + '님이 연 친구 맵' }))]
  const here = all.find((v) => v.key === w?.here) || { key: w?.here || 'here', name: state.realm }
  return [{ ...here, block: '', here: true }, ...all.filter((v) => v.key !== here.key)]
}
// 받침에 맞춰 “로”나 “으로”를 붙입니다.
const to = (s) => {
  const c = s.charCodeAt(s.length - 1) - 0xac00
  return s + (c < 0 || c > 11171 ? '(으)로' : c % 28 && c % 28 !== 8 ? '으로' : '로')
}
const target = () => spots().find((v) => v.key === place) || spots()[0]
// 목록이 바뀐 때만 월드 칸을 다시 만듭니다.
function worlds() {
  const list = spots(), now = target()
  if (!link || !list.length) return el('div', { id: 'ask-world', hidden: true })
  const pick = el('select', { id: 'ask-place', disabled: busy || !!going, onchange: (e) => ((place = e.target.value), (note = ''), (from = 0), tell()) }, ...list.map((v) => el('option', { value: v.key, selected: v.key === now.key, disabled: !!v.block, textContent: v.name + (v.here ? ' (지금 있는 곳)' : v.block ? ' (' + SHUT[v.block] + ')' : v.hint ? ' · ' + v.hint : '') })))
  const old = !state.worlds?.realms
  return el('div', { id: 'ask-world', className: 'where' }, el('label', { htmlFor: 'ask-place', textContent: '지을 월드' }), el('div', { className: 'pick' }, pick, !old && act('새로 찾기', () => send('월드 목록', '갈 수 있는 월드를 찾는 중입니다.', '목록을 새로 받았습니다.'), '', !online || !!going)), old && el('small', { textContent: '다른 월드를 고르려면 ' + bot.phone + '에 새 판을 설치하세요.' }))
}
async function move(v) {
  going = v.key
  await send('월드 이동 ' + v.key, to(v.name) + ' 옮기라고 시키는 중입니다.', bot.name + '가 ' + to(v.name) + ' 가는 중입니다. 1분쯤 걸릴 수 있습니다.')
  const mine = going
  setTimeout(() => {
    if (going !== mine || !going) return
    going = ''
    note = '아직 도착하지 않았습니다. 조작실에서 상태를 확인하세요.'
    tell()
  }, 120000)
}
async function look() {
  const mine = bot, ticket = session, keys = await stayed(mine.id).catch(()=>null)
  if (mine !== bot || ticket !== session || !box.open) return
  looked = true
  if (keys && !link && box.open)
    link = new Viewer(keys, {
      onstatus: (ok) => {
        if (mine !== bot || ticket !== session) return
        online = ok
        tell()
      },
      onlive: (l) => {
        if (mine !== bot || ticket !== session || !l) return
        live = { zone: l.zone?.k === 'house' ? {...l.zone,r:Array.isArray(l.zone.r)?l.zone.r:[]} : null, act: l.act, me: l.me }
        const k = JSON.stringify([job(), here()?.at])
        if (k !== liveKey) (liveKey = k), tell()
      },
      onstate: (s) => {
        if (mine !== bot || ticket !== session || !s) return
        state = s
        const r = rest()
        if (r !== shown) {
          // 봇이 이 집을 짓다 말았으면 그 자리에서 이어 짓기를 먼저 골라 둡니다.
          shown = r
          if (!touched) spot.rest = r > 1
          draw()
        }
        if (!asked && s.worlds?.realms) {
          asked = true
          link.command('.월드 목록').catch(() => {})
        }
        if (going && s.connected && s.worlds?.here === going) {
          going = place = ''
          from = 0
          note = s.realm + '에 도착했습니다. 이제 자리를 정하고 시작하세요.'
        }
        // 시킨 뒤에 봇이 한 말을 그대로 보여 줍니다.
        const said = from && (s.events || []).find((e) => e.say && Date.parse(e.time) >= from - 1500)
        if (said) note = said.text
        if (said && going && s.connected && !/^응,/.test(said.text)) going = '' // 닫혀 있거나 못 읽어서 안 떠났습니다.
        tell()
      },
    })
  tell()
}
// 짓는 방법. 고르지 않았으면 봇이 지금 있는 게임 모드를 따릅니다.
let way = null
const hand = () => way ?? (state?.house ? !state.house.creative : false)
function ways() {
  const now = hand(), gone = !state?.house?.hand
  const pick = (v, title, text) => el('label', {}, el('input', { type: 'radio', name: 'ask-way', value: String(v), checked: now === v, disabled: busy || (v && gone), onchange: () => ((way = v), draw()) }), el('span', {}, title, el('small', { textContent: text })))
  return el('div', { id: 'ask-way', className: 'where', role: 'radiogroup', ariaLabel: '짓는 방법' }, pick(false, '크리에이티브', '날아다니며 재료 없이 짓습니다'), pick(true, '서바이벌', '재료를 상자에 넣어 주면 걸어 다니며 짓습니다'))
}
const guide = () => {
  const k = 1 + crew().filter(here1).length, n = doc.cells.length / (k > 1 ? k * 0.85 : 1), away = crew().filter((b) => !here1(b)), min = (v) => (v >= 90 ? '약 ' + Math.round(v / 60) + '시간' : '약 ' + Math.max(1, Math.round(v)) + '분')
  const land = (k > 1 ? names([bot, ...crew().filter(here1)]) + '가 나눠 짓습니다. ' : '') + (away.length ? names(away) + '는 이 월드에 없어 빼고 짓습니다. ' : '') + '자리는 평평한 빈 땅이어야 합니다. 일반 횃불·꽃·풀은 시공할 칸에서 치웁니다. '
  if (hand()) return land + '시작하면 봇이 게임에서 재료를 상자에 넣어 달라고 합니다. 다 모이면 짓기 시작하고, ' + min(n / 60) + '쯤 걸립니다.'
  return land + (state?.house?.creative ? '' : '봇이 지금 서바이벌입니다. 곁에 크리에이티브 버튼이 있으면 스스로 누르고, 없으면 바꿔 줄 때까지 기다립니다. ') + min(n / (state?.house?.quick ? 400 : 150)) + ' 걸립니다.'
}
// 서바이벌에서 봇이 기다리는 재료
function stock(now) {
  const need = now.need || [], left = need.filter((v) => v[1] > v[2])
  return el('div', { id: 'ask-foot' }, el('p', { textContent: left.length ? now.title + '에 쓸 재료를 기다리고 있습니다. 시킨 자리 둘레 10칸 안, 지을 자리 밖에 상자를 놓고 넣어 주세요.' : now.title + ' 재료를 확인하는 중입니다.' }), need.length && el('ul', { className: 'need' }, ...need.map((v) => el('li', { className: v[1] > v[2] ? '' : 'ok' }, el('span', { textContent: v[0] }), el('b', { textContent: v[2].toLocaleString('ko-KR') + ' / ' + v[1].toLocaleString('ko-KR') })))), el('div', { className: 'go' }, act('다 넣었어요', () => send('다 넣었어', '상자를 확인해 달라고 하는 중입니다.'), 'main'), act('그만두기', () => send('그만', '그만두는 중입니다.'))), note && el('p', { className: 'note', role: 'status', textContent: note }))
}
// 미리 보기, 작업 중, 기억 중을 조작실과 같은 이름으로 보여 주는 상자
const NAME = { see: '미리 보기', on: '작업 중', stock: '재료 모으는 중', keep: '기억 중' }
function status(s) {
  if (!s) return null
  const n = (v) => Number(v || 0).toLocaleString('ko-KR'), size = s.size && s.size[0] + ' × ' + s.size[1] + '칸, 높이 ' + s.size[2] + '칸'
  const text = s.mode === 'see' ? '조작실 화면에 띄워 뒀습니다. ' + (size || '') + (s.bad ? ' · 겹치는 블록이 있어 비워야 합니다.' : '') : s.mode === 'keep' ? n(s.done) + ' / ' + n(s.all) + '칸까지 지었습니다. ' + (s.auto ? '하던 일이 끝나면 알아서 이어 짓습니다.' : '자리와 방향을 기억하고 있습니다.') : s.again ? '빠진 칸을 다시 놓는 중입니다.' : s.all ? n(s.done) + ' / ' + n(s.all) + '칸' : '지을 준비를 하는 중입니다.'
  return el('div', { className: 'job is-' + s.mode }, el('div', { className: 'top' }, el('b', { textContent: s.title }), el('span', { className: 'chip', textContent: NAME[s.mode] }), s.pct !== undefined && el('span', { className: 'pct', textContent: s.pct + '%' })), s.pct !== undefined && el('progress', { max: 100, value: s.pct, ariaLabel: '진행' }), el('p', { textContent: text }),
    s.mode==='see'&&Number.isInteger(live.zone?.g?.turn)&&el('p',{textContent:(s.hand?'서바이벌':'크리에이티브')+(s.crew?.length?' · '+s.crew.join(', ')+'호':' · 혼자')+' · 정면 '+'남서북동'[live.zone.g.turn]+'쪽 · 조작실에서 좌우 90°씩 돌릴 수 있습니다.'}),
    s.crew?.length&&s.active?.length&&el('p',{textContent:'참여 확인 '+s.active.join(', ')+'호 · '+s.active.length+'대 / 요청 '+s.crew.length+'대'}),
    el('div', { className: 'go' }, s.mode === 'see' && act('미리 보기 끄기', () => send('미리 보기 꺼', '미리 보기를 끄는 중입니다.')), s.mode === 'on' && act('멈추기', () => send('멈춰', '멈추는 중입니다.')), s.mode === 'keep' && act('이어서 짓기', () => send(s.say, '이어서 지으라고 시키는 중입니다.')),
      s.mode === 'keep' && s.end && act('종료하기', () => {
        if(confirm(s.title+' 이어 짓기를 종료할까요? 이 봇의 이어 짓기 기록만 지우고 이미 지은 블록은 그대로 둡니다.'))return send('건축종료 '+s.end,'이어 짓기를 종료하고 있습니다.')
      })))
}
const board = () => el('div', { id: 'ask-job' }, online && !going && status(job())) // 굴리지 않아도 보이게 제목 바로 아래에 둡니다.
const spot = { near: true, at: '', rest: false, front: '' }
function direction() {
  const select = el('select', { id:'ask-front', ariaLabel:'건물 정면', onchange:e=>{spot.front=e.target.value; touched=true; note=''; tell()} },
    ...[['','자동 · 나를 향하게'],['북','북쪽 (−Z)'],['동','동쪽 (+X)'],['남','남쪽 (+Z)'],['서','서쪽 (−X)']].map(([value,textContent])=>el('option',{value,textContent,selected:spot.front===value})))
  select.style.cssText='max-width:100%;padding:7px 10px;border:1px solid #9aa9a3;border-radius:8px;background:#fff;color:#20362e;font:inherit'
  const row=el('label',{id:'ask-direction'},el('b',{textContent:'건물 정면'}),select)
  row.style.cssText='display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin-top:10px'
  return row
}
// 짓던 자리에서 이어 지을 수 있는지. 0 안 됨, 1 둘레에서 찾아봄, 2부터는 봇이 자리를 기억함(진행률 + 2)
let shown = 0, touched = false
const rest = () => {
  const h = state?.house, l = h?.left
  if (!h?.find || !doc || GEAR[doc.id]) return 0
  return l?.key && l.key === planId && l.all ? 2 + Math.floor((l.done / l.all) * 100) : 1
}
const coords = () => {
  const m = spot.at.match(/^\s*(-?\d{1,8})[\s,]+(-?\d{1,4})[\s,]+(-?\d{1,8})\s*$/)
  if (m) return m.slice(1).join(' ')
  // Y를 빼고 X Z만 적으면 봇이 바닥에 맞춥니다. 그것을 아는 판(house.js floor)에만 보냅니다.
  const f = state?.house?.floor && !GEAR[doc?.id] && spot.at.match(/^\s*(-?\d{1,8})[\s,]+(?:~[\s,]+)?(-?\d{1,8})\s*$/)
  return f ? f[1] + ' ~ ' + f[2] : null
}
async function send(text, doing, done = bot.name + '에게 전했습니다.') {
  const ticket = session
  busy = true
  note = doing
  from = Date.now()
  tell()
  try {
    await link.command('.' + text)
    if (ticket !== session) return
    note = done
  } catch (e) {
    if (ticket !== session) return
    note = e.message
    from = 0
    going = ''
  }
  busy = false
  tell()
}
// 미리 보기는 짓지 않고, 조작실 화면에 범위와 건물 모양만 띄웁니다.
async function start(look = false) {
  if (busy || !link || !state?.connected || !online || going || !box.open || !planId) return
  const ticket = session, id = planId, connection = link, realm = state.worlds?.here || state.realm
  const place1 = spot.near ? '여기' : coords()
  if (!spot.rest && !place1) return
  const controls=!!state?.house?.rotate
  if(look&&!controls&&crew().length){note='이 봇의 이전 버전에서는 미리 보기에 팀 선택이 저장되지 않습니다. 봇을 업데이트하거나 짓기 시작을 사용하세요.';return tell()}
  if(!spot.rest&&hand()&&state?.house?.creative){note='현재 봇은 크리에이티브입니다. 짓는 방법을 크리에이티브로 선택하거나 게임 모드를 바꿔 주세요.';return tell()}
  const suffix=(look&&!controls?'':withCrew())+(controls&&!spot.rest&&spot.front?' 정면 '+spot.front:'')
  const where = look&&!controls ? place1 : spot.rest ? '이어서' : (state?.house?.hand ? (hand() ? '서바이벌 ' : '크리에이티브 ') : '') + place1
  if (GEAR[doc.id]) return send(GEAR[doc.id] + ' ' + place1, '보내는 중입니다.')
  busy = true
  note = '도면을 보내는 중입니다.'
  from = 0
  tell()
  try {
    const plan = convert(doc)
    if (!sound(plan)) throw Error('도면의 크기나 블록 정보를 확인하세요. 도면을 전송하지 않았습니다.')
    const data = await pack(plan)
    if (ticket !== session || connection !== link || !box.open) return
    if (data.length > 140000) throw Error('도면이 너무 커서 전송할 수 없습니다.')
    await connection.ask({ t: 'plan', id, data })
    if (ticket !== session || connection !== link || !box.open) return
    if (!online || !state?.connected || (state.worlds?.here || state.realm) !== realm) throw Error('연결이나 월드가 바뀌었습니다. 위치를 다시 확인해 주세요.')
  } catch (e) {
    if (ticket !== session) return
    busy = false
    note = e.message
    return tell()
  }
  if (look) return send('도면 ' + id + ' 보기 ' + where + suffix, '미리 보기를 띄우는 중입니다.', '조작실에 미리 보기를 요청했습니다.')
  return send('도면 ' + id + ' 지어 ' + where + suffix, '짓기를 시키는 중입니다.')
}
const act = (text, run, cls = '', off = false) => el('button', { type: 'button', textContent: text, onclick: run, className: cls, disabled: off || busy })
function revealPosition() {
  const area = $('ask-fields'), row = $('ask-position')
  if (!area || !row) return
  const a = area.getBoundingClientRect(), b = row.getBoundingClientRect()
  if (b.bottom > a.bottom) area.scrollTop += b.bottom - a.bottom + 10
  else if (b.top < a.top) area.scrollTop -= a.top - b.top + 10
}
// 누른 순간의 자리를 좌표 칸에 적어 둡니다. 미리 보기를 하러 봇이 움직여도 지을 자리는 그대로입니다.
function botHere() {
  const h = here()
  const b = act(h ? '봇이 있는 좌표로 · ' + h.at.replace('~', '바닥') : '봇이 있는 좌표로', () => {
    const now = here()
    if (!now) return
    Object.assign(spot, { near: false, rest: false, at: now.at })
    touched = true
    from = 0
    note = '봇이 있던 좌표를 넣었습니다. ' + (GEAR[doc.id] ? '' : '집은 거기서 3칸 떨어져 들어섭니다. ') + (now.fly ? (now.at.includes('~') ? '봇이 떠 있어서 높이는 바닥에 맞춥니다.' : '봇이 떠 있으니 Y를 바닥 높이로 고치세요.') : state?.house?.look && !GEAR[doc.id] ? '미리 보기로 방향을 확인하세요.' : '')
    draw()
    revealPosition()
  }, 'bot-here', !h)
  b.id = 'ask-here'
  return b
}
function position() {
  const hint = el('small', {id:'ask-help',role:'status'})
  const input = el('input', {id:'ask-at',placeholder:'예: 372 63 -83',value:spot.at,autocomplete:'off',maxLength:64,ariaLabel:'좌표'})
  input.setAttribute('aria-describedby',hint.id)
  function check(apply = false) {
    const value = coords()
    input.setAttribute('aria-invalid',String(!value && !!spot.at))
    hint.textContent = value ? (apply?'적용됨 · ':'')+'X '+value.split(' ')[0]+'   Y '+value.split(' ')[1].replace('~','바닥에 맞춤')+'   Z '+value.split(' ')[2] :
      state?.house?.floor ? 'X Y Z를 띄어 적으세요. X Z만 적으면 바닥에 짓습니다.' : 'X Y Z를 띄어 적으세요. Y는 발이 놓이는 높이입니다.'
    if (apply && value) input.value = spot.at = value
    if (apply && !value) input.focus()
  }
  input.oninput = () => { spot.at=input.value;note='';from=0;check();tell() }
  const apply = () => { check(true);tell();revealPosition() }
  input.onkeydown = e => { if (e.key==='Enter' && !e.isComposing) { e.preventDefault();apply() } }
  check()
  return el('div',{id:'ask-position'},el('div',{},input,act('좌표 적용',apply)),hint)
}
function draw() {
  if (!box.open || !doc) return
  const scroll = $('ask-fields')?.scrollTop || 0
  const keepPosition = $('ask-position')?.contains(document.activeElement)
  const focused = document.activeElement?.id === 'ask-at' && $('ask-at')
  const gear = !!GEAR[doc.id], max = (a) => doc.cells.reduce((m, c) => Math.max(m, c[a]), 0) + 1
  if (gear) spot.near = false
  const pick = (near, text) => {
    const r = el('input', { type: 'radio', name: 'ask-spot', checked: !spot.rest && spot.near === near, onchange: () => {
      spot.near = near; spot.rest = false; touched = true; note=''; from=0
      draw()
      if(!near){ $('ask-at')?.focus({preventScroll:true}); revealPosition() }
    } })
    return el('label', {}, r, text)
  }
  const old = rest(),
    again = old > 0 && el('label', {}, el('input', { type: 'radio', name: 'ask-spot', checked: spot.rest, onchange: () => ((spot.rest = touched = true), draw()) }), old > 1 ? '짓던 자리에서 이어 짓기 (' + (old - 2) + '%)' : '짓다 만 자리를 찾아서 이어 짓기')
  if (!old) spot.rest = false
  box.replaceChildren(
    el('header', {}, el('h2', { id: 'ask-title', textContent: '빠다봇에게 짓게 하기' }), Object.assign(act('×', () => box.close(), 'x'), { ariaLabel: '닫기', disabled: false })),
    el('div',{id:'ask-fields'},
    el('p', { className: 'what' }, el('b', { textContent: doc.title }), ' ' + max(0) + ' × ' + max(2) + '칸, 블록 ' + doc.cells.length.toLocaleString('ko-KR') + '개'),
    board(),
    ...who(),
    worlds(),
    ...(gear ? [] : [ways()]),
    el('div', { className: 'where', id:'ask-location' }, again, !gear && pick(true, '게임에서 내가 보는 쪽, 3칸 앞'), pick(false, '좌표로 정하기'), botHere(), !spot.rest && !spot.near && position(), !gear && !spot.rest && direction())),
    foot(),
  )
  $('ask-fields').scrollTop=scroll
  if (focused && $('ask-at')) {
    $('ask-at').focus({preventScroll:true})
    $('ask-at').setSelectionRange(focused.selectionStart,focused.selectionEnd)
  }
  if (keepPosition) revealPosition()
}
// 상태가 올 때마다 단추를 새로 만들면 누르는 중에 사라지므로, 내용이 바뀐 때만 아래쪽을 바꿉니다.
function tell() {
  const old = $('ask-foot')
  if (!box.open || !old) return
  // 미리 보기 상태가 뒤늦게 들어와 위에 카드가 생겨도 좌표 입력 줄을 가리지 않는다.
  const face=$('ask-front')
  if(face){
    face.disabled=busy||!state?.house?.rotate
    face.title=state?.house?.rotate?'미리 보기에서 다시 돌릴 수 있습니다.':'방향 선택은 업데이트된 봇에 연결하면 사용할 수 있습니다.'
    if(!state?.house?.rotate)face.value=spot.front=''
  }
  const fields = $('ask-fields'), at = $('ask-position')
  const keepPosition = at && (at.contains(document.activeElement) ||
    (at.getBoundingClientRect().top >= fields.getBoundingClientRect().top &&
     at.getBoundingClientRect().bottom <= fields.getBoundingClientRect().bottom + 1))
  const area = $('ask-world'), next = worlds(), how = $('ask-way'), fresh1 = ways()
  if (how && !how.contains(document.activeElement) && (fresh1.outerHTML !== how.outerHTML || fresh1.querySelector(':checked')?.value !== how.querySelector(':checked')?.value)) how.replaceWith(fresh1)
  if (area && document.activeElement?.id !== 'ask-place' && next.outerHTML !== area.outerHTML) area.replaceWith(next)
  const crew0 = $('ask-who'), crew1 = who()[0]
  if (crew0 && crew1 && crew1.outerHTML !== crew0.outerHTML) {
    const at = crew0.contains(document.activeElement) && document.activeElement.value
    crew0.replaceWith(crew1)
    if (at) focusBot(at)
  }
  const top = $('ask-job'), now = board()
  if (top && top.outerHTML !== now.outerHTML) top.replaceWith(now)
  const stand = $('ask-here'), nowHere = botHere()
  if (stand && stand.outerHTML !== nowHere.outerHTML) stand.textContent = nowHere.textContent, (stand.disabled = nowHere.disabled)
  const fresh = foot()
  if (fresh.outerHTML !== old.outerHTML || fresh.querySelector('progress')?.value !== old.querySelector('progress')?.value) old.replaceWith(fresh)
  $('ask-fields').inert = busy
  if (keepPosition) revealPosition()
}
function foot() {
  const s = job(), now = s && /^(on|stock)$/.test(s.mode) ? state.house.now : null, me = (state?.players || []).some((p) => p.owner), goal = target()
  let why = '', more = []
  if (!looked) why = '확인하는 중입니다.'
  else if (!link) (why = bot.name + '는 조작실에 한 번 로그인하면 이 브라우저에서 바로 시킬 수 있습니다.'), more.push(el('a', { href: ROOM, target: '_blank', rel: 'noopener', className: 'button main', textContent: '조작실에서 로그인 ↗' }))
  else if (!online || !state) why = bot.name + '를 찾는 중입니다. ' + bot.phone + '의 빠다봇이 켜져 있어야 합니다.'
  else if (going) why = bot.name + '가 월드를 옮기는 중입니다. 이 창을 열어 두면 도착했다고 알려 줍니다.'
  else if (goal && !goal.here) (why = bot.name + '는 지금 ' + (state.connected ? state.realm + '에 있습니다. ' : '들어가 있는 곳이 없습니다. ') + '먼저 ' + to(goal.name) + ' 보내세요. 하던 일은 멈춥니다.'), more.push(act(to(goal.name) + ' 보내기', () => move(goal), 'main'))
  else if (!state.connected) why = bot.name + '가 렐름 밖에 있습니다. 조작실에서 먼저 들어가게 하세요.'
  else if (!planId) why = '도면 번호를 확인하는 중입니다.'
  else if (!state.house?.can && !GEAR[doc.id]) why = '휴대폰의 빠다봇이 예전 판이라 도면을 못 받습니다. 새 판을 설치하세요.'
  else if (crew().length && !state.house?.team) why = bot.name + '가 예전 판이라 여러 대로 나눠 짓지 못합니다. 새 판을 설치하거나 한 대만 고르세요.'
  else if (doc.id === 'dev-cobble' && !state.house?.cobble) why = '휴대폰의 빠다봇이 예전 판이라 이 장치를 아직 못 짓습니다. 새 판을 설치하세요.'
  else if (now?.stage === 'stock') return stock(now)
  else if (now) {
    return el('div', { id: 'ask-foot' }, el('p', { textContent: '하던 집 짓기가 끝나거나 멈추면 다른 도면을 시킬 수 있습니다.' }), note && el('p', { className: 'note', role: 'status', textContent: note }))
  } else if (state.house && !state.house.creative && !state.house.hand && !GEAR[doc.id]) why = '휴대폰의 빠다봇이 예전 판이라 서바이벌에서는 못 짓습니다. 새 판을 설치하세요.'
  else if (GEAR[doc.id] && !state.house?.creative) why = '이 장치는 크리에이티브에서만 지을 수 있습니다. 봇을 크리에이티브로 바꿔 주세요.'
  else if (spot.rest) why = ''
  else if (spot.near && !me) why = '게임에 들어와 있어야 서 있는 자리를 압니다. 좌표로 정할 수도 있습니다.'
  else if (!spot.near && !coords()) why = '좌표를 입력하면 아래 버튼이 활성화됩니다.'
  const ready = !why
  return el(
    'div',
    { id: 'ask-foot' },
    ready ? el('p', { textContent: doc.id === 'dev-cobble' ? 'TNT가 터지는 장치입니다. 다른 건물에서 20칸 넘게 떨어진 빈 평지로 정하세요.' : GEAR[doc.id] ? '빈 평지에서 시키세요.' : spot.rest ? (shown > 1 ? '봇이 기억하는 자리와 방향 그대로 남은 칸만 놓습니다.' : '봇 둘레에서 짓다 만 집을 찾습니다. 봇을 그 집 가까이에 두세요.') : guide() }) : el('p', { className: 'why', textContent: why }),
    el('div', { className: 'go' }, ...more, link && !going && (!goal || goal.here) && act('짓기 시작', () => start(), 'main', !ready), link && !going && (!goal || goal.here) && !GEAR[doc.id] && !spot.rest && state?.house?.look && act('미리 보기', () => start(true), '', busy || !ready || (spot.near ? !me : !coords())), link && state?.house?.look && !GEAR[doc.id] && el('a', { href: ROOM, target: '_blank', rel: 'noopener', textContent: '조작실 화면 열기 ↗' })),
    note && el('p', { className: 'note', role: 'status', textContent: note }),
  )
}
