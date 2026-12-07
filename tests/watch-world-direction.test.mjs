import {test} from 'node:test';
import assert from 'node:assert/strict';
import * as T from '../vendor/three.module.js';
import {createWatch} from '../watch-model.mjs';
const angle=node=>{node.updateWorldMatrix(true,false);const d=new T.Vector3(1,0,0).transformDirection(node.matrixWorld);return Math.atan2(d.y,d.x);};
const wrap=x=>Math.atan2(Math.sin(x),Math.cos(x));

test('rear-view stem and balance preserve the photographed handedness without a reflected parent',()=>{
  const w=createWatch(T),n=id=>w.parts.find(p=>p.id===id).node;
  w.root.rotation.y=Math.PI;w.root.updateMatrixWorld(true);
  const s=n('stem').getWorldPosition(new T.Vector3()),b=n('balance-staff').getWorldPosition(new T.Vector3());
  assert.ok(s.x*b.y-s.y*b.x>0,'stem-to-balance orientation is positive in the photographed rear view');
  assert.ok(n('seconds-staff').matrixWorld.determinant()>0,'moving mechanism uses a proper transform');
});

test('second hand and its physical staff advance together clockwise before and after a rear camera rotation',()=>{
  const w=createWatch(T),staff=w.parts.find(p=>p.id==='seconds-staff').node;
  for(const view of [0,Math.PI]){
    w.root.rotation.y=view;w.setTime(new Date(2026,11,7,12,0,0));w.animate(0);
    const before=[angle(w.hands.second),angle(staff)];w.animate(1);
    const hand=wrap(angle(w.hands.second)-before[0]),shaft=wrap(angle(staff)-before[1]);
    assert.ok(Math.abs(hand-shaft)<1e-9,'hand and shaft have the same world-space angular increment');
    assert.ok(Math.abs(Math.abs(hand)-Math.PI/30)<1e-9,'one elapsed second advances one sixtieth of a turn');
    assert.ok(view===0?hand<0:hand>0,'camera reversal changes both projected directions together');
  }
});

test('asymmetric escape teeth retain their reference phase relative to the rigidly relocated pallet',()=>{
  const w=createWatch(T),n=id=>w.parts.find(p=>p.id===id).node;
  w.animate(0);
  const relative=n('escape').rotation.z-n('pallet-fork').parent.rotation.z;
  assert.ok(Math.abs(wrap(relative-(-25071.288185755624-.9984887180205094)))<1e-8);
  const before=n('escape').rotation.z,pinion=n('escape-pinion').rotation.z;w.animate(1);
  assert.ok(Math.abs((n('escape').rotation.z-before)-(n('escape-pinion').rotation.z-pinion))<1e-9,'a fixed tooth clocking offset does not decouple the shaft');
});
