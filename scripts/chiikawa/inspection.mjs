import * as T from 'three';
import {gunzipSync,strFromU8} from 'fflate';
import {make} from './create.mjs';
import {surfaceFinish} from './plush.mjs';
import {coat} from './fur.mjs';
import {original} from './originals.mjs';
import {shape} from './twins.mjs';
let referenceIndex;
const sheets=new Map();
export async function unpack(file){
 const r=await fetch('chiikawa/'+file+'?v=clean');
 if(!r.ok)throw Error('Missing '+file);
 if(globalThis.DecompressionStream)return new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).json();
 return JSON.parse(strFromU8(gunzipSync(new Uint8Array(await r.arrayBuffer()))));
}
export async function loadItem(p){
 if(p.paint)return p;
 if(p.twin)return shape(p,await loadItem(p.twin));
 const part=String(Math.floor(p.slot/6)).padStart(3,'0');
 if(!sheets.has(part)){
   if(sheets.size>=14)sheets.delete(sheets.keys().next().value);
   sheets.set(part,unpack('pieces/'+part+'.bin').catch(e=>{sheets.delete(part);throw e}))
 }
 const items=await sheets.get(part),extra=items.find(x=>x.n===p.n);
 if(!extra)throw Error('Missing detail '+p.n);
 return {...p,...extra}
}
async function photoPanels(p,model,live,draw){
 if(!p.sewn||p.kind!=='keyring'||!p.bounds)return;
 referenceIndex??=fetch('chiikawa/references.json').then(res=>res.json()).catch(()=>null);
 const source=await referenceIndex;
 const ref=source?.[p.n];
 if(!ref||ref.id!==p.id||!live())return;
 for(const front of [true,false]){
  const panel=model.getObjectByName(front?'plush • front panel':'plush • reverse panel');
  const url=ref.photos.find(([,label])=>label===(front?'정면':'뒷면'))?.[0];
  if(!panel||!url)continue;
  const [x,y,w,h]=p.bounds;
  new T.TextureLoader().load(url,map=>{
   if(!live()){map.dispose();return}
   const height=768*map.image.height/map.image.width;
   if(height<y+h||x+w>768){map.dispose();return}
   const m=panel.material,old=m.map;
   map.colorSpace=T.SRGBColorSpace;map.anisotropy=8;
   map.repeat.set((front?1:-1)*w/768,h/height);
   map.offset.set(front?x/768:1-x/768,1-(y+h)/height);
   if(!old){m.color.setScalar(.63);m.emissive.set(0xffffff);m.emissiveIntensity=.352}
   m.vertexColors=false;m.map=m.emissiveMap=map;m.needsUpdate=true;
   for(const pile of panel.children)if(pile.userData.hair){pile.material.map=map;pile.material.vertexColors=true;pile.material.needsUpdate=true}
   else if(pile.userData.shell){
    const f=pile.material;
    if(!old){f.color.copy(m.color);f.emissive.copy(m.emissive);f.emissiveIntensity=m.emissiveIntensity}
    f.vertexColors=false;f.map=f.emissiveMap=map;f.needsUpdate=true;
   }
   old?.dispose();panel.userData.reference=url;

   draw();
  },undefined,()=>{});
 }
}

export function dispose(root){
 const used=new Set();
 root.traverse(o=>{
  if(o.isInstancedMesh)used.add(o);
  if(o.geometry)used.add(o.geometry);
  for(const m of [].concat(o.material||[])){
   used.add(m);
   for(const t of Object.values(m))if(t?.isTexture)used.add(t);
  }
 });
 for(const resource of used)resource.dispose();
}
// 질감 지도를 입히고 털을 심은 완성 모형. maps: 1 정면, 2 부속, 3 뒷면, 4 여러 각도
export function dressed(p,maps){
 const object=make(p);
 surfaceFinish(object,p);
 if(!object.userData.sculpt)object.traverse(o=>{
  if(o.userData.panelMap)o.material.map=maps[Number(o.userData.panelMap)]||null;
  if(!o.userData.paint)return;
  const m=o.material;
  m.map=maps[Number(o.userData.paint)]??null;
  // A fabric reference already contains soft bounce shading. Keep specular
  // response while reducing double illumination at grazing angles.
  if(m.map&&(m.roughness>.74||o.name==='print'||o.userData.paint===4)){
   const cloth=m.roughness>.74;
   m.color.multiplyScalar(cloth?.63:.735);
   m.emissiveMap=m.map;m.emissive.set(0xffffff);m.emissiveIntensity=cloth?.352:.235;
   if(m.isMeshPhysicalMaterial)m.specularIntensity=cloth?.23:.51;
  }
 });
 coat(object,p);
 return object;
}
export async function inspect(item,live,draw){
 if(item.original)return original(item,false,draw);
 const p=await loadItem(item);
 if(!live())return;
 const loader=new T.TextureLoader(),maps=[];
 for(const [slot,raw,mime] of [[1,p.paint,'jpeg'],[2,p.extraPaint,'png'],[3,p.rearPaint,'jpeg'],[4,p.match?.uvAtlas,'jpeg']]){
  if(!raw)continue;
  const tex=loader.load('data:image/'+mime+';base64,'+raw,()=>{if(live())draw()});
  tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8;maps[slot]=tex
 }
 const object=dressed({...p,viewer:true},maps);
 photoPanels(p,object,live,draw);
 return object;
}
