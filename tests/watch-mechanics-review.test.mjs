import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createSpringDrive} from '../watch-drive.mjs';
import * as K from '../watch-kinematics.mjs';
const spring=await import('../watch-spring.mjs').catch(()=>({}));
test('seconds hand has a same-direction unity-ratio physical transmission to the centre',()=>{
 assert.ok(K.SECONDS_TRAIN?.length>=3);
 const gs=K.SECONDS_TRAIN,last=gs.at(-1),fourth=K.TRAIN.find(g=>g.id==='fourth');
 assert.equal(gs[0].x,fourth.x);assert.equal(gs[0].y,fourth.y);assert.equal(last.x,0);assert.equal(last.y,0);
 assert.equal(gs[0].teeth,last.teeth);
 for(let i=1;i<gs.length;i++){const a=gs[i-1],b=gs[i];assert.ok(Math.abs(Math.hypot(a.x-b.x,a.y-b.y)-a.radius-b.radius)<1e-8);assert.equal(a.z,b.z);assert.ok(Math.abs(a.radius/a.teeth-b.radius/b.teeth)<1e-10);}
 const a=K.secondsAngles(.2),b=K.secondsAngles(.8);assert.ok(Math.abs(b[last.id]-a[last.id]-.6)<1e-9);
});
test('spring preserves ribbon length and radial spacing over the full reserve',()=>{
 assert.equal(typeof spring.springCurve,'function');
 for(const turns of [0,1,4,6,8.75]){const ps=spring.springCurve(2,turns*2*Math.PI);let length=0;for(let i=1;i<ps.length;i++)length+=Math.hypot(ps[i].x-ps[i-1].x,ps[i].y-ps[i-1].y);assert.ok(Math.abs(length-spring.SPRING_LENGTH)<.001,`${turns}: ${length}`);const N=8+turns;for(let i=0;i<ps.length-Math.ceil((ps.length-1)/N);i++){const j=i+(ps.length-1)/N,k=Math.floor(j),f=j-k,r=ps[k].r*(1-f)+ps[Math.min(k+1,ps.length-1)].r*f;assert.ok(r-ps[i].r>.045);}assert.ok(Math.abs(ps[0].r-.52)<1e-8);assert.ok(Math.abs(ps.at(-1).r-3.65)<1e-8);}
});
test('spring limits initialization, engages clutch after backlash and accounts for bridle slip',()=>{
 const d=createSpringDrive({initialTurns:99});assert.equal(d.state.charge,d.capacity);
 d.windArbor(1);assert.ok(d.state.slip>0);assert.ok(Math.abs(d.state.arbor-d.state.barrel-d.state.slip-d.state.charge)<1e-9);
 const e=createSpringDrive({initialTurns:0});e.rotateRotor(.001);assert.equal(e.state.charge,0);e.rotateRotor(1);assert.ok(e.state.charge>0);const q=e.state.charge;e.rotateRotor(-.001);assert.equal(e.state.charge,q);e.rotateRotor(-1);assert.ok(e.state.charge>q);
 e.consumeBarrel(1e6);assert.equal(e.state.charge,0);const barrel=e.state.barrel;e.consumeBarrel(1);assert.equal(e.state.barrel,barrel);
 assert.throws(()=>createSpringDrive({initialTurns:NaN}));
});

test('rendered seconds transmission and hollow central support exist',async()=>{
 const T=await import('../vendor/three.module.js'),{createWatch}=await import('../watch-model.mjs');const w=createWatch(T),node=id=>w.parts.find(p=>p.id===id)?.node;
 for(const g of K.SECONDS_TRAIN)assert.ok(node(g.id),g.id);
 assert.ok(node('seconds-staff'));w.animate(0);const a=node('seconds-output').rotation.z;w.animate(1);assert.ok(Math.abs(node('seconds-output').rotation.z-a)>0);
 w.root.updateMatrixWorld(true);
 const shaft=node('centre-arbor');shaft.material.side=T.DoubleSide;
 const throughBore=new T.Raycaster(new T.Vector3(0,0,4),new T.Vector3(0,0,-1));
 assert.equal(throughBore.intersectObject(shaft).length,0,'central seconds bore must stay open');
});

test('central seconds shaft clears the concentric hour/minute tubes and bearings',async()=>{
 const T=await import('../vendor/three.module.js'),{createWatch}=await import('../watch-model.mjs'),{makeCollisionScene}=await import('../scripts/watch-collision.mjs');const w=createWatch(T),s=makeCollisionScene(w);
 // The rear jewel is mounted in the centre bridge. There must not also be
 // a duplicate plate jewel occupying that seat.
 assert.ok(!w.parts.some(p=>p.id==='bearing-1-back'));
 const hits=['centre-arbor','centre','centre-pinion','cannon-pinion','cannon-wheel','hour-wheel','bearing-1-front','seat-1-front','centre-bridge-jewel','centre-bridge-seat','centre-endshake-collar'].filter(id=>s.intersects('seconds-staff',id));assert.deepEqual(hits,[]);
});

test('spring has no radial kink at the arbor and rejects invalid resolution',()=>{
 for(const charge of [0,4*Math.PI*2,8.75*Math.PI*2]){const p=spring.springCurve(0,charge);assert.ok(p[1].r-p[0].r<.01);assert.ok(p.at(-1).r-p.at(-2).r<.01);}
 for(const n of [0,NaN,Infinity,10.5])assert.throws(()=>spring.springCurve(0,0,n));
});

test('tiny reversal consumes only actual clutch backoff and callers cannot corrupt drive state',()=>{
 const d=createSpringDrive({initialTurns:1});d.rotateRotor(1);const q=d.state.charge;d.rotateRotor(-.001);d.rotateRotor(.011);assert.ok(d.state.charge>q);
 assert.throws(()=>{d.state.charge=NaN;});assert.ok(Number.isFinite(d.state.charge));
 const a=d.angles()['ratchet-wheel'];d.rotateRotor(.1);assert.ok(Math.abs(d.angles()['ratchet-wheel']-d.state.arbor)<1e-9);assert.ok(d.angles()['ratchet-wheel']>a);
});
