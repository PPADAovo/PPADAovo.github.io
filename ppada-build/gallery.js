// 건축실 첫 화면. 건축은 그림 카드로, 튜토리얼 영상은 목록으로 보여 줍니다.
import { size } from './plans.js?v=p14'
import { count, sum } from './amount.js?v=p22'
const el = (tag, props = {}, ...kids) => {
  const e = Object.assign(document.createElement(tag), props)
  e.append(...kids.filter((k) => k || k === 0))
  return e
}
const num = (n) => n.toLocaleString('ko-KR')
let turn = 0
export async function showBuilds(box, plans, photo, open) {
  const mine = ++turn, shots = []
  box.replaceChildren(el('div', { className: 'cards' }, ...plans.map((p) => {
    const [w, h, d] = size(p.cells), img = el('img', { alt: '', width: 420, height: 289 })
    shots.push([p, img])
    return el('button', { type: 'button', className: 'card', onclick: () => open(p.id) }, img, el('b', { textContent: p.title }),
      el('small', { textContent: w + ' × ' + d + ' × ' + h + ' · 총 ' + num(sum(count(p.cells))) + '블록' }))
  })))
  for (const [p, img] of shots) {
    if (mine !== turn || !img.isConnected) return
    const src = await photo(p).catch(() => '')
    if (src) img.src = src
    await new Promise((ok) => setTimeout(ok)) // 찍는 동안에도 화면이 멈추지 않게 합니다.
  }
}
let chosen = '전체'
export function showFilms(box, videos, make) {
  turn++
  const kinds = new Map([['전체', videos.length]])
  for (const v of videos) kinds.set(v.kind, (kinds.get(v.kind) || 0) + 1)
  const draw = () => box.replaceChildren(
    el('div', { className: 'chips', role: 'group' }, ...[...kinds].map(([k, n]) => {
      const b = el('button', { type: 'button', onclick: () => { chosen = k; draw(); box.querySelector('[aria-pressed=true]').focus() } }, k, el('small', { textContent: n }))
      b.setAttribute('aria-pressed', chosen === k)
      return b
    })),
    el('ul', { className: 'films' }, ...videos.filter((v) => chosen === '전체' || v.kind === chosen).map((v) => el('li', {},
      el('div', { className: 'words' },
        el('a', { href: 'https://www.youtube.com/watch?v=' + v.id, target: '_blank', rel: 'noopener noreferrer', textContent: v.title }),
        el('small', { textContent: v.time + ' · ' + v.by })),
      el('button', { type: 'button', textContent: '도면 만들기', onclick: () => make('https://www.youtube.com/watch?v=' + v.id) })))),
  )
  draw()
}
