import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import { prologue, frameIntro, duration, launchSpeed } from '../js/opening.js';
import { advance, newSkier } from '../js/physics.js';
import { height, grade } from '../js/mountain.js';

test('a glance and pole plant precede a single hop with a smooth landing', () => {
  let last = -20,
    seenAir = false,
    takeoffs = 0,
    peak = 0;
  for (let j = 0; j <= 565; j++) {
    let p = prologue(j / 100);
    assert.ok(p.d <= 0 && p.d >= last);
    assert.ok(p.air >= 0 && Math.abs(p.y - height(p.x, p.z) - p.air) < 1e-6);
    if (!seenAir && p.air > 0) takeoffs++;
    seenAir = p.air > 0;
    last = p.d;
    peak = Math.max(peak, p.air);
  }
  assert.equal(prologue(1.12).glance, 1);
  assert.equal(prologue(2.15).push, 1);
  assert.equal(takeoffs, 1);
  assert.ok(peak > 1);
  const end = prologue(duration);
  assert.equal(end.air, 0);
  assert.equal(end.d, 0);
  assert.equal(end.x, 0);
  assert.equal(end.speed, launchSpeed);
});
test('camera orbits above the snow and converges on the chase camera in both orientations', () => {
  for (let aspect of [390 / 844, 16 / 9]) {
    const c = new T.PerspectiveCamera(56, aspect, 0.12, 310),
      saved = new T.Vector3(),
      rot = new T.Quaternion();
    let prev = null;
    for (let j = 0; j <= 565; j++) {
      const p = prologue(j / 100),
        s = Math.atan(grade(p.x, p.z)) + 0.56;
      c.position.set(p.x, p.y + 7.4 * Math.sin(s), p.z + 7.4 * Math.cos(s));
      c.rotation.set(0.23 - s, 0, 0, 'YXZ');
      c.fov = 56;
      frameIntro(c, p, saved, rot);
      assert.ok(c.position.y - height(c.position.x, c.position.z) > 0.32);
      if (prev) assert.ok(prev.angleTo(c.quaternion) < 0.105);
      prev = c.quaternion.clone();
    }
    assert.ok(saved.distanceTo(c.position) < 1e-6 && c.quaternion.angleTo(rot) < 1e-6);
    assert.equal(c.fov, 56);
  }
});
test('the opening speed still lines up the skier for the first kicker and rail', () => {
  const p = newSkier(),
    events = [];
  p.speed = launchSpeed;
  while (p.d < 111) advance(p, { steer: 0 }, 1 / 120, (e) => events.push(e));
  assert.equal(p.tricks, 2);
  assert.equal(p.gap, 54);
  assert.ok(events.includes('spin') && events.includes('railEnd'));
  assert.equal(p.grind, null);
});
