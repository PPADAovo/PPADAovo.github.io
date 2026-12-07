import {test} from 'node:test';
import assert from 'node:assert/strict';
import * as T from '../vendor/three.module.js';
import {createWatch} from '../watch-model.mjs';
import {makeCollisionScene} from '../scripts/watch-collision.mjs';

test('reverser inner ratchet belongs to its independent output while the retaining disc follows input',()=>{
 const w=createWatch(T),node=id=>w.parts.find(p=>p.id===id).node;
 for(const id of ['reverser-a','reverser-b']){
  assert.equal(node(id+'-inner-ratchet').parent,node(id+'-output'));
  assert.equal(node(id+'-cage').parent,node(id));
  assert.notEqual(node(id).material.color.getHex(),node(id+'-cage').material.color.getHex(),'only the retaining disc is red');
 }
 const angles=id=>{w.root.updateMatrixWorld(true);const q=node(id).getWorldQuaternion(new T.Quaternion());return new T.Euler().setFromQuaternion(q).z;};
 const before=[angles('reverser-a'),angles('reverser-a-inner-ratchet')];
 w.springDrive.rotateRotor(3);w.wind(0);
 const inputDelta=angles('reverser-a')-before[0],outputDelta=angles('reverser-a-inner-ratchet')-before[1];
 assert.ok(inputDelta*outputDelta<0,'the overrunning input and output turn in opposite directions');
});

test('overrunning pawls pivot without penetrating the independent sawtooth ratchet through a full tooth cycle',()=>{
 const w=createWatch(T),node=id=>w.parts.find(p=>p.id===id).node,scene=makeCollisionScene(w),min=[Infinity,Infinity],max=[-Infinity,-Infinity];
 for(let i=0;i<=64;i++){
  w.springDrive.rotateRotor(.14);w.wind(0);
  for(const [j,id]of ['reverser-a','reverser-b'].entries()){
   const pawl=node(id+'-pawl-0');min[j]=Math.min(min[j],pawl.rotation.z);max[j]=Math.max(max[j],pawl.rotation.z);
   for(let p=0;p<3;p++)assert.equal(scene.intersects(id+'-inner-ratchet',id+'-pawl-'+p),false,`${id} pawl ${p} phase ${i}`);
  }
 }
 assert.ok(max[0]-min[0]>.05,'freewheeling pawls articulate over the tooth ramp');
 assert.ok(max[1]-min[1]<.02,'engaged pawls keep a stable angle after initial backlash');
});
