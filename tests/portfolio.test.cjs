const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {JSDOM}=require('jsdom');
const root=path.resolve(__dirname,'..');
function setup(){
 const dom=new JSDOM(fs.readFileSync(path.join(root,'index.html'),'utf8'),{runScripts:'outside-only',pretendToBeVisual:true,url:'https://ppadaovo.github.io/'});
 // jsdom lacks the native dialog methods; only that browser boundary is replaced.
 dom.window.HTMLDialogElement.prototype.showModal=function(){this.open=true};
 dom.window.HTMLDialogElement.prototype.close=function(){this.open=false};
 dom.window.eval(fs.readFileSync(path.join(root,'app.js'),'utf8'));
 return dom;
}
test('case study loads one usable calendar only on request and restores the preview when closed',()=>{
 const dom=setup(),d=dom.window.document;
 try{
  const button=d.querySelector('[data-case-demo]');
  assert.ok(button,'case study offers a working demo');
  assert.equal(d.querySelectorAll('#case-preview iframe').length,0);
  button.click();
  const frame=d.querySelector('#case-preview iframe');
  assert.equal(frame.getAttribute('src'),'sim/calendar/');
  assert.equal(button.getAttribute('aria-expanded'),'true');
  assert.equal(d.querySelector('#case-preview img').hidden,true);
  button.click();
  assert.equal(d.querySelectorAll('#case-preview iframe').length,0);
  assert.equal(d.querySelector('#case-preview img').hidden,false);
  assert.equal(button.getAttribute('aria-expanded'),'false');
  button.click();
  assert.equal(d.querySelectorAll('#case-preview iframe').length,1);
 }finally{dom.window.close()}
});
test('Gemma preview is identified as a replay before opening and in the frame title',()=>{
 const dom=setup(),d=dom.window.document;
 try{
  d.querySelector('[data-pick="2"]').click();
  assert.match(d.querySelector('[data-live]').textContent,/예시/);
  assert.match(d.querySelector('.demo-note').textContent,/실제 PC/);
  d.querySelector('[data-live]').click();
  assert.match(d.querySelector('iframe.live').title,/예시/);
  d.querySelector('[data-pick="0"]').click();
  assert.doesNotMatch(d.querySelector('[data-live]').textContent,/예시/);
  assert.match(d.querySelector('.demo-note').textContent,/웹/);
 }finally{dom.window.close()}
});
test('project detail replaces contribution and outcome sections across a finished project and a concept',()=>{
 const dom=setup(),d=dom.window.document;
 try{
  d.querySelector('[data-detail="calendar"]').click();
  assert.equal(d.querySelector('#detail').open,true);
  assert.match(d.querySelector('.contribution-owner').textContent,/2026년 9월/);
  assert.match(d.querySelector('.contribution-ai').textContent,/Claude/);
  d.querySelector('.close').click();
  d.querySelector('[data-pick="8"]').click();
  d.querySelector('.dv-info [data-detail]').click();
  assert.match(d.querySelector('.contribution-owner').textContent,/쇼츠/);
  assert.doesNotMatch(d.querySelector('.contribution-owner').textContent,/2026년 9월/);
  assert.match(d.querySelector('.contribution-ai').textContent,/기획/);
  assert.match(d.querySelector('.detail-status').textContent,/기획 단계/);
 }finally{dom.window.close()}
});
