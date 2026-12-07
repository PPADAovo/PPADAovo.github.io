import {test} from 'node:test';
import assert from 'node:assert/strict';
import * as T from '../vendor/three.module.js';
import {createWatch} from '../watch-model.mjs';
import {TRAIN,SECONDS_TRAIN} from '../watch-kinematics.mjs';
import {WINDING} from '../watch-drive.mjs';

// Wheels stacked over one another on different levels must keep a visible axial
// gap; a few hundredths of a millimetre reads as wheels passing through each other.
test('overlapping non-meshing wheels keep at least 0.08 mm axial clearance',()=>{
 const w=createWatch(T);w.root.updateMatrixWorld(true);
 const ids=[...TRAIN.flatMap(g=>[g.id,g.pinionTeeth?g.id+'-pinion':null]).filter(Boolean),...SECONDS_TRAIN.map(g=>g.id),...WINDING.map(g=>g.id).filter(id=>id!=='manual-crown-wheel'),'balance-wheel'];
 const info=ids.map(id=>{const n=w.parts.find(p=>p.id===id).node,b=new T.Box3().setFromObject(n),c=n.getWorldPosition(new T.Vector3());return {id,x:c.x,y:c.y,r:(b.max.x-b.min.x)/2,z0:b.min.z,z1:b.max.z};});
 const tight=[];
 for(let i=0;i<info.length;i++)for(let j=i+1;j<info.length;j++){
  const a=info[i],b=info[j],d=Math.hypot(a.x-b.x,a.y-b.y);
  if(d<1e-3||a.r+b.r-d<.3)continue;
  const gap=Math.max(b.z0-a.z1,a.z0-b.z1);
  if(gap>=0&&gap<.08)tight.push(`${a.id}/${b.id}: ${gap.toFixed(3)}`);
 }
 assert.deepEqual(tight,[]);
});
