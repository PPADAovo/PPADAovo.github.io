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
  assert.equal(shelf.filter(row => row.fallback).length, 19);
});

test('모든 상품의 상세 데이터와 진열장 순서가 일치하고 인형의 입체 정보가 완전하다', () => {
  const size = 6;
  const chunks = readdirSync(join(dir, 'pieces')).filter(name => name.endsWith('.bin')).sort();
  assert.equal(chunks.length, Math.ceil(shelf.length / size));
  chunks.forEach((file, i) => {
    assert.equal(file, String(i).padStart(3, '0') + '.bin');
    const items = unpack(join('pieces', file));
    const rows = shelf.slice(i * size, (i + 1) * size);
    assert.equal(items.length, rows.length);
    items.forEach((item, j) => {
      const row = rows[j];
      assert.equal(item.n, row.n);
      assert.ok(item.paint?.length, String(row.n));
      if (row.soft) {
        assert.equal(Buffer.from(item.field, 'base64').length, 84 * 84);
        assert.equal(Buffer.from(item.back, 'base64').length, 14 * 14 * 3);
      }
    });
  });
});
