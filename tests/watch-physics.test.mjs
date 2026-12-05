import { test } from "node:test";
import assert from "node:assert/strict";
import { createTrainSim } from "../watch-physics.mjs";
const run = (sim, seconds, speed = 1) => {
  for (let t = 0; t < seconds; t += 0.05) sim.advance(0.05, speed);
};
test("태엽 힘이 걸리면 유격이 메워지고 초당 8박자로 간다", () => {
  const sim = createTrainSim();
  run(sim, 6);
  const b = sim.state.beats;
  run(sim, 5);
  assert.ok(Math.abs((sim.state.beats - b) / 5 - 8) < 0.3);
  for (const g of sim.gaps()) assert.ok(g < 0.005 && g > -0.013, "이가 유격 안에 있고, 겹침은 풀이 오차(이스케이프 각도로 0.3도 미만) 안이다");
});
test("이스케이프 휠은 한 박자에 반 이씩만 나아간다", () => {
  const sim = createTrainSim();
  run(sim, 8);
  assert.ok(sim.escape() <= sim.state.lock + 1e-9);
  assert.ok(Math.abs(sim.escape() - sim.state.beats * (Math.PI / 15)) < Math.PI / 15 + 1e-6);
});
test("태엽 힘을 끊으면 밸런스가 잦아들고 박자가 멈춘다", () => {
  const sim = createTrainSim();
  run(sim, 6);
  sim.setPower(0);
  run(sim, 20);
  const b = sim.state.beats;
  run(sim, 3);
  assert.equal(sim.state.beats, b);
  assert.ok(Math.abs(sim.state.bal) < 0.05);
});


test('invalid solver inputs are rejected and huge elapsed times remain bounded',()=>{
 for(const opt of [{step:0},{trainDamping:-1},{efficiency:1.2},{mass:[0,1,1,1,1]},{bal:NaN}])assert.throws(()=>createTrainSim(opt));
 const s=createTrainSim({maxSteps:40});assert.throws(()=>s.kick(NaN));assert.throws(()=>s.setPower(Infinity));assert.equal(s.advance(1e10,1),40);assert.ok(Number.isFinite(s.state.bal));
});
test('tiny motion from rest cannot bypass pallet unlocking',()=>{
 const s=createTrainSim({bal:0,balV:0,power:1});s.kick(.03);s.advance(.05);assert.equal(s.state.beats,0);
});

test('unpowered contact solving never increases total mechanical energy',()=>{
 const s=createTrainSim({power:0,bal:3});assert.equal(typeof s.energy,'function');let before=s.energy();for(let i=0;i<4000;i++){s.advance(1/4000);const after=s.energy();assert.ok(after<=before+1e-7);before=after;}
});

test('energy decays through live contacts after winding power is removed',()=>{
 const s=createTrainSim();s.advance(.3);s.setPower(0);let E=s.energy();for(let i=0;i<8000;i++){s.advance(1/4000);const next=s.energy();assert.ok(next<=E+1e-7);E=next;}
});

test('barrel cannot overrun the available spring angle',()=>{
 const s=createTrainSim();assert.equal(typeof s.setBarrelLimit,'function');s.setBarrelLimit(.0001);for(let i=0;i<100;i++)s.advance(.05);assert.ok(s.angles()['barrel-wheel']<=.0001+1e-10);
});
