import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {make} from '../scripts/chiikawa/create.mjs';

const read=name=>JSON.parse(gunzipSync(readFileSync(new URL('../wish-showcase/chiikawa/'+name+'.bin',import.meta.url))));
const shelf=read('shelves');
function panels(n){
 const p=shelf.find(item=>item.n===n);
 const detail=read('pieces/'+String(Math.floor(p.slot/6)).padStart(3,'0')).find(item=>item.n===n);
 const model=make({...p,...detail});
 return ['front','reverse'].map(side=>model.getObjectByName('plush • '+side+' panel').geometry);
}

test('실사 뒷면과 추정 뒷면 모두 봉제선에서 같은 원단과 법선을 쓴다',()=>{
 for(const n of [8477,7093,9097,10324]){
  const [front,back]=panels(n);
  const a=front.attributes,b=back.attributes;
  assert.ok(front.userData.rim>0);
  for(let i=0;i<front.userData.rim;i++){
   for(const key of ['position','normal','seamGuide']){
    for(let k=0;k<3;k++)assert.equal(a[key].getComponent(i,k),b[key].getComponent(i,k));
   }
   assert.equal(a.seamGuide.getZ(i),0);
  }
  for(const attr of [a,b]){
   const {seamGuide:g,uv}=attr;
   assert.equal(g.count,uv.count);
   let untouched=0;
   for(let i=0;i<g.count;i++){
    assert.ok(g.getX(i)>=0&&g.getX(i)<=1&&g.getY(i)>=0&&g.getY(i)<=1);
    assert.ok(g.getZ(i)>=0&&g.getZ(i)<=10);
    if(g.getZ(i)>=6.5)untouched++;
   }
   assert.ok(untouched>g.count*.35);
  }
 }
});

test('금색 장식이 옆선으로 늘어나지 않도록 반대쪽 원단을 사용한다',()=>{
 const [front]=panels(8477);
 const {uv,seamGuide:g}=front.attributes;
 let count=0;
 for(let i=0;i<front.userData.rim;i++){
  if(uv.getX(i)>.15||Math.abs(uv.getY(i)-.30)>.08)continue;
  assert.ok(g.getX(i)>.65&&g.getX(i)<.8);
  assert.ok(Math.abs(g.getY(i)-uv.getY(i))<.01);
  count++;
 }
 assert.ok(count>0);
});
