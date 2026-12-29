// 건축실의 목록 화면. 도면은 모형 사진과 원본 영상 썸네일로, 튜토리얼은 영상 썸네일로 보여 주고 거기서 바로 짓게 합니다.
import { size } from './plans.js?v=p14'
import { count, sum } from './amount.js?v=p26'
const el = (tag, props = {}, ...kids) => {
  const e = Object.assign(document.createElement(tag), props)
  e.append(...kids.filter((k) => k || k === 0))
  return e
}
const num = (n) => n.toLocaleString('ko-KR')
const watch = (id) => 'https://www.youtube.com/watch?v=' + id
// 영상으로 만든 도면은 번호가 유튜브 영상 번호와 같습니다. 건축소에서 온 것은 앞에 shop:이 붙습니다.
export const film = (p) => {
  if (typeof p.sourceProject === 'string' && /^[\w-]{11}$/.test(p.sourceProject)) return p.sourceProject
  const id = p.id.replace(/^shop:/, '')
  return /^[\w-]{11}$/.test(id) && /\d|[A-Z]/.test(id) ? id : ''
}
const thumb = (id) => {
  const img = el('img', { className: 'film', alt: '', loading: 'lazy', width: 320, height: 180, referrerPolicy: 'no-referrer', src: 'https://i.ytimg.com/vi/' + id + '/mqdefault.jpg' })
  img.onerror = () => img.closest('.shots')?.classList.add('one') || img.remove()
  return img
}
const button = (text, run, cls = '') => el('button', { type: 'button', textContent: text, onclick: run, className: cls })
let turn = 0
export async function showPlans(box, plans, { photo, look, build }) {
  const mine = ++turn, shots = []
  box.replaceChildren(el('div', { className: 'cards' + (plans.some(film) ? ' wide' : '') }, ...plans.map((p) => {
    const [w, h, d] = size(p.cells), model = el('img', { className: 'model', alt: '', width: 420, height: 289 }), id = film(p)
    shots.push([p, model])
    return el('article', { className: 'card' },
      el('button', { type: 'button', className: 'shots' + (id ? '' : ' one'), ariaLabel: p.title + ' 도면 보기', onclick: () => look(p.id) }, id && thumb(id), model),
      el('b', { textContent: p.title }),
      el('small', { textContent: w + ' × ' + d + ' × ' + h + ' · 총 ' + num(sum(count(p.cells))) + '블록' }),
      el('div', { className: 'acts' }, button('짓기', () => build(p), 'main'), button('도면 보기', () => look(p.id))))
  })))
  for (const [p, img] of shots) {
    if (mine !== turn || !img.isConnected) return
    const src = await photo(p, img.parentElement.matches('.wide .one')).catch(() => '')
    if (src) img.src = src
    await new Promise((ok) => setTimeout(ok)) // 찍는 동안에도 화면이 멈추지 않게 합니다.
  }
}
let chosen = '전체'
export function showFilms(box, videos, { make, plan, build, look }) {
  turn++
  const kinds = new Map([['전체', videos.length]])
  for (const v of videos) kinds.set(v.kind, (kinds.get(v.kind) || 0) + 1)
  // 선택한 순서를 유지하고 영상을 고유 번호로 도면에 연결합니다.
  const list = videos.map((v) => [v, plan(v.id)])
  const draw = () => box.replaceChildren(
    el('div', { className: 'chips', role: 'group' }, ...[...kinds].map(([k, n]) => {
      const b = el('button', { type: 'button', onclick: () => { chosen = k; draw(); box.querySelector('[aria-pressed=true]').focus() } }, k, el('small', { textContent: n }))
      b.setAttribute('aria-pressed', chosen === k)
      return b
    })),
    el('div', { className: 'cards films' }, ...list.filter(([v]) => chosen === '전체' || v.kind === chosen).map(([v, p]) => el('article', { className: 'card' },
      el('a', { className: 'shots one', href: watch(v.id), target: '_blank', rel: 'noopener noreferrer', ariaLabel: v.title + ' 영상 보기' }, thumb(v.id), el('span', { className: 'time', textContent: v.time }), p && el('span', { className: 'ready', textContent: p.cells.some(c => c[6] === 'guess') ? '검토 중인 도면' : '도면 있음' })),
      el('b', { textContent: v.title, title: v.title }),
      el('small', { textContent: v.by }),
      el('div', { className: 'acts' }, ...(p ? [button('짓기', () => build(p), 'main'), button('도면 보기', () => look(p))] : [button('도면 만들기', () => make(watch(v.id), v))])))) ),
  )
  draw()
}
