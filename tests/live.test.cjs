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
 assert.ok(d.querySelector('.desk-window').hidden);
 click(dom,d.querySelector('[data-pick="0"]'));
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
test('hover leaves the desktop and any running service alone until a file is clicked',()=>{
 const dom=setup(),d=dom.window.document;
 try{
 const over=el=>el.dispatchEvent(new dom.window.MouseEvent('pointerover',{bubbles:true}));
 over(d.querySelector('[data-pick="4"]'));
 assert.equal(d.querySelector('.dv-info h3'),null);
 click(dom,d.querySelector('[data-pick="4"]'));
 assert.equal(d.querySelector('.dv-info h3').textContent,'버지 멍');
 assert.equal(d.querySelector('[data-pick="4"]').getAttribute('aria-expanded'),'true');
 click(dom,d.querySelector('[data-pick="1"]'));
 click(dom,d.querySelector('[data-live]'));
 over(d.querySelector('[data-pick="5"]'));
 assert.equal(d.querySelector('.dv-info h3').textContent,'CJU Laundry','passing over the list does not close a service in use');
 assert.equal(d.querySelectorAll('iframe.live').length,2);
 click(dom,d.querySelector('[data-pick="5"]'));
 assert.equal(d.querySelector('.dv-info h3').textContent,'피규어 전시관','a click still switches');
 }finally{dom.window.close()}
});
test('project 06 opens one 3×3 gallery for all exhibits',()=>{
 const dom=setup(),d=dom.window.document;
 try{
 const tab=d.querySelectorAll('[data-pick]')[5];
 assert.match(tab.textContent,/피규어 전시관/);
 click(dom,tab);
 assert.equal(d.querySelector('.dv-info h3').textContent,'피규어 전시관');
 assert.equal(d.querySelectorAll('iframe.live').length,0);
 for(const [screen,src] of [['.mon-screen','images/figure-cabinet.webp'],['.ph-glass','images/figure-cabinet-mobile.webp']]){
   assert.ok(d.querySelector(`.dv-rig ${screen} img[src="${src}"]`));
   assert.ok(fs.existsSync(path.join(root,src)));
 }
 const cabinet=new URL('/wish-showcase/',d.baseURI).href;
 const url=cabinet;
 assert.deepEqual([...d.querySelectorAll('.dv-act a')].map(a=>a.href),[url]);
 d.querySelector('#detail').showModal=()=>{};
 click(dom,d.querySelector('.dv-act [data-detail]'));
 assert.deepEqual([...d.querySelectorAll('#detailBody a')].map(a=>a.href),[url]);
 assert.match(d.querySelector('#detailBody .detail-status').textContent,/비공식/);
 click(dom,d.querySelector('[data-live]'));
 assert.deepEqual([...d.querySelectorAll('iframe.live')].map(f=>f.src),[url,url]);
 click(dom,d.querySelector('[data-pick="6"]'));
 assert.equal(d.querySelectorAll('iframe.live').length,0);
 assert.equal(d.querySelector('.dv-info h3').textContent,'제초 5급');
 }finally{dom.window.close()}
});
test('rapid selection and late image loads keep the last project on both devices', async () => {
 const dom=setup(),d=dom.window.document;
 try {
   const old=[];
   for(const i of [1,2,0]){
     old.push(...d.querySelectorAll('.dv-rig .scr'));
     click(dom,d.querySelector('[data-pick="'+i+'"]'));
   }
   const load=img=>img.dispatchEvent(new dom.window.Event('load'));
   d.querySelectorAll('.dv-rig .scr').forEach(load);
   old.reverse().forEach(load);
   await new Promise(resolve=>dom.window.setTimeout(resolve,360));
   assert.equal(d.querySelector('.dv-info h3').textContent,'디자인 캘린더');
   assert.deepEqual([...d.querySelectorAll('.dv-rig .scr.in')].map(img=>img.getAttribute('src')),
     ['images/calendar.jpg','images/calendar-mobile.png']);
 } finally {dom.window.close()}
});

test('each dual-device project uses distinct preview files and restores both mockups after a phone-only app',()=>{
 const dom=setup(),d=dom.window.document;
 try {
   for(const [i,project] of [[0,'calendar'],[1,'laundry'],[5,'figure-cabinet'],[6,'weeding'],[8,'ppadabot'],[9,'build']]){
     click(dom,d.querySelector('[data-pick="7"]'));
     assert.ok(d.querySelector('.mon-screen.off'));
     click(dom,d.querySelector('[data-pick="'+i+'"]'));
     for(const [selector,suffix] of [['.mon-screen',''],['.ph-glass','-mobile']]){
       const box=d.querySelector(selector);
       assert.equal(box.classList.contains('off'),false);
       assert.equal(box.querySelectorAll('.scr').length,1);
       const src=box.querySelector('img').getAttribute('src');
       assert.ok(src.startsWith('images/'+project+suffix+'.'),src);
       assert.ok(fs.existsSync(path.join(root,src)));
     }
   }
 } finally {dom.window.close()}
});

