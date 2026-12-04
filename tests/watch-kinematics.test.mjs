import { test } from "node:test";
import assert from "node:assert/strict";
const api = await import("../watch-kinematics.mjs").catch(() => ({}));
test("train pitch circles meet and each driven pinion occupies its driver plane", () => {
  assert.ok(api.TRAIN, "kinematic train definition exists");
  for (let i = 1; i < api.TRAIN.length; i++) {
    const a = api.TRAIN[i - 1],
      b = api.TRAIN[i];
    assert.ok(
      Math.abs(Math.hypot(b.x - a.x, b.y - a.y) - (a.radius + b.pinionRadius)) <
        1e-9,
    );
    assert.equal(b.pinionZ, a.z);
  }
});
test("one minute advances fourth wheel one turn and escape wheel sixteen turns", () => {
  assert.equal(typeof api.trainAngles, "function");
  const a = api.trainAngles(0),
    b = api.trainAngles(60);
  assert.ok(Math.abs(Math.abs(b.fourth - a.fourth) - 2 * Math.PI) < 1e-8);
  assert.ok(Math.abs(Math.abs(b.escape - a.escape) - 32 * Math.PI) < 1e-8);
  const h = api.trainAngles(3600);
  assert.ok(Math.abs(Math.abs(h.centre - a.centre) - 2 * Math.PI) < 1e-8);
});
test("escapement locks between releases and all pairs rotate at tooth-count ratio", () => {
  assert.equal(typeof api.trainAngles, "function");
  const a = api.trainAngles(0.07),
    b = api.trainAngles(0.1);
  assert.equal(a.escape, b.escape);
  const c = api.trainAngles(1);
  for (let i = 1; i < api.TRAIN.length; i++) {
    const p = api.TRAIN[i - 1],
      q = api.TRAIN[i];
    assert.ok(
      Math.abs(
        c[q.id] - a[q.id] + ((c[p.id] - a[p.id]) * p.teeth) / q.pinionTeeth,
      ) < 1e-8,
    );
  }
});
