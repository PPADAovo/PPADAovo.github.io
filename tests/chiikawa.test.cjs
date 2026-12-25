const assert = require('node:assert/strict');
const { test } = require('node:test');
const { readFileSync, readdirSync } = require('node:fs');
const { join } = require('node:path');
const { gunzipSync } = require('node:zlib');

const dir = join(__dirname, '..', 'wish-showcase', 'chiikawa');
const unpack = name => JSON.parse(gunzipSync(readFileSync(join(dir, name))));
const shelf = unpack('shelves.bin');

test('전시관 상품 번호와 진열 위치, 캐릭터 구역, 품목별 수량이 일치한다', () => {
  assert.equal(shelf.length, 1476);
  for (const key of ['id', 'n']) assert.equal(new Set(shelf.map(row => row[key])).size, shelf.length);
  assert.equal(new Set(shelf.map(row => row.zone)).size, 11);
  const counts = {};
  shelf.forEach(({slot, zone, kind}, index) => {
    assert.equal(slot, index);
    assert.ok(zone);
    counts[kind] = (counts[kind] ?? 0) + 1;
  });
  assert.deepEqual(counts, {plush:252, mascot:592, keyring:520, badge:112});
  assert.equal(shelf.filter(row => row.fallback).length, 0);
});

test('모든 상품의 상세 데이터와 진열장 순서가 일치하고 인형의 입체 정보가 완전하다', () => {
  const size = 6;
  const chunks = readdirSync(join(dir, 'pieces')).filter(name => name.endsWith('.bin')).sort();
  assert.equal(chunks.length, Math.ceil(shelf.length / size));
  const custom = [], backs = new Set(), fitted = new Set(), charms = new Set();
  chunks.forEach((file, i) => {
    assert.equal(file, String(i).padStart(3, '0') + '.bin');
    const items = unpack(join('pieces', file));
    const rows = shelf.slice(i * size, (i + 1) * size);
    assert.equal(items.length, rows.length);
    items.forEach((item, j) => {
      const row = rows[j];
      assert.equal(item.n, row.n);
      assert.ok(item.paint?.length, String(row.n));
      if (item.rescue) custom.push(row.n);
      if (item.rearPaint) {
        assert.ok(item.rearPaint.startsWith('/9j/'));
        assert.notEqual(item.rearPaint, item.paint);
        backs.add(row.n);
      }
      if (item.extraPaint) assert.ok(item.extraPaint.startsWith('iVBOR'));
      if (item.triple) charms.add(row.n);
      if (item.fitting) fitted.add(row.n);
      if (row.soft) {
        assert.equal(Buffer.from(item.field, 'base64').length, 84 * 84);
        assert.equal(Buffer.from(item.back, 'base64').length, 14 * 14 * 3);
      }
    });
  });

  assert.deepEqual(custom, [28,68,74,75,76,77,78,79,80,81,1785,3165,3180,6301,6452,6696,8717,8718,9089]);
  assert.ok(backs.size >= 143);
  for(let n = 2064; n <= 2071; n++) assert.ok(backs.has(n) && fitted.has(n));
  assert.ok(charms.size >= 54);
});

test('상품별 소품과 실제 규격은 맞는 상품에만 적용한다', () => {
  const byId = new Map(shelf.map(item => [item.n, item]));
  assert.deepEqual(byId.get(6166).mm,[120,180,95]);
  assert.equal(byId.get(263).gear.type,'drop');
  assert.equal(byId.get(8459).gear.type,'hook');
  assert.equal(byId.get(8610).gear.type,'none');
  assert.equal(byId.get(10447).gear.type,'ring');
  assert.notEqual(byId.get(345).gear.tint,byId.get(346).gear.tint);
  assert.ok(shelf.every(item => !item.paint && !item.rearPaint && !item.extraPaint));
});

test('전시관의 모든 모델에 동일한 상품 번호의 공식 사진을 연결한다',()=>{
 const refs=JSON.parse(readFileSync(join(dir,'references.json'),'utf8'));
 assert.equal(Object.keys(refs).length,shelf.length);
 for(const row of shelf){
   const ref=refs[row.n];
   assert.equal(ref.id,row.id);
   assert.ok(ref.photos.length);
   for(const [url,label] of ref.photos){
     assert.ok(['cdn.shopify.com','chiikawamarket.jp'].includes(new URL(url).hostname));
     assert.ok(label);
   }
 }
 const sewn=shelf.filter(p=>p.kind==='keyring'&&p.sewn);
 assert.equal(sewn.length,23);
 assert.equal(sewn.flatMap(p=>refs[p.n].photos).length,78);
 assert.equal(sewn.filter(p=>refs[p.n].photos.some(([,label])=>label==='뒷면')).length,13);
});

test('아크릴 키링과 배지의 기존 3D 자료를 보존한다',()=>{
 const {runInNewContext}=require('node:vm');
 const catalog=JSON.parse(readFileSync(join(dir,'..','active.json'),'utf8'));
 const originals=runInNewContext(readFileSync(join(dir,'..','items.js'),'utf8')+'\nITEMS');
 const keys=catalog.filter(p=>p.ready!==false&&p.type.split(', ').includes('키링'));
 const pins=catalog.filter(p=>p.ready!==false&&!p.type.split(', ').includes('키링'));
 assert.equal(keys.length+2,9);
 assert.equal(pins.length+originals.length,28);
 for(const item of [...keys,...pins]){
  const set=JSON.parse(readFileSync(join(dir,'..','set-'+Math.floor(item.idx/16)+'.json'),'utf8'));
  assert.ok(set[item.idx]);
 }
});
