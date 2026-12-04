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
test("exploding and laying out then assembling restores every part without drift", () => {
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
  w.pose(0, 1);
  w.pose(0, 0);
  w.root.updateMatrixWorld(true);
  w.parts.forEach((p, i) =>
    assert.ok(
      p.node.getWorldPosition(new T.Vector3()).distanceTo(original[i]) < 1e-8,
      p.id,
    ),
  );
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
      .filter((p) => p.category === "train" && !p.structural)
      .every((p) => p.node.material.opacity === 1),
  );
  w.inspect(false);
  assert.ok(
    w.parts
      .filter((p) => p.structural)
      .every((p) => p.node.material.opacity === 1),
  );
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
