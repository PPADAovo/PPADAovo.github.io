import {test} from 'node:test';
import assert from 'node:assert/strict';
import * as T from '../vendor/three.module.js';
import {createWatch} from '../watch-model.mjs';
import {WINDING,WINDING_MESHES,createSpringDrive} from '../watch-drive.mjs';

test('manual winding reaches the ratchet through the two missing transfer wheels',()=>{
 const byId=new Map(WINDING.map(g=>[g.id,g]));
 for(const id of ['intermediate-crown-wheel','winding-rocker-wheel'])assert.ok(byId.has(id),id+' is a real geared component');
 for(const [a,b] of [['crown-wheel','intermediate-crown-wheel'],['intermediate-crown-wheel','winding-rocker-wheel'],['winding-rocker-wheel','ratchet-wheel']]){
  assert.ok(WINDING_MESHES.some(p=>p.includes(a)&&p.includes(b)),a+'/'+b);
  const A=byId.get(a),B=byId.get(b);
  assert.ok(Math.abs(Math.hypot(A.x-B.x,A.y-B.y)-A.radius-B.radius)<1e-9);
  assert.equal(A.z,B.z);
 }
 assert.ok(!WINDING_MESHES.some(p=>p.includes('crown-wheel')&&p.includes('ratchet-wheel')),'the old direct shortcut is removed');
});

test('stem input winds through the manual train and automatic winding releases its rocker',()=>{
 const d=createSpringDrive({initialTurns:0});assert.equal(typeof d.windStem,'function');
 // The upper crown wheel cannot keep 36 teeth: at the fixed stem/barrel spacing it would
 // mesh the ratchet directly. With 32 teeth the stem-to-ratchet ratio is 12:36 x 32:48 = 2/9.
 d.windStem(4.5);assert.ok(Math.abs(d.state.charge-1)<1e-9,'12:36 bevel and 32:48 manual output give two-ninths of the stem input');
 assert.equal(d.state.manualEngaged,true);
 const before=d.angles()['manual-crown-wheel'];d.rotateRotor(2);
 assert.equal(d.state.manualEngaged,false);
 assert.ok(d.state.rockerAngle!==0);
 assert.equal(d.angles()['manual-crown-wheel'],before,'automatic output must not back-drive the crown');
});

test('manual transfer assembly contains its shaped rocker, stop and axial crown clutch',()=>{
 const w=createWatch(T),p=id=>w.parts.find(p=>p.id===id);
 for(const id of ['winding-rocker','winding-rocker-stop','crown-clutch-spring'])assert.ok(p(id),id);
 for(const id of ['crown-wheel','manual-crown-wheel']){
  const names=[];p(id).node.traverse(n=>names.push(n.name));
  assert.ok(names.some(n=>n.includes('clutch-face')),id+' has an opposed face clutch');
 }
 w.pose(1);assert.equal(p('winding-rocker').node.material.opacity,.2);
});
