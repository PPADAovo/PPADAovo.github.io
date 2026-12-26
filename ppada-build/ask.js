// 보고 있는 도면을 빠다봇에게 짓게 합니다. 조작실에 로그인한 이 브라우저만 쓸 수 있습니다.
// 로그인과 암호화 연결은 조작실(ppadabot)의 것을 그대로 쓰고, 연결 키는 여기서 다루지 않습니다.
import { Viewer } from '../ppadabot/link.mjs'
import { stayed } from '../ppadabot/google.mjs'
import { bots, chosen, choose } from '../ppadabot/doors.mjs'
import { convert, pack } from './house.js?v=p16'
const $ = (id) => document.getElementById(id)
const ROOM = '../ppadabot/control.html'
// 장치는 봇이 회로 도면을 따로 가진 것만 됩니다.
const GEAR = { 'dev-door3': '3x3 문 지어', 'dev-door7': '피스톤 문 지어', 'dev-cobble': '조약돌 생성기 지어' }
let doc, link, online, state, note = '', from = 0, busy = false, looked = false
// 짓게 할 봇. 조작실에서 고른 봇과 같은 것을 기억합니다.
let bot = chosen()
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
  if (e.target === box) box.close() // 값을 돌려주면 안쪽 단추의 원래 동작까지 막힙니다.
}
box.onclose = () => {
  link?.stop()
  link = null
  online = false
  state = null
}
addEventListener('focus', () => box.open && !link && look())

