// 사이트에서 영상을 고르면 이 PC의 건축실이 분석하고, 끝난 도면이 이 화면으로 돌아옵니다.
// PC 건축실이 영상에서 장면을 골라 GPT에 보냅니다.
const el = (tag, props = {}, ...kids) => {
  const e = Object.assign(document.createElement(tag), props)
  e.append(...kids.filter((k) => k || k === 0))
  return e
}
const LIMIT = 2 * 1024 ** 3
let studio, win, job, box, quiet, watch, selection, current
const storage = 'ppada-film-task'
export const state = { text: '', busy: false, bad: false }
const validTask = id => typeof id === 'string' && /^[a-f0-9]{32}$/.test(id)
export function videoId(input) {
  try {
    const u = new URL(input.trim())
    if (u.protocol !== 'https:' || u.username || u.password) return ''
    const path = u.pathname.replace(/\/$/, '')
    let id = ''
    if (u.hostname === 'youtu.be') id = path.slice(1)
    else if (['www.youtube.com', 'm.youtube.com', 'youtube.com'].includes(u.hostname))
      id = path === '/watch' ? u.searchParams.get('v') : path.match(/^\/(?:embed|live|shorts)\/([\w-]+)$/)?.[1]
    return /^[\w-]{11}$/.test(id) ? id : ''
  } catch { return '' }
}
function remember(value) {
  current = value
  try {
    if (value?.task) sessionStorage.setItem(storage, JSON.stringify(value))
    else sessionStorage.removeItem(storage)
  } catch {}
}

