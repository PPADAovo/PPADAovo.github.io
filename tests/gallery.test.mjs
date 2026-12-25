import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {arrange,layout,SIDE,SPACING,ROW_GAP,adjacent,WIDTH,HEIGHT,DEPTH,slot,itemAt,neighbour,verticalMove,itemId,removedIds,updateRemoved,storageKey} from '../scripts/chiikawa/layout.mjs';
import {excluded,groups} from '../scripts/chiikawa/excluded.mjs';
import {twins,pair,shape} from '../scripts/chiikawa/twins.mjs';
import {rear} from '../scripts/chiikawa/create.mjs';
import {pileKind} from '../scripts/chiikawa/fur.mjs';
import {height,acrylic} from '../scripts/chiikawa/pile-data.mjs';
import {CabinetCamera,framing,inView} from '../scripts/chiikawa/cameras.mjs';
const file=path=>readFileSync(new URL('../wish-showcase/'+path,import.meta.url));
const collection=JSON.parse(file('active.json')),shelf=JSON.parse(gunzipSync(file('chiikawa/shelves.bin')));
const items=arrange(collection,shelf),cases=layout(items);

test('기존 키링 9개부터 한 공간에 중복 없이 진열한다',()=>{
 assert.equal(items.length,816);
 assert.equal(cases.length,33);
 assert.equal(cases.filter(c=>c.items.length===25).length,32);
 assert.deepEqual(cases[0].items,items.slice(0,25));
 assert.deepEqual(new Set(cases.flatMap(c=>c.items)),new Set(items));
 assert.ok(items.slice(0,9).every(p=>p.original&&(p.key!=null||p.pendant)));
 assert.equal(items.filter(p=>p.original).length,37);
 assert.deepEqual(new Set(items.filter(p=>!p.original)),new Set(shelf.filter(p=>!excluded.has(p.n))));
 assert.equal(arrange(collection,shelf,['acrylic-0']).length,815);
});
test('제외 목록의 상품만 진열에서 빠지고 자료는 남아 있다',()=>{
 const listed=Object.values(groups).flat(),numbers=new Set(shelf.map(p=>p.n));
 assert.equal(listed.length,697);
 assert.equal(excluded.size,listed.length);
 assert.ok(listed.every(n=>numbers.has(n)));
 const shown=items.filter(p=>!p.original);
 assert.ok(shown.every(p=>p.soft&&!p.name.includes('클리닉')));
});
test('모든 진열장은 같은 5×5 규격이며 앞뒤와 양옆 간격이 일정하다',()=>{
 assert.equal(SIDE,5);
 assert.equal(cases.at(-1).items.length,16);
 assert.equal(new Set(cases.map(c=>[c.x,c.z].join())).size,33);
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
test('33대의 카메라는 각각 자기 진열장 중심을 바라보며 화면 안에 25칸이 들어온다',()=>{
 const cameras=cases.map(c=>new CabinetCamera(c));
 assert.equal(new Set(cameras.map(c=>c.uuid)).size,cases.length);
 assert.equal(new Set(cameras.map(c=>c.orbit)).size,cases.length);
 for(const aspect of [390/844,752/642,4/3,16/9,21/9]){
  const view=framing(aspect);
  for(const [i,camera] of cameras.entries()){
   camera.compose(view);
   const centre=camera.anchor.clone().project(camera);
   assert.ok(Math.hypot(centre.x,centre.y)<1e-8);
   for(const x of [-WIDTH/2,WIDTH/2])for(const y of [-HEIGHT/2,HEIGHT/2])for(const z of [-DEPTH/2,DEPTH/2]){
    const projected=camera.anchor.clone().add({x,y,z}).project(camera);
    assert.ok(Math.abs(projected.x)<1&&Math.abs(projected.y)<1&&Math.abs(projected.z)<1);
   }
   assert.equal(camera.name,'cabinet-'+i);
  }
 }
});
test('원근 투영에서 같은 높이의 진열장은 거리와 회전 각도에 따라 화면상 높이가 달라진다',()=>{
 const positioned=cases.map(c=>({...c,camera:new CabinetCamera(c)}));
 const camera=positioned[0].camera;
 const height=(x,z)=>{
  const edge=y=>camera.anchor.clone().add({x,y,z}).project(camera);
  return edge(HEIGHT/2).y-edge(-HEIGHT/2).y;
 };
 for(const aspect of [390/844,752/642,16/9]){
  const view=framing(aspect);
  camera.reset();camera.compose(view);
  assert.ok(camera.isPerspectiveCamera);
  const visible=inView(positioned,camera);
  assert.ok(visible.includes(positioned[0]));
  assert.ok(visible.some(c=>c.row===1&&c.col!==0));
  if(aspect===16/9)assert.ok([1,2].every(i=>visible.includes(positioned[i])));
  assert.ok(height(0,0)>height(0,-ROW_GAP)*1.9);
  camera.orbit.yaw=1.12;camera.orbit.pitch=.51;
  camera.compose(view);
  assert.ok(height(WIDTH/2,0)>height(-WIDTH/2,0)*1.25);
  assert.ok(inView(positioned,camera).some(c=>c!==positioned[0]));
 }
});
test('각도와 확대·이동 상태는 해당 진열장에만 적용되고 한 바퀴 돌아와도 유지된다',()=>{
 const view=framing(16/9),cams=cases.map(c=>new CabinetCamera(c).compose(view));
 const start={...cams[0].orbit};
 cams[0].orbit.yaw=.45;cams[0].orbit.pitch=.31;
 cams[0].magnify(3,.3,.2);
 const saved={...cams[0].orbit};
 assert.notDeepEqual(saved,start);
 let c=cases[0];
 for(let i=1;i<=cases.length;i++){
  const following=adjacent(cases,c,'right');
  assert.equal(adjacent(cases,following,'left'),c);
  c=following;
  assert.equal(c.i,i%cases.length);
  cams[c.i].compose(view);
  assert.deepEqual(cams[c.i].orbit,c.i===0?saved:start);
 }
 cams[0].reset();
 assert.deepEqual(cams[0].orbit,start);
});
test('옛 입구는 통합 경로로 연결되고 화면에 별도 메뉴가 없다',()=>{
 const html=file('index.html').toString(),old=file('chiikawa/index.html').toString();
 assert.match(html,/<canvas /);
 assert.doesNotMatch(html,/<(?:button|select|input|nav|aside|dialog|a )/);
 assert.match(old,/location\.replace\('\.\.\/'/);
 assert.doesNotMatch(old,/<canvas|exhibit\.js/);
});

test('첫 진열장에서 위와 바닥을 눌러 앞뒤로 왕복하고 마지막 줄에서 멈춘다',()=>{
 for(const [dir,reverse,delta,rows] of [['up','down',1,2],['down','up',-1,1]]){
  let c=cases[0];
  for(let i=1;i<=rows;i++){
   const target=verticalMove(cases,c,dir);
   assert.equal(target.direction,dir);
   assert.equal(target.c.col,c.col);
   assert.equal(target.c.row,delta*i);
   assert.equal(verticalMove(cases,target.c,reverse).c,c);
   c=target.c;
  }
  assert.deepEqual(verticalMove(cases,c,dir),{});
 }
});
test('삭제 기록이 키링, 배지, 모형을 구분하고 옛 기록과 나머지 칸을 유지한다',()=>{
 assert.equal(new Set(items.map(itemId)).size,items.length);
 let stored='["acrylic-1","old"]';
 const storage={
  getItem(key){assert.equal(key,storageKey);return stored},
  setItem(key,value){assert.equal(key,storageKey);stored=value}
 };
 const batch=[items[0],items[9],items[50]];
 updateRemoved(storage,batch,true);
 const ids=removedIds(storage);
 assert.deepEqual(ids,new Set(['acrylic-1','old',...batch.map(itemId)]));
 const fresh=layout(arrange(collection,shelf).map(p=>({...p,removed:ids.has(itemId(p))})));
 for(const c of fresh)for(const [i,p] of c.items.entries()){
  const {x,y}=slot(i);
  assert.equal(itemId(p),itemId(cases[c.i].items[i]));
  assert.equal(itemAt(c,x,y+.4),p.removed?null:p);
 }
 assert.deepEqual(updateRemoved(storage,batch,false),new Set(['acrylic-1','old']));
 stored='{}';
 assert.throws(()=>updateRemoved(storage,batch,true));
 assert.equal(stored,'{}');
});
test('봉제 상품에만 원단에 맞는 털을 심고 실제 크기를 찾는다',()=>{
 const shown=items.filter(p=>!p.original),by=new Map(shelf.map(p=>[p.n,p]));
 for(const p of shown)assert.equal(!!pileKind(p),p.sewn!==false,String(p.n));
 assert.equal(pileKind(by.get(8363)),'fluffy');
 assert.equal(pileKind(by.get(5210)),'velour');
 assert.equal(pileKind(by.get(10445)),null);
 assert.ok(shown.every(p=>height(p.n)>=60&&height(p.n)<=400));
 assert.ok(acrylic(4349)&&!acrylic(2321));
});

test('흐리거나 잘린 세트 상품은 같은 디자인의 낱개 자료로 만들고 상품 정보는 유지한다',()=>{
 const rows=pair(shelf.map(p=>({...p}))),by=new Map(rows.map(p=>[p.n,p]));
 for(const [n,m] of Object.entries(twins)){
  const p=by.get(Number(n)),q=shape(p);
  assert.equal(p.twin,by.get(m));assert.ok(!twins[m]);
  assert.equal(q.slot,p.twin.slot);assert.equal(q.outline,p.twin.outline);assert.equal(q.kind,p.kind);
  assert.notEqual(itemId(p),itemId(p.twin));
 }
 assert.equal(shape(by.get(8159)).gear,undefined);
 assert.equal(shape(by.get(8151)),by.get(8151));
});
test('뒷면에는 앞면 가운데의 색이 비치지 않는다',()=>{
 const field=new Uint8Array(84*84).fill(200),back=new Uint8Array(14*14*3).fill(180);
 for(let y=4;y<10;y++)for(let x=4;x<10;x++)back.fill(0,3*(y*14+x),3*(y*14+x)+3);
 const out=rear(back,field);
 assert.ok(out[3*(7*14+7)]>170);assert.equal(out[0],180);
});
