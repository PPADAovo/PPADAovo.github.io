import * as T from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {arrange,layout,adjacent,clamp,itemAt,HEIGHT,CAP,BASE,verticalMove,removedIds,itemId} from './layout.mjs';
import {pair} from './twins.mjs';
import {createSelection} from './selection.mjs';
import {CabinetCamera,framing,inView} from './cameras.mjs';
import {cabinet,fill,fit,mountOriginals} from './museum.mjs';
import {unpack,dispose,inspect} from './inspection.mjs';
import {comb} from './fur.mjs';
import {refine,sync,combCabinet} from './display.mjs';

const canvas=document.querySelector('canvas'),state=canvas.dataset;
const scene=new T.Scene(),detail=new T.Scene();
const closeup=new T.PerspectiveCamera(25,1,.02,40);
closeup.position.z=9;
const touches=new Map(),trail=[],targets=[];
let sun,renderer,cases,material,focus,flight,request,object,pressed,view,dirty=true;
const draw=()=>{dirty=true};
// 연달아 그릴 때 느리면 털 겹 수를 줄여 움직임을 우선합니다.
let quality=1,slow=0,fast=0,painted=0;
function pace(now){
 const gap=now-painted;painted=now;
 // 모형을 불러오는 동안의 멈칫거림은 세지 않고, 손으로 돌리는 중에만 잽니다.
 if(gap>400||!touches.size||(!object&&state.refined!=='true')){slow=fast=0;return}
 if(gap>42){slow++;fast=0}else{slow=Math.max(0,slow-.5);if(gap<21)fast++}
 if(slow>7&&quality>.35){quality*=.72;slow=fast=0}
 else if(fast>90&&quality<1){quality=Math.min(1,quality/.72);fast=0}
 state.quality=quality.toFixed(2);
}
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const ray=new T.Raycaster(),surface=new T.Plane(new T.Vector3(0,0,1),-.05);
const hint=document.querySelector('#hint');
const selection=createSelection(applyRemoved,draw);
let longPress,inspected;
function hideHint(){delete hint.dataset.dir}
function showHint(e,direction){
 const angle={up:0,down:180,left:-90,right:90}[direction];
 const x=clamp(e.clientX+(e.clientX>innerWidth-65?-51:14),0,innerWidth-38);
 const y=clamp(e.clientY-19,0,innerHeight-38);
 hint.style.transform='translate('+x+'px,'+y+'px) rotate('+angle+'deg)';
 hint.dataset.dir=direction;
}
function applyRemoved(ids){
 let count=0;
 for(const c of cases){
  let changed=false;
  for(const p of c.items){
   const removed=ids.has(itemId(p));
   if(!!p.removed!==removed)changed=true;
   p.removed=removed;
   if(!removed)count++;
  }
  if(c.built&&changed){fill(c,material,draw,sync);if(c===focus)polish(c)}
 }
 state.items=count;draw();
}
function lights(){
 const env=new RoomEnvironment(),generator=new T.PMREMGenerator(renderer);
 scene.environment=detail.environment=generator.fromScene(env,.035).texture;
 env.dispose();generator.dispose();
 scene.fog=new T.Fog(0xe9edf0,11.6,49);
 scene.environmentIntensity=.32;detail.environmentIntensity=.405;

 // 흰 털의 윤곽이 보이도록 한 톤 낮춘 촬영 배경
 detail.background=backdrop('#e2e7ea','#d3dade','#b4bec5');
 scene.background=backdrop('#f6f8f9','#e9edf0','#cfd6db');
 for(const s of [scene,detail]){
  const key=new T.DirectionalLight(0xfff6eb,s===scene?1.28:1.3);key.position.set(-3,5,6);
  if(s===scene){
   // 상품 그림자가 뒷판과 바닥에 부드럽게 떨어집니다.
   sun=key;sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.radius=6;sun.shadow.intensity=.5;sun.shadow.bias=-.0012;sun.shadow.normalBias=.012;
   Object.assign(sun.shadow.camera,{left:-3,right:3,top:3.2,bottom:-3.2,near:1,far:14});
   scene.add(sun.target);
  }else{
   // 머리와 팔이 몸에 드리우는 그림자
   key.castShadow=true;key.shadow.mapSize.set(2048,2048);key.shadow.radius=6;key.shadow.bias=-.0008;key.shadow.normalBias=.035;key.shadow.intensity=.55;
   Object.assign(key.shadow.camera,{left:-1.9,right:1.9,top:1.9,bottom:-1.9,near:3,far:13});
  }
  const side=new T.DirectionalLight(0xdfeaff,.76);side.position.set(4,2,-3);
  s.add(key,side,new T.HemisphereLight(0xfffaf5,0xdfe5ea,s===scene?1.0:.72));
 }
}

