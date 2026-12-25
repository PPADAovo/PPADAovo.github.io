import { viewer, number, orientation } from './view.js?v=p5'
import { usable, order, merge, size, summary } from './plans.js?v=p5'
const $ = (id) => document.getElementById(id)
const STUDIO = 'http://127.0.0.1:18427'
let plans = [],
  doc,
  flat = false,
  y = -1,
  W,
  H,
  D,
  chosen

const clock = (s) => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0')
const scene = viewer($('scene'), (c) => {
  chosen = c
  $('read').textContent = c
    ? '#' + number(c, W, D) + ' ' + orientation(c).arrow + ' X ' + c[0] + ' · Y ' + c[1] + ' · Z ' + c[2] +
      '  /  ' + c[3] + ' ' + c[4] + '  /  영상 ' + clock(c[5]) + ' · ' +
      ({ seen: '근거 있음', checked: '검토 완료' }[c[6]] || '미확정') + ' · ' + c[7]
    : ''
  paint()
})
function paint() {
  if (!doc) return
  const cells = y < 0 ? doc.cells : doc.cells.filter((c) => c[1] === y)
  $('level').textContent = y < 0 ? 'Y 0~' + (H - 1) : 'Y ' + y
  $('corner').textContent =
    cells.length.toLocaleString() + '칸 · 재료 ' + new Set(cells.map((c) => c[3])).size + '종'
  $('iso').classList.toggle('on', !flat)
  $('flat').classList.toggle('on', flat)
  scene.set({
    villa: doc.modelRevision === 'villa-3',
    full: y < 0,
    W,
    H: y < 0 ? H : y + 1,
    D,
    cells,
    flat,
    chosen,
    ground: doc.ground,
  })
}
function show(id) {
  doc = plans.find((p) => p.id === id) || plans[0]
  $('welcome').hidden = true
  $('plans').hidden = $('again').hidden = $('more').hidden = $('forget').hidden = false
  ;[W, H, D] = size(doc.cells)
  $('range').max = H - 1
  $('range').value = doc.modelRevision === 'villa-3' ? 1 : 0
  y = -1
  flat = false
  chosen = null
  $('project').textContent = doc.title
  $('desc').textContent = '가로 ' + W + ' × 깊이 ' + D + ' × 높이 ' + H + ' · 끌어서 돌리고, 블록을 누르면 근거가 나옵니다.'
  $('limits').textContent = doc.limits
  $('read').textContent = ''
  $('plans').replaceChildren(
    ...plans.map((p) => {
      const b = document.createElement('button'),
        name = document.createElement('b'),
        note = document.createElement('span')
      name.textContent = p.title
      note.textContent = summary(p.cells)
      b.title = p.title
      b.setAttribute('aria-current', p === doc)
      b.append(name, note)
      b.onclick = () => {
        show(p.id)
        keep()
      }
      return b
    }),
  )
  scene.reset()
  paint()
}

// The plans stay in this browser only, so the page can show them at once next time.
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
const keep = () => table('readwrite', (s) => s.put({ plans, last: doc?.id }, 'all')).catch(() => {})

const say = (text) => ($('status').textContent = text)
function take(incoming, replace) {
  const good = incoming.filter(usable)
  if (!good.length) return false
  plans = order(replace ? merge(plans.filter((p) => p.id.startsWith('file:')), good) : merge(plans, good))
  show(replace ? doc?.id : good[0].id)
  keep()
  return true
}

// One press: a small window of the studio on this PC hands its plans over and closes itself.
let waiting
function fetchPlans() {
  say('PC 건축실에서 가져오는 중입니다.')
  const w = open(STUDIO + '/share', 'ppada-share', 'popup,width=440,height=300')
  if (!w) return say('브라우저가 작은 창을 막았습니다. 주소창 오른쪽에서 팝업을 허용하고 다시 눌러 주세요.')
  clearTimeout(waiting)
  waiting = setTimeout(() => {
    w.close()
    say(
      /Windows/.test(navigator.userAgent)
        ? '건축실이 꺼져 있습니다. 바탕 화면 「빠다 건축실」 폴더에서 「건축실 열기」를 더블클릭한 뒤 다시 눌러 주세요.'
        : '도면은 건축실이 설치된 PC에서 가져올 수 있습니다. 여기서는 「파일로 열기」를 쓰세요.',
    )
  }, 6000)
}
addEventListener('message', (e) => {
  if (e.origin !== STUDIO || e.data?.from !== 'ppada-studio') return
  clearTimeout(waiting)
  if (e.data.state === 'locked') say('작은 창의 안내대로 「건축실 열기」를 실행하면 바로 넘어옵니다.')
  if (e.data.state !== 'done') return
  const got = Array.isArray(e.data.plans) ? e.data.plans : []
  say(take(got, true) ? '' : '건축실에 저장된 도면이 없습니다. 건축실에서 영상을 먼저 추가하세요.')
})
$('open').onclick = $('again').onclick = fetchPlans
$('pick').onclick = $('more').onclick = () => $('file').click()
$('file').onchange = async (e) => {
  const read = []
  for (const f of e.target.files) {
    try {
      if (f.size > 90000000) continue
      const a = JSON.parse(await f.text())
      read.push({ ...a, id: 'file:' + String(a.title).slice(0, 80) })
    } catch {}
  }
  e.target.value = ''
  say(take(read, false) ? '' : '빠다 건축실에서 내보낸 도면 JSON 파일을 선택하세요.')
}
$('forget').onclick = async () => {
  await table('readwrite', (s) => s.clear()).catch(() => {})
  location.reload()
}
$('iso').onclick = () => {
  flat = false
  paint()
}
$('flat').onclick = () => {
  flat = true
  if (y < 0) y = +$('range').value
  paint()
}
$('all').onclick = () => {
  flat = false
  y = -1
  paint()
}
$('range').oninput = () => {
  y = +$('range').value
  chosen = null
  $('read').textContent = ''
  paint()
}
$('reset').onclick = scene.reset
$('plus').onclick = () => scene.scale(1.25)
$('minus').onclick = () => scene.scale(0.8)

const kept = await table('readonly', (s) => s.get('all')).catch(() => null)
if (!doc && kept?.plans?.length) {
  plans = order(kept.plans.filter(usable))
  if (plans.length) show(kept.last)
}
