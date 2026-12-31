// 건축실의 목록 화면. 도면은 모형 그림으로 보여 주고, 직접 찍은 사진이 있으면 옆에 함께 둡니다. 영상 썸네일은 저작권 때문에 쓰지 않습니다.
import { size } from './plans.js?v=p14'
import { count, sum } from './amount.js?v=p26'
import { photos } from './photos.js?v=photo1'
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
const own = (p) => (Object.hasOwn(photos, p.id) ? photos[p.id] : '')
const shot = (file) => {
  const img = el('img', { className: 'film', alt: '', loading: 'lazy', width: 320, height: 180, src: 'photos/' + encodeURIComponent(file) })
  img.onerror = () => {
    img.closest('.shots')?.classList.add('one')
    img.remove()
  }
  return img
}
const model = () => el('img', { className: 'model', alt: '', width: 420, height: 289 })
const button = (text, run, cls = '') => el('button', { type: 'button', textContent: text, onclick: run, className: cls })
let turn = 0
const sections = ['관문','자연','왕국 주택','성곽과 탑','도시 건축','항구와 야영지','선박']
const all = '왕국 건축'
const section = p => p.modelRevision === 'video-frame-review' &&
  /^(자연|관문|왕국 주택|성곽과 탑|도시 건축|항구와 야영지|선박) [0-9]{2,3}번 · /.exec(p.title)?.[1] || ''
export const category = section
export const inGroup = (plans, group) => plans.filter(p => group === all ? section(p) : section(p) === group)
  .sort((a,b) => sections.indexOf(section(a))-sections.indexOf(section(b)) || a.title.localeCompare(b.title,'ko',{numeric:true}))
export const label = p => p.displayName || (section(p) ? p.title.split(' · ').at(-1) : p.title)
export function showPlans(box, plans, { photo, look, build, group = '', choose }) {
  const items = inGroup(plans,all)
  const tabs = [all,...sections].filter(g=>g===all || items.some(p=>section(p)===g))
  if (!items.length || !tabs.includes(group)) group=''
  const rows = group ? inGroup(items,group) : [
    ...(items.length ? [{...items[0],folder:all,amount:items.length}] : []),
    ...plans.filter(p=>!section(p))]
  const head = group ? [el('div',{className:'chips'},button('← 내 도면',()=>choose('')),
    ...tabs.map(g=>{
      const b=button(g===all?'전체':g,()=>choose(g))
      b.setAttribute('aria-pressed',String(group===g))
      return b
    }),el('span',{textContent:rows.length+'개 · 검토 중'}))] : []
  return cards(box,rows,{photo,look,build,choose,head})
}
async function cards(box, plans, { photo, look, build, choose, head }) {
  const mine = ++turn, shots = []
  box.replaceChildren(...head, el('div', { className: 'cards' + (plans.some(own) ? ' wide' : '') }, ...plans.map((p) => {
    const [w, h, d] = size(p.cells), img = model(), file = own(p)
    shots.push([p, img])
    if (p.folder) {
      const enter = () => choose(p.folder)
      return el('article',{className:'card'},
        el('button',{type:'button',className:'shots one',ariaLabel:p.folder+' 열기',onclick:enter},img,
          el('span',{className:'group-count',textContent:p.amount+'개'})),
        el('b',{textContent:p.folder}),el('small',{textContent:'관문 · 주택 · 성곽 · 선박 등'}),
        el('div',{className:'acts'},button('도면 선택',enter,'main')))
    }
    return el('article', { className: 'card' },
      el('button', { type: 'button', className: 'shots' + (file ? '' : ' one'), ariaLabel: label(p) + ' 미리 보기', onclick: () => look(p.id) }, file && shot(file), img, section(p) && el('span',{className:'group-count',textContent:'추정 도면'})),
      el('b', { textContent: label(p) }),
      el('small', { textContent: w + ' × ' + d + ' × ' + h + ' · 총 ' + num(sum(count(p.cells))) + '블록' }),
      el('div', { className: 'acts' }, button('짓기', () => build(p), 'main'), button('미리 보기', () => look(p.id))))
  })))
  await develop(mine, shots, photo)
}
// 모형 그림을 한 장씩 찍어 넣습니다. 다른 목록으로 넘어가면 그만둡니다.
async function develop(mine, shots, photo) {
  for (const [p, img] of shots) {
    if (mine !== turn || !img.isConnected) return
    const src = await photo(p, img.parentElement.matches('.wide .one')).catch(() => '')
    if (src) img.src = src
    await new Promise((ok) => setTimeout(ok)) // 찍는 동안에도 화면이 멈추지 않게 합니다.
  }
}
let chosen = '전체'
export function showFilms(box, videos, { make, plan, build, look, photo, guest }) {
  const kinds = new Map([['전체', videos.length]])
  for (const v of videos) kinds.set(v.kind, (kinds.get(v.kind) || 0) + 1)
  // 선택한 순서를 유지하고 영상을 고유 번호로 도면에 연결합니다.
  const list = videos.map((v) => [v, plan(v.id)])
  const draw = () => {
    const mine = ++turn, shots = []
    const chips = [...kinds].map(([k, n]) => {
      const b = el('button', { type: 'button', onclick: () => { chosen = k; draw(); box.querySelector('[aria-pressed=true]').focus() } }, k, el('small', { textContent: n }))
      b.setAttribute('aria-pressed', chosen === k)
      return b
    })
    const cards = list.filter(([v]) => chosen === '전체' || v.kind === chosen).map(([v, p]) => {
      // 도면이 있으면 사진이나 모형을, 없으면 영상으로 가는 칸만 둡니다.
      const file = p && own(p), img = p && !file && model()
      if (img) shots.push([p, img])
      return el('article', { className: 'card' },
        el('a', { className: 'shots one' + (p ? '' : ' blank'), href: watch(v.id), target: '_blank', rel: 'noopener noreferrer', ariaLabel: v.title + ' 영상 보기' }, file ? shot(file) : img || el('span', { className: 'play', textContent: '유튜브에서 영상 보기 ↗' }), el('span', { className: 'time', textContent: v.time }), p && el('span', { className: 'ready', textContent: p.cells.some(c => c[6] === 'guess') ? '검토 중인 도면' : '도면 있음' })),
        el('b', { textContent: v.title, title: v.title }),
        el('small', { textContent: v.by }),
        el('div', { className: 'acts' }, ...(p ? [button('짓기', () => build(p), 'main'), button('미리 보기', () => look(p))] : guest ? [] : [button('도면 만들기', () => make(watch(v.id), v))])))
    })
    box.replaceChildren(el('div', { className: 'chips', role: 'group' }, ...chips), el('div', { className: 'cards films' }, ...cards))
    develop(mine, shots, photo)
  }
  draw()
}
