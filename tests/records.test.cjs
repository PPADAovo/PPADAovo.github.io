const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {JSDOM} = require('jsdom');

const root = path.resolve(__dirname, '..');
function setup(t, prepare = '') {
  const read = file => fs.readFileSync(path.join(root, file), 'utf8');
  const dom = new JSDOM(read('index.html'), {runScripts:'outside-only'});
  t.after(() => dom.window.close());
  dom.window.eval(read('records.js').replace('(function () {', prepare + '\n(function () {'));
  return dom.window.document.querySelector('#records');
}

test('the navigation destination keeps all eight credentials and their badges', t => {
  const section = setup(t);
  const groups = [...section.querySelectorAll('.credential-group')];
  assert.deepEqual(groups.map(g => g.querySelector('h3').textContent), ['수상','자격증','이수증']);
  assert.deepEqual(groups.map(g => g.querySelectorAll('article').length), [1,1,6]);
  assert.match(groups[0].textContent, /최우수상 · 찾아보기UP/);
  assert.match(groups[0].textContent, /지역기업 발굴 및 가치창출 프로그램 명칭 공모전/);
  assert.match(groups[0].textContent, /청주대학교 대학혁신사업단/);
  assert.match(groups[1].textContent, /2028-10-29 만료/);
  assert.equal(groups[1].querySelector('h4').title, 'Adobe Certified Professional in Digital Video Using Adobe Premiere Pro');
  assert.match(groups[2].textContent, /Artificial Intelligence Certificate/);
  const badges = [...section.querySelectorAll('img')];
  assert.equal(badges.length, 8);
  for (const img of badges) assert.ok(fs.existsSync(path.join(root,img.getAttribute('src'))));
});

test('the five additional courses expand and collapse without hiding the main certificate', t => {
  const section = setup(t);
  const more = section.querySelector('details');
  const toggle = more.querySelector('summary');
  assert.match(toggle.textContent, /이수증 5건 더 보기/);
  assert.equal(more.open, false);
  assert.equal(more.querySelectorAll('article').length, 5);
  toggle.click();
  assert.equal(more.open, true);
  assert.match(more.textContent, /Human-AI Collaborative Planning/);
  toggle.click();
  assert.equal(more.open, false);
  assert.match(more.previousElementSibling.textContent, /Artificial Intelligence Certificate/);
});

test('empty lists, additional awards and missing badges keep the content readable', t => {
  const section = setup(t, "courses.length = 0; awards.push({title:'두 번째 수상'});");
  const groups = section.querySelectorAll('.credential-group');
  assert.match(groups[0].querySelector('summary').textContent, /수상 1건 더 보기/);
  assert.match(groups[2].textContent, /등록 예정/);
  assert.equal(groups[2].querySelector('details'), null);
  const badge = groups[1].querySelector('img');
  badge.dispatchEvent(new section.ownerDocument.defaultView.Event('error'));
  assert.equal(groups[1].querySelector('img'), null);
  assert.match(groups[1].textContent, /Adobe Premiere Pro/);
});