test('the detail links reach both calendar stores, the current laundry site, Gemma and the published exam',()=>{
 const dom=setup(),d=dom.window.document;
 try {
   d.querySelector('#detail').showModal=()=>{};
   for(const [i,expected] of [
     [0,['https://apps.microsoft.com/detail/9P2NJN5DRHL9','https://play.google.com/store/apps/details?id=com.ppada.campuscalendar']],
     [1,['https://cju-laundry.vercel.app/']],
     [2,['https://github.com/PPADAovo/local-gemma-releases/releases/latest','https://github.com/PPADAovo/local-gemma-agent']],
     [6,['https://ppadaovo.github.io/weeding-exam/']],
     [8,['https://ppadaovo.github.io/ppadabot/']],
     [9,['https://ppadaovo.github.io/ppada-build/']]
   ]){
     click(dom,d.querySelector('[data-pick="'+i+'"]'));
     click(dom,d.querySelector('.dv-act [data-detail]'));
     const links=[...d.querySelectorAll('#detailBody a')].map(a=>a.href);
     for(const url of expected) assert.ok(links.some(link=>link.startsWith(url)),url);
     if(i===1)assert.match(d.querySelector('#detailBody .detail-status').textContent,/시연 화면/);
     if(i===6){
       click(dom,d.querySelector('[data-live]'));
       assert.deepEqual([...d.querySelectorAll('iframe.live')].map(f=>f.src),[expected[0],expected[0]]);
     }
   }
 } finally {dom.window.close()}
});

test('calendar native previews and the mobile web demo stay separate, including links and details',()=>{
 const dom=setup(),d=dom.window.document;
 try{
  const q=s=>d.querySelector(s),select=v=>q('[data-view="'+v+'"]').click();
  q('[data-pick="0"]').click();
  assert.equal(q('.mon-screen img').getAttribute('src'),'images/calendar.jpg');
  assert.equal(q('.ph-glass img').getAttribute('src'),'images/calendar-mobile.png');
  select('pc');
  assert.equal(q('.ph').hidden,true);
  assert.equal(q('.dv-act a').textContent,'Microsoft Store');
  assert.equal(q('iframe.live'),null);
  select('mobile');
  assert.equal(q('.mon').hidden,true);
  assert.equal(q('.dv-act a').textContent,'Google Play');
  assert.equal(q('iframe.live'),null);
  select('demo');
  assert.equal(q('.mon iframe'),null);
  assert.equal(q('.ph iframe.live').getAttribute('src'),'sim/calendar/');
  assert.equal(q('.ph iframe.live').dataset.w,'390');
  assert.equal(q('[data-view="demo"]').getAttribute('aria-pressed'),'true');
  assert.equal(q('.dv-act [data-detail]').dataset.cover,'images/calendar-mobile.jpg');
  select('pc');
  assert.equal(q('iframe.live'),null);
  assert.equal(q('.mon').hidden,false);
  assert.equal(q('.dv-act [data-detail]').dataset.cover,'images/calendar.jpg');
 }finally{dom.window.close()}
});
test('minimize preserves a running session, close clears it, search and recycle work locally',()=>{
 const dom=setup(),d=dom.window.document;
 try{
  const q=s=>d.querySelector(s);
  q('.task-search').click();
  const input=q('.desk-menu input');input.value='로컬 Gemma';input.dispatchEvent(new dom.window.Event('input'));
  assert.equal(d.querySelectorAll('[data-open]:not([hidden])').length,1);
  q('[data-open]:not([hidden])').click();
  q('[data-live]').click();
  const frame=q('iframe.live');
  assert.ok(frame);
  q('[data-min]').click();
  assert.equal(q('.desk-window').hidden,true);
  q('.task-current').click();
  assert.equal(q('iframe.live'),frame);
  q('[data-max]').click();
  assert.ok(q('.desk-window.maximized'));
  q('[data-shut]').click();
  assert.equal(q('iframe.live'),null);
  q('.recycle').click();
  assert.equal(q('.bin-body').hidden,false);
  assert.equal(q('.win-body').hidden,true);
  assert.equal(d.querySelectorAll('[data-pick]').length,10);
 }finally{dom.window.close()}
});
test('only supported devices are shown for each project',()=>{
 const dom=setup(),d=dom.window.document;
 try{
  for(const [i,mode] of ['both','both','pc','pc','mobile','both','both','mobile','both','both'].entries()){
   d.querySelector('[data-pick="'+i+'"]').click();
   assert.equal(d.querySelector('.dv-rig').dataset.show,mode);
   assert.equal(d.querySelector('.mon').hidden,mode==='mobile');
   assert.equal(d.querySelector('.ph').hidden,mode==='pc');
   assert.equal(d.querySelectorAll('.dv-rig img').length,mode==='both'?2:1);
  }
 }finally{dom.window.close()}
});

