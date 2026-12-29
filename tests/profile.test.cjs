const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {JSDOM} = require('jsdom');
const read = name => fs.readFileSync(path.resolve(__dirname,'..',name),'utf8');

function setup(t, usage) {
  const {window} = new JSDOM(read('index.html'), {runScripts:'outside-only'});
  t.after(() => window.close());
  if (usage) window.profileUsage = usage;
  else window.eval(read('profile-data.js'));
  window.eval(read('contact.js'));
  window.eval(read('profile.js'));
  return window.document;
}

test('profile replaces the counters and preserves other sections', t => {
  const doc = setup(t);
  assert.ok(doc.querySelector('#projects') && doc.querySelector('#contactList').children.length);
  assert.equal(doc.querySelector('[href="#about"]').textContent,'프로필');
  assert.doesNotMatch(doc.querySelector('#about').textContent,/제작 방식|AI를 활용|직접 써 보기/);
  assert.deepEqual([...doc.querySelectorAll('.profile-info dt')].map(d=>d.textContent),['플랫폼','언어','학력','활동 기간']);
  assert.equal(doc.querySelector('#about h2').textContent,'빠다');
  assert.equal(doc.querySelector('.profile-info > div:last-child dd').textContent,'2026년 11월 19일부터 활동');
});

test('all three providers display only their own recorded days and totals', t => {
  const doc = setup(t);
  for(const provider of ['claude','gemini','gpt']) {
    const button = doc.querySelector('[data-ai="'+provider+'"]');
    button.click();
    assert.equal(button.getAttribute('aria-pressed'),'true');
    const rows = doc.defaultView.profileUsage[provider];
    const year = doc.defaultView.profileUsage.asOf.slice(0,4);
    const values = Object.entries(rows).filter(([d,n])=>d.startsWith(year)&&n>0).map(([,n])=>n);
    assert.equal(doc.querySelectorAll('[data-level]').length, values.length);
    const exact = doc.querySelector('.usage-stats dd').title;
    assert.equal(exact,values.reduce((a,b)=>a+b,0).toLocaleString('ko-KR')+' 토큰');
  }
});

test('leap day, partial week, gaps and cumulative values are handled', t => {
  const doc = setup(t,{asOf:'2024-03-02',gpt:{'2024-02-28':1,'2024-02-29':2,'2024-03-02':4}});
  const cells = () => doc.querySelectorAll('.usage-graph button');
  assert.equal(cells().length,62);
  assert.deepEqual([...doc.querySelectorAll('.usage-stats dd')].map(d=>d.textContent),['7','4','3일','2일']);
  assert.match(cells()[60].getAttribute('aria-label'),/기록 없음/);
  doc.querySelector('[data-mode="weekly"]').click();
  assert.match(cells()[cells().length-1].getAttribute('aria-label'),/7 토큰/);
  doc.querySelector('[data-mode="total"]').click();
  cells()[60].click();
  assert.match(doc.querySelector('output').textContent,/누적 3 토큰/);
  doc.querySelector('[data-ai="claude"]').click();
  assert.equal(doc.querySelector('.usage-stats dd').textContent,'—');
  assert.ok(!doc.querySelector('.usage-graph svg'));
});

test('profile snapshot contains only the date and numeric daily aggregates', t => {
  const data = setup(t).defaultView.profileUsage;
  assert.deepEqual(Object.keys(data).sort(),['asOf','claude','gemini','gpt']);
  assert.match(data.asOf,/^\d{4}-\d{2}-\d{2}$/);
  for (const group of [data.claude,data.gemini,data.gpt]) {
    for(const [date,value] of Object.entries(group)) {
      assert.match(date,/^\d{4}-\d{2}-\d{2}$/);
      assert.ok(date<=data.asOf && Number.isSafeInteger(value) && value>0);
    }
  }
});
