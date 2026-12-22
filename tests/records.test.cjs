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

test('the navigation destination keeps all thirteen credentials and their badges', t => {
  const section = setup(t);
  const groups = [...section.querySelectorAll('.credential-group')];
  assert.deepEqual(groups.map(g => g.querySelector('h3').textContent), ['수상','자격증','이수증']);
  assert.deepEqual(groups.map(g => g.querySelectorAll('article').length), [1,1,11]);
  assert.match(groups[0].textContent, /최우수상 · 찾아보기UP/);
  assert.match(groups[0].textContent, /지역기업 발굴 및 가치창출 프로그램 명칭 공모전/);
  assert.match(groups[0].textContent, /청주대학교 대학혁신사업단/);
  assert.match(groups[1].textContent, /2028-10-29 만료/);
  assert.equal(groups[1].querySelector('h4').title, 'Adobe Certified Professional in Digital Video Using Adobe Premiere Pro');
  assert.match(groups[2].textContent, /Artificial Intelligence Certificate/);
  const badges = [...section.querySelectorAll('img')];
  assert.equal(badges.length, 13);
  for (const img of badges) assert.ok(fs.existsSync(path.join(root,img.getAttribute('src'))));
});

test('the ten additional courses expand and collapse without hiding the main certificate', t => {
  const section = setup(t);
  const more = section.querySelector('details');
  const toggle = more.querySelector('summary');
  assert.match(toggle.textContent, /이수증 10건 더 보기/);
  assert.equal(more.open, false);
  assert.equal(more.querySelectorAll('article').length, 10);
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

test('the viewer preserves official titles and distinguishes expiration from completion', t => {
  const section = setup(t);
  const {defaultView:win} = section.ownerDocument;
  const viewer = win.document.querySelector('.credential-viewer');
  viewer.showModal = () => { viewer.open = true };
  viewer.close = () => { viewer.open = false };
  assert.equal(section.querySelector('.credential-total').textContent,'총 13건');
  const openers = section.querySelectorAll('[aria-haspopup="dialog"]');
  assert.equal(openers.length,13);
  openers[1].click();
  assert.equal(viewer.open,true);
  assert.equal(viewer.querySelector('h2').textContent,'Adobe Certified Professional in Digital Video Using Adobe Premiere Pro');
  assert.equal(viewer.querySelector('dt:last-of-type').textContent,'만료일');
  assert.equal(viewer.querySelector('dd:last-of-type').textContent,'2028-10-29');
  const next = viewer.querySelector('[aria-label="다음 항목"]');
  next.click();
  assert.equal(viewer.querySelector('h2').textContent,'IBM SkillsBuild Artificial Intelligence Certificate');
  assert.equal(viewer.querySelector('dt:last-of-type').textContent,'이수일');
  for (let i = 0; i < 11; i++) next.click();
  assert.match(viewer.querySelector('h2').textContent,/찾아보기UP/);
  viewer.dispatchEvent(new win.KeyboardEvent('keydown',{key:'ArrowLeft'}));
  assert.match(viewer.querySelector('h2').textContent,/Human-AI/);
  assert.equal(viewer.querySelector('.credential-pager span').textContent,'13 / 13');
  viewer.querySelector('.credential-close').click();
  assert.equal(viewer.open,false);
  assert.equal(section.querySelector('details').open,false);
});

test('folding from the last item restores focus to the summary', t => {
  const section = setup(t);
  const toggle = section.querySelector('summary');
  let scrolled = false;
  toggle.scrollIntoView = () => { scrolled = true };
  toggle.click();
  section.querySelector('.credential-fold').click();
  assert.equal(section.querySelector('details').open,false);
  assert.equal(section.ownerDocument.activeElement,toggle);
  assert.equal(scrolled,true);
});

test('K-MOOC entries link to five distinct public excerpts and show issue dates', t => {
  const section = setup(t);
  const viewer = section.ownerDocument.querySelector('.credential-viewer');
  viewer.showModal = () => { viewer.open = true };
  const expected = [
    ['스타트업 비즈니스 기획론', '포항공과대학교', '2026-12-23'],
    ['창과 방패의 대결: AI 보안 위협과 방어 전략', '한성대학교', '2026-12-23'],
    ['인공지능 시대의 언어학 입문', '고려대학교', '2026-12-08'],
    ['일반화학', '대구한의대학교', '2026-12-08'],
    ['생성형 AI 기초부터 활용까지', '한서대학교', '2026-12-01']
  ];
  const excerpts = new Set();
  const entries = [...section.querySelectorAll('article')];
  for (const [title, school, date] of expected) {
    const row = entries.find(el => el.querySelector('h4').textContent === title);
    assert.ok(row, title);
    row.querySelector('button').click();
    assert.equal(viewer.querySelector('h2').textContent, title);
    assert.match(viewer.textContent, new RegExp(school));
    assert.ok(viewer.textContent.includes('발급일' + date));
    const link = viewer.querySelector('a');
    const file = link.getAttribute('href');
    assert.match(file, /^images\/courses\/[a-z-]+\.png$/);
    assert.equal(link.querySelector('img').getAttribute('src'), file);
    assert.ok(fs.existsSync(path.join(root, file)));
    excerpts.add(file);
  }
  assert.equal(excerpts.size, 5);
  viewer.querySelector('[aria-label="다음 항목"]').click();
  assert.equal(viewer.querySelector('a'), null);
  assert.match(viewer.textContent, /AI Fundamentals/);
});
