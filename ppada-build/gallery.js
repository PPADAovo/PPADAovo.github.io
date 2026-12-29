// 건축실 첫 화면. 건축 100은 그림 카드로, 튜토리얼 영상은 목록으로 보여 줍니다.
import { size } from './plans.js?v=p14'
const el = (tag, props = {}, ...kids) => {
  const e = Object.assign(document.createElement(tag), props)
  e.append(...kids.filter((k) => k || k === 0))
  return e
}
const num = (n) => n.toLocaleString('ko-KR')
const chosen = { hundred: '전체', films: '전체' }
export const groupOf = (side) => chosen[side]
function chips(side, rows, key, draw) {
  const count = new Map([['전체', rows.length]])
  for (const r of rows) count.set(r[key], (count.get(r[key]) || 0) + 1)
  return el('div', { className: 'chips', role: 'group' }, ...[...count].map(([k, n]) => {
    const b = el('button', { type: 'button', onclick: () => { chosen[side] = k; draw(); [...document.querySelectorAll('#gallery .chips button')].find((v) => v.dataset.k === k)?.focus() } }, k, el('small', { textContent: n }))
    b.dataset.k = k
    b.setAttribute('aria-pressed', chosen[side] === k)
    return b
  }))
}
export function showHundred(box, plans, open) {
  const draw = () => box.replaceChildren(
    chips('hundred', plans, 'group', draw),
    el('div', { className: 'cards' }, ...plans.filter((p) => chosen.hundred === '전체' || p.group === chosen.hundred).map((p) => {
      const [w, h, d] = size(p.cells)
      return el('button', { type: 'button', className: 'card', onclick: () => open(p.id) },
        el('img', { src: 'art/' + p.id + '.webp?v=1', alt: '', loading: 'lazy', width: 420, height: 289 }),
        el('b', { textContent: p.title }),
        el('small', { textContent: w + ' × ' + d + ' × ' + h + ' · ' + num(p.cells.length) + '칸' }))
    })),
  )
  draw()
}
export function showFilms(box, videos, make) {
  const draw = () => box.replaceChildren(
    chips('films', videos, 'kind', draw),
    el('ul', { className: 'films' }, ...videos.filter((v) => chosen.films === '전체' || v.kind === chosen.films).map((v) => el('li', {},
      el('div', { className: 'words' },
        el('a', { href: 'https://www.youtube.com/watch?v=' + v.id, target: '_blank', rel: 'noopener noreferrer', textContent: v.title }),
        el('small', {}, v.by + ' · ' + v.time, v.ok && el('span', { className: 'seen', textContent: '블록 쌓기 확인' }))),
      el('button', { type: 'button', textContent: '도면 만들기', onclick: () => make('https://www.youtube.com/watch?v=' + v.id) })))),
  )
  draw()
}
