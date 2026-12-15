import { test } from "node:test";
import assert from "node:assert/strict";
import * as T from "../vendor/three.module.js";
const api = await import("../watch-model.mjs").catch(() => ({}));
function build() {
  assert.equal(
    typeof api.createWatch,
    "function",
    "watch model must be available",
  );
  return api.createWatch(T);
}
test("every selectable component maps to one registered physical part with finite geometry", () => {
  const w = build(),
    ids = new Set();
  for (const p of w.parts) {
    assert.ok(!ids.has(p.id));
    ids.add(p.id);
    assert.ok(p.name);
    assert.ok(p.source);
    assert.ok(p.node.parent);
    const b = new T.Box3().setFromObject(p.node);
    assert.ok(!b.isEmpty());
    assert.ok([...b.min.toArray(), ...b.max.toArray()].every(Number.isFinite));
  }
  assert.ok(w.parts.length > 100);
});
test("exploding then assembling restores every part without drift", () => {
  const w = build();
  w.pose(0, 0);
  w.root.updateMatrixWorld(true);
  const original = w.parts.map((p) => p.node.getWorldPosition(new T.Vector3()));
  w.pose(1, 0);
  w.root.updateMatrixWorld(true);
  assert.ok(
    w.parts.some(
      (p, i) =>
        p.node.getWorldPosition(new T.Vector3()).distanceTo(original[i]) > 10,
    ),
  );
  w.pose(0, 0);
  w.root.updateMatrixWorld(true);
  w.parts.forEach((p, i) =>
    assert.ok(
      p.node.getWorldPosition(new T.Vector3()).distanceTo(original[i]) < 1e-8,
      p.id,
    ),
  );
});

test("exploded train stays meshed while dial and back clear the movement", () => {
  const w = build();
  const wheel = w.parts.find((p) => p.id === "fourth").node;
  const escape = w.parts.find((p) => p.id === "escape").node;
  const pos = (n) => n.getWorldPosition(new T.Vector3());
  w.root.updateMatrixWorld(true);
  const distance = pos(wheel).distanceTo(pos(escape));
  w.pose(1);
  w.root.updateMatrixWorld(true);
  assert.ok(Math.abs(pos(wheel).distanceTo(pos(escape)) - distance) < 1e-9);
  const dial = w.layers.find((l) => l.id === "dial").node;
  const back = w.layers.find((l) => l.id === "back").node;
  // Withdraw axially before translating the covers, clearing the hands,
  // sealing lips and the new, deeper screw-down threaded rim.
  w.pose(.36);
  assert.deepEqual(dial.position.toArray().map(v=>v||0),[0,0,4.5]);
  assert.deepEqual(back.position.toArray(),[0,0,-8]);
  w.pose(1);
  // The final travel tilts both covers to reveal their cross sections.
  // The tilted rims must still clear the assembled case on either side.
  assert.deepEqual(dial.position.toArray(),[-86,0,8]);
  assert.deepEqual(back.position.toArray(),[55,0,-11.6]);
  w.root.updateMatrixWorld(true);
  const box=node=>new T.Box3().setFromObject(node,true);
  const body=box(w.layers.find(l=>l.id==='case').node);
  assert.ok(box(back).min.x>body.max.x);
  assert.ok(box(dial).max.x<body.min.x);
  for (const id of ["crystal", "bezel", "hands"]) {
    const front = w.layers.find(l => l.id === id).node;
    assert.deepEqual(front.position.toArray(), dial.position.toArray());
  }
  // 톱니가 있는 층끼리는 바짝 붙어 있다(층 사이 3mm 이하)
  const z = (id) => w.layers.find((l) => l.id === id).node.position.z;
  for (const [a, b] of [["keyless", "plate"], ["plate", "train"], ["train", "bridges"], ["bridges", "automatic"]]) assert.ok(Math.abs(z(a) - z(b)) <= 3);
});
test("inspection changes structural opacity but leaves hands and wheels opaque and restores solid steel", () => {
  const w = build();
  w.inspect(true);
  assert.ok(
    w.parts
      .filter((p) => p.structural)
      .every((p) => p.node.material.opacity < 0.4),
  );
  assert.ok(
    w.parts
      .filter((p) => ["train","hands"].includes(p.category) && !p.structural)
      .every((p) => [].concat(p.node.material).every(m=>m.opacity===1 && !m.transparent)),
  );
  w.inspect(false);
  assert.ok(
    w.parts
      .filter((p) => p.structural)
      .every((p) => p.node.material.opacity === 1),
  );
});

test("exploded support plates are 80 percent transparent and rotor remains centred", () => {
  const w = build();
  w.pose(1);
  for (const id of ['mainplate','barrel-bridge','train-bridge','balance-bridge','automatic-bridge']) {
    const m = w.parts.find(p=>p.id===id).node.material;
    assert.equal(m.opacity,.2,id);
    assert.equal(m.depthWrite,false,id);
  }
  const rotor=w.layers.find(l=>l.id==='rotor').node;
  assert.equal(rotor.position.x,0);
  assert.ok(Math.abs(rotor.position.z)<3);
});

