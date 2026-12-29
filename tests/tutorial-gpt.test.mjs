import test from 'node:test'
import assert from 'node:assert/strict'
import { videoId } from '../ppada-build/add.js'
import { order } from '../ppada-build/plans.js'
import { film } from '../ppada-build/gallery.js'
import { videos } from '../ppada-build/videos.js'

test('모든 튜토리얼 주소와 공유 링크에서 정확한 영상 번호를 꺼낸다', () => {
  for (const { id } of videos) {
    for (const link of ['www.youtube.com/watch?v=', 'youtu.be/', 'm.youtube.com/shorts/'])
      assert.equal(videoId('https://' + link + id + '#t=3'), id)
  }
})
test('다른 사이트, 계정이 붙은 주소와 목록을 보내지 않는다', () => {
  for (const host of ['youtube.com.example.com/watch?v=abcdefghijk', 'user@youtu.be/abcdefghijk',
    'youtube.com/playlist?list=abcdefghijk', 'youtu.be/abc', 'youtube.com/watch?v=abcdefghi!k'])
    assert.equal(videoId('https://' + host), '')
})
test('기존 도면을 보존한 재분석도 목록에서 해당 영상과 다시 연결된다', () => {
  const id = 'local-1234567890123456', sourceProject = videos[0].id
  const [plan] = order([{ id, sourceProject, title: 'test', cells: [[0,0,0,'stone','',0,'seen','']] }])
  assert.equal(plan.id, id)
  assert.equal(film(plan), sourceProject)
})
