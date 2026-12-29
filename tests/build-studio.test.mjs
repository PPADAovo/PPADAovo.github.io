import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { builds } from '../ppada-build/builds.js'
import { count, sum, sets } from '../ppada-build/amount.js'
import { videos } from '../ppada-build/videos.js'
import { usable } from '../ppada-build/plans.js'
import { convert, sound } from '../ppada-build/house.js'
test('건축 도면은 모두 열리고 봇이 읽을 수 있다', () => {
  assert.equal(new Set(builds.map((p) => p.id)).size, builds.length)
  for (const p of builds) {
    assert.ok(usable(p), p.title)
    assert.ok(sound(convert(p)), p.title)
    assert.equal(new Set(p.cells.map((c) => c.slice(0, 3).join())).size, p.cells.length, p.title)
  }
})
test('떠 있는 블록이 없다', () => {
  for (const p of builds) {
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
test('튜토리얼은 모두 30분이 넘고 주소가 서로 다르다', () => {
  assert.equal(new Set(videos.map((v) => v.id)).size, videos.length)
  assert.ok(videos.every((v) => /^[\w-]{11}$/.test(v.id) && v.title && v.by && v.time.split(':').reduce((a, b) => a * 60 + +b, 0) >= 1800))
})
test('재료는 세트와 낱개, 총 개수로 센다', () => {
  assert.equal(sets(344), '5세트 24블록')
  assert.equal(sets(24), '24블록')
  assert.equal(sets(128), '2세트')
  const cells = [[0, 0, 0, 'oak_door', 'front+lower'], [0, 1, 0, 'oak_door', 'front+upper'], [1, 0, 0, 'oak_slab', 'double'], [2, 0, 0, 'flower_pot', 'poppy'], [3, 0, 0, 'stone', '']]
  const n = count(cells)
  assert.deepEqual([...n], [['oak_door', 1], ['oak_slab', 2], ['flower_pot', 1], ['poppy', 1], ['stone', 1]])
  assert.equal(sum(n), 6)
})
test('올린 건축소는 체험판이고 바깥으로 나가는 길이 없다', () => {
  const page = readFileSync(new URL('../ppada-shop/index.html', import.meta.url), 'utf8')
  assert.match(page, /data-demo="1" data-public="1"/)
  assert.match(page, /connect-src 'self'/)
  assert.ok(!existsSync(new URL('../ppada-shop/lib/studio-houses.js', import.meta.url)))
  assert.equal(readFileSync(new URL('../ppada-shop/lib/trade.js', import.meta.url), 'utf8'), readFileSync(new URL('../ppada-build/trade.js', import.meta.url), 'utf8'))
})
