import {test} from 'node:test';
import assert from 'node:assert/strict';
import * as T from '../vendor/three.module.js';
import {createWatch} from '../watch-model.mjs';
import {makeCollisionScene} from '../scripts/watch-collision.mjs';

test('exploding exposes the winding train through plate faces while preserving the rotor weight',()=>{
 const w=createWatch(T),n=id=>w.parts.find(p=>p.id===id).node;
 w.pose(1);
 assert.equal(n('rotor-web').material.opacity,.2,'the slotted plate must reveal the winding train');
 assert.equal(n('rotor-weight').material.opacity,1,'the dense rim preserves the rotor silhouette');
 assert.equal(n('mainplate').material.opacity,.2);
 const web=n('rotor-web').geometry.parameters.shapes;
 assert.ok(web.holes.length>=4,'three actual arc openings and a bearing bore');
});

test('balance bridge supports both sides of the oscillator rather than a single cantilever',()=>{
 const w=createWatch(T),n=id=>w.parts.find(p=>p.id===id).node,bridge=n('balance-bridge');
 const pivot=n('balance-staff').position;
 bridge.geometry.computeBoundingBox();const b=bridge.geometry.boundingBox;
 assert.ok(b.min.x<pivot.x-3.8&&b.max.x>pivot.x+3.8,'two feet straddle the balance');
});

test('reference layout places the oscillator below the hub and reversing train above it',()=>{
 const w=createWatch(T),n=id=>w.parts.find(p=>p.id===id).node;
 assert.ok(Math.abs(n('balance-staff').position.x)<.8,'balance must sit on the lower radial axis');
 assert.ok(n('balance-staff').position.y< -8);
 for(const id of ['reverser-a','reverser-b'])assert.ok(n(id).position.y>0,'winding gear cluster belongs above the hub');
});

test('released balance stop spring includes a real finger at the balance rim',()=>{
 const w=createWatch(T),part=id=>w.parts.find(p=>p.id===id);
 assert.ok(part('balance-stop-spring'),'stop-seconds spring must not be omitted');
 assert.ok(part('balance-stop-finger'),'stop finger must reach the oscillator plane');
 const tip=new T.Box3().setFromObject(part('balance-stop-finger').node);
 const balance=new T.Box3().setFromObject(part('balance-wheel').node);
 assert.ok(tip.min.z<balance.max.z&&tip.max.z>balance.min.z);
});

test('bracelet stays one closed band: exploding moves it as a rigid loop behind the movement',()=>{
 const w=createWatch(T),band=w.parts.filter(p=>p.category==='bracelet');
 w.root.updateMatrixWorld(true);const before=band.map(p=>p.node.getWorldPosition(new T.Vector3()));
 w.pose(1);w.root.updateMatrixWorld(true);
 const shift=band[0].node.getWorldPosition(new T.Vector3()).sub(before[0]);
 band.forEach((p,i)=>assert.ok(p.node.getWorldPosition(new T.Vector3()).sub(before[i]).distanceTo(shift)<1e-8,p.id+' must not split away'));
 const clasp=new T.Box3().setFromObject(w.parts.find(p=>p.id==='clasp-cover').node),movement=new T.Box3().setFromObject(w.parts.find(p=>p.id==='mainplate').node);
 assert.ok(clasp.min.z>movement.max.z,'from the rear view the clasp sits behind the movement');
 w.pose(0);w.root.updateMatrixWorld(true);
 band.forEach((p,i)=>assert.ok(p.node.getWorldPosition(new T.Vector3()).distanceTo(before[i])<1e-8));
});

test('machined plate clears the stem and the stop finger through its full depth',()=>{
 const w=createWatch(T),s=makeCollisionScene(w);
 assert.deepEqual(s.hits((a,b)=>
  (a.owner==='mainplate'&&['stem','balance-stop-finger'].includes(b.owner))||
  (b.owner==='mainplate'&&['stem','balance-stop-finger'].includes(a.owner))),[]);
});
