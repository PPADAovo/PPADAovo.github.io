import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { createRequire } from 'node:module'
import { builds } from '../ppada-build/builds.js'
import { videos } from '../ppada-build/videos.js'
import { photos } from '../ppada-build/photos.js?v=photo1' // gallery.js와 같은 주소여야 같은 목록을 봅니다.
import { showPlans, showFilms } from '../ppada-build/gallery.js'
import { buy, visitor } from '../ppada-build/buy.js'
const { JSDOM } = createRequire(import.meta.url)('jsdom')
const dir = new URL('../ppada-build/', import.meta.url)
const { window } = new JSDOM('<!doctype html><section id="box"></section>')
Object.assign(globalThis, { document: window.document })
// jsdom에는 대화 상자를 여닫는 기능이 없습니다.
window.HTMLDialogElement.prototype.showModal = function () { this.open = true }
window.HTMLDialogElement.prototype.close = function () { this.open = false }
const box = document.getElementById('box')
const photo = async () => 'data:,'
test('건축실은 유튜브 썸네일을 불러오지 않는다', () => {
  for (const f of readdirSync(dir).filter((f) => /\.(m?js|css|html)$/.test(f))) assert.doesNotMatch(readFileSync(new URL(f, dir), 'utf8'), /ytimg|img\.youtube/, f)
  showFilms(box, videos, { photo, plan: () => null })
  assert.equal(box.querySelectorAll('.card').length, videos.length)
  assert.equal(box.querySelectorAll('img').length, 0)
})
test('사진은 실제로 있는 파일만 적혀 있다', () => {
  for (const [id, file] of Object.entries(photos)) assert.ok(existsSync(new URL('photos/' + file, dir)), id)
})
test('직접 찍은 사진이 있으면 모형 옆에 나오고 없으면 모형만 나온다', async () => {
  photos[builds[0].id] = '시험.webp'
  try {
    await showPlans(box, builds.slice(0, 2), { photo })
    const [a, b] = box.querySelectorAll('.shots')
    assert.equal(a.querySelector('.film').getAttribute('src'), 'photos/' + encodeURIComponent('시험.webp'))
    assert.ok(a.querySelector('.model') && !a.classList.contains('one'))
    assert.equal(b.querySelectorAll('img').length, 1)
    a.querySelector('.film').onerror()
    assert.ok(a.classList.contains('one') && !a.querySelector('.film'))
  } finally { delete photos[builds[0].id] }
})
test('도면 단추 이름은 「미리 보기」이고 누르면 그 도면이 열린다', async () => {
  let seen
  await showPlans(box, builds.slice(0, 1), { photo, look: (id) => (seen = id) })
  const b = [...box.querySelectorAll('.acts button')].find((v) => v.textContent === '미리 보기')
  b.click()
  assert.equal(seen, builds[0].id)
  assert.match(box.querySelector('.shots').ariaLabel, /미리 보기$/)
  assert.doesNotMatch(box.textContent, /도면 보기/)
})
test('손님에게는 PC 프로그램이 있어야 하는 「도면 만들기」를 보이지 않는다', () => {
  showFilms(box, videos.slice(0, 1), { photo, plan: () => null, guest: true })
  assert.equal(box.querySelectorAll('.acts button').length, 0)
  showFilms(box, videos.slice(0, 1), { photo, plan: () => null })
  assert.equal(box.querySelector('.acts button').textContent, '도면 만들기')
})
test('로그인했거나 직접 만든 도면이 있으면 손님이 아니다', () => {
  assert.equal(visitor(false, []), true)
  assert.equal(visitor(false, [{ note: '건축소' }]), true)
  assert.equal(visitor(false, [{ note: '직접 판독' }]), false)
  assert.equal(visitor(true, []), false)
})
test('손님의 「짓기」는 도면을 담아 건축소 주문으로 이어진다', async () => {
  let own = 0
  buy(builds[0], 1234, 'https://ppadaovo.github.io/ppada-shop/', () => own++)
  const dialog = document.getElementById('buy'), link = dialog.querySelector('a')
  assert.ok(dialog.open)
  assert.equal(link.getAttribute('href'), null)
  for (let i = 0; i < 50 && !link.getAttribute('href'); i++) await new Promise((ok) => setTimeout(ok, 10))
  assert.match(link.href, /^https:\/\/ppadaovo\.github\.io\/ppada-shop\/#plan=/)
  assert.equal(link.textContent, '건축소에서 주문하기 ↗')
  dialog.querySelector('.own').click()
  assert.equal(own, 1)
  assert.ok(!dialog.open)
})
