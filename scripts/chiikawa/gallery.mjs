import * as T from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {arrange,layout,WIDTH,HEIGHT,DEPTH,neighbour,framing,clamp,itemAt} from './layout.mjs';
import {cabinet,fill,fit,mountOriginals} from './museum.mjs';
import {unpack,dispose,inspect} from './inspection.mjs';

const canvas=document.querySelector('canvas'),state=canvas.dataset;
const scene=new T.Scene(),detail=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,.1,400);
const closeup=new T.OrthographicCamera(-2,2,2,-2,.02,40);
closeup.position.z=9;
const touches=new Map(),trail=[],targets=[];
const centre=new T.Vector3(),direction=new T.Vector3(),right=new T.Vector3(),up=new T.Vector3();
const orbit={yaw:0,pitch:0,zoom:1,x:0,y:0};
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
 const initial=!view||(!flight&&orbit.yaw===view.yaw&&orbit.pitch===view.pitch&&orbit.zoom===1);
 view=framing(a);
 if(initial){orbit.yaw=view.yaw;orbit.pitch=view.pitch;orbit.y=focus?.row?0:view.offset}
 camera.right=view.width/2;camera.left=-camera.right;
 camera.top=view.height/2;camera.bottom=-camera.top;
 closeup.right=1.64*Math.max(1,a);closeup.left=-closeup.right;
 closeup.top=1.64*Math.max(1,1/a);closeup.bottom=-closeup.top;closeup.updateProjectionMatrix();draw();
}

