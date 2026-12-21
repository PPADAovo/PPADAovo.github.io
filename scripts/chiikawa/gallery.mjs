import * as T from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {arrange,layout,adjacent,clamp,itemAt} from './layout.mjs';
import {CabinetCamera,framing,inView} from './cameras.mjs';
import {cabinet,fill,fit,mountOriginals} from './museum.mjs';
import {unpack,dispose,inspect} from './inspection.mjs';

const canvas=document.querySelector('canvas'),state=canvas.dataset;
const scene=new T.Scene(),detail=new T.Scene();
const closeup=new T.PerspectiveCamera(25,1,.02,40);
closeup.position.z=9;
const touches=new Map(),trail=[],targets=[];
let renderer,cases,material,focus,flight,request,object,pressed,view,dirty=true;
const draw=()=>{dirty=true};
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const ray=new T.Raycaster(),surface=new T.Plane(new T.Vector3(0,0,1),-.05);
function lights(){
 const env=new RoomEnvironment(),generator=new T.PMREMGenerator(renderer);
 scene.environment=detail.environment=generator.fromScene(env,.035).texture;
 env.dispose();generator.dispose();
 scene.fog=new T.Fog(0xe9edf0,11.6,49);
 scene.environmentIntensity=.32;detail.environmentIntensity=.405;

 detail.background=new T.Color(0xe9edf0);
 for(const s of [scene,detail]){
  const sun=new T.DirectionalLight(0xfff6eb,s===scene?.92:1.14);sun.position.set(-3,5,6);
  const side=new T.DirectionalLight(0xdfeaff,.76);side.position.set(4,2,-3);
  s.add(sun,side,new T.HemisphereLight(0xfffaf5,0xe8edf1,s===scene?1.22:.79));
 }
}

function resize(){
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
 if(!c.built){fill(c,material,draw);c.built=true}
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
 renderer.render(scene,camera);
 state.visible=visible.map(c=>c.i).join(',');
}
function activate(c){
 focus=c;canvas.style.cursor='';draw();
}
function choose(c,remember=true){
 if(!c||c===focus||object||request||flight)return;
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
  if(object)renderer.render(detail,closeup);
  else renderGallery();
  const {yaw,pitch,zoom,x,y}=focus.camera.orbit;
  state.mode=object?'detail':flight?'moving':'cabinet';
  state.active=String(focus.i);
  state.camera=focus.camera.name;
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
  if(c!==focus)return {c};
  const local=ray.ray.clone().applyMatrix4(focus.group.matrixWorld.clone().invert());
  const p=local.intersectPlane(surface,new T.Vector3());
  return {item:p&&itemAt(focus,p.x,p.y)};
 }
 // Blank margins switch cameras without covering the glass with controls.
 const direction=Math.abs(x)>=Math.abs(y)?(x<0?'left':'right'):(y>0?'up':'down');
 return {direction,c:adjacent(cases,focus,direction)};
}
function tap(e){
 if(object||request){back();return}
 if(flight)return;
 const {c,item}=hit(e);
 if(item)open(item);
 else if(c)choose(c);
}
async function open(item){
 const token=request={};
 canvas.style.cursor='progress';
 try{
  const model=await inspect(item,()=>request===token,draw);
  if(request!==token){if(model)dispose(model);return}
  object=new T.Group();object.add(fit(model,2.6));detail.add(object);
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
  if(flight||e.button===1)return;
  canvas.setPointerCapture(e.pointerId);
  const point={x:e.clientX,y:e.clientY};touches.set(e.pointerId,point);
  pressed={...point,moved:touches.size>1};
 };
 canvas.onpointermove=e=>{
  const last=touches.get(e.pointerId);
  if(!last){
   if(!object&&!request&&!flight){
    const h=hit(e);
    const cursors={left:'w-resize',right:'e-resize',up:'n-resize',down:'s-resize'};
    canvas.style.cursor=h.direction&&h.c?cursors[h.direction]:h.item||h.c?'pointer':'';
   }
   return;
  }
  if(!pressed.moved&&Math.hypot(e.clientX-pressed.x,e.clientY-pressed.y)<5)return;
  pressed.moved=true;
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
  if(!touches.delete(e.pointerId)||touches.size)return;
  if(e.button===0&&!pressed.moved&&Math.hypot(e.clientX-pressed.x,e.clientY-pressed.y)<5)tap(e);
 };
 canvas.onpointercancel=e=>touches.delete(e.pointerId);
 canvas.addEventListener('wheel',e=>{
  e.preventDefault();
  const d=clamp(e.deltaY*(e.deltaMode?16:1),-240,240);
  magnify(Math.exp(-d*.0018),e.clientX,e.clientY);
 },{passive:false});
 window.onkeydown=e=>{
  if(e.code==='Escape'){back();return}
  if(object||request||flight)return;
  if(e.code==='Home'){e.preventDefault();focus.camera.reset();draw();return}
  const direction={ArrowLeft:'left',ArrowRight:'right',ArrowUp:'up',ArrowDown:'down'}[e.code];
  if(direction){e.preventDefault();choose(adjacent(cases,focus,direction))}
 };
 window.onblur=()=>touches.clear();
 window.onresize=resize;
}
async function main(){
 renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'high-performance'});
 resize();
 const map=new T.TextureLoader().load('chiikawa/cabinet.jpg?v=8a1b2bf4c1',draw);
 map.colorSpace=T.SRGBColorSpace;map.anisotropy=8;
 material=new T.MeshStandardMaterial({map,vertexColors:true,roughness:.72});
 const data=Promise.all([fetch('active.json?v=39fine').then(r=>r.json()),unpack('shelves.bin')]);
 lights();
 const [catalog,products]=await data;
 let hidden=[];
 try{hidden=JSON.parse(localStorage.getItem('wish-showcase:removed:v1')||'[]')}catch{}
 for(const p of products){
  if([109,209].includes(p.n)){p.mm=[70,75,65];p.depthRatio=65/70}
  if(p.n===842){p.mm=[90,90,55];p.depthRatio=55/90}
 }
 const items=arrange(catalog,products,Array.isArray(hidden)?hidden:[]);
 cases=layout(items);
 for(const c of cases)c.camera=new CabinetCamera(c).compose(view);
 state.cameras=cases.length;
 state.items=items.length;state.cabinets=cases.length;
 const link=products.find(p=>p.n===Number(location.hash.slice(1)));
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
