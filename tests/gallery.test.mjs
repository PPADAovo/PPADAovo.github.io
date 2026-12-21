import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {arrange,layout,SIDE,SPACING,ROW_GAP,framing,slot,itemAt,neighbour} from '../scripts/chiikawa/layout.mjs';
const file=path=>readFileSync(new URL('../wish-showcase/'+path,import.meta.url));
const collection=JSON.parse(file('active.json')),shelf=JSON.parse(gunzipSync(file('chiikawa/shelves.bin')));
const items=arrange(collection,shelf),cases=layout(items);

test('기존 키링 9개부터 한 공간에 중복 없이 진열한다',()=>{
 assert.equal(items.length,1515);
 assert.equal(cases.length,61);
 assert.equal(cases.filter(c=>c.items.length===25).length,60);
 assert.deepEqual(cases[0].items,items.slice(0,25));
 assert.deepEqual(new Set(cases.flatMap(c=>c.items)),new Set(items));
 assert.ok(items.slice(0,9).every(p=>p.original&&(p.key!=null||p.pendant)));
 assert.equal(items.filter(p=>p.original).length,39);
 assert.deepEqual(new Set(items.filter(p=>!p.original)),new Set(shelf));
 assert.equal(arrange(collection,shelf,['acrylic-0']).length,1514);
});
test('모든 진열장은 같은 5×5 규격이며 앞뒤와 양옆 간격이 일정하다',()=>{
 assert.equal(SIDE,5);
 assert.equal(cases.at(-1).items.length,15);
 assert.equal(new Set(cases.map(c=>[c.x,c.z].join())).size,61);
 const reached=new Set([cases[0]]);
 for(const c of reached){
  for(const [dx,dz] of [[-1,0],[1,0],[0,1],[0,-1]]){
   const next=neighbour(cases,c,dx,dz);
   if(!next)continue;
   reached.add(next);
   assert.ok(Math.abs(next.x-c.x-dx*SPACING)<1e-6);
   assert.ok(Math.abs(next.z-c.z+dz*ROW_GAP)<1e-6);
   assert.equal(neighbour(cases,next,-dx,-dz),c);
  }
  for(let i=0;i<25;i++){
   const {x,y}=slot(i);assert.equal(itemAt(c,x,y+.4),c.items[i]);
  }
  assert.equal(itemAt(c,0,-2.1),null);
 }
 assert.equal(reached.size,cases.length);
});
test('첫 구도에서 키링 진열장과 다음 줄 진열장이 함께 보인다',()=>{
 for(const a of [390/844,752/642,4/3,16/9,21/9]){
  const {yaw,pitch,offset,width,height}=framing(a);
  assert.ok(offset+2.4<height/2);
  assert.ok(cases.some(c=>c.row===1&&
   Math.abs(c.x*Math.cos(yaw)-c.z*Math.sin(yaw))<width/2+1.8&&
   Math.abs((c.x*Math.sin(yaw)+c.z*Math.cos(yaw))*Math.sin(pitch)+offset)<height/2));
 }
});
test('옛 입구는 통합 경로로 연결되고 화면에 별도 메뉴가 없다',()=>{
 const html=file('index.html').toString(),old=file('chiikawa/index.html').toString();
 assert.match(html,/<canvas /);
 assert.doesNotMatch(html,/<(?:button|select|input|nav|aside|dialog|a )/);
 assert.match(old,/location\.replace\('\.\.\/'/);
 assert.doesNotMatch(old,/<canvas|exhibit\.js/);
});
