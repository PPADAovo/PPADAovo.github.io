import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { hundred } from '../ppada-build/hundred.js'
import { videos } from '../ppada-build/videos.js'
import { usable } from '../ppada-build/plans.js'
import { convert, sound } from '../ppada-build/house.js'
test('건축 100은 모두 열리고 봇이 읽을 수 있다', () => {
  assert.equal(hundred.length, 100)
  assert.equal(new Set(hundred.map((p) => p.id)).size, 100)
  for (const p of hundred) {
    assert.ok(usable(p), p.title)
    assert.ok(sound(convert(p)), p.title)
    assert.equal(new Set(p.cells.map((c) => c.slice(0, 3).join())).size, p.cells.length, p.title)
    assert.ok(existsSync(new URL('../ppada-build/art/' + p.id + '.webp', import.meta.url)), p.id)
  }
})
test('떠 있는 블록이 없다', () => {
  for (const p of hundred) {
    const at = new Map(p.cells.map((c) => [c.slice(0, 3).join(), c])), go = p.cells.filter((c) => c[1] <= p.ground), done = new Set(go.map((c) => c.slice(0, 3).join()))
    while (go.length) {
      const [x, y, z] = go.pop()
      for (const [a, b, c] of [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]]) {
        const k = [x + a, y + b, z + c].join()
        if (at.has(k) && !done.has(k)) { done.add(k); go.push(at.get(k)) }
      }
    }
    assert.equal(done.size, at.size, p.title)
  }
})
test('튜토리얼 영상 100개의 주소가 서로 다르다', () => {
  assert.equal(videos.length, 100)
  assert.equal(new Set(videos.map((v) => v.id)).size, 100)
  assert.ok(videos.every((v) => /^[\w-]{11}$/.test(v.id) && v.title && v.by))
})
test('올린 건축소는 체험판이고 바깥으로 나가는 길이 없다', () => {
  const page = readFileSync(new URL('../ppada-shop/index.html', import.meta.url), 'utf8')
  assert.match(page, /data-demo="1" data-public="1"/)
  assert.match(page, /connect-src 'self'/)
  assert.ok(!existsSync(new URL('../ppada-shop/lib/studio-houses.js', import.meta.url)))
  assert.equal(readFileSync(new URL('../ppada-shop/lib/trade.js', import.meta.url), 'utf8'), readFileSync(new URL('../ppada-build/trade.js', import.meta.url), 'utf8'))
})
