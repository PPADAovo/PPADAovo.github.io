const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {JSDOM}=require('jsdom');
const root=path.resolve(__dirname,'..');
function setup(){
 const dom=new JSDOM(fs.readFileSync(path.join(root,'index.html'),'utf8'),{runScripts:'outside-only',pretendToBeVisual:true,url:'https://ppadaovo.github.io/'});
 dom.window.eval(fs.readFileSync(path.join(root,'app.js'),'utf8'));
 return dom;
}
const click=(dom,el)=>el.dispatchEvent(new dom.window.MouseEvent('click',{bubbles:true}));
test('a project with a live service loads it inside the mockups only after the button is pressed, and closes it on a second press or on switching projects',()=>{
 const dom=setup(),d=dom.window.document;
 try{
 assert.equal(d.querySelector('[data-live]'),null,'the calendar is a native app: nothing to embed');
 click(dom,d.querySelector('[data-pick="1"]'));
 assert.equal(d.querySelectorAll('iframe.live').length,0,'nothing is loaded before the button is pressed');
 click(dom,d.querySelector('[data-live]'));
 const frames=[...d.querySelectorAll('iframe.live')];
 assert.equal(frames.length,2,'CJU Laundry runs on both devices');
 assert.ok(frames.every(f=>f.getAttribute('src')==='https://cju-laundry.vercel.app'));
 assert.equal(frames.map(f=>f.dataset.w).join(),'1280,390');
 assert.equal(d.querySelector('.mon').hasAttribute('aria-hidden'),false,'a usable screen is not hidden from assistive tech');
 assert.equal(d.querySelector('[data-live]').getAttribute('aria-pressed'),'true');
 click(dom,d.querySelector('[data-live]'));
 assert.equal(d.querySelectorAll('iframe.live').length,0);
 click(dom,d.querySelector('[data-live]'));
 click(dom,d.querySelector('[data-pick="2"]'));
 assert.equal(d.querySelectorAll('iframe.live').length,0,'switching projects closes the live screen');
 assert.equal(d.querySelector('.mon').getAttribute('aria-hidden'),'true');
 assert.equal(d.querySelector('[data-live]'),null,'local Gemma is a desktop program: nothing to embed');
 }finally{dom.window.close()}
});
