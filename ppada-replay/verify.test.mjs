import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {readClip} from './clip.mjs'
const read=async name=>readFile(new URL(name,import.meta.url),'utf8')
const file=async n=>JSON.parse(await read('bot-'+n+'.json'))

for(const id of [1,2,3,4])test('공개 녹화 '+id+'호의 상대 위치, 시각, 지형, 작업 검사',async()=>{
  const c=await readClip(await file(id))
  assert.ok(c.duration>58000&&c.duration<=60000)
  assert.ok(c.events.length)
  assert.ok(c.frames[0].me.slice(0,3).every(q=>0<=q&&q<1))
  for(const f of c.frames){
    const l=c.lands[f.land]
    for(let i=0;i<3;i++){
      assert.ok(Math.abs(f.me[i])<64)
      assert.ok(f.me[i]>=l.o[i]&&f.me[i]<l.o[i]+l.s[i])
    }
  }
})
test('추가 필드, 알 수 없는 장비, 손상된 지형 거부',async()=>{
  for(const mutate of [
    c=>c.frames[0].chat='test',c=>c.frames[0].items[0]='unknown',
    c=>c.lands[0].d='AA==',c=>c.lands[0].o[0]=100000,c=>c.frames[0].t=Date.now()
  ]){
    const c=await file(1)
    mutate(c)
    await assert.rejects(readClip(c))
  }
})
test('재생 화면은 별도 사이트의 코드, 저장소, 실시간 연결을 사용하지 않음',async()=>{
  for(const name of ['index.html','player.mjs','clip.mjs','world.mjs','blocks.mjs','figures.mjs','motion.mjs','area.mjs','geometry.mjs','figure-art.mjs','pixel-pack.mjs']){
    assert.doesNotMatch(await read(name),/ppadabot\/|ppada-build\/|127\.0\.0\.1|WebSocket|indexedDB|localStorage|sessionStorage|\.\.\//)
  }
})
