import test from 'node:test'
import assert from 'node:assert/strict'
import { catalog, combine } from '../ppada-build/catalog.js'
import { visiblePlans, filmReview, order } from '../ppada-build/plans.js'

const project = 'I6DhBQS5zAM'
const sample = (id, sourceProject = project, y = 3) => ({
  id, sourceProject, title: id, cells: [[0, y, 0, 'stone', '', 11, 'guess', '']],
  modelRevision: 'video-frame-review'
})

test('같은 영상의 최신 검토본을 열고 저장된 이전 판을 유지한다', () => {
  const legacy = { ...sample('first', project, 75), title: '페어리성' }
  const newer = sample('draft-01-v3')
  const input = catalog({ type: 'ppada-shop', plans: [newer] })
  const kept = combine([legacy], input, false)
  for (const rows of [kept, order(kept), combine(kept, input, false)]) {
    assert.equal(rows.length, 2)
    assert.ok(rows.some(p => p.id === 'first'))
    const cards = visiblePlans(rows)
    assert.deepEqual(cards.map(p => p.id), ['draft-01-v3'])
    assert.equal(cards[0].title, '페어리성')
    assert.equal(filmReview(cards, project).id, newer.id)
  }
})

test('제작 버전을 숫자로 비교하고 다른 영상과 직접 만든 도면은 유지한다', () => {
  const other = 'abcdefghijk'
  const manual = { ...sample('custom', other), modelRevision: '' }
  const kept = order([sample('house-44-v9', other, 50), sample('house-44-v10', other, 5),
    sample('house-43-v2'), manual])
  const shown = visiblePlans(kept)
  assert.equal(kept.length, 4)
  assert.equal(shown.length, 3)
  assert.ok(shown.some(p => p.id === 'custom'))
  assert.equal(filmReview(shown, other).id, 'house-44-v10')
  assert.equal(filmReview(shown, project).id, 'house-43-v2')
  assert.equal(filmReview(shown, 'unknown'), null)
})
