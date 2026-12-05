import * as T from '../vendor/three.module.js';
import {MeshBVH} from 'three-mesh-bvh';
export function makeCollisionScene(w){
 const categories=new Set(['train','balance','keyless','bridges','automatic','rotor','plate']);
 const entries=[],registered=new Set(w.parts.map(p=>p.node));
 for(const p of w.parts.filter(p=>categories.has(p.category))){let child=0;
  p.node.traverse(node=>{if(!node.isMesh)return;let ancestor=node;while(ancestor!==p.node){if(registered.has(ancestor))return;ancestor=ancestor.parent;}
   const geometry=node.geometry.clone();geometry.clearGroups();geometry.boundsTree=new MeshBVH(geometry,{maxLeafSize:12});entries.push({...p,id:node===p.node?p.id:p.id+'/@'+child++,owner:p.id,node,geometry,version:node.geometry.attributes.position.version,box:new T.Box3()});
  });
 }
 function refit(p){const position=p.node.geometry.attributes.position;if(p.version!==position.version){p.geometry.attributes.position.array.set(position.array);p.geometry.boundsTree.refit();p.version=position.version;}}
 function refresh(){w.root.updateMatrixWorld(true);for(const p of entries){refit(p);p.node.geometry.computeBoundingBox();p.box.copy(p.node.geometry.boundingBox).applyMatrix4(p.node.matrixWorld);}}
 function hits(filter=()=>true){refresh();const out=[];for(let i=0;i<entries.length;i++)for(let j=i+1;j<entries.length;j++){
  const a=entries[i],b=entries[j];if(!filter(a,b)||!a.box.intersectsBox(b.box))continue;
  const transform=new T.Matrix4().copy(a.node.matrixWorld).invert().multiply(b.node.matrixWorld);
  if(a.geometry.boundsTree.intersectsGeometry(b.geometry,transform))out.push([a.id,b.id]);
 }return out;}
 function intersects(idA,idB){
  const a=entries.find(p=>p.id===idA),b=entries.find(p=>p.id===idB);if(!a||!b)throw new Error('Missing collision part');
  w.root.updateMatrixWorld(true);refit(a);refit(b);
  return a.geometry.boundsTree.intersectsGeometry(b.geometry,new T.Matrix4().copy(a.node.matrixWorld).invert().multiply(b.node.matrixWorld));
 }
 return {entries,hits,intersects};
}