function backdrop(...tones){
 const c=document.createElement('canvas');c.width=c.height=512;
 const x=c.getContext('2d');x.save();x.translate(256,179);x.scale(1.2*512/410,1);
 const g=x.createRadialGradient(0,0,0,0,0,410);
 tones.forEach((c,i)=>g.addColorStop(i*.5+(i===1?.05:0),c));
 x.fillStyle=g;x.fillRect(-512,-512,1024,1024);x.restore();
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t;
}
// 보고 있는 진열장부터 고품질 모형으로 바꿉니다.
function polish(c){
 refine(c,()=>focus===c,()=>touches.size>0||!!flight,()=>{renderer.shadowMap.needsUpdate=true;draw()});
}

function resize(){
 hideHint();
 const w=innerWidth||1,h=innerHeight||1,a=w/h;
 renderer.setPixelRatio(Math.min(devicePixelRatio,2,2400/Math.max(w,h)));
 renderer.setSize(w,h,false);
 view=framing(a);
 for(const c of cases||[])c.camera.compose(view);
 closeup.aspect=a;closeup.halfHeight=1.64*Math.max(1,1/a);
 closeup.fov=T.MathUtils.radToDeg(2*Math.atan(closeup.halfHeight/closeup.position.z));
 closeup.updateProjectionMatrix();draw();
}

function prepare(c){
 if(!c.group){cabinet(scene,c);c.group.visible=false}
 if(!c.built){fill(c,material,draw,sync);c.built=true}
}
// Camera ownership determines the pivot, not which cabinets are visible.
function renderGallery(){
 const camera=focus.camera.compose(view);
 const visible=inView(cases,camera);
 for(const proxy of targets)proxy.userData.case.group.visible=false;
 targets.length=0;
 for(const c of visible){
  prepare(c);c.group.visible=true;targets.push(c.proxy);
 }
 const pixels=innerHeight*renderer.getPixelRatio()*focus.camera.orbit.zoom/view.height;
 for(const c of visible)combCabinet(c,c===focus?pixels:pixels*.55,quality);
 renderer.render(scene,camera);seal();selection.paint();
 state.visible=visible.map(c=>c.i).join(',');
}
// 털끝의 반투명 값이 페이지 배경과 다시 섞이지 않게 화면을 불투명하게 마감합니다.
function seal(){
 const gl=renderer.getContext();
 gl.colorMask(false,false,false,true);gl.clearColor(0,0,0,1);gl.clear(gl.COLOR_BUFFER_BIT);
 gl.colorMask(true,true,true,true);renderer.resetState();
}
function activate(c){
 focus=c;canvas.style.cursor='';
 sun.target.position.set(c.x,c.y,c.z);sun.position.set(c.x-3,c.y+5,c.z+6);renderer.shadowMap.needsUpdate=true;
 polish(c);draw();
}
function choose(c,remember=true){
 if(!c||c===focus||object||request||flight||selection.active)return;
 hideHint();
 prepare(c);
 if(remember){
  trail.push(focus);
  if(trail.length>cases.length)trail.shift();
 }
 if(reduced.matches){activate(c);return}
 flight={next:c,time:performance.now()};draw();
 canvas.style.cursor='';
}
function animate(now){
 const t=clamp((now-flight.time)/320,0,1);
 if(t>=.5&&focus!==flight.next)activate(flight.next);
 canvas.style.opacity=1-Math.sin(t*Math.PI)**4;
 if(t===1){canvas.style.opacity='';flight=null;draw()}
}
function frame(now){
 if(flight)animate(now);
 if(dirty){
  pace(now);
  if(object){
   renderer.shadowMap.needsUpdate=true;
   const model=object.userData.model;
   comb(model,innerHeight*renderer.getPixelRatio()/(2*closeup.halfHeight)*closeup.zoom*model.getWorldScale(closeup.userData.size??=new T.Vector3()).x,52*quality,quality);
   renderer.render(detail,closeup);seal();
  }
  else renderGallery();
  const {yaw,pitch,zoom,x,y}=focus.camera.orbit;
  state.mode=object?'detail':flight?'moving':'cabinet';
  state.active=String(focus.i);
  state.camera=focus.camera.name;state.refined=String(!!focus.group?.userData.refined);
  state.view=[yaw,pitch,zoom,x,y].map(v=>v.toFixed(4)).join(',');
  dirty=false;
 }
 requestAnimationFrame(frame);
}
function hit(e){
 const x=e.clientX/innerWidth*2-1,y=1-e.clientY/innerHeight*2;
 ray.setFromCamera(new T.Vector2(x,y),focus.camera);
 // Intersect near to far, so a partly occluded rear cabinet cannot steal a click.
 const first=ray.intersectObjects(targets,false)[0];
 if(first){
  const c=first.object.userData.case;
  if(c!==focus){
   if(selection.active)return {};
   const camera=focus.camera;
   const left=c.camera.anchor.clone().project(camera).x<camera.anchor.clone().project(camera).x;
   const direction=c.col===focus.col?(c.row>focus.row?'up':'down'):(left?'left':'right');
   return {c,direction};
  }
  const height=first.point.y-focus.y;
  if(height>=HEIGHT/2-CAP||first.face.normal.y>.99)return verticalMove(cases,focus,'up');
  if(height<=-HEIGHT/2+BASE)return verticalMove(cases,focus,'down');
 }
 const local=ray.ray.clone().applyMatrix4(focus.group.matrixWorld.clone().invert());
 const p=local.intersectPlane(surface,new T.Vector3());
 if(first)return {item:p&&itemAt(focus,p.x,p.y)};
 // Use the projected top edge even when the camera has been tilted.
 const above=p?p.y>=HEIGHT/2-CAP:ray.ray.direction.y>=0;
 return verticalMove(cases,focus,above?'up':'down');
}
function selectAt(e){
 if(flight)return;
 hideHint();canvas.style.cursor='';
 if(selection.active){selection.close();return}
 const item=object||request?inspected:hit(e).item;
 if(object||request)back();
 selection.start(focus,item);
}
function tap(e){
 if(object||request){back();return}
 if(flight)return;
 const {c,item}=hit(e);
 if(selection.active){selection.toggle(item);return}
 if(item)open(item);
 else if(c)choose(c);
}
async function open(item){
 hideHint();inspected=item;
 const token=request={};
 canvas.style.cursor='progress';
 try{
  const model=await inspect(item,()=>request===token,draw);
  if(request!==token){if(model)dispose(model);return}
  object=new T.Group();object.add(fit(model,2.6));object.userData.model=model;detail.add(object);
  model.traverse(o=>{if(o.isMesh&&!o.userData.shell&&!o.material.transparent)o.castShadow=true});
  closeup.position.set(0,0,9);zoom(1);
  state.item=String(item.n??item.id??item.img);
 }catch(e){console.error(e);request=null}
 finally{if(request===token||!request)canvas.style.cursor='';draw()}
}
function back(){
 if(flight)return;
 if(request||object){
  request=null;canvas.style.cursor='';
  if(object){detail.remove(object);dispose(object);object=null;delete state.item}
  draw();return;
 }
 choose(trail.pop(),false);
}
function zoom(k){
 closeup.zoom=clamp(k,.65,8);closeup.updateProjectionMatrix();draw();
}
function pinch(){
 const [a,b]=touches.values();return Math.hypot(a.x-b.x,a.y-b.y)||1;
}