test('the watch opens from the desktop without an extra navigation section or project',()=>{
 const dom=setup(),d=dom.window.document;
 try{
  assert.equal(d.querySelector('a[href="#graphics"],section.graphics,script[src*="graphics.js"]'),null);
  const shortcut=d.querySelector('.desk-space .watch-launch');
  const viewer=d.getElementById(shortcut.getAttribute('aria-controls'));
  assert.ok(viewer.matches('dialog:not([open])'));
  assert.equal(d.querySelectorAll('[data-pick]').length,10);
  assert.ok(require('node:fs').existsSync(path.join(root,shortcut.querySelector('img').getAttribute('src'))));
  assert.deepEqual([...viewer.querySelectorAll('[data-mode]')].map(b=>b.dataset.mode),['assembled','exploded','movement']);
  assert.ok(viewer.querySelector('form[method=dialog] .watch-close'));
 }finally{dom.window.close()}
});

test('the monitor contains the desktop, taskbar and window controls even in fullscreen',()=>{
 const dom=setup(),d=dom.window.document;
 try{
  const screen=d.querySelector('#show > .studio-monitor > .mon-body > .desktop-screen');
  assert.ok(screen);
  assert.equal(screen.querySelectorAll('[data-pick]').length,10);
  for(const sel of ['.desk-window','.watch-launch','.recycle','.taskbar','.desk-full'])assert.ok(screen.querySelector(sel),sel);
  screen.querySelector('.desk-full').click();
  assert.equal(d.querySelector('#show.desk-expanded > .studio-monitor > .mon-body > .desktop-screen'),screen);
  assert.ok(d.querySelector('#show > .studio-monitor > .mon-neck + .mon-base'));
  screen.querySelector('.desk-full').click();
  assert.equal(d.querySelector('#show.desk-expanded'),null);
 }finally{dom.window.close()}
});
test('touch screens open the start menu without raising the keyboard, search still focuses the box',()=>{
 for(const touch of [true,false]){
  const dom=setup(),w=dom.window,d=w.document;
  try{
   w.matchMedia=q=>({matches:touch&&q==='(hover:none)',addEventListener(){}});
   const q=s=>d.querySelector(s),input=q('.desk-menu input');
   q('[data-menu]').click();
   assert.equal(q('.desk-menu').hidden,false);
   assert.equal(d.activeElement===input,!touch);
   q('[data-menu]').click();
   q('.task-search').click();
   assert.equal(d.activeElement,input);
  }finally{dom.window.close()}
 }
});
test('the detail window keeps its close button while scrolling',()=>{
 const css=fs.readFileSync(path.join(root,'gallery.css'),'utf8');
 assert.match(css,/\n\.close\{position:sticky;[^}]*top:16px/);
});

test('the bot links to its public viewer without framing it, and the build studio opens inside the mockups',()=>{
 const dom=setup(),d=dom.window.document,q=s=>d.querySelector(s);
 try{
  // 관람실은 다른 화면 안에서 열리지 않게 막아 두었으므로 새 탭으로만 연다. 관리자용 조작실은 연결하지 않는다.
  q('[data-pick="8"]').click();
  assert.equal(q('.dv-act [data-live]'),null);
  assert.equal(q('.dv-act a').textContent,'관람실 열기');
  assert.equal(q('.dv-act a').href,'https://ppadaovo.github.io/ppadabot/');
  assert.match(q('.dv-kind em').textContent,/연습용 세계/);
  assert.doesNotMatch(fs.readFileSync(path.join(root,'app.js'),'utf8'),/control\.html/);
  q('[data-pick="9"]').click();
  assert.equal(q('.dv-act a').textContent,'건축실 열기');
  q('.dv-act [data-live]').click();
  assert.deepEqual([...d.querySelectorAll('iframe.live')].map(f=>[f.getAttribute('src'),f.dataset.w]),[['ppada-build/','1024'],['ppada-build/','390']]);
 }finally{dom.window.close()}
});
