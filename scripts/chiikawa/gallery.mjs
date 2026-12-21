import * as T from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {arrange,layout,offsets,neighbour,position,framing,clamp,itemAt} from './layout.mjs';
import {cabinet,fill,fit,mountOriginals} from './museum.mjs';
import {unpack,dispose,inspect} from './inspection.mjs';

const canvas=document.querySelector('canvas'),state=canvas.dataset;
const scene=new T.Scene(),detail=new T.Scene(),camera=new T.PerspectiveCamera(32,1,.1,160);
const closeup=new T.OrthographicCamera(-2,2,2,-2,.02,40);
closeup.position.z=9;
const touches=new Map(),trail=[];
let renderer,cases,material,focus,flight,request,object,pressed,view,dirty=true;
const draw=()=>{dirty=true};
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const ray=new T.Raycaster(),surface=new T.Plane(new T.Vector3(0,0,1),-.05);
function lights(){
 const env=new RoomEnvironment(),generator=new T.PMREMGenerator(renderer);
 scene.environment=detail.environment=generator.fromScene(env,.035).texture;
 env.dispose();generator.dispose();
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
 camera.aspect=a;camera.position.set(0,.015*view.dist,view.dist);
 camera.lookAt(0,0,0);camera.updateProjectionMatrix();
 if(focus){flight=null;place()}
 closeup.right=1.64*Math.max(1,a);closeup.left=-closeup.right;
 closeup.top=1.64*Math.max(1,1/a);closeup.bottom=-closeup.top;closeup.updateProjectionMatrix();draw();
}

function visible(center){
 return new Map(offsets.map(delta=>[neighbour(cases,center,delta),delta]));
}
function prepare(c){
 if(!c.group)cabinet(scene,c);
 if(!c.built){fill(c,material,draw);c.built=true}
 c.group.visible=true;
}
function place(){
 for(const c of cases)if(c.group)c.group.visible=false;
 for(const [c,delta] of visible(focus)){
  prepare(c);
  c.group.position.copy(position(delta,view));
  // Keep the shadow visible under the raised rear row on narrow screens.
  c.shadow.rotation.x=-Math.PI/2+(c.group.position.y>1?.32:0);
 }
 draw();
}
function outside(point,delta){
 // Enter and leave past the screen edges, away from the selected glass.
 const scale=1-point.z/view.dist;
 return new T.Vector3(Math.sign(delta)*(view.width*.5*scale+2),point.y,point.z);
}
function choose(c,remember=true){
 if(!c||c===focus||object||request||flight)return;
 if(remember){trail.push(focus);if(trail.length>cases.length)trail.shift()}
 const before=visible(focus),after=visible(c);
 const changing=new Set([...before.values()].filter(n=>!after.has(neighbour(cases,focus,n))&&!before.has(neighbour(cases,c,n))));
 focus=c;
 if(reduced.matches){place();return}
 const paths=[];
 for(const item of new Set([...before.keys(),...after.keys()])){
  prepare(item);
  const a=before.get(item),b=after.get(item);
  const start=a==null?outside(position(b,view),b):new T.Vector3().copy(position(a,view));
  const end=b==null?outside(start,a):new T.Vector3().copy(position(b,view));
  paths.push({item,start,end,enter:changing.has(b),leave:changing.has(a)});
 }
 flight={paths,time:performance.now()};canvas.style.cursor='';draw();
}
function animate(now){
 const t=clamp((now-flight.time)/540,0,1),u=t*t*(3-2*t);
 for(const {item,start,end,enter,leave} of flight.paths){
  const k=enter?Math.max(0,u*2-1):leave?Math.min(1,u*2):u;
  item.group.position.lerpVectors(start,end,k);
  item.shadow.rotation.x=-Math.PI/2+.32*clamp(item.group.position.y-1,0,1);
 }
 if(t===1){flight=null;place()}
 draw();
}
function frame(now){
 if(flight)animate(now);
 if(dirty){
  if(object)renderer.render(detail,closeup);
  else renderer.render(scene,camera);
  state.mode=object?'detail':flight?'moving':'cabinet';
  state.active=String(focus.i);
  dirty=false;
 }
 requestAnimationFrame(frame);
}
function hit(e){
 ray.setFromCamera(new T.Vector2(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2),camera);
 const h=ray.intersectObjects([...visible(focus).keys()].map(c=>c.proxy),false)[0];
 if(!h)return {};
 const c=h.object.userData.case;
 if(c!==focus)return {c};
 const local=ray.ray.clone().applyMatrix4(c.group.matrixWorld.clone().invert());
 const p=local.intersectPlane(surface,new T.Vector3());
 return {c,item:p&&itemAt(c,p.x,p.y)};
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
function controls(){
 canvas.oncontextmenu=e=>e.preventDefault();
 canvas.onpointerdown=e=>{
  canvas.setPointerCapture(e.pointerId);
  const point={x:e.clientX,y:e.clientY};touches.set(e.pointerId,point);
  pressed={...point,moved:touches.size>1};
 };
 canvas.onpointermove=e=>{
  const last=touches.get(e.pointerId);
  if(!last){
   if(!object&&!request&&!flight){const h=hit(e);canvas.style.cursor=(h.c&&h.c!==focus)||h.item?'pointer':''}
   return;
  }
  if(!pressed.moved&&Math.hypot(e.clientX-pressed.x,e.clientY-pressed.y)<5)return;
  pressed.moved=true;
  if(!object)return;
  const dx=e.clientX-last.x,dy=e.clientY-last.y,old=touches.size===2?pinch():0;
  last.x=e.clientX;last.y=e.clientY;
  if(old){
   zoom(closeup.zoom*pinch()/old);
  }else{
   if(e.shiftKey||e.buttons===2){
    const s=closeup.top*2/(innerHeight*closeup.zoom);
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
  if(!pressed.moved)tap(e);
 };
 canvas.onpointercancel=e=>touches.delete(e.pointerId);
 canvas.addEventListener('wheel',e=>{
  if(!object)return;
  e.preventDefault();
  zoom(closeup.zoom*Math.exp(-clamp(e.deltaY*(e.deltaMode?16:1),-240,240)*.0017));
 },{passive:false});
 window.onkeydown=e=>{
  if(e.code==='Escape'){back();return}
  const delta={ArrowLeft:-1,ArrowRight:1,ArrowUp:13,ArrowDown:-13}[e.code];
  if(!object&&delta){e.preventDefault();choose(neighbour(cases,focus,delta))}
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
 state.items=items.length;state.cabinets=cases.length;
 const link=products.find(p=>p.n===Number(location.hash.slice(1)));
 if(location.search||location.hash)window.history.replaceState(null,'',location.pathname);
 focus=link?cases.find(c=>c.items.includes(link)):cases[0];
 place();
 if(link)open(link);
 controls();requestAnimationFrame(frame);
 const originalCases=cases.filter(c=>c.items.some(p=>p.original));
 for(const c of originalCases)if(!c.group){cabinet(scene,c);c.group.visible=false}
 await mountOriginals(originalCases,draw);state.ready='true';
}
main().catch(e=>{console.error(e);canvas.replaceWith('3D 전시관을 불러올 수 없습니다. WebGL을 확인하고 새로고침해 주세요.')});
