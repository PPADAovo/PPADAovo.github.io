import { catalog, combine, changes } from './catalog.js?v=collection2'
import { usable, order, merge, size, visiblePlans, filmReview } from './plans.js?v=collection2'
import { can, open as ask } from './ask.js?v=turn5'
import { setup, hear, fill, finish } from './add.js?v=film27'
import { count, sum, sets } from './amount.js?v=p26'
import { showPlans, showFilms, film, category, inGroup, label } from './gallery.js?v=collection2'
import { buy, operator, visitor } from './buy.js?v=photo1'
import { arrived, toShop } from './trade.js?v=p18'
const $ = (id) => document.getElementById(id)
const num = (n) => n.toLocaleString('ko-KR')
const winter = (plan) => plan?.modelRevision === 'winter-castle-review'
const frameReview = (plan) => winter(plan) || plan?.modelRevision === 'video-frame-review'
const STUDIO = 'http://127.0.0.1:18427'
let shop = 'https://ppadaovo.github.io/ppada-shop/'
try {
  shop = localStorage.getItem('ppada-shop-at') || shop
} catch {}
let group = '', limit = 0
let plans = [],
  devices = [],
  builds = [],
  videos = [],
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
// 3D 번들이 도착하지 않거나 그래픽 장치가 멈춰도 좌표 선택과 층별 확인은 유지한다.
let scene, color = () => '#63bda9', name = id => id, wear = async () => {}, icon = () => null, official = async () => false
let sorted = cells => cells.map(c=>c[3]), bare = id => id
let fallback = false
function useFloor() {
  if (fallback) return
  fallback = true
  const notice = $('boot-error')
  notice.firstChild.textContent = '입체 모형을 불러오지 못해 위에서 본 도면을 표시합니다. 좌표는 그대로 정할 수 있습니다. '
  notice.hidden = false
  const canvas = document.createElement('canvas')
  canvas.id = 'scene'
  canvas.setAttribute('aria-label','위에서 본 도면')
  for (const old of $('space').querySelectorAll('canvas')) old.remove()
  $('space').prepend(canvas)
  $('iso').textContent = '위에서 보기'
  const ctx = canvas.getContext('2d')
  let data, zoom=1
  function paint() {
    if (!ctx || !data || !canvas.clientWidth) return
    const w=canvas.width=canvas.clientWidth*2, h=canvas.height=canvas.clientHeight*2
    const k=Math.min(w/(W+2),h/(D+2))*zoom
    const top = new Map()
    for(const c of data.cells){
      const key=c[0]+c[2]*W
      if(!top.has(key)||top.get(key)[1]<c[1])top.set(key,c)
    }
    for(const [x,y,z,id] of top.values()){
      ctx.fillStyle=color(id)
      const a=(w-W*k)/2+x*k,b=(h-D*k)/2+z*k
      ctx.fillRect(a,b,k,k)
      ctx.strokeStyle='rgba(0,0,0,.24)'
      ctx.strokeRect(a,b,k,k)
      if(data.focus===id){ctx.strokeStyle='#fff';ctx.strokeRect(a+1,b+1,k-2,k-2)}
    }
  }
  new ResizeObserver(paint).observe(canvas)
  scene={set(v){data=v;paint()},reset(){zoom=1},scale(v){zoom=Math.max(.4,Math.min(5,zoom*v));paint()}}
}
try {
  const view = await import('./view.js?v=units2')
  ;({color,name,wear,icon,official,kinds:sorted,bare}=view)
  scene = view.viewer($('scene'), selectUnit)
  $('space').addEventListener('webglcontextlost', () => {
    useFloor()
    if(doc)render()
  }, true)
} catch {
  useFloor()
}
const btn = (text, run, cls = '') => {
  const b = document.createElement('button')
  b.textContent = text
  b.onclick = run
  b.className = cls
  return b
}

