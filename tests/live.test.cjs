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
 assert.ok(d.querySelector('[data-live]'),'the calendar opens its web build');
 click(dom,d.querySelector('[data-pick="1"]'));
 assert.equal(d.querySelectorAll('iframe.live').length,0,'nothing is loaded before the button is pressed');
 click(dom,d.querySelector('[data-live]'));
 const frames=[...d.querySelectorAll('iframe.live')];
 assert.equal(frames.length,2,'CJU Laundry runs on both devices');
 assert.ok(frames.every(f=>f.getAttribute('src')==='https://cju-laundry.vercel.app'));
 assert.equal(frames.map(f=>f.dataset.w).join(),'1024,390');
 assert.equal(d.querySelector('.mon').hasAttribute('aria-hidden'),false,'a usable screen is not hidden from assistive tech');
 assert.equal(d.querySelector('[data-live]').getAttribute('aria-pressed'),'true');
 click(dom,d.querySelector('[data-live]'));
 assert.equal(d.querySelectorAll('iframe.live').length,0);
 click(dom,d.querySelector('[data-live]'));
 click(dom,d.querySelector('[data-pick="2"]'));
 assert.equal(d.querySelectorAll('iframe.live').length,0,'switching projects closes the live screen');
 assert.equal(d.querySelector('.mon').getAttribute('aria-hidden'),'true');
 click(dom,d.querySelector('[data-live]'));
 assert.equal([...d.querySelectorAll('iframe.live')].map(f=>f.getAttribute('src')).join(),'sim/gemma/','local Gemma is PC only and opens its demo');
 click(dom,d.querySelector('[data-pick="3"]'));
 assert.equal(d.querySelector('[data-live]'),null,'a project without a web version has no button');
 }finally{dom.window.close()}
});
test('hovering a project in the list shows it without a click, except while a live service is open',()=>{
 const dom=setup(),d=dom.window.document;
 try{
 const over=el=>el.dispatchEvent(new dom.window.MouseEvent('pointerover',{bubbles:true}));
 over(d.querySelector('[data-pick="4"]'));
 assert.equal(d.querySelector('.dv-info h3').textContent,'버지 멍');
 assert.equal(d.querySelector('[data-pick="4"]').getAttribute('aria-selected'),'true');
 over(d.querySelector('[data-pick="1"]'));
 click(dom,d.querySelector('[data-live]'));
 over(d.querySelector('[data-pick="5"]'));
 assert.equal(d.querySelector('.dv-info h3').textContent,'CJU Laundry','passing over the list does not close a service in use');
 assert.equal(d.querySelectorAll('iframe.live').length,2);
 click(dom,d.querySelector('[data-pick="5"]'));
 assert.equal(d.querySelector('.dv-info h3').textContent,'치이카와 3D 전시관','a click still switches');
 }finally{dom.window.close()}
});
test('project 06 previews the Chiikawa exhibition on both devices and keeps the original cabinet in details',()=>{
 const dom=setup(),d=dom.window.document;
 try{
 const tab=d.querySelectorAll('[data-pick]')[5];
 assert.equal(tab.querySelector('i').textContent,'06');
 click(dom,tab);
 assert.equal(d.querySelector('.dv-info h3').textContent,'치이카와 3D 전시관');
 assert.equal(d.querySelectorAll('iframe.live').length,0);
 for(const [screen,src] of [['.mon-screen','images/chiikawa-showcase.webp'],['.ph-glass','images/chiikawa-showcase-mobile.webp']]){
   assert.ok(d.querySelector(`.dv-rig ${screen} img[src="${src}"]`));
   assert.ok(fs.existsSync(path.join(root,src)));
 }
 const cabinet=new URL('/wish-showcase/',d.baseURI).href;
 const url=new URL('chiikawa/',cabinet).href;
 assert.deepEqual([...d.querySelectorAll('.dv-act a')].map(a=>a.href),[url]);
 d.querySelector('#detail').showModal=()=>{};
 click(dom,d.querySelector('.dv-act [data-detail]'));
 assert.deepEqual([...d.querySelectorAll('#detailBody a')].map(a=>a.href),[url,cabinet]);
 assert.match(d.querySelector('#detailBody .detail-status').textContent,/비공식/);
 click(dom,d.querySelector('[data-live]'));
 assert.deepEqual([...d.querySelectorAll('iframe.live')].map(f=>f.src),[url,url]);
 click(dom,d.querySelector('[data-pick="6"]'));
 assert.equal(d.querySelectorAll('iframe.live').length,0);
 assert.equal(d.querySelector('.dv-info h3').textContent,'제초 5급');
 }finally{dom.window.close()}
});