test("reverser internals follow their driving wheel and bracelet pins follow curved links", () => {
  const w = build(), node=id=>w.parts.find(p=>p.id===id).node;
  const wheel=node('reverser-a'), pawl=node('reverser-a-pawl-0');
  assert.equal(pawl.parent,wheel);
  w.root.updateMatrixWorld(true);
  const before=pawl.getWorldPosition(new T.Vector3());
  w.springDrive.rotateRotor(1); w.wind(0);
  w.root.updateMatrixWorld(true);
  assert.ok(pawl.getWorldPosition(new T.Vector3()).distanceTo(before)>.01);
  for(const sign of [-1,1]) {
    const gaps=[];
    const rows=w.parts.filter(p=>p.id.startsWith(`link-pin-${sign}-`)).length;
    assert.ok(rows>=8,'a full three-piece bracelet run');
    for(let row=0;row<rows;row++) {
      const link=node(`link-${sign}-${row}-0`),pin=node(`link-pin-${sign}-${row}`);
      const expected=new T.Vector3(0,0,.8).applyEuler(link.rotation).add(link.position);
      assert.ok(pin.position.distanceTo(expected)<1e-8);
      if(row)gaps.push(link.position.distanceTo(node(`link-${sign}-${row-1}-0`).position));
    }
    // Equal spacing along the curved path: chords differ only by curvature (<1.5%).
    assert.ok(Math.max(...gaps)-Math.min(...gaps)<.015*Math.max(...gaps));
    assert.ok(node(`link-${sign}-${rows-1}-0`).position.z < -40);
  }
});
test("clock hands use eight steps per second and preserve hour-minute coupling across midnight", () => {
  const w = build();
  w.setTime(new Date(2026, 11, 4, 0, 0, 0, 124));
  assert.ok(Math.abs(w.hands.second.rotation.z) < 1e-9);
  w.setTime(new Date(2026, 11, 4, 0, 0, 0, 125));
  assert.ok(Math.abs(w.hands.second.rotation.z + Math.PI / 240) < 1e-9);
  w.setTime(new Date(2026, 11, 4, 3, 30, 0));
  assert.ok(Math.abs(w.hands.hour.rotation.z + (7 * Math.PI) / 12) < 1e-9);
  assert.ok(Math.abs(w.hands.minute.rotation.z + Math.PI) < 1e-9);
});
test("a train wheel and its coaxial pinion rotate together", () => {
  const w = build();
  w.animate(17, 8);
  const wheel = w.parts.find((p) => p.id === "third").node,
    pinion = w.parts.find((p) => p.id === "third-pinion").node;
  assert.ok(Math.abs(wheel.rotation.z) > 0.01);
  assert.ok(Math.abs(wheel.rotation.z - pinion.rotation.z) < 1e-9);
});

test("motion works carry the minute drive through a 12:1 hour reduction", () => {
  const w = build(),
    angle = (id) => w.parts.find((p) => p.id === id).node.rotation.z;
  w.setTime(new Date(2026, 11, 4, 3, 0, 0));
  const initial = { hour: angle("hour-wheel"), minute: angle("minute-wheel") };
  w.setTime(new Date(2026, 11, 4, 4, 0, 0));
  assert.ok(Math.abs(angle("hour-wheel") - initial.hour + Math.PI / 6) < 1e-9);
  assert.ok(
    Math.abs(angle("minute-wheel") - initial.minute - (2 * Math.PI) / 3) < 1e-9,
  );
  assert.equal(angle("minute-wheel"), angle("minute-pinion"));
});
test("같은 높이에서 맞물리는 톱니 쌍은 피치원이 맞닿아 있다(겹치거나 떨어져 있지 않다)", () => {
  const w = build();
  const at = (id) => w.parts.find((p) => p.id === id).node.position;
  const d = (a, b) => Math.hypot(at(a).x - at(b).x, at(a).y - at(b).y);
  for (const [a, b, sum] of [
    ["ratchet-wheel", "crown-wheel", 2.7 + 2.025],
    ["reverser-a", "reverser-b", 5.532448373008102],
    ["reverser-a-output", "reduction-wheel", 3.3740384615384613],
    ["minute-wheel", "intermediate-setting-wheel", 2.16 + 0.84],
    ["intermediate-setting-wheel", "setting-wheel", 0.84 + 0.96],
  ])
    assert.ok(Math.abs(d(a, b) - sum) < 1e-6, `${a} - ${b}`);
});


test("winding changes a flat mainspring, while stationary train leaves hands stationary", () => {
  const w=build(),node=id=>w.parts.find(p=>p.id===id).node;
  w.setTime(new Date(2026,11,6,12,0,0));
  w.animate(0);
  const hand=w.hands.second.rotation.z,shape=Array.from(node('mainspring').geometry.attributes.position.array);
  w.wind(1);
  assert.notDeepEqual(Array.from(node('mainspring').geometry.attributes.position.array),shape);
  w.animate(0);
  assert.equal(w.hands.second.rotation.z,hand);
  w.animate(1);
  assert.ok(Math.abs(w.hands.second.rotation.z-hand)>.01);
  assert.equal(node('ratchet-wheel').rotation.z,w.springDrive.state.arbor);
});
