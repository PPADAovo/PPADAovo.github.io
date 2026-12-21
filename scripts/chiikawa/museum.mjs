import * as T from 'three';
import {WIDTH as W,HEIGHT as H,DEPTH as D,BASE as B,CELL as S,eye} from './layout.mjs';
import {lod} from './lod.mjs';
import {original} from './originals.mjs';

const cube=new T.BoxGeometry(),plane=new T.PlaneGeometry();
const stone=(color,props)=>new T.MeshStandardMaterial({color,roughness:.76,...props});
const flat=(color,props)=>new T.MeshBasicMaterial({color,...props});
const pane=(color,opacity)=>flat(color,{transparent:true,opacity,depthWrite:false});
function texture(size,draw,repeat=1){
 const c=document.createElement('canvas');c.width=c.height=size;
 draw(c.getContext('2d'),size);
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;
 t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(repeat,repeat);
 return t;
}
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
const shadowMap=texture(128,(g,n)=>{
 const grad=g.createRadialGradient(64,64,0,64,64,64);
 for(const [p,a] of [[0,.82],[.4,.57],[.75,.17],[1,0]])grad.addColorStop(p,'rgba(15,27,37,'+a+')');
 g.fillStyle=grad;g.fillRect(0,0,n,n);
});
const shadow=a=>flat(0xffffff,{map:shadowMap,transparent:true,opacity:a,depthWrite:false});
const floorShadow=shadow(.52),softShadow=shadow(.24);
const ground=texture(512,(g,n)=>{
 const img=g.createImageData(n,n);
 for(let i=0;i<n*n;i++){
  const x=i%n,y=i/n|0;
  const k=(Math.random()-.5)*7+Math.sin(.05*x+.03*y+Math.sin(.07*y))*1.3;
  img.data.set([212+k,211+k,206+k,255],4*i);
 }
 g.putImageData(img,0,0);g.fillStyle='#b0aeaa';g.fillRect(0,0,n,2);g.fillRect(0,0,2,n);
 g.fillStyle='#efefed';g.fillRect(0,2,n,1);g.fillRect(2,0,1,n);
});
const tile=texture(256,(g,n)=>{
 const glow=g.createLinearGradient(0,0,0,n);
 for(const [t,c] of [[0,'#b9c0c1'],[.05,'#eeefed'],[.16,'#f9faf8'],[.7,'#eeeff0'],[1,'#d5dbda']])glow.addColorStop(t,c);
 g.fillStyle=glow;g.fillRect(0,0,n,n);
 const edge=g.createLinearGradient(0,0,n,0);
 for(const [t,c] of [[0,.13],[.12,.01],[.82,0],[1,.12]])edge.addColorStop(t,'rgba(30,47,59,'+c+')');
 g.fillStyle=edge;g.fillRect(0,0,n,n);
},5);
const light=flat(0xfffef7),plaster=stone(0xdededa),trim=stone(0x8c8e8b),wood=stone(0xb18e69),oak=stone(0xd3b68d);
const silver=stone(0xc5cbd0,{metalness:.31,roughness:.39}),rim=stone(0x768481,{metalness:.4});
const facing=flat(0xffffff,{map:tile}),edge=pane(0x72aca6,.69),glass=pane(0xb7d8db,.19),front=pane(0xd9efff,.045);
export function room(scene,hall){
 const length=10-hall.end,mid=10-length/2;
 ground.repeat.set(10,length/1.5);
 panel(scene,stone(0xffffff,{map:ground,roughness:.48}),0,0,mid,15.6,length,-Math.PI/2);
 const shell=blocks(scene);
 shell(plaster,0,3.3,10.04,15.6,6.6,.08);
 shell(plaster,0,3.3,hall.end-.04,15.6,6.6,.08);
 shell(plaster,0,6.65,mid,16,.1,length);
 for(const side of [-1,1]){
  shell(plaster,side*7.83,3.3,mid,.1,6.6,length);
  shell(trim,side*7.71,.115,mid,.15,.23,length);
  shell(plaster,side*5.45,6.08,mid,4.9,.43,length);
  shell(light,side*3.11,5.86,mid,.09,.03,length);
  shell(trim,side*2.98,6.33,mid,.055,.55,length);
 }
 shell.finish();
 const wash=shadow(.22);
 for(let i=0;i<10;i++){
  const z=-15*i-.5,section=new T.Group();scene.add(section);section.position.z=z;
  const add=blocks(section);
  for(const side of [-1,1]){
   add(wood,side*7.7,2.94,0,.16,5.88,8.7);
   for(const sign of [-1,1]){
    panel(section,wash,side*7.755,2.94,sign*4.57,2.8,11,0,-side*Math.PI/2);
    panel(section,wash,side*7.755,2.94,sign*7.42,2.8,10,0,-side*Math.PI/2);
   }
   for(let k=-30;k<=30;k++)add(oak,side*7.59,2.94,k*.142,.1,5.88,.092);
   for(const dz of [-4.5,4.5]){
    add(plaster,side*7.5,2.94,dz,.52,5.88,.4);
    add(light,side*7.55,2.97,dz-Math.sign(dz)*.24,.08,5.72,.05);
   }
   add(plaster,side*7.52,2.94,7.5,.5,5.88,.86);
   add(trim,side*4.75,5.82,0,.11,.1,15);
   for(const dz of [-5,-2,2,5]){
    add(trim,side*4.75,5.69,dz,.19,.21,.19);
    add(light,side*4.75,5.58,dz,.16,.02,.16);
   }
   panel(section,wash,side*7.68,.006,0,3.1,24,-Math.PI/2);
  }
  add(light,0,6.53,0,6,.06,15);
  for(const x of [-1,1])add(plaster,x,6.45,0,.085,.16,15);
  for(let j=-3;j<=2;j++)add(plaster,0,6.37,j*2.5,6,.3,.115);
  add(plaster,0,6.1,7.5,15.6,.67,.58);
  add.finish();
 }
}
const proxyMat=flat(0,{visible:false});
export function cabinet(scene,c){
 const group=new T.Group();group.position.set(c.x,0,c.z);group.rotation.y=c.yaw;scene.add(group);
 const add=blocks(group);
 add(rim,0,.046,0,W-.17,.092,D-.12);
 add(silver,0,B/2+.032,0,W,B-.064,D+.045);
 add(silver,0,H-.07,0,W,.14,D+.045);
 add(rim,0,H-.147,.314,W-.08,.014,.06);
 add(light,0,H-.16,.285,W-.15,.018,.035);
 for(const sign of [-1,1]){
  for(const z of [-1,1])add(silver,sign*(W/2-.041),eye,z*(D/2-.04),.068,5*S,.074);
  add(glass,sign*(W/2-.04),eye,0,.016,5*S,D-.05);
 }
 add(silver,0,eye,-D/2,5*S+.04,5*S,.045);
 panel(group,facing,0,eye,-D/2+.026,5*S,5*S);
 for(let k=1;k<5;k++){
  const x=(k-2.5)*S,y=B+k*S;
  add(glass,0,y,0,5*S,.022,D-.05);
  add(edge,0,y,D/2-.02,5*S,.022,.012);
  add(glass,x,eye,0,.014,5*S,D-.05);
  add(edge,x,eye,D/2-.02,.012,5*S,.012);
 }
 add.finish();
 panel(group,front,0,eye,D/2,5*S,5*S);
 panel(group,softShadow,0,.007,0,W*2.16,4,-Math.PI/2);
 panel(group,floorShadow,0,.009,0,W*1.53,1.94,-Math.PI/2);
 const proxy=new T.Mesh(cube,proxyMat);proxy.position.y=H/2;proxy.scale.set(W,H,D+.05);
 proxy.userData.case=c;group.add(proxy);
 c.group=group;c.proxy=proxy;
}
export function fit(object,span){
 const b=new T.Box3().setFromObject(object,true),size=b.getSize(new T.Vector3());
 const s=span/Math.max(size.x,size.y,size.z);
 object.scale.multiplyScalar(s);
 object.position.sub(b.getCenter(new T.Vector3())).multiplyScalar(s);
 return object;
}
export function fill(c,material,draw){
 const a={pos:[],uv:[],ix:[],color:[],x:0,y:0,z:0};
 const shadows=new T.InstancedMesh(plane,softShadow,c.items.length),unit=new T.Object3D();
 c.items.forEach((p,i)=>{
  const x=(i%5-2)*S,y=eye+(2-Math.floor(i/5))*S;
  unit.position.set(x,y-S*.46,.105);unit.rotation.x=-Math.PI/2;unit.scale.set(.56,.34,1);unit.updateMatrix();
  shadows.setMatrixAt(i,unit.matrix);
  if(p.original)return;
  const sx=p.slot%39*104+3,sy=Math.floor(p.slot/39)*104+3,start=a.pos.length;
  lod(T,p,a,[sx/4096,1-(sy+98)/4096,(sx+98)/4096,1-sy/4096]);
  for(let j=start;j<a.pos.length;j+=3){
   a.pos[j]=x+a.pos[j]*.68;a.pos[j+1]=y+a.pos[j+1]*.68;a.pos[j+2]=.112+a.pos[j+2]*.68;
  }
 });
 c.group.add(shadows);
 if(!a.pos.length)return;
 const g=new T.BufferGeometry();
 for(const [name,data,n] of [['position',a.pos,3],['uv',a.uv,2],['color',a.color,3]])g.setAttribute(name,new T.Float32BufferAttribute(data,n));
 g.setIndex(a.ix);g.computeVertexNormals();
 c.group.add(new T.Mesh(g,material));draw();
}
export async function mountOriginals(cases,draw){
 for(const c of cases)for(const [i,p] of c.items.entries()){
  if(!p.original)continue;
  try{
   const object=fit(await original(p,true,draw),.62);
   object.position.z+=.17;object.position.x+=(i%5-2)*S;object.position.y+=eye+(2-Math.floor(i/5))*S;
   c.group.add(object);draw();
  }catch(e){console.error(e)}
  if(i%5===4)await new Promise(resolve=>setTimeout(resolve,0));
 }
}
