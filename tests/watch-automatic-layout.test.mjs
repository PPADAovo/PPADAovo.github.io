import {test} from 'node:test';
import assert from 'node:assert/strict';
import {WINDING,WINDING_MESHES,createSpringDrive} from '../watch-drive.mjs';
import {TRAIN} from '../watch-kinematics.mjs';

test('rotor intermediate leaves a physical passage for the reversing pivot to its upper bridge',()=>{
  const input=WINDING.find(g=>g.id==='rotor-intermediate-wheel'),axis=WINDING.find(g=>g.id==='reverser-a');
  const tip=input.radius+.72*2*input.radius/input.teeth;
  assert.ok(Math.hypot(input.x-axis.x,input.y-axis.y)-tip>.065+.02,'full swept tooth rim clears the .065 mm upper pivot and a running margin');
});

test('rotor input crosses a compound intermediate before either reversing clutch',()=>{
  const map=new Map(WINDING.map(g=>[g.id,g]));
  const input=map.get('rotor-intermediate-wheel'),pinion=map.get('rotor-intermediate-pinion');
  assert.ok(input&&pinion,'physical compound input wheel and pinion are present');
  assert.equal(input.x,pinion.x);assert.equal(input.y,pinion.y);
  assert.ok(input.z<pinion.z,'input teeth and its output pinion occupy separate planes');
  for(const pair of [['rotor-pinion','rotor-intermediate-wheel'],['rotor-intermediate-pinion','reverser-a']])
    assert.ok(WINDING_MESHES.some(p=>p[0]===pair[0]&&p[1]===pair[1]),pair.join('/'));
  const d=createSpringDrive({initialTurns:0,clutchBacklash:0}),before=d.angles();d.rotateRotor(1);const after=d.angles();
  assert.ok(Math.abs(after['rotor-intermediate-wheel']-before['rotor-intermediate-wheel']+24/48)<1e-10);
  assert.ok(Math.abs(after['reverser-a']-before['reverser-a']-24/48*6/32)<1e-10);
});

test('a complete input path winds either direction without creating or losing spring energy',()=>{
  const d=createSpringDrive({initialTurns:0,clutchBacklash:0});
  d.rotateRotor(40);const one=40*(24/48)*(6/32)*(6/52)*(20/44)*(44/48);
  assert.ok(Math.abs(d.state.charge-one)<1e-10,'new compound reduction is applied to stored energy');
  d.rotateRotor(-40);assert.ok(Math.abs(d.state.charge-2*one)<1e-10);
  d.consumeBarrel(one/2);assert.ok(Math.abs(d.state.charge-1.5*one)<1e-10);
  assert.ok(Math.abs(d.state.arbor-d.state.barrel-d.state.slip-d.state.charge)<1e-10);
});

test('photograph-based automatic axes remain separate from the hidden barrel and the central train stays connected',()=>{
  const a=WINDING.find(g=>g.id==='automatic-intermediate'),b=TRAIN[0],c=TRAIN[1];
  assert.ok(a.y>6.6&&a.x>3,'large visible transfer belongs near the upper outer quadrant');
  assert.ok(Math.hypot(a.x-b.x,a.y-b.y)>3,'visible transfer is not relabelled as the barrel');
  assert.ok(Math.hypot(c.x,c.y)<1e-8,'repositioning the hidden barrel does not move the centre wheel');
  assert.ok(Math.abs(Math.hypot(b.x-c.x,b.y-c.y)-b.radius-c.pinionRadius)<1e-8);
  const manual=WINDING.find(g=>g.id==='manual-crown-wheel');
  assert.ok(Math.abs(manual.x-8.564608587496341)<1e-9&&manual.y===0,'existing manual winding stem remains connected');
});
