import {test} from 'node:test';
import assert from 'node:assert/strict';
const api=await import('../watch-drive.mjs').catch(()=>({}));
test('winding meshes share tooth module, contact radius and axial plane',()=>{
  assert.ok(api.WINDING,'shared winding specification exists');
  const map=new Map(api.WINDING.map(g=>[g.id,g]));
  for(const [a,b] of api.WINDING_MESHES){
    const A=map.get(a),B=map.get(b);
    assert.ok(Math.abs(Math.hypot(A.x-B.x,A.y-B.y)-A.radius-B.radius)<1e-8,`${a}/${b} distance`);
    assert.ok(Math.abs(A.radius/A.teeth-B.radius/B.teeth)<1e-8,`${a}/${b} module`);
    assert.equal(A.z,B.z,`${a}/${b} plane`);
  }
});
test('both rotor directions wind the arbor, and barrel motion spends stored wind',()=>{
  assert.equal(typeof api.createSpringDrive,'function');
  const d=api.createSpringDrive({initialTurns:0});
  d.rotateRotor(2); const first=d.state.charge;
  assert.ok(first>0); d.rotateRotor(-2);
  assert.ok(d.state.charge>first);
  d.consumeBarrel(d.state.charge/2);
  assert.ok(d.power()>0);
  d.consumeBarrel(100); assert.equal(d.power(),0);
  d.windArbor(2); assert.ok(d.power()>0);
  d.windArbor(10000); assert.ok(d.state.charge<=d.capacity);
});
test('support pillars clear the swept envelopes of all declared wheel planes',()=>{
  assert.equal(typeof api.clearanceReport,'function');
  assert.deepEqual(api.clearanceReport(),[]);
});
