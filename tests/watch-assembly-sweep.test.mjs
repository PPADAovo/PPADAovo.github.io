import {test} from 'node:test';import assert from 'node:assert/strict';
import * as T from '../vendor/three.module.js';import {createWatch}from'../watch-model.mjs';import{TRAIN,SECONDS_TRAIN}from'../watch-kinematics.mjs';import{WINDING}from'../watch-drive.mjs';import{makeCollisionScene}from'../scripts/watch-collision.mjs';
const moving=new Set([...TRAIN.flatMap(g=>[g.id,g.id+'-pinion']),...SECONDS_TRAIN.map(g=>g.id),...WINDING.map(g=>g.id),'hour-wheel','minute-wheel','minute-pinion','cannon-wheel','setting-wheel','intermediate-setting-wheel','winding-pinion','sliding-pinion','balance-wheel','rotor-weight','rotor-web','rotor-web-floor','rotor-wheel','pallet-fork','parachrom']);
// Explicit functional contacts, not arbitrary collision exclusions: pallet locks/impulse,
// banking stops, ratchet click and fixed hairspring attachment. Coaxial mounted fits
// have dedicated shaft/bore tests; this sweep tests unwanted cross-assembly contact.
const contacts=new Set(['escape/pallet-stone-0','escape/pallet-stone-1','ratchet-wheel/click','parachrom/hairspring-stud','pallet-fork/banking-pin-0','pallet-fork/banking-pin-1','impulse-jewel/pallet-fork']);
test('assembled/exploded moving assembly has no unintended cross-assembly surface intersections',()=>{
 const w=createWatch(T),scene=makeCollisionScene(w),out=new Set(),rotor=w.parts.find(p=>p.id==='rotor-weight').node.parent;
 // Integral bevels and the web/rim are nested meshes of the same rigid rotor.
 // Walk to the moving assembly so child bevels receive the same mounted-fit rule.
 const rigidAssembly=node=>{for(let p=node.parent;p&&p!==w.root;p=p.parent)if(p.isGroup&&!p.name)return p;return null;};
 for(let i=0;i<32;i++){w.pose(i%2);w.springDrive.rotateRotor((i<16?1:-1)*.31);w.wind(0);rotor.rotation.z=i*Math.PI/16;w.animate(i*.031);
 for(const [a,b]of scene.hits((a,b)=>{
  if(!moving.has(a.owner)&&!moving.has(b.owner))return false;
  if(contacts.has(a.owner+'/'+b.owner)||contacts.has(b.owner+'/'+a.owner))return false;
  if(a.owner===b.owner)return false;
  const assembly=rigidAssembly(a.node);if(assembly&&assembly===rigidAssembly(b.node))return false;
  const p=a.node.getWorldPosition(new T.Vector3()),q=b.node.getWorldPosition(new T.Vector3());if(!a.structural&&!b.structural&&Math.hypot(p.x-q.x,p.y-q.y)<1e-6)return false;
  return true;
 }))out.add(a+'/'+b);
 }
 assert.deepEqual([...out],[]);
});