function magnify(factor,x,y){
 if(object){zoom(closeup.zoom*factor);return}
 if(flight||request)return;
 focus.camera.magnify(factor,2*x/innerWidth-1,1-2*y/innerHeight);draw();
}
function controls(){
 canvas.oncontextmenu=e=>e.preventDefault();
 canvas.onpointerdown=e=>{
  hideHint();clearTimeout(longPress);
  if(flight||e.button===1)return;
  canvas.setPointerCapture(e.pointerId);
  const point={x:e.clientX,y:e.clientY};touches.set(e.pointerId,point);
  pressed={...point,moved:touches.size>1};
  if(e.pointerType==='touch'&&!pressed.moved&&!selection.active){
   longPress=setTimeout(()=>{pressed.moved=true;selectAt(e)},550);
  }
 };
 canvas.onpointermove=e=>{
  const last=touches.get(e.pointerId);
  if(!last){
   if(!object&&!request&&!flight){
    const h=hit(e);
    const move=h.c&&!selection.active;
    canvas.style.cursor=h.item||move?'pointer':'';
    if(move&&e.pointerType==='mouse')showHint(e,h.direction);else hideHint();
   }
   return;
  }
  if(!pressed.moved&&Math.hypot(e.clientX-pressed.x,e.clientY-pressed.y)<5)return;
  clearTimeout(longPress);pressed.moved=true;
  if(!object&&(request||flight))return;
  const {orbit}=focus.camera;
  const dx=e.clientX-last.x,dy=e.clientY-last.y,old=touches.size===2?pinch():0;
  last.x=e.clientX;last.y=e.clientY;
  if(old){
   const [a,b]=touches.values();
   magnify(pinch()/old,(a.x+b.x)/2,(a.y+b.y)/2);
   if(!object){
    const units=view.height/(innerHeight*orbit.zoom);
    focus.camera.pan(orbit.x-dx*units/2,orbit.y+dy*units/2);
   }
  }else if(!object){
   if(e.shiftKey||e.buttons===2){
    const units=view.height/(innerHeight*orbit.zoom);
    focus.camera.pan(orbit.x-dx*units,orbit.y+dy*units);
   }else{
    const speed=2.7/Math.min(innerWidth,innerHeight)/Math.max(1,Math.sqrt(orbit.zoom));
    orbit.yaw=clamp(orbit.yaw-dx*speed,-1.22,1.22);
    orbit.pitch=clamp(orbit.pitch+dy*speed,.035,1.16);
   }
  }else{
   if(e.shiftKey||e.buttons===2){
    const s=closeup.halfHeight*2/(innerHeight*closeup.zoom);
    closeup.position.x=clamp(closeup.position.x-dx*s,-1.4,1.4);
    closeup.position.y=clamp(closeup.position.y+dy*s,-1.4,1.4);
   }else{
    object.rotation.y+=dx*.011;object.rotation.x=clamp(object.rotation.x+dy*.011,-Math.PI/2,Math.PI/2);
   }
  }
  draw();
 };
 canvas.onpointerup=e=>{
  clearTimeout(longPress);
  if(!touches.delete(e.pointerId)||touches.size||pressed.moved)return;
  if(Math.hypot(e.clientX-pressed.x,e.clientY-pressed.y)>=5)return;
  if(e.button===2)selectAt(e);
  else if(e.button===0)tap(e);
 };
 canvas.onpointerleave=hideHint;
 canvas.onpointercancel=e=>{clearTimeout(longPress);touches.delete(e.pointerId)};
 canvas.addEventListener('wheel',e=>{
  e.preventDefault();hideHint();
  const d=clamp(e.deltaY*(e.deltaMode?16:1),-240,240);
  magnify(Math.exp(-d*.0018),e.clientX,e.clientY);
 },{passive:false});
 window.onkeydown=e=>{
  hideHint();
  if(selection.active){selection.key(e);return}
  if(e.code==='Escape'){back();return}
  if(object||request||flight)return;
  if(e.code==='Home'){e.preventDefault();focus.camera.reset();draw();return}
  const direction={ArrowLeft:'left',ArrowRight:'right',ArrowUp:'up',ArrowDown:'down'}[e.code];
  if(direction){e.preventDefault();choose(adjacent(cases,focus,direction))}
 };
 window.onblur=()=>{hideHint();clearTimeout(longPress);touches.clear()};
 window.onresize=resize;
}
async function main(){
 renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'high-performance'});
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap;renderer.shadowMap.autoUpdate=false;
 renderer.toneMapping=T.NeutralToneMapping;renderer.toneMappingExposure=1.1;
 resize();
 const map=new T.TextureLoader().load('chiikawa/cabinet.jpg?v=clean',draw);
 map.colorSpace=T.SRGBColorSpace;map.anisotropy=8;
 material=new T.MeshStandardMaterial({map,vertexColors:true,roughness:.72});
 const data=Promise.all([fetch('active.json?v=37items').then(r=>r.json()),unpack('shelves.bin')]);
 lights();
 const [catalog,products]=await data;
 let hidden=new Set();
 try{hidden=removedIds(localStorage)}catch{}
 for(const p of products){
  if([109,209].includes(p.n)){p.mm=[70,75,65];p.depthRatio=65/70}
  if(p.n===842){p.mm=[90,90,55];p.depthRatio=55/90}
 }
 const items=arrange(catalog,pair(products));
 cases=layout(items);
 for(const c of cases)c.camera=new CabinetCamera(c).compose(view);
 state.cameras=cases.length;
 state.cabinets=cases.length;applyRemoved(hidden);
 const link=items.find(p=>!p.original&&!p.removed&&p.n===Number(location.hash.slice(1)));
 if(location.search||location.hash)window.history.replaceState(null,'',location.pathname);
 const initial=link?cases.find(c=>c.items.includes(link)):cases[0];
 prepare(initial);activate(initial);
 if(link)open(link);
 controls();requestAnimationFrame(frame);
 const originalCases=cases.filter(c=>c.items.some(p=>p.original));
 for(const c of originalCases)if(!c.group){cabinet(scene,c);c.group.visible=false}
 await mountOriginals(originalCases,draw);state.ready='true';
}
main().catch(e=>{console.error(e);canvas.replaceWith('3D 전시관을 불러올 수 없습니다. WebGL을 확인하고 새로고침해 주세요.')});
