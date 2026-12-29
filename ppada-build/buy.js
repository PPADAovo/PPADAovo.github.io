// 손님이 「짓기」를 눌렀을 때 여는 창. 조작실 로그인은 봇 주인만 하므로, 손님은 건축소 주문으로 안내합니다.
import { stayed } from '../ppadabot/google.mjs'
import { bots } from '../ppadabot/doors.mjs'
import { toShop } from './trade.js?v=p18'
import { size } from './plans.js?v=p14'
const el = (tag, props = {}, ...kids) => {
  const e = Object.assign(document.createElement(tag), props)
  e.append(...kids.filter((k) => k || k === 0))
  return e
}
// 이 브라우저가 조작실에 로그인해 둔 봇이 하나라도 있는지
export const operator = async () => (await Promise.all(bots.map((b) => stayed(b.id).catch(() => null)))).some(Boolean)
// 건축소에서 넘겨받은 도면만 있는 브라우저는 손님입니다. 직접 만든 도면이 있으면 주인으로 봅니다.
export const visitor = (loggedIn, plans) => !loggedIn && !plans.some((p) => p.note !== '건축소')
let box
export function buy(plan, blocks, shop, own) {
  if (!box) {
    box = el('dialog', { id: 'buy' })
    box.setAttribute('aria-labelledby', 'buy-title')
    box.onclick = (e) => e.target === box && box.close()
    document.body.append(box)
  }
  const [w, h, d] = size(plan.cells)
  const go = el('a', { className: 'button main', target: '_blank', rel: 'noopener', textContent: '건축소로 넘기는 중…' })
  go.setAttribute('aria-disabled', 'true')
  const say = el('p', { role: 'status', className: 'why', hidden: true })
  box.replaceChildren(
    el('header', {}, el('h2', { id: 'buy-title', textContent: '이 집 주문하기' }), Object.assign(el('button', { type: 'button', className: 'x', textContent: '×', onclick: () => box.close() }), { ariaLabel: '닫기' })),
    el('div', { className: 'body' },
      el('b', { textContent: plan.title }),
      el('small', { textContent: w + ' × ' + d + ' × ' + h + ' · 총 ' + blocks.toLocaleString('ko-KR') + '블록' }),
      el('p', { textContent: '건축소에서 이 설계도를 확인하고, 지을 월드를 정해 주문합니다.' }),
      say,
      el('div', { className: 'go' }, go, el('button', { type: 'button', className: 'own', textContent: '빠다봇 주인이에요', onclick: () => { box.close(); own() } }))),
  )
  if (!box.open) box.showModal()
  toShop(plan, shop).then((to) => {
    if (!to) throw Error()
    go.href = to
    go.textContent = '건축소에서 주문하기 ↗'
    go.removeAttribute('aria-disabled')
  }).catch(() => {
    go.remove()
    say.hidden = false
    say.textContent = '설계도를 건축소로 넘기지 못했습니다. 창을 닫고 다시 눌러 주세요.'
  })
}
