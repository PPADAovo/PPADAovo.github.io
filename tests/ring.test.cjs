const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {JSDOM}=require('jsdom');
const root=path.resolve(__dirname,'..');
function setup(){
 const dom=new JSDOM(fs.readFileSync(path.join(root,'index.html'),'utf8'),{runScripts:'outside-only',pretendToBeVisual:true,url:'https://ppadaovo.github.io/'});
 const w=dom.window;
 // jsdom has no layout: stub what the ring needs. Reduced motion makes every transition instant.
 w.matchMedia=()=>({matches:true,addEventListener(){},removeEventListener(){}});
 class Observer{observe(){}unobserve(){}disconnect(){}}
 w.ResizeObserver=Observer;w.IntersectionObserver=Observer;
 w.eval(fs.readFileSync(path.join(root,'app.js'),'utf8')+'\n'+fs.readFileSync(path.join(root,'ring.js'),'utf8'));
 return dom;
}
const key=(dom,k)=>dom.window.document.querySelector('.scene').dispatchEvent(new dom.window.KeyboardEvent('keydown',{key:k,bubbles:true}));
test('the ring has exactly one named card per project, empty glass plates between them, and no on-screen controls',()=>{
 const dom=setup(),d=dom.window.document;
 try{
 const own=[...d.querySelectorAll('.rc[data-p]')];
 assert.equal(own.length,9,'no duplicated project cards');
 assert.deepEqual(own.map(c=>c.dataset.p),['0','1','2','3','4','5','6','7','8']);
 assert.match(own[1].querySelector('.rc-name').textContent,/CJU Laundry/);
 assert.match(own[1].querySelector('img').src,/images\/laundry.jpg$/);
 const blank=[...d.querySelectorAll('.rc.blank')];
 assert.ok(blank.length>=9,'glass plates fill the gaps');
 assert.ok(blank.every(c=>!c.querySelector('img')&&c.dataset.p===undefined));
 assert.equal(d.querySelector('.hero-cta'),null);
 assert.equal(d.querySelector('.stage button'),null,'no buttons until a project is open');
 assert.ok(d.querySelector('.stage .hero h1'),'intro copy moved into the stage');
 }finally{dom.window.close()}
});
test('arrow keys open projects in place, escape closes back to the ring',()=>{
 const dom=setup(),d=dom.window.document;
 try{
 key(dom,'ArrowRight');
 assert.ok(d.querySelector('.stage').classList.contains('sel'));
 assert.equal(d.querySelector('.sel-name').textContent,'디자인 캘린더');
 assert.equal(d.querySelectorAll('.panel').length,1);
 assert.equal(d.querySelector('.panel [data-detail]').dataset.detail,'calendar');
 assert.equal(d.querySelector('.panel').style.opacity,'1');
 key(dom,'ArrowRight');
 assert.equal(d.querySelector('.sel-name').textContent,'CJU Laundry');
 assert.equal(d.querySelectorAll('.panel').length,1,'the previous detail is gone once its card is back');
 key(dom,'ArrowLeft');key(dom,'ArrowLeft');
 assert.equal(d.querySelector('.sel-name').textContent,'쇼츠 거르기');
 key(dom,'Escape');
 assert.ok(!d.querySelector('.stage').classList.contains('sel'));
 assert.equal(d.querySelectorAll('.panel').length,0);
 }finally{dom.window.close()}
});
test('the close button and the existing detail dialog hook both work from an open project',()=>{
 const dom=setup(),d=dom.window.document;
 try{
 key(dom,'ArrowRight');
 const panel=d.querySelector('.panel');
 assert.match(panel.querySelector('.p-art img').src,/images\/calendar.jpg$/);
 assert.match(panel.querySelector('.p-cta a').href,/^https:\/\//);
 panel.querySelector('.p-x').click();
 assert.equal(d.querySelectorAll('.panel').length,0);
 assert.ok(!d.querySelector('.stage').classList.contains('sel'));
 }finally{dom.window.close()}
});
test('dragging around the ring turns it the way the pointer goes, on the near side and the far side alike',()=>{
 const dom=setup(),d=dom.window.document,w=dom.window;
 try{
 const scene=d.querySelector('.scene'),cards=[...d.querySelectorAll('.rc')];
 const pos=c=>{const m=c.style.transform.match(/matrix3d\(([^)]+)\)/)[1].split(',').map(Number);return{x:m[12],y:m[13],z:m[14]}};
 const ev=(type,x,y)=>scene.dispatchEvent(new w.MouseEvent(type,{clientX:x,clientY:y,bubbles:true}));
 const pick=f=>cards.reduce((a,b)=>f(pos(a))<f(pos(b))?a:b);
 // The ring centre is the scene origin in jsdom. Pointer on the left going up is clockwise on screen.
 const left=pick(p=>p.x),y0=pos(left).y;
 ev('pointerdown',-100,0);ev('pointermove',-100,-10);ev('pointermove',-98,-30);ev('pointerup',-98,-30);
 assert.ok(pos(left).y<y0,'left card followed the pointer up');
 // Far side (top of the ring on screen): pointer going right is still clockwise, and the far card goes right with it.
 const far=pick(p=>p.z),fx=pos(far).x;
 ev('pointerdown',0,-50);ev('pointermove',10,-50);ev('pointermove',30,-48);ev('pointerup',30,-48);
 assert.ok(pos(far).x>fx,'far card followed the pointer right');
 // Near side (bottom of the ring on screen): pointer going right is anticlockwise, and the near card goes right with it.
 const near=pick(p=>-p.z),nx=pos(near).x;
 ev('pointerdown',0,50);ev('pointermove',10,50);ev('pointermove',30,48);ev('pointerup',30,48);
 assert.ok(pos(near).x>nx,'near card followed the pointer right');
 }finally{dom.window.close()}
});
test('an open project only changes on a long, clearly sideways finger swipe, never on a mouse drag or a short or diagonal swipe',()=>{
 const dom=setup(),d=dom.window.document,w=dom.window;
 try{
 const scene=d.querySelector('.scene'),name=()=>d.querySelector('.sel-name').textContent;
 const ev=(type,x,y,pointerType)=>{const e=new w.MouseEvent(type,{clientX:x,clientY:y,bubbles:true});Object.defineProperty(e,'pointerType',{value:pointerType});scene.dispatchEvent(e)};
 const swipe=(pt,dx,dy)=>{ev('pointerdown',300,300,pt);ev('pointermove',300+dx/2,300+dy/2,pt);ev('pointermove',300+dx,300+dy,pt);ev('pointerup',300+dx,300+dy,pt)};
 key(dom,'ArrowRight');
 assert.equal(name(),'디자인 캘린더');
 swipe('mouse',-300,0);
 assert.equal(name(),'디자인 캘린더','mouse drag does not change the project');
 swipe('touch',-50,0);
 assert.equal(name(),'디자인 캘린더','a short swipe (the old 40px threshold) does not change it');
 swipe('touch',-200,150);
 assert.equal(name(),'디자인 캘린더','a diagonal swipe does not change it');
 swipe('touch',-200,10);
 assert.equal(name(),'CJU Laundry','a long sideways swipe goes to the next project');
 swipe('touch',200,-10);
 assert.equal(name(),'디자인 캘린더','and back');
 }finally{dom.window.close()}
});