let unit=null,edges=true
function selectUnit(cell) {
  if(!measured(doc)||flat) return
  unit=cell
  render()
}
function unitInfo(cells,timed) {
  $('squareFront').hidden=$('sideFront').hidden=$('seams').hidden=!timed || fallback
  if(unit)unit=timed && !flat ? (cells.find(c=>c[0]===unit[0]&&c[1]===unit[1]&&c[2]===unit[2])||null) : null
  $('unitInfo').hidden=!unit
  if(!unit)return
  const [x,y,z,id,st,time,grade]=unit
  const face=st?st.split('+').map(s=>directions[s]||s).join(' · '):'방향 값 없음'
  const frame=doc.sourceFrames[0]+Math.round(time*doc.sourceFrames[2])
  $('pickedCell').textContent='X '+x+'   Y '+y+'   Z '+z+'   ·   '+name(id)+' ('+id+')\n'+face+'   ·   '+num(frame)+'F '+(grade==='guess'?'추정':'기록')
}
$('space').addEventListener('orbit',()=>{$('sideFront').classList.remove('on');$('squareFront').classList.remove('on');$('iso').classList.add('on')})
$('squareFront').onclick=()=>{flat=false;scene.front?.();render()}
$('sideFront').onclick=()=>{flat=false;scene.front?.(true);render()}
$('seams').onclick=()=>{edges=!edges;$('seams').setAttribute('aria-pressed',String(edges));render()}
$('clearUnit').onclick=()=>selectUnit(null)
$('showLayer').onclick=()=>{if(unit){const y=unit[1];flat=true;$('cum').checked=false;pick(y,y)}}
function measured(p) { return !!(p?.frameEdits && p.sourceFrames && category(p)) }
// Keep simultaneous placements together, including frames without an event.
const directions = {front:'앞 −Z',back:'뒤 +Z',left:'왼쪽 −X',right:'오른쪽 +X',bottom:'아래',top:'위',axis_x:'X축',axis_y:'Y축',axis_z:'Z축'}
function describeChanges() {
  const panel = $('changePanel')
  if (!panel.open || !measured(doc)) return
  const [first, end, fps] = doc.sourceFrames
  const tick = (limit || end-first)-1
  const rows = doc.cells.filter(c=>Math.round(c[5]*fps)===tick)
  for (const [t,j,id,state] of doc.frameEdits) {
    if(t===tick) rows.push([...doc.cells[j].slice(0,3),id,state,t/fps,'guess','교체 전'])
  }
  $('changeTitle').textContent = '원본 '+num(first+tick)+'F · 도면 변경 '+num(rows.length)+'칸'
  $('changePrev').disabled = tick===0
  $('changeNext').disabled = tick+1>=end-first
  const body=$('changeRows')
  const frag=document.createDocumentFragment()
  for (const [x,y,z,id,state,,confidence,note] of rows) {
    const tr=document.createElement('tr')
    const values=[x+' / '+y+' / '+z, name(id), state?state.split('+').map(x=>directions[x]||x).join(' · '):'—', note==='교체 전'?'교체 전':confidence==='guess'?'추정':'판독']
    values.forEach((value,index)=>{
      const td=document.createElement('td')
      td.textContent=value
      if(index===1){const sub=document.createElement('small');sub.textContent=id;td.append(sub)}
      tr.append(td)
    })
    frag.append(tr)
  }
  body.replaceChildren(frag)
  $('changesEmpty').hidden=!!rows.length
  $('changeScroll').scrollTop=0
}
$('reviewTick').onclick=()=>{ $('changePanel').showModal();describeChanges() }
$('changePrev').onclick=()=>step((limit || +$('block').max)-1)
$('changeNext').onclick=()=>step((limit || +$('block').max)+1)
$('closeChanges').onclick=()=>$('changePanel').close()

