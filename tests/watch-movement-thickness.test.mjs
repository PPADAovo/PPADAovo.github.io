import {test} from 'node:test';
import assert from 'node:assert/strict';
import * as T from '../vendor/three.module.js';
import {createWatch} from '../watch-model.mjs';
import {makeCollisionScene} from '../scripts/watch-collision.mjs';
const categories=new Set(['plate','train','balance','bridges','automatic','keyless']);
const handPosts=new Set(['seconds-staff','cannon-pinion','hour-hand-tube']);

test('movement body is a compact stack with the stem at the case crown axis',()=>{
 const w=createWatch(T),byId=new Map(w.parts.map(p=>[p.id,p.node]));w.root.updateMatrixWorld(true);
 const box=new T.Box3();
 for(const p of w.parts)if(categories.has(p.category)&&!handPosts.has(p.id))box.union(new T.Box3().setFromObject(p.node));
 const thickness=box.max.z-box.min.z;
 assert.ok(thickness>5.3&&thickness<5.9,`rotor-free body thickness ${thickness}`);
 assert.ok(Math.abs(byId.get('stem').getWorldPosition(new T.Vector3()).z-byId.get('crown').getWorldPosition(new T.Vector3()).z)<1e-8);
 w.pose(1);assert.equal(byId.get('mainplate').material.opacity,.2);
});

test('three concentric hand posts reach the unchanged hands without rubbing one another',()=>{
 const w=createWatch(T),byId=new Map(w.parts.map(p=>[p.id,p.node]));w.root.updateMatrixWorld(true);
 for(const [id,z] of [['seconds-staff',4.3],['cannon-pinion',3.95],['hour-hand-tube',3.65]]){
  assert.ok(byId.has(id),id);const b=new T.Box3().setFromObject(byId.get(id));
  assert.ok(Math.abs(b.max.z-z)<1e-4,`${id} reaches its hand: ${b.max.z}`);
 }
 const collision=makeCollisionScene(w);
 for(const pair of [['hour-hand-tube','cannon-pinion'],['hour-hand-tube','seconds-staff'],['hour-hand-tube','cannon-wheel']])
  assert.equal(collision.intersects(...pair),false,pair.join('/'));
 const withDial=makeCollisionScene({root:w.root,parts:w.parts.map(p=>p.id==='dial'?{...p,category:'plate'}:p)});
 for(const id of ['seconds-staff','cannon-pinion','hour-hand-tube'])assert.equal(withDial.intersects(id,'dial'),false,`${id} clears the dial bore`);
 const hour=byId.get('hour-wheel'),pinion=byId.get('minute-pinion');
 const hourPlane=hour.localToWorld(new T.Vector3()),pinionPlane=pinion.localToWorld(new T.Vector3());
 assert.ok(Math.abs(hourPlane.z-pinionPlane.z)<1e-10,'the moved hour reduction pair keeps a shared contact plane');
 const shoulder=new T.Box3().setFromObject(pinion),minuteWheel=new T.Box3().setFromObject(byId.get('minute-wheel'));
 assert.ok(shoulder.min.z<minuteWheel.max.z,'compound minute pinion stays joined to its wheel');
 const tube=byId.get('hour-hand-tube'),wheel=byId.get('hour-wheel');
 w.setTime(new Date(2026,0,1,0,0,0));const before=[tube.rotation.z,wheel.rotation.z];
 w.setTime(new Date(2026,0,1,1,0,0));
 assert.ok(Math.abs((tube.rotation.z-before[0])-(wheel.rotation.z-before[1]))<1e-10);
 assert.ok(Math.abs(tube.rotation.z-before[0])>.1);
});