export function setup(origin, button) {
  studio = origin
  box = el('dialog', { id: 'film' })
  box.setAttribute('aria-labelledby', 'film-title')
  document.body.append(box)
  box.onclick = (e) => e.target === box && box.close()
  button.onclick = () => {
    draw()
    if (!box.open) box.showModal()
  }
  state.button = button
  try {
    const saved = JSON.parse(sessionStorage.getItem(storage))
    if (validTask(saved?.task)) {
      current = saved
      put('진행 중이던 분석이 있습니다. 다시 연결하면 진행 상황이나 결과를 확인할 수 있습니다.')
    }
  } catch {}
}
// 튜토리얼 목록에서 고른 영상 주소를 채워서 엽니다.
export function fill(url, video) {
  if (!state.busy && !current) {
    state.text = ''
    selection = video
    const file = box.querySelector('#film-file')
    if (file) file.value = ''
  }
  draw()
  if (!state.busy && !current) box.querySelector('#film-url').value = url
  if (!box.open) box.showModal()
}
function put(text, busy = false, bad = false) {
  Object.assign(state, { text, busy, bad })
  state.button.textContent = busy ? '분석 중' : current ? '분석 확인' : bad ? '분석 안내' : '영상 넣기'
  if (box.open) draw()
}
function draw() {
  const old = box.querySelector('#film-url')?.value || '', picked = box.querySelector('#film-file')?.files
  const url = el('input', { id: 'film-url', type: 'url', placeholder: 'https://youtu.be/…', value: old, disabled: state.busy })
  const file = el('input', { id: 'film-file', type: 'file', accept: 'video/mp4,video/quicktime,video/webm,.mp4,.mov,.webm', disabled: state.busy })
  if (picked?.length) file.files = picked
  const clear = () => { selection = null; box.querySelector('.picked')?.remove() }
  url.oninput = () => { clear(); file.value = '' }
  file.onchange = () => { if (file.value) { clear(); url.value = '' } }
  const go = el('button', { type: 'button', className: 'main', textContent: state.busy ? '분석 중' : current ? '다시 연결' : 'GPT 분석 시작', disabled: state.busy, onclick: () => start(url.value, file.files[0]) })
  const title = current?.title || (selection && selection.title + ' · ' + selection.time)
  box.replaceChildren(
    el('header', {}, el('h2', { id: 'film-title', textContent: '영상으로 도면 만들기' }), Object.assign(el('button', { type: 'button', className: 'x', textContent: '×', onclick: () => box.close() }), { ariaLabel: '닫기' })),
    el('div', { className: 'fields' },
      title && el('strong', { className: 'picked', textContent: title }),
      el('label', { hidden: !!current }, '유튜브 주소', url), el('label', { hidden: !!current }, '또는 영상 파일', file)),
    el('div', { id: 'film-foot' },
      !state.busy && !current && el('p', { className: 'say', textContent: '먼저 이 PC에서 「빠다 건축실 → 건축실 열기」를 실행하세요. 선택한 장면을 GPT에 보내며 내 ChatGPT 구독 한도를 사용합니다. 완료되면 내 도면에서 열립니다.' }),
      state.text && el('p', { role: 'status', className: state.bad ? 'why' : '', textContent: state.text }),
      state.busy && el('p', { className: 'say', textContent: '결과를 받으려면 PC 건축실과 작은 창을 열어 두세요.' }),
      el('div', { className: 'go' }, go, current && !state.busy && el('button', { type: 'button', textContent: '다른 영상 선택', onclick: () => { remember(null); selection = null; box.replaceChildren(); put('') } }))),
  )
}
function start(url, file) {
  if (!/Windows/.test(navigator.userAgent)) return put('분석은 건축실이 설치된 PC에서 할 수 있습니다.', false, true)
  const video = videoId(url)
  if (!current && !file && !video) return put(url.trim() ? 'https로 시작하는 유튜브 영상 주소를 확인하세요.' : '유튜브 주소를 적거나 영상 파일을 고르세요.', false, true)
  if (file && file.size > LIMIT) return put('2GB를 넘는 파일은 넣을 수 없습니다.', false, true)
  win = open(studio + '/share#add', '_blank', 'popup,width=440,height=300')
  if (!win) return put('브라우저가 작은 창을 막았습니다. 주소창 오른쪽에서 팝업을 허용하고 다시 눌러 주세요.', false, true)
  job = current ? { resume: current.task } : file ? { file } : { url: 'https://www.youtube.com/watch?v=' + video }
  current ||= { video, title: selection?.title || file?.name || video }
  put('PC 건축실에 연결하는 중입니다.', true)
  clearTimeout(quiet)
  watch = setInterval(() => {
    if (win?.closed) lost('작은 창이 닫혔습니다. 다시 연결해 주세요.')
  }, 1200)
  quiet = setTimeout(() => {
    lost('PC 건축실에 연결되지 않았습니다. 바탕화면의 「빠다 건축실」 폴더에서 「건축실 열기」를 실행한 뒤 같은 브라우저에서 다시 시도하세요.')
  }, 12000)
}
function stop() {
  clearInterval(watch)
  clearTimeout(quiet)
  win?.close()
  win = job = null
}
function lost(message) {
  stop()
  if (!current?.task) remember(null)
  put(message, false, true)
}
export function finish(error) {
  stop()
  remember(null)
  if (error) return put(error, false, true)
  selection = null
  box.close()
  box.replaceChildren()
  put('')
}
// 건축실 창의 말 가운데 영상 넣기에 관한 것을 처리합니다. 도면을 넘기는 말은 open.js가 받습니다.
export function hear(e) {
  if (!win || e.source !== win || e.origin !== studio || e.data?.from !== 'ppada-studio') return
  const d = e.data
  if (d.state !== 'open') clearTimeout(quiet)
  if (d.state === 'locked' && !state.text.includes('잠겨')) put('이 브라우저에서는 건축실이 잠겨 있습니다. 같은 브라우저에서 「건축실 열기」를 실행하면 이어집니다.', true)
  if (d.state === 'ready' && job) {
    if (job.resume && d.protocol !== 2) return lost('PC 건축실을 업데이트한 뒤 다시 연결하세요.')
    win.postMessage({ to: 'ppada-studio', ...job }, studio)
    job = null
    put(current.task ? '진행 상황을 확인하는 중입니다.' : '영상을 보내는 중입니다.', true)
  }
  if (d.state === 'busy') {
    if (validTask(d.task) && !current.task) remember({ ...current, task: d.task })
    const text = String(d.message).slice(0, 160)
    if (state.text !== text) put(text, true)
  }
  if (d.state === 'disconnected') return lost(d.message)
  if (d.state === 'failed') return finish(String(d.message || '분석하지 못했습니다.').slice(0, 200))
  if (d.state === 'done') {
    stop()
    return current
  }
}