function prepare(c){
 if(!c.group)cabinet(scene,c);
 if(!c.built){fill(c,material,draw);c.built=true}
 c.group.visible=true;
}
function updateView(){
 const {yaw,pitch,zoom,x,y}=orbit;
 const sy=Math.sin(yaw),cy=Math.cos(yaw),sp=Math.sin(pitch),cp=Math.cos(pitch);
 direction.set(sy*cp,sp,cy*cp);
 right.set(cy,0,-sy);up.crossVectors(direction,right);
 camera.position.copy(centre).addScaledVector(direction,190).addScaledVector(right,x).addScaledVector(up,y);
 camera.rotation.set(-pitch,yaw,0,'YXZ');
 camera.zoom=zoom;camera.updateProjectionMatrix();
 // Every cabinet stays on its grid point. Project its bounds on the two
 // camera axes to omit off-screen geometry and avoid blocking the selection.
 const halfW=(Math.abs(cy)*WIDTH+Math.abs(sy)*DEPTH)/2;
 const halfH=(cp*HEIGHT+sp*(Math.abs(sy)*WIDTH+Math.abs(cy)*DEPTH))/2;
 targets.length=0;
 for(const c of cases){
  const dx=c.x-centre.x,dz=c.z-centre.z;
  const across=dx*cy-dz*sy,depth=dx*sy+dz*cy,rise=-depth*sp;
  const onScreen=Math.abs(across-x)<view.width/(2*zoom)+halfW+.65&&
   Math.abs(rise-y)<view.height/(2*zoom)+halfH+.4;
  const obstructs=depth>.5&&Math.abs(across)<2*halfW-.01&&Math.abs(rise)<2*halfH-.01;
  if(!onScreen||(!flight&&c!==focus&&obstructs)){
   if(c.group)c.group.visible=false;
   continue;
  }
  prepare(c);targets.push(c.proxy);
 }
}
function choose(c,remember=true){
 if(!c||object||request||flight)return;
 if(c===focus&&!orbit.x&&!orbit.y)return;
 if(remember&&c!==focus){trail.push(focus);if(trail.length>cases.length)trail.shift()}
 focus=c;
 flight={from:centre.clone(),x:orbit.x,y:orbit.y,time:performance.now()};
 if(reduced.matches){centre.copy(c);orbit.x=orbit.y=0;flight=null}
 canvas.style.cursor='';draw();
}
function animate(now){
 const t=clamp((now-flight.time)/550,0,1),u=t*t*(3-2*t);
 centre.lerpVectors(flight.from,focus,u);
 orbit.x=flight.x*(1-u);orbit.y=flight.y*(1-u);
 if(t===1)flight=null;
 draw();
}
function frame(now){
 if(flight)animate(now);
 if(dirty){
  if(object)renderer.render(detail,closeup);
  else{updateView();renderer.render(scene,camera)}
  state.mode=object?'detail':flight?'moving':'cabinet';
  state.active=String(focus.i);
  state.view=[orbit.yaw,orbit.pitch,orbit.zoom,orbit.x,orbit.y].map(v=>v.toFixed(4)).join(',');
  dirty=false;
 }
 requestAnimationFrame(frame);
}
function hit(e){
 ray.setFromCamera(new T.Vector2(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2),camera);
 const h=ray.intersectObjects(targets,false)[0];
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

function pan(x,y){
 orbit.x=clamp(x,-WIDTH*.58,WIDTH*.58);
 orbit.y=clamp(y,-HEIGHT*.58,HEIGHT*.58);
 draw();
}
function magnify(factor,x,y){
 if(object){zoom(closeup.zoom*factor);return}
 if(flight||request)return;
 const old=orbit.zoom;
 orbit.zoom=clamp(old*factor,.32,5);
 // Anchor magnification at the pointer. In overview, keep the chosen centre.
 const shift=1/Math.max(1,old)-1/Math.max(1,orbit.zoom);
 pan(orbit.x+(x/innerWidth-.5)*view.width*shift,orbit.y+(.5-y/innerHeight)*view.height*shift);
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
  if(!object&&(request||flight))return;
  const dx=e.clientX-last.x,dy=e.clientY-last.y,old=touches.size===2?pinch():0;
  last.x=e.clientX;last.y=e.clientY;
  if(old){
   const [a,b]=touches.values();
   magnify(pinch()/old,(a.x+b.x)/2,(a.y+b.y)/2);
   if(!object){
    const units=view.height/(innerHeight*orbit.zoom);
    pan(orbit.x-dx*units/2,orbit.y+dy*units/2);
   }
  }else if(!object){
   if(e.shiftKey||e.buttons===2){
    const units=view.height/(innerHeight*orbit.zoom);
    pan(orbit.x-dx*units,orbit.y+dy*units);
   }else{
    const speed=2.7/Math.min(innerWidth,innerHeight)/Math.max(1,Math.sqrt(orbit.zoom));
    orbit.yaw=clamp(orbit.yaw-dx*speed,-1.22,1.22);
    orbit.pitch=clamp(orbit.pitch+dy*speed,.035,1.16);
   }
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
  if(!pressed.moved&&Math.hypot(e.clientX-pressed.x,e.clientY-pressed.y)<5)tap(e);
 };
 canvas.onpointercancel=e=>touches.delete(e.pointerId);
 canvas.addEventListener('wheel',e=>{
  e.preventDefault();
  const d=clamp(e.deltaY*(e.deltaMode?16:1),-240,240);
  magnify(Math.exp(-d*.0018),e.clientX,e.clientY);
 },{passive:false});
 window.onkeydown=e=>{
  if(e.code==='Escape'){back();return}
  if(object)return;
  if(e.code==='Home'){
   e.preventDefault();Object.assign(orbit,{yaw:view.yaw,pitch:view.pitch,zoom:1,x:0,y:focus.row?0:view.offset});draw();return;
  }
  const delta={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,1],ArrowDown:[0,-1]}[e.code];
  if(delta){e.preventDefault();choose(neighbour(cases,focus,...delta))}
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
 centre.copy(focus);
 if(link){orbit.y=0;open(link)}
 controls();requestAnimationFrame(frame);
 const originalCases=cases.filter(c=>c.items.some(p=>p.original));
 for(const c of originalCases)if(!c.group){cabinet(scene,c);c.group.visible=false}
 await mountOriginals(originalCases,draw);state.ready='true';
}
main().catch(e=>{console.error(e);canvas.replaceWith('3D 전시관을 불러올 수 없습니다. WebGL을 확인하고 새로고침해 주세요.')});
