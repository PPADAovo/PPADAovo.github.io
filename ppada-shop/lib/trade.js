// 건축실과 건축소가 도면을 주고받습니다. 두 사이트가 똑같은 파일을 씁니다(건축소의 web/lib/trade.js). 한쪽을 고치면 다른 쪽도 같이 고치세요.
// 도면은 주소의 # 뒤에 눌러 담습니다. # 뒤는 서버로 가지 않으므로 도면이 인터넷에 남지 않습니다.
const STUDIO = 'https://ppadaovo.github.io/ppada-build/'
const SHOP = /^(?:http:\/\/(?:127\.0\.0\.1|localhost):18500\/|https:\/\/ppadaovo\.github\.io\/ppada-shop\/)$/ // 돌아갈 수 있는 건축소 주소. 다른 사이트로는 도면을 보내지 않습니다.
const MOST = 12e6
const squash = async (bytes, stream, most = Infinity) => {
  const r = new Blob([bytes]).stream().pipeThrough(stream).getReader(), parts = []
  for (let n = 0; ;) {
    const { done, value } = await r.read()
    if (done) break
    if ((n += value.length) > most) { await r.cancel(); throw Error('도면이 너무 큽니다.') }
    parts.push(value)
  }
  return new Uint8Array(await new Blob(parts).arrayBuffer())
}
export async function wrap(plan) {
  const small = { t: String(plan.title || '').slice(0, 120), g: plan.ground || 0, i: String(plan.id || '').slice(0, 90), c: plan.cells.map((c) => c.slice(0, 5)) }
  const b = await squash(new TextEncoder().encode(JSON.stringify(small)), new CompressionStream('gzip'))
  let s = ''
  for (let i = 0; i < b.length; i += 8192) s += String.fromCharCode(...b.subarray(i, i + 8192))
  return btoa(s).replaceAll('+', '-').replaceAll('/', '_').replace(/=+$/, '')
}
export async function unwrap(text) {
  const b = Uint8Array.from(atob(text.replaceAll('-', '+').replaceAll('_', '/')), (c) => c.charCodeAt(0))
  const p = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(await squash(b, new DecompressionStream('gzip'), MOST)))
  const whole = (n, m) => Number.isInteger(n) && n >= 0 && n < m
  if (typeof p?.t !== 'string' || !whole(p.g, 41) || !Array.isArray(p.c) || !p.c.length || p.c.length > 65000 || !p.c.every((c) => Array.isArray(c) && [0, 1, 2].every((i) => whole(c[i], 128)) && /^[a-z][a-z0-9_]{0,59}$/.test(c[3]) && /^[A-Za-z0-9_+.-]{0,60}$/.test(c[4] ?? ''))) throw Error('도면을 읽을 수 없습니다.')
  return { id: /^[A-Za-z0-9_-]{1,64}$/.test(p.i) ? p.i : 'shop-' + p.c.length + '-' + p.c.reduce((h, c) => (h * 31 + c[0] + c[1] * 7 + c[2] * 131 + c[3].length) >>> 0, 7).toString(36), title: p.t.replace(/[\x00-\x1f\x7f]/g, ' ').trim() || '이름 없는 집', ground: p.g, cells: p.c.map((c) => [c[0], c[1], c[2], c[3], c[4] || '']) }
}
// 주소에 담겨 온 도면. 읽은 뒤에는 주소에서 지웁니다. back은 건축소로 돌아갈 주소입니다.
export async function arrived() {
  const m = location.hash.match(/^#plan=([A-Za-z0-9_-]+)(?:&back=([^&]+))?$/)
  if (!m) return null
  history.replaceState(null, '', location.pathname + location.search)
  let back = ''
  try { back = decodeURIComponent(m[2] || '') } catch {}
  return { plan: await unwrap(m[1]), back: SHOP.test(back) ? back : '' }
}
const here = () => location.origin + location.pathname
export const toStudio = async (plan) => STUDIO + '#plan=' + (await wrap(plan)) + (SHOP.test(here()) ? '&back=' + encodeURIComponent(here()) : '')
export const toShop = async (plan, shop) => (SHOP.test(shop) ? shop + '#plan=' + (await wrap(plan)) : null)
