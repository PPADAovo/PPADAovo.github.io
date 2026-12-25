import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {CELL,slot} from './layout.mjs';
import {loadItem,dressed,dispose} from './inspection.mjs';
import {comb} from './fur.mjs';

// 보고 있는 진열장의 상품을 상세 화면과 같은 모형과 털로 하나씩 바꿔 놓습니다.
const S=.72,KEEP=2;
const ready=[]; // 최근에 채운 진열장
export async function paint(raw,mime,max){
 const bytes=Uint8Array.from(atob(raw),c=>c.charCodeAt(0));
 const blob=new Blob([bytes],{type:'image/'+mime});
 let image=await createImageBitmap(blob,{imageOrientation:'flipY'});
 const k=max/Math.max(image.width,image.height);
 if(k<1){
  const small=await createImageBitmap(blob,{imageOrientation:'flipY',resizeWidth:Math.round(image.width*k),resizeHeight:Math.round(image.height*k),resizeQuality:'high'});
  image.close();image=small;
 }
 const t=new T.Texture(image);t.flipY=false;t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;t.needsUpdate=true;return t;
}
function extent(p){
 // 저해상도 모형과 같은 자리와 크기를 씁니다.
 if(p.shelf){
  let x0=1,x1=0,y0=1,y1=0;
  for(const [outer] of p.shelf[0]){
   const s=atob(outer);
   for(let i=0;i<s.length;i+=2){
    const x=(s.charCodeAt(i)+.5)/256,y=1-(s.charCodeAt(i+1)+.5)/256;
    x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);
   }
  }
  return {x:((x0+x1)/2-.5)*.941,y:((y0+y1)/2-.5)*.941,w:(x1-x0)*.941,h:(y1-y0)*.941,whole:true};
 }
 const hanging=p.kind==='keyring'||p.kind==='mascot',aspect=p.aspect>0?p.aspect:1;
 const h=Math.min(hanging?.622:.839,.824/aspect),top=hanging?.197:-.468+h;
 return {x:0,y:top-h/2,w:aspect*h,h,hanging};
}
const flatten=(o,to)=>{
 const g=o.geometry.index?o.geometry.clone():(()=>{const c=o.geometry.clone();c.setIndex(Array.from({length:c.attributes.position.count},(_,i)=>i));return c})();
 for(const k of Object.keys(g.attributes))if(!['position','normal','uv','color'].includes(k))g.deleteAttribute(k);
 if(!g.attributes.normal)g.computeVertexNormals();
 if(!g.attributes.uv)g.setAttribute('uv',new T.BufferAttribute(new Float32Array(g.attributes.position.count*2),2));
 if(!o.material.vertexColors)g.deleteAttribute('color');
 for(const [k,a] of Object.entries(g.attributes))if(!(a.array instanceof Float32Array)||a.isInterleavedBufferAttribute){
  const f=new Float32Array(a.count*a.itemSize);for(let i=0;i<a.count;i++)for(let j=0;j<a.itemSize;j++)f[i*a.itemSize+j]=a.getComponent(i,j);
  g.setAttribute(k,new T.BufferAttribute(f,a.itemSize));
 }
 g.morphAttributes={};g.clearGroups();g.applyMatrix4(to);
 if(to.determinant()<0){const i=g.index.array;for(let k=0;k<i.length;k+=3)[i[k],i[k+1]]=[i[k+1],i[k]]}
 return g;
};
// 고리와 장식의 수십 개 부품을 재질별로 합쳐 그리는 횟수를 줄입니다.
function merge(root){
 root.updateMatrixWorld(true);
 const inverse=root.matrixWorld.clone().invert(),groups=new Map(),drop=[];
 const visit=(o,f)=>{f(o);for(const k of o.children)if(!k.userData.hanger)visit(k,f)};
 visit(root,o=>{
  if(!o.userData.shell&&(o.isLineSegments||o.isInstancedMesh)){drop.push(o);return}
  if(!o.isMesh||o.userData.shell||o.children.some(c=>c.userData.shell)||Array.isArray(o.material))return;
  const m=o.material;
  const key=[m.type,m.color?.getHexString(),m.metalness,m.roughness,m.map?.uuid,m.side,m.transparent,m.opacity,m.vertexColors,m.transmission,m.clearcoat,!!o.geometry.attributes.color&&m.vertexColors].join('|');
  if(!groups.has(key))groups.set(key,[]);groups.get(key).push(o);
 });
 for(const o of drop){o.removeFromParent();o.geometry.dispose()}
 for(const list of groups.values()){
  if(list.length<2)continue;
  const parts=list.map(o=>flatten(o,new T.Matrix4().multiplyMatrices(inverse,o.matrixWorld)));
  const g=mergeGeometries(parts);if(!g)continue;
  const one=new T.Mesh(g,list[0].material);one.name='merged • '+list[0].name;
  for(const [i,o] of list.entries()){parts[i].dispose();o.geometry.dispose();if(o.children.length){o.geometry=new T.BufferGeometry();o.material=list[0].material}else o.removeFromParent()}
  root.add(one);
 }
}
function place(model,p,x,y){
 const raw=model.children[0],e=extent(p);
 raw.position.set(0,0,0);model.scale.setScalar(1);model.position.set(0,0,0);model.updateMatrixWorld(true);
 const hangers=[];raw.traverse(o=>{if(o.userData.hanger)hangers.push(o)});
 const reach=hangers.map(h=>{const b=new T.Box3().setFromObject(h,true),at=h.getWorldPosition(new T.Vector3());return {y:at.y,up:b.max.y-at.y,side:Math.max(b.max.x-at.x,at.x-b.min.x,b.max.z-at.z)}});
 const measure=skip=>{
  const b=new T.Box3();
  raw.traverse(o=>{
   if(!o.isMesh||o.userData.shell)return;
   for(let q=o;q;q=q.parent)if(skip&&q.userData.hanger)return;
   b.expandByObject(o,true);
  });
  return b;
 };
 const panel=raw.getObjectByName('plush • front panel');
 const box=!e.whole&&panel?new T.Box3().setFromObject(panel,true):measure(!e.whole),size=box.getSize(new T.Vector3()),centre=box.getCenter(new T.Vector3());
 const s=Math.min(e.h/size.y,e.whole?e.w/size.x:e.h/size.y)*S;
 model.scale.setScalar(s);
 model.position.set(x+e.x*S-centre.x*s,y+.4+e.y*S-centre.y*s,.05-(e.whole?centre.z*s:0));
 if(!e.whole&&e.hanging)for(const [k,h] of hangers.entries()){
  // 줄은 선반 아래 고리까지 닿는 길이로 맞춥니다.
  const {y:base,up,side}=reach[k],room=(CELL-.045-(model.position.y-y+base*s))/s;
  if(up>0&&room>0)h.scale.multiplyScalar(Math.min(1.25,room/up,.36/(s*Math.max(.01,side))));
 }
 model.updateMatrixWorld(true);
}
const idle=()=>new Promise(r=>globalThis.requestIdleCallback?requestIdleCallback(r,{timeout:220}):setTimeout(r,24));
function reveal(c,p,shown){
 // 바꿔 놓은 상품의 저해상도 모형은 그리지 않습니다.
 const range=c.ranges?.get(p),mesh=c.batch;if(!range||!mesh)return;
 const i=mesh.geometry.index;
 if(shown)i.array.fill(0,range[0],range[1]);else i.array.set(c.full.subarray(range[0],range[1]),range[0]);
 i.needsUpdate=true;
}
export function sync(c){
 if(!c.fine)return;
 for(const [p,m] of c.fine){m.visible=!p.removed;reveal(c,p,true)}
}
function clear(c){
 for(const [p,m] of c.fine||[]){m.removeFromParent();dispose(m);reveal(c,p,false)}
 c.fine=null;c.group.userData.refined=false;
}
export async function refine(c,live,busy,changed){
 if(globalThis.navigator?.connection?.saveData)return;
 c.fine??=new Map();
 const at=ready.indexOf(c);if(at>=0)ready.splice(at,1);ready.push(c);
 while(ready.length>KEEP)clear(ready.shift());
 const small=Math.min(innerWidth,innerHeight)<600;
 for(const [i,item] of c.items.entries()){
  if(item.original||item.removed||c.fine.has(item))continue;
  try{
   const p=await loadItem(item);
   while(busy()&&live())await new Promise(r=>setTimeout(r,120));
   await idle();if(!live())return;
   const maps=[];
   for(const [k,raw,mime] of [[1,p.paint,'jpeg'],[2,p.extraPaint,'png'],[3,p.rearPaint,'jpeg'],[4,p.match?.uvAtlas,'jpeg']])if(raw)maps[k]=await paint(raw,mime,small?384:640);
   if(!live()||!c.fine){maps.forEach(t=>t?.dispose());return}
   const model=dressed({...p,viewer:false},maps);
   const raw=model.children[0],hangers=[];raw.traverse(o=>{if(o.userData.hanger)hangers.push(o)});
   for(const part of [...hangers,raw])merge(part);
   const {x,y}=slot(i);place(model,p,x,y);
   model.traverse(o=>{if(o.isMesh&&!o.userData.shell)o.castShadow=true});
   model.visible=!item.removed;c.group.add(model);c.fine.set(item,model);reveal(c,item,true);changed();
  }catch(e){console.error(e)}
 }
 c.group.userData.refined=true;changed();
}
const size=new T.Vector3();
export function combCabinet(c,pixels,quality=1){
 if(c.fine)for(const m of c.fine.values())if(m.visible)comb(m,pixels*m.getWorldScale(size).x,24*quality,quality);
}
