import test from 'node:test';
import assert from 'node:assert/strict';
import {MeshBVH} from 'three-mesh-bvh';
import * as T from '../vendor/three.module.js';
import {createWatch} from '../watch-model.mjs';

const watch=createWatch(T);
watch.root.updateMatrixWorld(true);
const pieces=new Map();
for(const {id,category,node} of watch.parts) {
  if(category!=='bracelet' && !['middle-case','bezel','caseback'].includes(id)) continue;
  const geometry=node.geometry.clone().applyMatrix4(node.matrixWorld);
  geometry.clearGroups();
  geometry.computeBoundingBox();
  geometry.boundsTree=new MeshBVH(geometry,{maxLeafSize:12});
  pieces.set(id,{id,category,geometry,bounds:geometry.boundingBox});
}
const identity=new T.Matrix4();
const get=id=>{assert.ok(pieces.has(id),id);return pieces.get(id);};
const size=id=>get(id).bounds.getSize(new T.Vector3());
const gap=(a,b)=>{
  const tree=get(a).geometry.boundsTree;
  return tree.closestPointToGeometry(get(b).geometry,identity,{}, {},0,.5)?.distance ?? Infinity;
};

test('spring bars seat inside the 21 mm lug span and the three rows taper to 16 mm',()=>{
  for(const sign of [-1,1]){
    const bar=get('springbar-'+sign).bounds;
    assert.ok(bar.min.x < -10.5 && bar.max.x > 10.5);
    assert.ok(gap('springbar-'+sign,'middle-case')<.05);
    const outside=get('end-link-'+sign+'-wing-1').bounds.max.x;
    assert.ok(outside<10.5 && outside>10.35);
    assert.ok(Math.abs(get('link-'+sign+'-7-1').bounds.max.x-8)<.01);
    assert.ok(Math.abs(size('link-'+sign+'-0-0').x-size('link-'+sign+'-7-0').x)<.01);
  }
});

test('adjacent plates form a continuous bracelet from both lugs to the folding clasp',()=>{
  const near=(a,b)=>assert.ok(gap(a,b)<.22,a+' / '+b);
  for(const sign of [-1,1]){
    near('middle-case','end-link-'+sign);
    for(const col of [-1,0,1]){
      let previous='end-link-'+sign+(col?'-wing-'+col:'');
      for(let row=0;row<8;row++){
        const next='link-'+sign+'-'+row+'-'+col;
        near(previous,next);
        previous=next;
      }
      if(col){
        const ear='clasp-ear-'+sign+'-'+col;
        near(previous,ear);
        near(ear,sign===1?'clasp-lift':'clasp-cover');
      }
    }
  }
  near('clasp-cover','clasp-lift');
  assert.ok(Math.abs(size('clasp-easylink').y-5)<.4);
});

test('closed bracelet, drilled lugs, screws, pins and folding clasp have no surface intersections',()=>{
  const all=[...pieces.values()],hits=[];
  for(const [i,a] of all.entries())for(const b of all.slice(i+1)){
    if(a.category!=='bracelet'&&b.category!=='bracelet')continue;
    if(!a.bounds.intersectsBox(b.bounds))continue;
    if(a.geometry.boundsTree.intersectsGeometry(b.geometry,identity))hits.push([a.id,b.id]);
  }
  assert.deepEqual(hits,[]);
});
