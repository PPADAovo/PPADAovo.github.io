import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {arrange,entrance,layout,walkway,clear,route,stopAt,distance} from '../scripts/chiikawa/layout.mjs';
const file=path=>readFileSync(new URL('../wish-showcase/'+path,import.meta.url));
const collection=JSON.parse(file('active.json')),shelf=JSON.parse(gunzipSync(file('chiikawa/shelves.bin')));
const items=arrange(collection,shelf),hall=layout(items);

test('기존 키링 9개부터 한 공간에 중복 없이 진열한다',()=>{
 assert.equal(items.length,1515);
 assert.equal(hall.cases.length,61);
 assert.equal(hall.cases.at(-1).items.length,15);
 assert.deepEqual(hall.cases.flatMap(c=>c.items),items);
 assert.ok(items.slice(0,9).every(p=>p.original&&(p.key!=null||p.pendant)));
 assert.equal(items.filter(p=>p.original).length,39);
 assert.deepEqual(new Set(items.filter(p=>!p.original)),new Set(shelf));
 assert.equal(arrange(collection,shelf,['acrylic-0']).length,1514);
});
test('입구에서 모든 진열장 정면까지 유리장과 벽을 통과하지 않고 이동한다',()=>{
 let from=entrance;
 for(const c of hall.cases){
  const goal=stopAt(c);
  assert.equal(distance(goal,walkway(goal,hall)),0);
  for(const start of [entrance,from]){
   let a=start;
   const path=route(a,goal,hall);
   assert.equal(path.at(-1),goal);
   for(const b of path){
    assert.ok(clear(a,b,hall.walls));
    assert.equal(distance(b,walkway(b,hall)),0);
    a=b;
   }
  }
  from=goal;
 }
 assert.ok(route(entrance,stopAt(hall.cases[3]),hall).length>1);
});
test('옛 입구는 통합 경로로 연결되고 화면에 별도 메뉴가 없다',()=>{
 const html=file('index.html').toString(),old=file('chiikawa/index.html').toString();
 assert.match(html,/<canvas /);
 assert.doesNotMatch(html,/<(?:button|select|input|nav|aside|dialog|a )/);
 assert.match(old,/location\.replace\('\.\.\/'/);
 assert.doesNotMatch(old,/<canvas|exhibit\.js/);
});
