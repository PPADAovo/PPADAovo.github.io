import {test} from 'node:test';
import assert from 'node:assert/strict';
import * as T from '../vendor/three.module.js';
import * as detail from '../watch-detail-geometry.mjs';
import {createWatch} from '../watch-model.mjs';

function centres(g){
 const p=g.attributes.position,n=g.parameters.tubularSegments,r=g.parameters.radialSegments,points=[];
 for(let i=0;i<=n;i++){
  const c=new T.Vector3();for(let j=0;j<r;j++)c.add(new T.Vector3().fromBufferAttribute(p,i*(r+1)+j));
  points.push(c.divideScalar(r));
 }
 return points;
}

test('spring inner attachment follows the collet while the raised terminal stays fixed',()=>{
 assert.equal(typeof detail.updateOvercoilGeometry,'function');
 const g=detail.overcoilGeometry(T),rest=centres(g),positions=g.attributes.position.array,indices=g.index.array;
 for(const angle of [-3.5,-2.25,0,2.25,3.5]){
  detail.updateOvercoilGeometry(T,g,angle);const moved=centres(g);
  const inner=rest[0].clone().applyAxisAngle(new T.Vector3(0,0,1),angle);
  assert.ok(moved[0].distanceTo(inner)<1e-5,'inner attachment must follow the oscillating balance');
  assert.ok(moved.at(-1).distanceTo(rest.at(-1))<1e-5,'outer stud must not move');
  assert.strictEqual(g.attributes.position.array,positions,'update the buffer in place');
  assert.strictEqual(g.index.array,indices,'do not reconstruct topology every frame');
  for(let i=0;i<moved.length;i++)for(let j=i+25;j<moved.length;j++)
   assert.ok(moved[i].distanceTo(moved[j])>.038,`coil clearance at ${angle}`);
  assert.ok([...g.attributes.normal.array].every(Number.isFinite));
 }
});

test('watch animation deforms the spring instead of leaving its inner end stationary',()=>{
 const watch=createWatch(T),part=id=>watch.parts.find(p=>p.id===id).node;
 watch.animate(0);const spring=part('parachrom'),rest=centres(spring.geometry);
 const collet=part('hairspring-collet');collet.geometry.computeBoundingBox();
 const colletRadius=collet.geometry.boundingBox.max.x;
 assert.ok(rest[0].length()-spring.geometry.parameters.radius<=colletRadius,'spring ribbon reaches its collet attachment');
 watch.animate(.04);const moved=centres(spring.geometry),angle=part('balance-wheel').parent.rotation.z;
 const expected=rest[0].clone().applyAxisAngle(new T.Vector3(0,0,1),angle);
 assert.ok(moved[0].distanceTo(expected)<1e-5);
 assert.ok(moved[0].distanceTo(rest[0])>.1);
 assert.ok(moved.at(-1).distanceTo(rest.at(-1))<1e-5);
});
