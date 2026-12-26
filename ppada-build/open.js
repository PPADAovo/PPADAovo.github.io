import { viewer, color, name, wear, picture } from './view.js?v=p16'
import { usable, order, merge, size } from './plans.js?v=p14'
import { can, open as ask } from './ask.js?v=p18'
import { setup, hear } from './add.js?v=p14'
import { arrived, toShop } from './trade.js?v=p18'
const $ = (id) => document.getElementById(id)
const num = (n) => n.toLocaleString('ko-KR')
const STUDIO = 'http://127.0.0.1:18427'
let shop = ''
try {
  shop = localStorage.getItem('ppada-shop-at') || ''
} catch {}
let plans = [],
  devices = [],
  side = 'houses',
  doc,
  W,
  H,
  D,
  low = 0,
  high = 0,
  all = true,
  flat = false,
  focus = ''
const scene = viewer($('scene'), () => {})
const btn = (text, run, cls = '') => {
  const b = document.createElement('button')
  b.textContent = text
  b.onclick = run
  b.className = cls
  return b
}

function render() {
  const cells = doc.cells.filter((c) => c[1] <= high && (c[1] >= low || $('cum').checked)),
    kinds = new Map()
  for (const c of cells) kinds.set(c[3], (kinds.get(c[3]) || 0) + 1)
  $('summary').replaceChildren(
    ...[['크기', W + ' × ' + D + ' × ' + H], ['블록', num(cells.length)], ['종류', kinds.size + '종'], ...(doc.note ? [['상태', doc.note]] : [])].map(([k, v]) => {
      const s = document.createElement('span'),
        t = document.createElement('small')
      t.textContent = k
      s.append(t, v)
      return s
    }),
  )
  $('iso').classList.toggle('on', !flat)
  $('flat').classList.toggle('on', flat)
  $('range').value = high
  $('level').textContent = 'Y ' + high
  $('floors').replaceChildren(
    btn('전체', () => pick(0, H - 1, true), all ? 'on' : ''),
    ...doc.floors.map(({ y, name: floor }, i) => {
      const end = (doc.floors[i + 1]?.y ?? H) - 1
      return btn(floor, () => pick(y, flat ? y : end), !all && low === y && (flat || high === end) ? 'on' : '')
    }),
  )
  $('items').replaceChildren(
    ...[...kinds]
      .sort((a, b) => b[1] - a[1])
      .map(([id, count]) => {
        const b = btn('', () => {
            focus = focus === id ? '' : id
            render()
          }, 'material' + (focus === id ? ' active' : '')),
          swatch = document.createElement('span'),
          words = document.createElement('span'),
          code = document.createElement('small'),
          total = document.createElement('b')
        swatch.className = 'swatch'
        swatch.style.background = color(id)
        const art = picture(id)
        if (art) swatch.append(art)
        code.textContent = id
        words.append(name(id), code)
        total.textContent = num(count)
        b.append(swatch, words, total)
        return b
      }),
  )
  scene.set({
    villa: doc.modelRevision === 'villa-3',
    full: all,
    W,
    H: high + 1,
    D,
    cells,
    flat,
    focus,
    ground: doc.ground,
  })
}
function pick(from, to, full = false) {
  low = from
  high = to
  all = full
  if (full) flat = false
  focus = ''
  render()
}
const shelf = () => (side === 'gear' ? devices : plans)
// 건축과 장치를 오갑니다. 보여 줄 도면이 없으면 PC에서 가져오는 첫 화면이 나옵니다.
async function turn(to, id) {
  side = to
  $('houses').classList.toggle('on', to === 'houses')
  $('gear').classList.toggle('on', to === 'gear')
  if (to === 'gear' && !devices.length) devices = (await import('./devices.js?v=p14')).devices
  if (side !== to) return
  if (shelf().length) return show(id)
  doc = undefined
  document.body.classList.add('empty')
  $('welcome').hidden = false
  $('plans').hidden = true
  $('project').textContent = '집을 입체로 둘러보기'
  $('summary').replaceChildren()

}
function show(id) {
  doc = shelf().find((p) => p.id === id) || shelf()[0]
  document.body.classList.remove('empty')
  $('welcome').hidden = true
  $('plans').hidden = false
  ;[W, H, D] = size(doc.cells)
  $('range').max = H - 1
  $('cum').checked = false
  $('project').textContent = doc.title
  $('build').hidden = !can(doc)
  $('order').hidden = !shop || side === 'gear'
  $('plans').replaceChildren(
    ...shelf().map((p) => {
      const b = btn(p.title, () => {
        show(p.id)
        keep()
      })
      b.title = p.title
      b.setAttribute('aria-current', p === doc)
      return b
    }),
  )
  scene.reset()
  pick(0, H - 1, true)
}

// 도면은 이 브라우저에만 남겨 두고 다음에 바로 보여 줍니다.
const store = () =>
  new Promise((ok, no) => {
    const r = indexedDB.open('ppada-build', 1)
    r.onupgradeneeded = () => r.result.createObjectStore('kept')
    r.onsuccess = () => ok(r.result)
    r.onerror = () => no(r.error)
  })
