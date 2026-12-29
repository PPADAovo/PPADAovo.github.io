// 사이트에서 영상을 고르면 이 PC의 건축실이 분석하고, 끝난 도면이 이 화면으로 돌아옵니다.
// 영상은 인터넷에 올라가지 않고 같은 PC의 건축실 창으로만 건네집니다.
const el = (tag, props = {}, ...kids) => {
  const e = Object.assign(document.createElement(tag), props)
  e.append(...kids.filter((k) => k || k === 0))
  return e
}
const LIMIT = 2 * 1024 ** 3
let studio, win, job, box, quiet
export const state = { text: '', busy: false, bad: false }
const link = (s) => /^(https?:\/\/)?((www|m)\.)?(youtube\.com|youtu\.be)\//i.test(s.trim())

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
}
// 튜토리얼 목록에서 고른 영상 주소를 채워서 엽니다.
export function fill(url) {
  if (!state.busy) state.text = ''
  draw()
  if (!state.busy) box.querySelector('#film-url').value = url
  if (!box.open) box.showModal()
}
function put(text, busy = false, bad = false) {
  Object.assign(state, { text, busy, bad })
  state.button.textContent = busy ? '분석 중' : '영상 넣기'
  if (box.open) draw()
}
function draw() {
  const old = box.querySelector('#film-url')?.value || '', picked = box.querySelector('#film-file')?.files
  const url = el('input', { id: 'film-url', type: 'url', placeholder: 'https://youtu.be/…', value: old, disabled: state.busy })
  const file = el('input', { id: 'film-file', type: 'file', accept: 'video/mp4,video/quicktime,video/webm,.mp4,.mov,.webm', disabled: state.busy })
  if (picked?.length) file.files = picked
  url.oninput = () => url.value && (file.value = '')
  file.onchange = () => file.value && (url.value = '')
  const go = el('button', { type: 'button', className: 'main', textContent: state.busy ? '분석 중' : '분석 시작', disabled: state.busy, onclick: () => start(url.value, file.files[0]) })
  box.replaceChildren(
    el('header', {}, el('h2', { id: 'film-title', textContent: '영상으로 도면 만들기' }), Object.assign(el('button', { type: 'button', className: 'x', textContent: '×', onclick: () => box.close() }), { ariaLabel: '닫기' })),
    el('div', { className: 'fields' }, el('label', {}, '유튜브 주소', url), el('label', {}, '또는 영상 파일', file)),
    el('div', { id: 'film-foot' }, !state.text && el('p', { className: 'say', textContent: '영상 장면을 내 ChatGPT 구독으로 GPT에게 보내 읽습니다. 1시간 영상은 오래 걸릴 수 있고, 창을 닫아도 계속됩니다.' }), state.text && el('p', { role: 'status', className: state.bad ? 'why' : '', textContent: state.text }), el('div', { className: 'go' }, go)),
  )
}
function start(url, file) {
  if (!/Windows/.test(navigator.userAgent)) return put('분석은 건축실이 설치된 PC에서 할 수 있습니다.', false, true)
  if (!file && !link(url)) return put(url.trim() ? '유튜브 주소가 아닙니다.' : '유튜브 주소를 적거나 영상 파일을 고르세요.', false, true)
  if (file && file.size > LIMIT) return put('2GB를 넘는 파일은 넣을 수 없습니다.', false, true)
  win = open(studio + '/share#add', 'ppada-add', 'popup,width=440,height=300')
  if (!win) return put('브라우저가 작은 창을 막았습니다. 주소창 오른쪽에서 팝업을 허용하고 다시 눌러 주세요.', false, true)
  job = file ? { file } : { url: url.trim() }
  put('PC 건축실에 연결하는 중입니다.', true)
  clearTimeout(quiet)
  quiet = setTimeout(() => {
    win?.close()
    job = null
    put('건축실이 꺼져 있습니다. 바탕 화면 「빠다 건축실」 폴더에서 「건축실 열기」를 더블클릭한 뒤 다시 눌러 주세요.', false, true)
  }, 6000)
}
// 건축실 창의 말 가운데 영상 넣기에 관한 것을 처리합니다. 도면을 넘기는 말은 open.js가 받습니다.
export function hear(e) {
  if (!win || e.source !== win) return
  clearTimeout(quiet)
  const d = e.data
  if (d.state === 'locked') put('작은 창의 안내대로 「건축실 열기」를 실행하면 바로 이어집니다.', true)
  if (d.state === 'ready' && job) {
    win.postMessage({ to: 'ppada-studio', ...job }, studio)
    job = null
    put('영상을 보내는 중입니다.', true)
  }
  if (d.state === 'busy') put(String(d.message).slice(0, 160), true)
  if (d.state === 'failed') put(String(d.message || '분석하지 못했습니다.').slice(0, 200), false, true)
  if (d.state === 'done') {
    put('')
    win = null
    box.close()
  }
}
