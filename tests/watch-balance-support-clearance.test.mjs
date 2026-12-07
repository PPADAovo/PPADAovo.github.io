import {test} from 'node:test';
import assert from 'node:assert/strict';
import * as T from '../vendor/three.module.js';
import {createWatch} from '../watch-model.mjs';
import {makeCollisionScene} from '../scripts/watch-collision.mjs';
import {updateOvercoilGeometry} from '../watch-detail-geometry.mjs';

const beneath=(node,parent)=>{for(let n=node;n;n=n.parent)if(n===parent)return true;return false;};

test('entire rotating balance assembly clears its fixed stud supports through the oscillation',()=>{
 const w=createWatch(T),part=id=>w.parts.find(p=>p.id===id).node;
 const pivot=part('balance-wheel').parent,scene=makeCollisionScene(w),hits=new Set();
 const fixed=new Set(['stud-carrier','stud-post','hairspring-stud','balance-stud-clamp','balance-stud-screw']);
 // Include the arms, nuts, roller and all nested meshes, not just the named rim.
 for(let i=0;i<=64;i++){
  pivot.rotation.z=-3.5+7*i/64;
  for(const pair of scene.hits((a,b)=>
   (beneath(a.node,pivot)&&fixed.has(b.owner))||(beneath(b.node,pivot)&&fixed.has(a.owner))))hits.add(pair.join('/'));
 }
 assert.deepEqual([...hits],[]);
});

test('raised spring terminal remains attached to the fixed stud after movement placement',()=>{
 const w=createWatch(T),part=id=>w.parts.find(p=>p.id===id).node;
 const spring=part('parachrom'),stud=part('hairspring-stud'),pivot=part('balance-wheel').parent;
 for(const angle of [-3.5,0,3.5]){
  pivot.rotation.z=angle;updateOvercoilGeometry(T,spring.geometry,angle);w.root.updateMatrixWorld(true);
  const g=spring.geometry,p=g.attributes.position,r=g.parameters.radialSegments,start=p.count-r-1,terminal=new T.Vector3();
  for(let i=0;i<r;i++)terminal.add(new T.Vector3().fromBufferAttribute(p,start+i));
  terminal.divideScalar(r);spring.localToWorld(terminal);
  const studAxis=stud.getWorldPosition(new T.Vector3());
  assert.ok(Math.hypot(terminal.x-studAxis.x,terminal.y-studAxis.y)<1e-6,'terminal must stay on the fixed stud axis');
  const studBounds=new T.Box3().setFromObject(stud);
  assert.ok(terminal.z>studBounds.min.z&&terminal.z<studBounds.max.z,'terminal remains inside the clamped stud height');
 }
});
