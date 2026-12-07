import {test} from 'node:test';
import assert from 'node:assert/strict';
import * as T from '../vendor/three.module.js';
import {createWatch} from '../watch-model.mjs';
import {WINDING} from '../watch-drive.mjs';

function hit(node,x,y) {
 const probe=new T.Mesh(node.geometry,new T.MeshBasicMaterial({side:T.DoubleSide}));
 probe.updateMatrixWorld(true);
 return new T.Raycaster(new T.Vector3(x,y,10),new T.Vector3(0,0,-1)).intersectObject(probe,false).length>0;
}

test('outer bridges expose the central gear window while retaining the outer annulus',()=>{
 const w=createWatch(T),n=id=>w.parts.find(p=>p.id===id).node;
 const bridges=[n('barrel-bridge'),n('train-bridge')];
 assert.equal(bridges.some(b=>hit(b,8.3,0)),false,'inner window must not become a solid support deck');
 assert.equal(bridges.some(b=>hit(b,12,0)),true,'outer structural rim must remain');
});

test('central cover and upper winding arch have distinct openings around the rotor bearing',()=>{
 const w=createWatch(T),n=id=>w.parts.find(p=>p.id===id).node;
 const lower=n('automatic-bridge'),upper=n('automatic-upper-bridge');
 assert.equal(hit(lower,0,0),false,'rotor bearing clearance');
 assert.equal(hit(lower,3.2,0),true,'central C cover surrounds the bearing');
 assert.equal(hit(upper,3.2,0),false,'upper winding arch must not duplicate the central cover');
 assert.equal(hit(lower,0,Math.sign(n('balance-staff').position.y)*9.5),false,'balance opening');
});

test('the four winding pivot bores sit inside the raised arch with a supporting rim',()=>{
 const w=createWatch(T),arch=w.parts.find(p=>p.id==='automatic-upper-bridge').node;
 for(const id of ['rotor-intermediate-wheel','reverser-a','reverser-b','reduction-wheel']) {
  const g=WINDING.find(g=>g.id===id);
  assert.equal(hit(arch,g.x,g.y),false,id+' pivot bore must stay open');
  const supported=Array.from({length:8},(_,i)=>hit(arch,g.x+.7*Math.cos(i*Math.PI/4),g.y+.7*Math.sin(i*Math.PI/4))).filter(Boolean).length;
  assert.ok(supported>=6,id+' must have a surrounding bearing seat, not a floating pivot');
 }
});

test('balance bridge feet reach the outer support ledges with a broad curved seat',()=>{
 const w=createWatch(T),n=id=>w.parts.find(p=>p.id===id).node;
 const pivot=n('balance-staff').position,bridge=n('balance-bridge'),side=Math.sign(pivot.y);
 for(const sign of [-1,1]) {
  assert.equal(hit(bridge,pivot.x+sign*7.3,pivot.y-side*.6),true,'foot must reach the outer bridge ledge');
  assert.equal(hit(bridge,pivot.x+sign*6.2,pivot.y),true,'broad seat must connect foot and transverse bridge');
 }
});

test('balance recess has a real supporting wall and open pallet and stop-finger passages',()=>{
 const w=createWatch(T),n=id=>w.parts.find(p=>p.id===id).node;
 const pivot=n('balance-staff').position,plate=n('mainplate').clone(true);
 plate.updateMatrixWorld(true);
 const wallAt=(angle)=>new T.Raycaster(new T.Vector3(pivot.x+4.45*Math.cos(angle),pivot.y+4.45*Math.sin(angle),-2),new T.Vector3(0,0,1)).intersectObject(plate,true).some(h=>h.point.z<-.9);
 assert.equal(wallAt(-Math.sign(pivot.y)*Math.PI/2),true,'recess wall must rise from the mainplate beside the balance');
 const pallet=n('pallet-staff').position;
 assert.equal(wallAt(Math.atan2(pallet.y-pivot.y,pallet.x-pivot.x)),false,'pallet access must not be closed by the wall');
 assert.equal(wallAt(0),false,'stop-seconds finger needs its radial passage');
});

test('central bridge cutout follows the reference-handed balance location',()=>{
 const w=createWatch(T),n=id=>w.parts.find(p=>p.id===id).node;
 assert.ok(n('balance-staff').position.y< -8,'balance lies below the hub in the movement coordinate system');
 assert.equal(hit(n('automatic-bridge'),0,-6),false,'central cover must open toward the relocated balance');
 assert.equal(hit(n('automatic-bridge'),0,6),true,'opposite sector retains the broad central cover');
});