async function table(mode, work) {
  const db = await store()
  try {
    return await new Promise((ok, no) => {
      const t = db.transaction('kept', mode),
        r = work(t.objectStore('kept'))
      t.oncomplete = () => ok(r.result)
      t.onerror = t.onabort = () => no(t.error)
    })
  } finally {
    db.close()
  }
}
const keep = () => table('readwrite', (s) => s.put({ plans, last: doc?.id, side }, 'all')).catch(() => {})

// PC 건축실의 작은 창이 도면을 넘기고 스스로 닫힙니다. 「내 PC 건축실 열기」로 열어도 새 도면이 저절로 들어옵니다.
const say = (text) => ($('status').textContent = text)
let waiting
$('open').onclick = () => {
  say('PC 건축실에서 가져오는 중입니다.')
  const w = open(STUDIO + '/share', 'ppada-share', 'popup,width=440,height=300')
  if (!w) return say('브라우저가 작은 창을 막았습니다. 주소창 오른쪽에서 팝업을 허용하고 다시 눌러 주세요.')
  clearTimeout(waiting)
  waiting = setTimeout(() => {
    w.close()
    say(
      /Windows/.test(navigator.userAgent)
        ? '건축실이 꺼져 있습니다. 바탕 화면 「빠다 건축실」 폴더에서 「건축실 열기」를 더블클릭한 뒤 다시 눌러 주세요.'
        : '도면은 건축실이 설치된 PC에서 볼 수 있습니다.',
    )
  }, 6000)
}
$('pc').onclick = (e) => {
  if (open(STUDIO + '/', 'ppada-studio')) e.preventDefault()
}
addEventListener('message', (e) => {
  if (e.origin !== STUDIO || e.data?.from !== 'ppada-studio') return
  clearTimeout(waiting)
  hear(e)
  if (e.data.state === 'locked') say('작은 창의 안내대로 「건축실 열기」를 실행하면 바로 넘어옵니다.')
  if (e.data.state !== 'done') return
  const good = (Array.isArray(e.data.plans) ? e.data.plans : []).filter(usable)
  if (!good.length) return say('건축실에 저장된 도면이 없습니다. 건축실에서 영상을 먼저 추가하세요.')
  plans = order(merge([], good))
  turn('houses', e.data.fresh || doc?.id)
  keep()
  if (e.data.skin instanceof Blob && e.data.skin.size < 3e6) {
    dressUp(e.data.skin)
    table('readwrite', (s) => s.put(e.data.skin, 'skin')).catch(() => {})
  }
})

$('build').onclick = () => doc && ask(doc)
// 건축소와 잇기. 건축소에서 넘어온 도면을 목록에 넣고, 보던 도면을 건축소 주문 화면으로 보냅니다. 건축소에서 온 적 있는 브라우저에만 단추가 보입니다.
$('order').onclick = async () => {
  const to = doc && (await toShop(doc, shop))
  if (to) open(to, 'ppada-shop')
}
async function receive() {
  const got = await arrived().catch((e) => (say(e.message), null))
  if (!got) return false
  if (got.back) {
    shop = got.back
    try {
      localStorage.setItem('ppada-shop-at', shop)
    } catch {}
  }
  const p = { ...got.plan, cells: got.plan.cells.map((c) => [...c, 0, 'seen', '']), note: '건축소', floors: [] }
  if (!usable(p)) return say('건축소에서 온 도면을 읽을 수 없습니다.'), false
  plans = order([...plans.filter((v) => v.id !== p.id), p])
  await turn('houses', p.id)
  keep()
  return true
}
addEventListener('hashchange', receive)
setup(STUDIO, $('film-open'))
$('houses').onclick = () => turn('houses').then(keep)
$('gear').onclick = () => turn('gear').then(keep)
$('iso').onclick = () => {
  flat = false
  render()
}
$('flat').onclick = () => {
  flat = true
  pick(all ? doc.ground : low, all ? doc.ground : low)
}
$('range').oninput = () => pick(+$('range').value, +$('range').value)
$('prev').onclick = () => pick(Math.max(0, high - 1), Math.max(0, high - 1))
$('next').onclick = () => pick(Math.min(H - 1, high + 1), Math.min(H - 1, high + 1))
$('cum').onchange = render
$('plus').onclick = () => scene.scale(1.25)
$('minus').onclick = () => scene.scale(0.8)

// 게임 그림은 PC 건축실이 넘겨 준 것을 이 브라우저에만 둡니다.
const dressUp = (blob) =>
  wear(blob)
    .then(() => doc && render())
    .catch(() => {})
table('readonly', (s) => s.get('skin'))
  .then((b) => b && dressUp(b))
  .catch(() => {})
const kept = await table('readonly', (s) => s.get('all')).catch(() => null)
if (!doc && kept?.plans?.length) {
  plans = order(kept.plans.filter(usable))
  if (plans.length && kept.side !== 'gear') show(kept.last)
}
if (/^#plan=/.test(location.hash)) await receive()
if (!doc && (decodeURIComponent(location.hash) === '#장치' || kept?.side === 'gear')) turn('gear', kept?.last)
