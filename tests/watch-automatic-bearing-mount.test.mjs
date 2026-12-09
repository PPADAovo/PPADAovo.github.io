import {test} from 'node:test';
import assert from 'node:assert/strict';
import * as T from '../vendor/three.module.js';
import {createWatch} from '../watch-model.mjs';

const upperAxes=['rotor-intermediate-wheel','reverser-a','reverser-b','reduction-wheel'];

test('four upper winding jewels and their seats are mounted at the arch face',()=>{
 const w=createWatch(T),n=id=>w.parts.find(p=>p.id===id).node;
 w.root.updateMatrixWorld(true);
 // Stones shown through the rotor window sit in the automatic cover or its inner plate; the
 // reduction-wheel stone stays in the upper bridge.
 const plateOf=id=>{if(id==='reduction-wheel')return 'automatic-upper-bridge';const c=n(id+'-bearing').getWorldPosition(new T.Vector3());return Math.hypot(c.x,c.y)>6?'automatic-cover-bridge':'automatic-inner-plate';};
 for(const id of upperAxes) {
  const arch=new T.Box3().setFromObject(n(plateOf(id)));
  const ruby=new T.Box3().setFromObject(n(id+'-bearing'));
  const seat=new T.Box3().setFromObject(n(id+'-winding-seat'));
  assert.ok(ruby.min.z<=arch.min.z+.025&&ruby.max.z>=arch.min.z+.035,id+' ruby must enter the upper bridge face');
  assert.ok(seat.min.z<=arch.min.z+.025&&seat.max.z>=arch.min.z+.035,id+' metal setting must enter the upper bridge face');
  assert.ok(ruby.max.z<arch.max.z+.025,id+' ruby must not float deep behind the arch');
 }
});

test('upper winding staffs reach the jewels with thin pivots that terminate inside the setting',()=>{
 const w=createWatch(T),n=id=>w.parts.find(p=>p.id===id).node;
 w.root.updateMatrixWorld(true);
 for(const id of upperAxes) {
  const jewel=n(id+'-bearing'),shaft=n(id+'-winding-shaft');
  const rubyBox=new T.Box3().setFromObject(jewel),shaftBox=new T.Box3().setFromObject(shaft);
  assert.ok(shaftBox.min.z<rubyBox.max.z-.04,id+' pivot must reach its jewel');
  assert.ok(shaftBox.min.z>=rubyBox.min.z-.02,id+' pivot must not protrude through the visible jewel face');
  const c=jewel.getWorldPosition(new T.Vector3()),z=(rubyBox.min.z+rubyBox.max.z)/2;
  const hits=new T.Raycaster(new T.Vector3(c.x+1,c.y,z),new T.Vector3(-1,0,0)).intersectObject(shaft,false);
  assert.ok(hits.length,id+' has a continuous pivot inside the hole jewel');
  const radius=1-hits[0].distance;
  assert.ok(radius>.025&&radius<.12,id+' pivot must clear the jewel bore');
 }
});
