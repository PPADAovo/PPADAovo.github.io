import * as T from 'three';
import {WIDTH as W,HEIGHT as H,DEPTH as D,BASE as B,CELL as S,CAP,SIDE,STEP,bottom,slot} from './layout.mjs';
import {lod} from './lod.mjs';
import {original} from './originals.mjs';
import {shape} from './twins.mjs';

const cube=new T.BoxGeometry(),plane=new T.PlaneGeometry();
const stone=(color,props)=>new T.MeshStandardMaterial({color,roughness:.76,...props});
const flat=(color,props)=>new T.MeshBasicMaterial({color,...props});
const pane=(color,opacity)=>flat(color,{transparent:true,opacity,depthWrite:false});
function blocks(root){
 const batches=new Map(),dummy=new T.Object3D();
 function add(m,x,y,z,w,h,d,ry=0){
  if(!batches.has(m))batches.set(m,[]);
  dummy.position.set(x,y,z);dummy.rotation.y=ry;dummy.scale.set(w,h,d);
  dummy.updateMatrix();batches.get(m).push(dummy.matrix.clone());
 }
 add.finish=()=>{
  for(const [material,matrices] of batches){
   const batch=new T.InstancedMesh(cube,material,matrices.length);
   matrices.forEach((m,i)=>batch.setMatrixAt(i,m));
   root.add(batch);
  }
 };
 return add;
}
function panel(parent,m,x,y,z,w,h,rx=0,ry=0){
 const mesh=new T.Mesh(plane,m);
 mesh.scale.set(w,h,1);mesh.position.set(x,y,z);mesh.rotation.set(rx,ry,0,'YXZ');
 parent.add(mesh);return mesh;
}

const silver=stone(0xbcc0c3,{roughness:.5,metalness:.2,envMapIntensity:.7,emissive:0x545454});
const backing=stone(0xd3d8db,{roughness:.9,envMapIntensity:.35});
const rail=stone(0xaeb4b6,{metalness:.36});
const glass=pane(0xd5f0ea,.21),edge=pane(0x8fc1bb,.84),front=pane(0xffffff,.034);
const stand=pane(0xffffff,.4),proxyMat=flat(0,{visible:false});
const pad=document.createElement('canvas');pad.width=pad.height=256;
const ctx=pad.getContext('2d'),gradient=ctx.createRadialGradient(128,128,10,128,128,128);
gradient.addColorStop(0,'rgba(40,50,56,.42)');gradient.addColorStop(1,'rgba(40,50,56,0)');
ctx.fillStyle=gradient;ctx.fillRect(0,0,256,256);
const shadow=flat(0xffffff,{map:new T.CanvasTexture(pad),transparent:true,depthWrite:false});

export function cabinet(scene,c){
 const group=new T.Group();scene.add(group);group.position.set(c.x,c.y,c.z);
 const add=blocks(group),height=SIDE*S,mid=bottom+height/2;
 add(silver,0,-H/2+B/2,0,W,B,D);
 add(silver,0,H/2-CAP/2,0,W+.04,CAP,D+.04);
 add(backing,0,mid,-D/2+.01,W,height,.02);
 add(flatDeck,0,bottom+.01,0,W-.02,.02,D-.02);
 for(const side of [-1,1]){
  for(const z of [-1,1])add(silver,side*(W/2-.03),mid,z*(D/2-.03),.06,height,.06);
  panel(group,front,side*(W/2-.03),mid,0,D-.12,height,0,side*Math.PI/2);
 }
 for(let k=1;k<SIDE;k++){
  const x=k*STEP-W/2,y=bottom+k*S-.015;
  add(glass,x,mid,0,.018,height,D-.12);
  add(edge,x,mid,D/2-.06,.012,height,.012);
  add(glass,0,y,.01,W-.14,.03,D-.12);
  add(edge,0,y,D/2-.05,W-.14,.03,.012);
 }
 for(const x of [-W/2+.1,0,W/2-.1])add(rail,x,mid,-D/2+.03,.035,height,.015);
 add.finish();
 group.traverse(o=>{if(o.isInstancedMesh&&(o.material===backing||o.material===flatDeck||o.material===silver))o.receiveShadow=true});
 panel(group,front,0,mid,D/2-.03,W-.12,height).renderOrder=5;
 c.shadow=panel(group,shadow,0,-H/2-.002,0,W*1.9,D*3.4,-Math.PI/2);
 const proxy=new T.Mesh(cube,proxyMat);proxy.scale.set(W,H,D);
 proxy.userData.case=c;group.add(proxy);c.group=group;c.proxy=proxy;
}
const flatDeck=stone(0xd1d9d9);
export function fit(object,span){
 const b=new T.Box3().setFromObject(object,true),size=b.getSize(new T.Vector3());
 const s=span/Math.max(size.x,size.y,size.z);
 object.scale.multiplyScalar(s);
 object.position.sub(b.getCenter(new T.Vector3())).multiplyScalar(s);
 return object;
}
export function fill(c,material,draw,after){
 // Rebuild only the affected cabinet. Cabinet, glass and shared atlas stay intact.
 if(c.stock){
  c.group.remove(c.stock);
  for(const o of c.stock.children){
   if(o.isInstancedMesh)o.dispose();
   else o.geometry.dispose();
  }
 }
 c.stock=new T.Group();c.group.add(c.stock);
 const add=blocks(c.stock);
 const a={pos:[],uv:[],ix:[],color:[],x:0,y:0,z:0};
 c.ranges=new Map();c.batch=c.full=null;
 c.items.forEach((p,i)=>{
  if(c.originals?.has(p))c.originals.get(p).visible=!p.removed;
  if(p.removed)return;
  const {x,y}=slot(i);
  add(stand,x,y+.02,.02,.33,.04,.16);
  if(p.original)return;
  const q=shape(p),sx=q.slot%39*104+3,sy=Math.floor(q.slot/39)*104+3,start=a.pos.length,first=a.ix.length;
  lod(T,q,a,[sx/4096,1-(sy+98)/4096,(sx+98)/4096,1-sy/4096]);
  for(let j=start;j<a.pos.length;j+=3){
   a.pos[j]=x+a.pos[j]*.72;a.pos[j+1]=y+.4+a.pos[j+1]*.72;a.pos[j+2]=.05+a.pos[j+2]*.72;
  }
  c.ranges.set(p,[first,a.ix.length]);
 });

 add.finish();draw();
 if(!a.pos.length)return;
 const g=new T.BufferGeometry();
 for(const [name,data,n] of [['position',a.pos,3],['uv',a.uv,2],['color',a.color,3]])g.setAttribute(name,new T.Float32BufferAttribute(data,n));
 g.setIndex(a.ix);g.computeVertexNormals();
 c.batch=new T.Mesh(g,material);c.batch.castShadow=true;c.stock.add(c.batch);
 c.full=g.index.array.slice();after?.(c);
}
export async function mountOriginals(cases,draw){
 for(const c of cases)for(const [i,p] of c.items.entries()){
  if(!p.original)continue;
  try{
   const {x,y}=slot(i),body=await original(p,true,draw);
   body.position.set(x,y+.04+body.userData.ph/2,.05);body.rotation.x=-.14;
   c.originals??=new Map();c.originals.set(p,body);body.visible=!p.removed;
   c.group.add(body);draw();
  }catch(e){console.error(e)}
  if(i%SIDE===SIDE-1)await new Promise(resolve=>setTimeout(resolve,0));
 }
}