export function open(d) {
  doc = d
  bot = chosen()
  spot.near = !GEAR[d.id]
  spot.rest = touched = false
  shown = 0
  note = ''
  from = 0
  looked = false
  if (!box.open) box.showModal()
  draw()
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
  looked = touched = false
  shown = 0
  note = ''
  from = 0
  draw()
  look()
}
async function look() {
  const mine = bot, keys = await stayed(mine.id)
  if (mine !== bot) return // 확인하는 사이에 다른 봇으로 바꿨습니다.
  looked = true
  if (keys && !link && box.open)
    link = new Viewer(keys, {
      onstatus: (ok) => {
        if (mine !== bot) return
        online = ok
        tell()
      },
      onstate: (s) => {
        if (mine !== bot) return
        state = s
        const r = rest()
        if (r !== shown) {
          // 봇이 이 집을 짓다 말았으면 그 자리에서 이어 짓기를 먼저 골라 둡니다.
          shown = r
          if (!touched) spot.rest = r > 1
          draw()
        }
        // 시킨 뒤에 봇이 한 말을 그대로 보여 줍니다.
        const said = from && (s.events || []).find((e) => e.say && Date.parse(e.time) >= from - 1500)
        if (said) note = said.text
        tell()
      },
    })
  tell()
}
const spot = { near: true, at: '', rest: false }
// 짓던 자리에서 이어 지을 수 있는지. 0 안 됨, 1 둘레에서 찾아봄, 2부터는 봇이 자리를 기억함(진행률 + 2)
let shown = 0, touched = false
const rest = () => {
  const h = state?.house, l = h?.left
  if (!h?.find || !doc || GEAR[doc.id]) return 0
  return l?.key === doc.id && l.all ? 2 + Math.floor((l.done / l.all) * 100) : 1
}
const coords = () => {
  const m = spot.at.match(/^\s*(-?\d{1,8})[\s,]+(-?\d{1,4})[\s,]+(-?\d{1,8})\s*$/)
  return m && m.slice(1).join(' ')
}
async function send(text, doing) {
  busy = true
  note = doing
  from = Date.now()
  tell()
  try {
    await link.command('.' + text)
    note = bot.name + '에게 전했습니다.'
  } catch (e) {
    note = e.message
    from = 0
  }
  busy = false
  tell()
}
async function start() {
  const where = spot.rest ? '이어서' : spot.near ? '여기' : coords()
  if (GEAR[doc.id]) return send(GEAR[doc.id] + ' ' + where, '보내는 중입니다.')
  busy = true
  note = '도면을 보내는 중입니다.'
  from = 0
  tell()
  try {
    await link.ask({ t: 'plan', id: doc.id, data: await pack(convert(doc)) })
  } catch (e) {
    busy = false
    note = e.message
    return tell()
  }
  return send('도면 ' + doc.id + ' 지어 ' + where, '짓기를 시키는 중입니다.')
}
const act = (text, run, cls = '', off = false) => el('button', { type: 'button', textContent: text, onclick: run, className: cls, disabled: off || busy })
function draw() {
  if (!box.open || !doc) return
  const gear = !!GEAR[doc.id], max = (a) => doc.cells.reduce((m, c) => Math.max(m, c[a]), 0) + 1
  if (gear) spot.near = false
  const pick = (near, text) => {
    const r = el('input', { type: 'radio', name: 'ask-spot', checked: !spot.rest && spot.near === near, onchange: () => ((spot.near = near), (spot.rest = false), (touched = true), draw()) })
    return el('label', {}, r, text)
  }
  const old = rest(),
    again = old > 0 && el('label', {}, el('input', { type: 'radio', name: 'ask-spot', checked: spot.rest, onchange: () => ((spot.rest = touched = true), draw()) }), old > 1 ? '짓던 자리에서 이어 짓기 (' + (old - 2) + '%)' : '짓다 만 자리를 찾아서 이어 짓기')
  if (!old) spot.rest = false
  box.replaceChildren(
    el('header', {}, el('h2', { id: 'ask-title', textContent: '빠다봇에게 짓게 하기' }), Object.assign(act('×', () => box.close(), 'x'), { ariaLabel: '닫기', disabled: false })),
    el('p', { className: 'what' }, el('b', { textContent: doc.title }), ' ' + max(0) + ' × ' + max(2) + '칸, 블록 ' + doc.cells.length.toLocaleString('ko-KR') + '개'),
    ...(bots.length < 2 ? [] : [el('div', { id: 'ask-who', className: 'where', role: 'radiogroup', ariaLabel: '짓게 할 봇' }, ...bots.map((b) => el('label', {}, el('input', { type: 'radio', name: 'ask-bot', value: b.id, checked: b.id === bot.id, disabled: busy, onchange: () => turn(b) }), b.name + ' · ' + b.phone)))]),
    el('div', { className: 'where' }, again, !gear && pick(true, '게임에서 내가 보는 쪽, 3칸 앞'), pick(false, '좌표로 정하기'), !spot.rest && !spot.near && el('input', { id: 'ask-at', placeholder: 'X Y Z  예: 372 63 -83', value: spot.at, inputMode: 'text', autocomplete: 'off', ariaLabel: '좌표', oninput: (e) => ((spot.at = e.target.value), tell()) })),
    foot(),
  )
  const who = $('ask-who')
  if (who) for (const r of who.querySelectorAll('input')) r.checked = Number(r.value) === bot.id
}
// 상태가 올 때마다 단추를 새로 만들면 누르는 중에 사라지므로, 내용이 바뀐 때만 아래쪽을 바꿉니다.
function tell() {
  const old = $('ask-foot')
  if (!box.open || !old) return
  const fresh = foot()
  if (fresh.outerHTML !== old.outerHTML || fresh.querySelector('progress')?.value !== old.querySelector('progress')?.value) old.replaceWith(fresh)
}
function foot() {
  const now = state?.house?.now, me = (state?.players || []).some((p) => p.owner)
  let why = '', more = []
  if (!looked) why = '확인하는 중입니다.'
  else if (!link) (why = bot.name + '는 조작실에 한 번 로그인하면 이 브라우저에서 바로 시킬 수 있습니다.'), more.push(el('a', { href: ROOM, target: '_blank', rel: 'noopener', className: 'button main', textContent: '조작실에서 로그인 ↗' }))
  else if (!online || !state) why = bot.name + '를 찾는 중입니다. ' + bot.phone + '의 빠다봇이 켜져 있어야 합니다.'
  else if (!state.connected) why = bot.name + '가 렐름 밖에 있습니다. 조작실에서 먼저 들어가게 하세요.'
  else if (!state.house?.can && !GEAR[doc.id]) why = '휴대폰의 빠다봇이 예전 판이라 도면을 못 받습니다. 새 판을 설치하세요.'
  else if (doc.id === 'dev-cobble' && !state.house?.cobble) why = '휴대폰의 빠다봇이 예전 판이라 이 장치를 아직 못 짓습니다. 새 판을 설치하세요.'
  else if (now) {
    const pct = now.all ? Math.floor((now.done / now.all) * 100) : 0
    return el('div', { id: 'ask-foot' }, el('p', { textContent: now.title + ' 짓는 중 ' + pct + '%' + (now.again ? ' (빠진 칸 다시 놓는 중)' : '') }), Object.assign(el('progress', { max: now.all || 1, value: now.done })), el('div', { className: 'go' }, act('멈추기', () => send('멈춰', '멈추는 중입니다.'))), note && el('p', { className: 'note', textContent: note }))
  } else if (state.house && !state.house.creative) (why = '집은 크리에이티브에서만 지을 수 있습니다. 봇이 스폰에 있으면 버튼을 눌러 바꿀 수 있습니다.'), more.push(act('크리에이티브 버튼 누르게 하기', () => send('크리에이티브 버튼 눌러', '보내는 중입니다.')))
  else if (spot.rest) why = ''
  else if (spot.near && !me) why = '게임에 들어와 있어야 서 있는 자리를 압니다. 좌표로 정할 수도 있습니다.'
  else if (!spot.near && !coords()) why = '좌표 세 개를 띄어 적으세요. Y는 발이 놓이는 높이입니다.'
  const ready = !why
  return el(
    'div',
    { id: 'ask-foot' },
    ready ? el('p', { textContent: doc.id === 'dev-cobble' ? 'TNT가 터지는 장치입니다. 다른 건물에서 20칸 넘게 떨어진 빈 평지로 정하세요.' : GEAR[doc.id] ? '빈 평지에서 시키세요.' : spot.rest ? (shown > 1 ? '봇이 기억하는 자리와 방향 그대로 남은 칸만 놓습니다.' : '봇 둘레에서 짓다 만 집을 찾습니다. 봇을 그 집 가까이에 두세요.') : '자리는 평평한 빈 땅이어야 합니다. 다른 블록이 있으면 부수지 않고 멈춥니다. 대략 ' + Math.max(1, Math.round(doc.cells.length / 150)) + '분 걸립니다.' }) : el('p', { className: 'why', textContent: why }),
    el('div', { className: 'go' }, ...more, link && act('짓기 시작', start, 'main', !ready)),
    note && el('p', { className: 'note', role: 'status', textContent: note }),
  )
}
