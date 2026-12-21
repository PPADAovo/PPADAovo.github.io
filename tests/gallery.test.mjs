import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {arrange,layout,offsets,framing,position,slot,itemAt,neighbour} from '../scripts/chiikawa/layout.mjs';
const file=path=>readFileSync(new URL('../wish-showcase/'+path,import.meta.url));
const collection=JSON.parse(file('active.json')),shelf=JSON.parse(gunzipSync(file('chiikawa/shelves.bin')));
const items=arrange(collection,shelf),cases=layout(items);

test('기존 키링 9개부터 한 공간에 중복 없이 진열한다',()=>{
 assert.equal(items.length,1515);
 assert.equal(cases.length,169);
 assert.equal(cases.filter(c=>c.items.length===9).length,168);
 assert.deepEqual(cases[0].items,items.slice(0,9));
 assert.deepEqual(new Set(cases.flatMap(c=>c.items)),new Set(items));
 assert.ok(items.slice(0,9).every(p=>p.original&&(p.key!=null||p.pendant)));
 assert.equal(items.filter(p=>p.original).length,39);
 assert.deepEqual(new Set(items.filter(p=>!p.original)),new Set(shelf));
 assert.equal(arrange(collection,shelf,['acrylic-0']).length,1514);
});
test('어느 진열장에서든 양옆과 뒤쪽 진열장을 선택한 뒤 같은 구도로 돌아온다',()=>{
 const reached=new Set();
 let step=cases[0];
 for(const c of cases){
  reached.add(step);
  step=neighbour(cases,step,1);
  const group=offsets.map(n=>neighbour(cases,c,n));
  assert.equal(new Set(group).size,5);
  for(const delta of offsets)assert.equal(neighbour(cases,neighbour(cases,c,delta),-delta),c);
  for(const [i,p] of c.items.entries()){
   const {x,y}=slot(i);assert.equal(itemAt(c,x,y+.4),p);
  }
  assert.equal(itemAt(c,0,-1.4),null);
 }
 assert.equal(reached.size,169);
 assert.equal(step,cases[0]);
 for(const a of [390/844,752/642,4/3,16/9,21/9]){
  const v=framing(a);
  const centre=position(0,v),side=position(1,v),rear=position(13,v);
  assert.ok(centre.z>side.z&&side.z>rear.z);
  for(const n of [1,13]){
   const left=position(-n,v),right=position(n,v);
   assert.equal(left.x,-right.x);assert.equal(left.z,right.z);
   const scale=1-right.z/v.dist;
   assert.ok((right.x-1.15)/scale<v.width/2);
   assert.ok(Math.abs(right.y/scale)<v.height/2);
  }
 }
});
test('옛 입구는 통합 경로로 연결되고 화면에 별도 메뉴가 없다',()=>{
 const html=file('index.html').toString(),old=file('chiikawa/index.html').toString();
 assert.match(html,/<canvas /);
 assert.doesNotMatch(html,/<(?:button|select|input|nav|aside|dialog|a )/);
 assert.match(old,/location\.replace\('\.\.\/'/);
 assert.doesNotMatch(old,/<canvas|exhibit\.js/);
});
