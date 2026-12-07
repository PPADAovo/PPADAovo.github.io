import {test} from 'node:test';
import assert from 'node:assert/strict';
import * as T from '../vendor/three.module.js';
import {createWatch} from '../watch-model.mjs';
import {WINDING,ROCKER,rockerCentre} from '../watch-drive.mjs';
import {makeCollisionScene} from '../scripts/watch-collision.mjs';

const tip=g=>g.radius*(1+1.44/g.teeth);
const spec=id=>WINDING.find(g=>g.id===id);
const child=(node,name)=>{let out=null;node.traverse(n=>{if(n.name===name)out=n;});assert.ok(out,name);return out;};
const box=n=>new T.Box3().setFromObject(n);

test('upper crown wheel no longer meshes the ratchet directly',()=>{
 const c=spec('crown-wheel'),r=spec('ratchet-wheel');
 assert.ok(Math.hypot(c.x-r.x,c.y-r.y)-tip(c)-tip(r)>.04,'tooth tips must clear');
});

test('opposed axial clutch faces interlock with running clearance and turn together',()=>{
 const w=createWatch(T),n=id=>w.parts.find(p=>p.id===id).node;w.root.updateMatrixWorld(true);
 const upper=child(n('crown-wheel'),'upper-crown-clutch-face'),lower=child(n('manual-crown-wheel'),'lower-crown-clutch-face');
 const s=makeCollisionScene(w);
 const hit=()=>s.hits((a,b)=>[a.node,b.node].includes(upper)&&[a.node,b.node].includes(lower)).length;
 assert.ok(box(lower).min.z<box(upper).max.z-.05,'sawtooth faces overlap axially (engaged), not a floating gap');
 for(let i=0;i<12;i++){w.wind(i*.07);assert.equal(hit(),0,'faces never penetrate at step '+i);
  assert.ok(Math.abs(n('crown-wheel').rotation.z-n('manual-crown-wheel').rotation.z)<1e-12);}
});

test('clutch spring is held between the arbor retaining ring and the upper crown wheel',()=>{
 const w=createWatch(T),n=id=>w.parts.find(p=>p.id===id).node;w.root.updateMatrixWorld(true);
 const spring=box(n('crown-clutch-spring')),ring=box(child(n('manual-crown-wheel'),'crown-retaining-ring')),wheel=box(n('crown-wheel'));
 assert.ok(wheel.min.z-spring.max.z>0&&wheel.min.z-spring.max.z<.01);
 assert.ok(spring.min.z-ring.max.z>0&&spring.min.z-ring.max.z<.01);
});

test('automatic winding swings the rocker wheel clear of the ratchet onto its stop; stem winding returns it',()=>{
 const w=createWatch(T),n=id=>w.parts.find(p=>p.id===id).node,s=makeCollisionScene(w),r=spec('ratchet-wheel'),wheel=spec('winding-rocker-wheel');
 w.springDrive.rotateRotor(3);w.wind(0);w.root.updateMatrixWorld(true);
 assert.equal(w.springDrive.state.manualEngaged,false);
 const p=n('winding-rocker-wheel').position;
 assert.ok(Math.hypot(p.x-r.x,p.y-r.y)-tip(r)-tip(wheel)>=.045,'released tips clear the ratchet');
 const i=spec('intermediate-crown-wheel');assert.ok(Math.abs(Math.hypot(p.x-i.x,p.y-i.y)-i.radius-wheel.radius)<1e-9,'planet stays meshed with the intermediate');
 for(const other of ['ratchet-wheel','intermediate-crown-wheel','winding-rocker-stop'])assert.equal(s.intersects('winding-rocker-wheel',other),false,other);
 assert.equal(s.intersects('winding-rocker','winding-rocker-stop'),false);
 const tail=box(n('winding-rocker')),stop=box(n('winding-rocker-stop'));
 assert.ok(tail.intersectsBox(stop.clone().expandByScalar(.03)),'released rocker tail banks against its stop pin');
 for(let k=0;k<20;k++){w.springDrive.rotateRotor(k%2?-.3:.3);w.wind(0);assert.equal(s.intersects('winding-rocker-wheel','ratchet-wheel'),false,'overrun phase '+k);}
 w.wind(.5);w.root.updateMatrixWorld(true);
 assert.equal(w.springDrive.state.manualEngaged,true);
 const e=rockerCentre(0);assert.ok(Math.hypot(n('winding-rocker-wheel').position.x-e.x,n('winding-rocker-wheel').position.y-e.y)<1e-12);
 assert.equal(s.intersects('winding-rocker-wheel','ratchet-wheel'),false);
 assert.ok(ROCKER.release<0);
});
