const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {JSDOM}=require('jsdom');
const root=path.resolve(__dirname,'..');
const read=name=>fs.readFileSync(path.join(root,name),'utf8');

test('the dark header and intro are in their final position before scripts load',()=>{
 const dom=new JSDOM(read('index.html'));
 try{
  const d=dom.window.document;
  const css=d.createElement('style');
  css.textContent=read('ring.css');
  d.head.append(css);
  assert.equal(dom.window.getComputedStyle(d.querySelector('header')).backgroundColor,'rgb(8, 10, 16)');
  assert.ok(d.querySelector('.stage .stage-copy .hero h1'));
  assert.equal(d.querySelector('.featured'),null);
  assert.ok(d.querySelector('.stage .scene canvas'));
 }finally{dom.window.close()}
});

test('slow screenshots keep the ring hidden until decoded, failed ones leave a usable ring',async()=>{
 const dom=new JSDOM(read('index.html'),{runScripts:'outside-only',pretendToBeVisual:true,url:'https://ppadaovo.github.io/'});
 const w=dom.window,d=w.document;
 try{
  w.matchMedia=()=>({matches:true});
  w.ResizeObserver=w.IntersectionObserver=class{observe(){}};
  w.HTMLCanvasElement.prototype.getContext=()=>null;
  const pending=[];
  w.Image=class{
   decode(){return new Promise((resolve,reject)=>pending.push({resolve,reject,src:this.src}))}
  };
  w.eval(read('app.js')+'\n'+read('ring.js'));
  const scene=d.querySelector('.scene');
  assert.equal(scene.hasAttribute('inert'),true,'no invisible targets while loading');
  assert.equal(pending.length,9);
  for(const {src} of pending){
   const file=new URL(src,w.location.href).pathname;
   assert.ok(fs.statSync(path.join(root,file)).size<80000,'a small preview is available');
  }
  pending[0].reject(new Error('missing screenshot'));
  for(const image of pending.slice(1,-1))image.resolve();
  await new Promise(resolve=>setImmediate(resolve));
  assert.equal(scene.hasAttribute('inert'),true);
  pending.at(-1).resolve();
  await new Promise(resolve=>setImmediate(resolve));
  assert.equal(scene.hasAttribute('inert'),false);
  assert.equal(scene.ringState().length,10);
  const next=()=>scene.dispatchEvent(new w.KeyboardEvent('keydown',{key:'ArrowRight',bubbles:true}));
  next();
  next();
  const art=d.querySelector('.panel .p-art');
  assert.match(art.style.backgroundImage,/ring\/laundry\.webp/);
  art.querySelector('img').dispatchEvent(new w.Event('error'));
  assert.ok(art.isConnected,'the preview stays when the original fails');
 }finally{w.close()}
});
