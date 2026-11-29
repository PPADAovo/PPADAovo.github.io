const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {JSDOM}=require('jsdom');
const root=path.resolve(__dirname,'..');
function setup(){
 const dom=new JSDOM(fs.readFileSync(path.join(root,'index.html'),'utf8'),{runScripts:'outside-only',pretendToBeVisual:true,url:'https://ppadaovo.github.io/'});
 dom.window.eval(fs.readFileSync(path.join(root,'app.js'),'utf8')+'\n'+fs.readFileSync(path.join(root,'gallery.js'),'utf8'));
 return dom;
}
test('selection updates fixed preview in place and keeps all nine project files',()=>{
 const dom=setup(),d=dom.window.document;
 try{
 assert.equal(d.querySelectorAll('.orbit-file').length,9);
 const preview=d.querySelector('.orbit-preview');
 d.querySelector('[data-project-index="1"]').click();
 assert.equal(d.querySelector('.orbit-title').textContent,'CJU Laundry');
 assert.equal(d.querySelector('.orbit-preview'),preview);
 assert.match(d.querySelector('.orbit-description').textContent,/기숙사/);
 assert.equal(d.querySelector('.orbit-detail').dataset.detail,'laundry');
 assert.equal(d.querySelectorAll('.orbit-file[aria-pressed="true"]').length,1);
 }finally{dom.window.close()}
});
test('previous wraps and keyboard end/home navigates without losing focus',()=>{
 const dom=setup(),d=dom.window.document;
 try{
 assert.ok(d.querySelector('.orbit-prev'),'previous control exists');
 d.querySelector('.orbit-prev').click();
 assert.equal(d.querySelector('.orbit-title').textContent,'쇼츠 거르기');
 const stage=d.querySelector('.orbit-stage');
 stage.dispatchEvent(new dom.window.KeyboardEvent('keydown',{key:'Home',bubbles:true}));
 assert.equal(d.querySelector('.orbit-title').textContent,'디자인 캘린더');
 stage.dispatchEvent(new dom.window.KeyboardEvent('keydown',{key:'End',bubbles:true}));
 assert.equal(d.querySelector('.orbit-title').textContent,'쇼츠 거르기');
 }finally{dom.window.close()}
});
test('horizontal swipe selects once, vertical/cancelled gestures do not select',()=>{
 const dom=setup(),d=dom.window.document,w=dom.window;
 try{
 const stage=d.querySelector('.orbit-stage');assert.ok(stage);
 const pointer=(type,x,y)=>stage.dispatchEvent(new w.MouseEvent(type,{clientX:x,clientY:y,bubbles:true}));
 pointer('pointerdown',180,50);pointer('pointerup',80,55);
 assert.equal(d.querySelector('.orbit-title').textContent,'CJU Laundry');
 pointer('pointerdown',80,50);pointer('pointerup',85,180);
 assert.equal(d.querySelector('.orbit-title').textContent,'CJU Laundry');
 pointer('pointerdown',180,50);pointer('pointercancel',80,50);pointer('pointerup',80,50);
 assert.equal(d.querySelector('.orbit-title').textContent,'CJU Laundry');
 }finally{dom.window.close()}
});
test('missing preview image falls back, and next selection restores its own image',()=>{
 const dom=setup(),d=dom.window.document;
 try{
 const img=d.querySelector('.orbit-image');assert.ok(img);
 img.dispatchEvent(new dom.window.Event('error'));
 assert.match(img.src,/default-cover.svg$/);
 d.querySelector('.orbit-next').click();
 assert.match(img.src,/images\/laundry.jpg$/);
 }finally{dom.window.close()}
});
