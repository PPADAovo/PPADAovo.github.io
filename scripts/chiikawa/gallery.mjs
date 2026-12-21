import * as T from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {arrange,layout,entrance,eye,stopAt,clamp,distance,route,walkway,clear,CELL,BASE} from './layout.mjs';
import {room,cabinet,fill,fit,mountOriginals} from './museum.mjs';
import {unpack,dispose,inspect} from './inspection.mjs';

const canvas=document.querySelector('canvas'),state=canvas.dataset;
const scene=new T.Scene(),detail=new T.Scene(),camera=new T.PerspectiveCamera(55,1,.045,52);
const closeup=new T.OrthographicCamera(-2,2,2,-2,.02,40);
closeup.position.z=9;
const startPoint={...entrance,z:innerHeight>innerWidth?6.65:entrance.z};
const visitor={...startPoint},keys=new Set(),touches=new Map(),history=[];
let renderer,hall,material,focus,flight,request,object,pressed,dirty=true;
const draw=()=>{dirty=true};
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const ray=new T.Raycaster(),floor=new T.Plane(new T.Vector3(0,1,0),0);
function lights(){
 const env=new RoomEnvironment(),generator=new T.PMREMGenerator(renderer);
 scene.environment=detail.environment=generator.fromScene(env,.035).texture;
 env.dispose();generator.dispose();
 scene.environmentIntensity=.32;detail.environmentIntensity=.405;
 scene.background=new T.Color(0xebecea);scene.fog=new T.Fog(0xebecea,14,42);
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
 camera.aspect=a;camera.fov=2*Math.atan(.54/Math.min(1,a))*180/Math.PI;camera.updateProjectionMatrix();
 closeup.right=1.64*Math.max(1,a);closeup.left=-closeup.right;
 closeup.top=1.64*Math.max(1,1/a);closeup.bottom=-closeup.top;closeup.updateProjectionMatrix();draw();
}
function nearCases(){
 for(const c of hall.cases){
  const d=distance(c,visitor);
  c.group.visible=d<35;
  if(d<35&&!c.built){
   fill(c,material,draw);c.built=true;
  }
 }
}
function rest(){
 state.mode=object?'detail':flight?'walking':focus?'cabinet':'hall';
 state.active=focus?String(focus.i):'';
 state.position=[visitor.x,visitor.z,visitor.yaw,visitor.pitch].map(v=>v.toFixed(3)).join(',');
}
function cancel(){
 flight=null;request=null;focus=null;canvas.style.cursor='';draw();
}
function walk(target,c){
 const dest=walkway(target,hall),path=route({...visitor},dest,hall);
 if(!path.length)return;
 cancel();
 let prev={...visitor},total=0;
 for(const p of path){total+=distance(prev,p);p.at=total;prev=p}
 const delta=(target.yaw??visitor.yaw)-visitor.yaw;
 flight={path,total,c,start:{...visitor},time:performance.now(),duration:reduced.matches?0:clamp(total*134+320,400,2900),
  turn:Math.atan2(Math.sin(delta),Math.cos(delta)),pitch:target.pitch??0};
 rest();
}
function approach(c){
 if(!flight){
  history.push({where:{...visitor},focus});
  if(history.length>18)history.shift();
 }
 walk(stopAt(c),c);
}
function animate(now){
 const f=flight,t=f.duration?clamp((now-f.time)/f.duration,0,1):1;
 const u=t*t*(3-2*t),d=u*f.total;
 let a=f.start,at=0;
 for(const b of f.path){
  if(b.at>=d){
   const k=(d-at)/(b.at-at||1);
   visitor.x=a.x+(b.x-a.x)*k;visitor.z=a.z+(b.z-a.z)*k;break;
  }
  a=b;at=b.at;
 }
 visitor.yaw=f.start.yaw+f.turn*u;visitor.pitch=f.start.pitch+(f.pitch-f.start.pitch)*u;
 if(t===1){focus=f.c;flight=null}
 draw();
}
function step(forward,right){
 cancel();
 const s=Math.sin(visitor.yaw),c=Math.cos(visitor.yaw);
 for(const [dx,dz] of [[right*c-forward*s,0],[0,-right*s-forward*c]]){
  const to=walkway({x:visitor.x+dx,z:visitor.z+dz},hall);
  if(clear(visitor,to,hall))Object.assign(visitor,to);
 }
}
function frame(now){
 const dt=Math.min(.065,(now-(frame.last||now))*.001);frame.last=now;
 if(!object&&keys.size){
  const down=(...names)=>+names.some(n=>keys.has(n));
  visitor.yaw+=(down('ArrowLeft')-down('ArrowRight'))*dt*1.55;
  step((down('KeyW','ArrowUp')-down('KeyS','ArrowDown'))*dt*4,(down('KeyD')-down('KeyA'))*dt*4);
 }
 if(flight)animate(now);
 if(dirty){
  if(object)renderer.render(detail,closeup);
  else{
   nearCases();
   camera.position.set(visitor.x,eye,visitor.z);
   camera.rotation.set(visitor.pitch,visitor.yaw,0,'YXZ');
   renderer.render(scene,camera);
  }
  rest();dirty=false;
 }
 requestAnimationFrame(frame);
}
function hit(e){
 ray.setFromCamera(new T.Vector2(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2),camera);
 const h=ray.intersectObjects(hall.cases.filter(c=>c.group.visible).map(c=>c.proxy),false)[0];
 if(h){
  const c=h.object.userData.case;
  const v=c.group.worldToLocal(h.point.clone());
  if(focus===c){
   // Project the glass hit onto the plane through the centres of the items.
   const factor=(distance(visitor,c)-.15)/(distance(visitor,c)-v.z);
   v.x*=factor;v.y=eye+(v.y-eye)*factor;
  }
  const col=Math.floor(v.x/CELL+2.5),row=4-Math.floor((v.y-BASE)/CELL);
  const item=col>=0&&col<5&&row>=0&&row<5?c.items[row*5+col]:null;
  return {c,item};
 }
 const p=ray.ray.intersectPlane(floor,new T.Vector3());
 if(p){
  const d=distance(visitor,p);
  if(d>16)p.lerp(visitorVector(),1-16/d);
  return {p};
 }
 return {};
}
function visitorVector(){return new T.Vector3(visitor.x,eye,visitor.z)}
function tap(e){
 if(object||request){back();return}
 const {p,c,item}=hit(e);
 if(c&&focus===c&&item)open(item);
 else if(c&&focus!==c)approach(c);
 else if(p&&(!focus||distance(visitor,p)>1.6))walk(p);
 else if(focus)back();
}
async function open(item){
 const token=request={};
 canvas.style.cursor='progress';
 try{
  const model=await inspect(item,()=>request===token,draw);
  if(request!==token){if(model)dispose(model);return}
  object=new T.Group();object.add(fit(model,2.6));detail.add(object);
  closeup.position.set(0,0,9);zoom(1);keys.clear();
  state.item=String(item.n??item.id??item.img);
 }catch(e){console.error(e);request=null}
 finally{if(request===token||!request)canvas.style.cursor='';draw()}
}
function back(){
 if(request||object){
  request=null;canvas.style.cursor='';
  if(object){detail.remove(object);dispose(object);object=null;delete state.item}
  draw();return;
 }
 const last=history.pop();
 walk(last?.where||startPoint,last?.focus);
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
   if(!object&&!request&&!flight){const h=hit(e);canvas.style.cursor=h.c||h.p?'pointer':''}
   return;
  }
  if(!pressed.moved&&Math.hypot(e.clientX-pressed.x,e.clientY-pressed.y)<5)return;
  pressed.moved=true;
  const dx=e.clientX-last.x,dy=e.clientY-last.y,old=touches.size===2?pinch():0;
  last.x=e.clientX;last.y=e.clientY;
  if(old){
   if(object)zoom(closeup.zoom*pinch()/old);
   else step(6*Math.log(pinch()/old),0);
  }else if(object){
   if(e.shiftKey||e.buttons===2){
    const s=closeup.top*2/(innerHeight*closeup.zoom);
    closeup.position.x=clamp(closeup.position.x-dx*s,-1.4,1.4);
    closeup.position.y=clamp(closeup.position.y+dy*s,-1.4,1.4);
   }else{
    object.rotation.y+=dx*.011;object.rotation.x=clamp(object.rotation.x+dy*.011,-Math.PI/2,Math.PI/2);
   }
  }else{
   cancel();visitor.yaw+=dx*.005;visitor.pitch=clamp(visitor.pitch+dy*.004,-1.12,1.12);
  }
  draw();
 };
 canvas.onpointerup=e=>{
  if(touches.delete(e.pointerId)&&!touches.size&&!pressed.moved)tap(e);
 };
 canvas.onpointercancel=e=>touches.delete(e.pointerId);
 canvas.addEventListener('wheel',e=>{
  e.preventDefault();
  const d=clamp(e.deltaY*(e.deltaMode?16:1),-240,240);
  if(object)zoom(closeup.zoom*Math.exp(-d*.0017));
  else step(-d*.006,0);
 },{passive:false});
 window.onkeydown=e=>{
  if(e.code==='Escape'){back();return}
  if(!object&&/^(Key[WASD]|Arrow(Left|Right|Down|Up))$/.test(e.code)){
   e.preventDefault();keys.add(e.code);
  }
 };
 window.onkeyup=e=>keys.delete(e.code);
 window.onblur=()=>{keys.clear();touches.clear()};
 window.onresize=resize;
}
async function main(){
 renderer=new T.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'});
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
 hall=layout(items);room(scene,hall);
 for(const c of hall.cases)cabinet(scene,c);
 state.items=items.length;state.cabinets=hall.cases.length;
 const link=products.find(p=>p.n===Number(location.hash.slice(1)));
 if(location.search||location.hash)window.history.replaceState(null,'',location.pathname);
 if(link){focus=hall.cases.find(c=>c.items.includes(link));Object.assign(visitor,stopAt(focus));open(link)}
 controls();requestAnimationFrame(frame);
 await mountOriginals(hall.cases,draw);state.ready='true';
}
main().catch(e=>{console.error(e);canvas.replaceWith('3D 전시관을 불러올 수 없습니다. WebGL을 확인하고 새로고침해 주세요.')});
