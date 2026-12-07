import {test} from 'node:test';
import assert from 'node:assert/strict';
import * as T from '../vendor/three.module.js';
import {createWatch} from '../watch-model.mjs';
import {makeCollisionScene} from '../scripts/watch-collision.mjs';

test('centre spindle enters the cannon sleeve instead of ending below it',()=>{
 const w=createWatch(T),node=id=>w.parts.find(p=>p.id===id).node;
 w.root.updateMatrixWorld(true);
 const spindle=new T.Box3().setFromObject(node('centre-arbor')),cannon=new T.Box3().setFromObject(node('cannon-pinion'));
 assert.ok(spindle.max.z-cannon.min.z>.2,'spindle must engage at least .2 mm of the cannon sleeve');
 const hitAt=(mesh,x,direction)=>{
  const material=mesh.material.clone();material.side=T.DoubleSide;
  const copy=new T.Mesh(mesh.geometry,material);copy.matrixAutoUpdate=false;copy.matrix.copy(mesh.matrixWorld);copy.updateMatrixWorld(true);
  const matingZ=(spindle.max.z+cannon.min.z)/2;
  const hits=new T.Raycaster(new T.Vector3(x,0,matingZ),new T.Vector3(direction,0,0)).intersectObject(copy);
  assert.ok(hits.length);return hits[0].point.x;
 };
 // The sleeve now rotates with its wheel; its polygonal bore can meet a
 // different sampling phase than the spindle. Bound the sub-micron chord gap.
 assert.ok(Math.abs(hitAt(node('centre-arbor'),.4,-1)-hitAt(node('cannon-pinion'),0,1))<.0005,'shaft land and sleeve bore must meet at their cylindrical fit');
});

test('central bearing clears both the stepped spindle and the cannon sleeve',()=>{
 const w=createWatch(T),s=makeCollisionScene(w);
 for(const rotating of ['centre-arbor','cannon-pinion'])for(const fixed of ['bearing-1-front','seat-1-front'])assert.equal(s.intersects(rotating,fixed),false,rotating+'/'+fixed);
});