function atFrame(p, tick) {
  const live = new Map()
  let changed = 0
  for (const [t,j,id,st] of p.frameEdits) {
    if (t > tick) continue
    const c = p.cells[j]
    live.set(j,[c[0],c[1],c[2],id,st,t/p.sourceFrames[2],'guess','교체 전'])
    if (t === tick) changed++
  }
  p.cells.forEach((c,j) => {
    const t=Math.round(c[5]*p.sourceFrames[2])
    if (t <= tick) live.set(j,c)
    if (tick===t) changed++
  })
  return {cells:Array.from(live.values()),changed}
}
function render() {
  const sequence = !!category(doc)
  const timed = measured(doc)
  const max = timed ? doc.sourceFrames[1]-doc.sourceFrames[0] : doc.cells.length
  const n = limit || max
  const batch = timed && limit ? atFrame(doc,n-1) : null
  const vegetation = timed && category(doc)==='자연' && /줄기|가지|수관/.test(doc.cells[0]?.[7])
  const stage = vegetation && batch ? [...new Set(batch.cells.filter(c=>Math.round(c[5]*doc.sourceFrames[2])===n-1)
    .map(c=>c[7].split(' · ')[0]).filter(v=>['줄기','가지','잎','수관'].includes(v)))] : []
  $('sequence').hidden = !sequence
  $('reviewTick').hidden = !timed
  describeChanges()
  if (sequence) {
    $('first').textContent = timed ? '시작' : '첫 칸'
    $('before').setAttribute('aria-label',timed?'이전 시공 프레임':'한 칸 전')
    $('after').setAttribute('aria-label',timed?'다음 시공 프레임':'한 칸 다음')
    $('block').setAttribute('aria-label',timed?'원본 프레임별 변경':'추정 순서 한 칸씩 쌓기')
    $('block').max = max
    $('block').value = n
    $('pos').textContent = num(n)+' / '+num(max)+(timed?' F':'칸')
    $('before').disabled = n === 1
    $('after').disabled = n === max
    const [x,y,z,id] = doc.cells[timed?0:n-1]
    $('detail').textContent = timed ? (batch ? '원본 '+num(doc.sourceFrames[0]+n-1)+'F · 이번 변경 '+num(batch.changed)+'칸 · ' : '')+ (vegetation ? (stage.join('·') || (limit?'변화 없음':'나무의 시공 순서'))+' · 높이와 순서 추정' : doc.title.startsWith('관문 04번') ? '4K 정면 판독 · 내부와 시점 일부 추정' : '검수 중 · 치수·재료·방향·시점 추정') :
      (limit ? 'X '+x+' · Y '+y+' · Z '+z+'  '+name(id)+'  |  ' : '') + '외형·순서 추정'
    if (doc.sourceFrames && doc.sourceProject) {
      const [a,b,fps] = doc.sourceFrames, link = document.createElement('a')
      const t = Math.floor(a/fps)
      link.href = 'https://www.youtube.com/watch?v='+doc.sourceProject+'&t='+t+'s'
      link.target = '_blank'
      link.rel = 'noopener noreferrer'
      link.textContent = '원본 '+Math.floor(t/60)+':'+String(t%60).padStart(2,'0')+' ↗'
      $('detail').append(' · ',link,' · 프레임 '+num(a)+'–'+num(b-1))
    }
  }
  const cells = batch ? batch.cells : limit ? doc.cells.slice(0,limit) : doc.cells.filter((c) => c[1] <= high && (c[1] >= low || $('cum').checked)),
    kinds = count(cells, sorted(cells)), // 상자는 큰 상자와 작은 상자를 따로 셉니다.
    whole = sum(kinds)
  $('summary').replaceChildren(
    ...[['크기', W + ' × ' + D + ' × ' + H], ['블록', num(whole)], ['종류', new Set([...kinds.keys()].map(bare)).size + '종'], ...(winter(doc) ? [['상태', '수정 중'], ['리소스팩', fallback || flat ? '평면도' : '빠다봇 팩']] : frameReview(doc) ? [['상태', '수정 중']] : doc.note ? [['상태', doc.note]] : []),
      ...((frameReview(doc) || doc.note?.startsWith('GPT')) ? [['추정', num(cells.filter(c => c[6] === 'guess').length) + '칸']] : [])].map(([k, v]) => {
      const s = document.createElement('span'),
        t = document.createElement('small')
      t.textContent = k
      s.append(t, v)
      return s
    }),
  )
  $('iso').classList.toggle('on', !flat && !scene.straight)
  $('squareFront').classList.toggle('on', !flat && !!scene.straight && !scene.profile)
  $('sideFront').classList.toggle('on', !flat && !!scene.profile)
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
          total = document.createElement('b'),
          all = document.createElement('small')
        swatch.className = 'swatch'
        const art = icon(id, winter(doc))
        if (art) swatch.append(art)
        else swatch.style.background = color(bare(id))
        code.textContent = id.endsWith(':big') ? '두 칸짜리 큰 상자 ' + num(count / 2) + '개' : bare(id)
        words.append(name(id), code)
        total.append(sets(count), all)
        all.textContent = '총 ' + num(count)
        b.append(swatch, words, total)
        return b
      }),
  )
  const whole2 = all ? whole : sum(count(doc.cells))
  $('total').replaceChildren(
    ...[[all ? '합계' : limit ? '여기까지' : '이 층 합계', whole], ...(all ? [] : [['도면 전체', whole2]])].map(([k, n]) => {
      const row = document.createElement('div'), left = document.createElement('span'), right = document.createElement('b'), small = document.createElement('small')
      left.textContent = k
      small.textContent = sets(n)
      right.append('총 ' + num(n) + '블록', small)
      row.append(left, right)
      return row
    }),
  )
  unitInfo(cells,timed)
  const data = {
    ...(timed && {bounds:doc.cells,edges,chosen:unit}),
    winter: winter(doc),
    villa: doc.modelRevision === 'villa-3',
    full: all,
    W,
    H: high + 1,
    D,
    cells,
    flat,
    focus,
    ground: doc.ground,
  }
  try { scene.set(data) } catch { useFloor(); scene.set(data) }
  // 게임 그림이 도착하면 모형은 스스로 다시 그리고, 재료 그림은 여기서 바꿉니다.
  const now = doc
  if (seen !== now) official((seen = now).cells, winter(now)).then((fresh) => fresh && doc === now && render()).catch(() => {})
}
function step(n) {
  if (!category(doc)) return
  const timed = measured(doc)
  limit = Math.max(1,Math.min(n,timed ? doc.sourceFrames[1]-doc.sourceFrames[0] : doc.cells.length))
  low = 0
  high = timed ? H-1 : doc.cells[limit-1][1]
  flat = all = false
  focus = ''
  render()
  if(timed) document.dispatchEvent(new CustomEvent('source-step',{detail:limit-1}))
}
$('first').onclick = () => step(1)
$('block').oninput = e => step(+e.target.value)
$('before').onclick = () => step((limit || +$('block').max)-1)
$('after').onclick = () => step((limit || +$('block').max)+1)
$('whole').onclick = () => pick(0,H-1,true)
function pick(from, to, full = false) {
  limit = 0
  low = from
  high = to
  all = full
  if (full) flat = false
  focus = ''
  render()
}
const TABS = { builds: 'tab-builds', houses: 'houses', gear: 'gear', films: 'films' }
const shelf = () => (side === 'gear' ? devices : side === 'builds' ? builds : visiblePlans(plans))
// 건축과 장치를 오갑니다. 보여 줄 도면이 없으면 PC에서 가져오는 첫 화면이 나옵니다.
async function turn(to, id) {
  group = ''
  side = to
  document.body.classList.toggle('mine', to === 'houses')
  for (const [k, v] of Object.entries(TABS)) {
    $(v).classList.toggle('on', to === k)
    $(v).setAttribute('aria-pressed', to === k)
  }
  try {
    if (to === 'builds' && !builds.length) builds = (await import('./builds.js?v=p26')).builds
    if (to === 'films' && !videos.length) videos = (await import('./videos.js?v=turn5')).videos
  } catch { $('boot-error').hidden = false; return turn('houses') }
  if (to === 'gear' && !devices.length) {
    try { devices = (await import('./devices.js?v=p14')).devices }
    catch { $('boot-error').hidden = false; return turn('houses', doc?.id) }
  }
  if (side !== to) return
  if (to === 'films' || (to !== 'gear' && shelf().length && !shelf().some((p) => p.id === id))) return wall()
  if (shelf().length) return show(id)
  doc = undefined
  document.body.classList.remove('browse')
  document.body.classList.add('empty')
  $('welcome').hidden = false
  $('plans').hidden = true
  $('project').textContent = '내 도면'
  $('summary').replaceChildren()
}
// 건축과 튜토리얼 영상의 목록 화면
function wall() {
  doc = undefined
  $('unitInfo').hidden=true
  document.body.classList.remove('empty')
  document.body.classList.add('browse')
  $('plans').hidden = true
  $('summary').replaceChildren()
  $('welcome').hidden = true
  $('project').textContent = { films: '선택한 건축 튜토리얼', houses: '내 도면' }[side] || '건축 도면'
  const look = (id) => { back = scrollY; show(id); scrollTo(0, 0); keep() }
  const shown = shelf()
  if (side === 'films') showFilms($('gallery'), videos, {
    make: fill,
    plan: (id) => filmReview(shown, id) || shown.find((p) => frameReview(p) && film(p) === id) || shown.find((p) => p.sourceProject === id) || shown.find((p) => film(p) === id),
    build: want,
    photo,
    guest,
    look: (p) => turn('houses', p.id).then(() => (scrollTo(0, 0), keep())),
  })
  else showPlans($('gallery'), shown, { photo, look, build: want, group, choose: value => {
    group = value
    wall()
    scrollTo(0,0)
    keep()
  } })
}
let back = 0, seen
// 목록의 그림은 도면을 열었을 때와 같은 모형, 같은 각도로 찍습니다.
let booth
async function photo(p, wide) {
  if (fallback) return ''
  if (!booth) {
    const view = await import('./view.js?v=units2'), box = document.createElement('div'), canvas = document.createElement('canvas')
    box.id = 'booth'
    box.append(canvas)
    document.body.append(box)
    booth = view.viewer(canvas, () => {})
    booth.animate?.(false)
    booth.width = (px) => (box.style.width = px + 'px')
  }
  booth.width(wide ? 750 : 420)
  await official(p.cells, winter(p)).catch(() => {})
  const [w, h, d] = size(p.cells)
  booth.set({ edges:measured(p), winter: winter(p), full: true, W: w, H: h, D: d, cells: p.cells, ground: p.ground, focus: '' })
  booth.reset()
  // 목록은 입체로, 선박은 옆면으로 표시한다.
  if(measured(p) && category(p)==='선박')booth.front?.(true)
  return booth.snap?.() || ''
}
function show(id) {
  unit=null
  doc = shelf().find((p) => p.id === id) || shelf()[0]
  group = side === 'houses' && category(doc) ? (group==='왕국 건축' ? group : category(doc)) : ''
  const siblings = group ? inGroup(shelf(),group) : shelf().filter(p=>!category(p))
  document.body.classList.remove('empty', 'browse')
  $('welcome').hidden = true
  $('plans').hidden = false
  ;[W, H, D] = size(doc.cells)
  $('range').max = H - 1
  $('cum').checked = false
  $('project').textContent = label(doc)
  $('build').hidden = !can(doc) || (guest && side === 'gear')
  $('order').hidden = !shop || side === 'gear'
  $('plans').replaceChildren(
    ...(side !== 'gear' ? [btn('← 목록', () => { wall(); scrollTo(0, back); keep() }, 'back')] : []),
    ...siblings.map((p) => {
      const b = btn(label(p), () => {
        show(p.id)
        keep()
      })
      b.title = label(p)
      b.setAttribute('aria-current', p.id === doc.id)
      return b
    }),
  )
  scene.reset()
  if(measured(doc))scene.front?.(category(doc)==='선박')
  pick(0, H - 1, true)
  const now = $('plans').querySelector('[aria-current=true]')
  if (now) $('plans').scrollLeft = now.offsetLeft - $('plans').offsetLeft - 120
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
// 보던 곳과 도면은 따로 남깁니다. 오래 열어 둔 탭은 둘러보기만 하므로 옛 목록을 다시 쓰지 못합니다.
const spot = () => ({ last: doc?.id, side, home: 1 })
const keep = () => table('readwrite', (s) => s.put(spot(), 'view')).catch(() => {})
// 지운 도면은 PC 건축실이나 옛 탭에서 다시 넘어와도 목록에 넣지 않습니다.
let gone = new Set()
const save = () =>
  table('readwrite', (s) => {
    s.put([...gone], 'removed')
    s.put(spot(), 'view')
    return s.put({ plans, ...spot() }, 'all')
  }).catch(() => {
    const alert = $('boot-error')
    alert.firstChild.textContent = '브라우저에 도면을 저장하지 못했습니다. PC 건축실에서 원본을 확인하세요. '
    alert.hidden = false
  })
async function load() {
  const [all, removed, view] = await Promise.all(['all', 'removed', 'view'].map((k) => table('readonly', (s) => s.get(k)))).catch(() => [])
  gone = new Set(Array.isArray(removed) ? removed : [])
  if (all?.plans?.length) plans = order(all.plans.filter((p) => usable(p) && !gone.has(p.id)))
  return view || all
}

// PC 건축실의 작은 창이 도면을 넘기고 스스로 닫힙니다.
const say = (text) => ($('status').textContent = text)
addEventListener('message', async (e) => {
  if (e.origin !== STUDIO || e.data?.from !== 'ppada-studio') return
  const analysis = hear(e)
  if (e.data.state === 'locked') say('작은 창의 안내대로 「건축실 열기」를 실행하면 바로 넘어옵니다.')
  if (e.data.state !== 'done') return
  const good = (Array.isArray(e.data.plans) ? e.data.plans : []).filter(usable)
  if (e.data.fresh || analysis) {
    if (!analysis) return
    const result = good.find(p => p.id === e.data.fresh)
    if (!result || (analysis.video && result.id !== analysis.video && result.sourceProject !== analysis.video))
      return finish('선택한 영상의 도면을 확인할 수 없습니다. PC 건축실에서 결과를 확인하세요.')
    good.splice(0, good.length, result)
  }
  if (!good.length) return say('건축실에 저장된 도면이 없습니다. 건축실에서 영상을 먼저 추가하세요.')
  await load()
  gone.delete(e.data.fresh)
  const come = good.filter((p) => !gone.has(p.id))
  plans = order(merge(plans.filter(p => p.note !== '건축소' || !come.some(g => g.title === p.title)), come))
  await turn('houses', e.data.fresh || doc?.id)
  if (analysis) {
    scrollTo(0, 0)
    finish()
  }
  await save()
  if (e.data.skin instanceof Blob && e.data.skin.size < 3e6) {
    dressUp(e.data.skin)
    table('readwrite', (s) => s.put(e.data.skin, 'skin')).catch(() => {})
  }
})

// 손님에게는 봇 조종 대신 주문을 보여 줍니다. 조작실에 로그인했거나 직접 만든 도면이 있는 브라우저는 지금까지와 같습니다.
let guest = false
const want = (p) => (guest ? buy(p, sum(count(p.cells)), shop, () => ask(p)) : ask(p))
async function greet() {
  const was = guest
  guest = visitor(await operator(), plans)
  document.body.classList.toggle('guest', guest)
  $('build').textContent = guest ? '이 집 주문하기' : '빠다봇에게 짓게 하기'
  $('welcome').querySelector('h2').textContent = guest ? '아직 담은 도면이 없어요' : '영상으로 설계도 만들기'
  $('build').hidden = !can(doc) || (guest && side === 'gear')
  return was !== guest
}
// 다른 탭에서 조작실에 로그인하고 돌아오면 바로 알아봅니다.
addEventListener('focus', () => greet().then((changed) => changed && side === 'films' && !doc && wall()))
$('build').onclick = () => doc && want(doc)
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
  await load()
  gone.delete(p.id)
  plans = order([...plans.filter((v) => v.id !== p.id), p])
  await turn('houses', p.id)
  save()
  return true
}
addEventListener('hashchange', receive)
setup(STUDIO, $('film-open'))
$('houses').onclick = () => turn('houses').then(keep)
$('gear').onclick = () => turn('gear').then(keep)
$('tab-builds').onclick = () => turn('builds').then(keep)
$('films').onclick = () => turn('films').then(keep)
$('iso').onclick = () => {
  if(measured(doc))scene.reset()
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
$('cum').onchange = () => limit ? pick(high,high) : render()
$('plus').onclick = () => scene.scale(1.25)
$('minus').onclick = () => scene.scale(0.8)

// 게임 그림은 PC 건축실이 넘겨 준 것을 이 브라우저에만 둡니다.
const dressUp = (blob) =>
  wear(blob)
    .then(() => (doc ? render() : side !== 'films' && document.body.classList.contains('browse') && wall()))
    .catch(() => {})
table('readonly', (s) => s.get('skin'))
  .then((b) => b && dressUp(b))
  .catch(() => {})

// 사이트의 개인 도면함만 변경한다. 백업과 새 목록을 하나의 트랜잭션으로 저장한다.
const library = $('library')
const report = text => { $('lib-info').textContent = text }
let incoming = [], cleaning = null
const merged = () => combine(cleaning?.rows || plans, cleaning?.incoming || incoming, $('remove-auto').checked)
function describe() {
  const count = plans.filter(p => p.note === '자동 분석').length
  const n = merged().length
  report('현재 ' + plans.length + '개 중 자동 분석 ' + count + '개 · 가져올 도면 ' + incoming.length + '개 · 정리 후 ' + n + '개')
  if (cleaning) report('모형 갱신 '+cleaning.changed.length+'개 · 이름 정리 '+cleaning.renamed.length+'개 · 정리 후 '+n+'개'+
    (cleaning.deleted.length?' · 삭제 '+cleaning.deleted.length+'개 — '+cleaning.deleted.join(', '):''))
  $('apply-catalog').disabled = !incoming.length && !($('remove-auto').checked && count)
}
$('manage').onclick = async () => {
  incoming = []
  cleaning = null
  $('catalog-file').value = ''
  $('remove-auto').checked = false
  $('restore-catalog').hidden = !(await table('readonly', s => s.getKey('before-catalog')).catch(() => null))
  describe()
  library.showModal()
}
$('remove-auto').onchange = describe
$('catalog-file').onchange = async e => {
  const file = e.target.files[0]
  incoming = []
  cleaning = null
  $('apply-catalog').disabled = true
  if (!file) return describe()
  try {
    if (file.size > 24000000) throw Error()
    const data = JSON.parse(await file.text())
    const rows = catalog(data)
    if (e.target.files[0] !== file) return
    cleaning = changes(data, plans, rows)
    incoming = rows
    describe()
  } catch {
    report('도면 묶음 JSON 파일을 확인하세요. 목록을 바꾸지 않았습니다.')
  }
}
async function updateLibrary(restore) {
  const old = { plans, last: doc?.id, side }
  const next = restore ? await table('readonly', s => s.get('before-catalog')) :
    { plans: merged(), last: doc?.id, side: 'houses', home: 1 }
  if (!next || !Array.isArray(next.plans) || !next.plans.every(usable)) throw Error()
  const left = new Set(gone)
  for (const p of plans) left.add(p.id)
  for (const p of next.plans) left.delete(p.id)
  await table('readwrite', s => {
    s.put(old, 'before-catalog')
    s.put([...left], 'removed')
    return s.put(next, 'all')
  })
  gone = left
  plans = order(next.plans)
  incoming = []
  cleaning = null
  library.close()
  await greet()
  await turn(next.side === 'gear' ? 'gear' : 'houses', restore ? next.last : '')
  await keep()
}
for (const id of ['apply-catalog', 'restore-catalog']) {
  $(id).onclick = async () => {
    $('apply-catalog').disabled = $('restore-catalog').disabled = true
    try { await updateLibrary(id === 'restore-catalog') }
    catch { report('목록을 바꾸지 못했습니다. 브라우저 저장 공간을 확인하세요.') }
    finally { $('apply-catalog').disabled = $('restore-catalog').disabled = false }
  }
}

const kept = await load()
await greet()
if (/^#plan=/.test(location.hash)) await receive()
// 처음 열면 건축 목록이 보이고, 그다음부터는 마지막에 보던 곳을 엽니다.
if (!doc) {
  const importing = decodeURIComponent(location.hash) === '#도면가져오기'
  const asked = { '#도면가져오기':'houses', '#장치': 'gear', '#내도면': 'houses', '#영상': 'films', '#건축': 'builds' }[decodeURIComponent(location.hash)]
  const last = kept?.home && kept.side in TABS && (kept.side !== 'houses' || plans.length) ? kept.side : 'builds'
  const folder = { '#자연':'자연', '#관문':'관문' }[decodeURIComponent(location.hash)]
  await turn(folder ? 'houses' : asked || last, folder || asked ? '' : kept?.last)
  if (importing) { history.replaceState(null, '', location.pathname + location.search); await $('manage').onclick() }
  if (folder && inGroup(plans,folder).length) { group=folder; wall() }
  if (folder && !inGroup(plans,folder).length) {
    const target = plans.length ? $('gallery') : $('welcome')
    target.prepend(btn('이 브라우저에 도면 묶음 가져오기', () => $('manage').click()))
  }
}

async function drawRoad(){
  try{
    const {openRoad,keepRoad}=await import('../ppadabot/road-editor.mjs?v=c6e10cfd2b8e')
    openRoad({save:async p=>{
      if(!usable(p))throw Error('잘못된 도면입니다.')
      await keepRoad(p)
      await load()
      await greet()
      await turn('houses',p.id)
    }})
  }catch{say('길 그리기를 열지 못했습니다. 새로고침해 주세요.')}
}
// 그리기를 지원하지 않아도 도면함과 3D 보기는 그대로 사용한다.
import('../ppadabot/road-editor.mjs?v=c6e10cfd2b8e').then(({canDrawRoad})=>{
  if(!canDrawRoad())return
  $('draw-road').onclick=drawRoad
  $('draw-road').hidden=false
}).catch(()=>{})
if(location.hash==='#road')await drawRoad()
