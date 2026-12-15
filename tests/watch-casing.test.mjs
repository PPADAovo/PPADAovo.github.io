import {test} from 'node:test';
import assert from 'node:assert/strict';
import * as T from '../vendor/three.module.js';
import {MeshBVH} from 'three-mesh-bvh';
import {createWatch} from '../watch-model.mjs';

const watch=createWatch(T);
const part=id=>watch.parts.find(p=>p.id===id).node;
const box=id=>new T.Box3().setFromObject(part(id),true);
const close=(a,b,tolerance=.001)=>assert.ok(Math.abs(a-b)<tolerance,a+' vs '+b);
test('OP41 measured shell dimensions include the back and the crystal, not the crown',()=>{
  watch.pose(0);watch.root.updateMatrixWorld(true);
  const size=box('middle-case').getSize(new T.Vector3());
  // The crown bore removes the positive X extremum by eight microns.
  close(-2*box('middle-case').min.x,40);
  close(size.x,40,.01);close(size.y,46.5);
  close(box('sapphire').max.z-box('caseback').min.z,11.60);
  close(box('crown').getSize(new T.Vector3()).y,7,.045);
  const inside=part('middle-case').geometry.attributes.position;
  for(const sy of [-1,1])for(const sx of [-1,1]){
    let min=Infinity;
    for(let i=0;i<inside.count;i++)if(sy*inside.getY(i)>21 && sx*inside.getX(i)>0)
      min=Math.min(min,Math.abs(inside.getX(i)));
    close(min,10.5);
  }
  for(const i of [3,6,9]){
    const a=box('index-'+i),b=box('index-'+i+'-b');
    assert.equal(a.intersectsBox(b),false);
    assert.ok(a.max.z<box('hour-hand').min.z);
  }
});

test('through-bored crown tube, case seats, dial, gaskets and back clear the calibre and one another',()=>{
  watch.setTime(new Date(2026,0,1,10,9,34));watch.pose(0);watch.root.updateMatrixWorld(true);
  const shell=new Set(['case','dial','bezel','crystal','back']);
  const items=watch.parts.filter(p=>p.category!=='bracelet').map(({node,category,id})=>{
    const g=node.geometry.clone().applyMatrix4(node.matrixWorld);
    g.clearGroups();g.computeBoundingBox();
    return {id,g,shell:shell.has(category)};
  });
  const tree=g=>g.boundsTree??=new MeshBVH(g,{maxLeafSize:12});
  const hits=[],identity=new T.Matrix4();
  for(const [i,a] of items.entries())for(const b of items.slice(i+1)){
    if(!(a.shell||b.shell)||!a.g.boundingBox.intersectsBox(b.g.boundingBox))continue;
    tree(b.g);
    if(tree(a.g).intersectsGeometry(b.g,identity)) hits.push([a.id,b.id]);
  }
  assert.deepEqual(hits,[]);
});

test('solid exploded covers clear the case before lateral travel, X-ray only fades the support surfaces',()=>{
  for(let i=0;i<=10;i++){
    watch.pose(.36+i*.064,false);watch.root.updateMatrixWorld(true);
    assert.ok(box('dial-foot-0').min.z>box('seconds-staff').max.z);
    assert.ok(box('caseback').max.z<box('rotor-weight').min.z);
    assert.equal(part('rotor-web').material.opacity,1);
  }
  watch.pose(1,true);
  assert.equal(part('rotor-web').material.opacity,.2);
  for(const id of ['crown','caseback','rotor-weight','fourth','reverser-a'])assert.equal(part(id).material.opacity,1,id);
  watch.pose(0);
  assert.equal(part('rotor-web').material.opacity,1);
});
