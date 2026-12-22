import { test } from 'node:test';
import assert from 'node:assert/strict';
import { advance, newSkier, jump, turbo, freestyle } from '../js/physics.js';
import { birds, stag, sunlightAt, liftLines } from '../js/outdoors.js';
import { center } from '../js/mountain.js';
import { loadSkier } from './rider.mjs';
import { Quaternion, Euler } from 'three';

const c = { drag: null, steer: 0 };
function run(d = 0, rate = 120) {
  const p = newSkier(73, d);
  p.speed = 10.5;
  const events = [],
    ev = (e) => events.push(e);
  function tick() {
    advance(p, c, 1 / rate, ev);
  }
  return { p, events, tick, ev };
}
test('light progresses from morning to sunset, aurora, then another morning', () => {
  const { p } = run();
  assert.equal(sunlightAt(p).night, 0);
  p.start = 29;
  assert.equal(sunlightAt(p).evening, 1);
  p.start = 48;
  assert.equal(sunlightAt(p).night, 1);
  p.start = 84;
  assert.equal(sunlightAt(p).night, 0);
  p.d = 4051;
  assert.equal(sunlightAt(p).night, 1);
  p.manualLight = true;
  assert.equal(sunlightAt(p).night, 0);
  p.lightOffset = 27;
  assert.ok(sunlightAt(p).evening > 0.96);
});
test('deer cross, birds take flight, and the lift clears the approach', () => {
  const { p, events, tick } = run();
  let left = false,
    right = false,
    herd = false,
    flock = 0,
    cable = 0;
  liftLines(p, (d) => {
    assert.ok(d > 40);
    cable++;
  });
  for (let n = 0; n < 620; n++) {
    tick();
    const a = stag(p);
    if (a) {
      if (a.u < -6) left = true;
      if (a.u > 6) right = true;
      if (Math.abs(a.u) < 8) {
        assert.ok(a.d - p.d > 7);
        herd = true;
      }
    }
    birds(p, () => flock++);
  }
  assert.ok(cable && herd && left && right && flock);
  assert.equal(events.filter((e) => e === 'flock').length, 1);
  assert.ok(!events.includes('crash'));
  assert.equal(p.gap, 54);
});
test('no outdoor wildlife or lifts in Crystal Caves', () => {
  const { p, tick } = run(3);
  for (let n = 0; n < 550; n++) {
    tick();
    assert.equal(stag(p), null);
    birds(p, () => assert.fail('bird in cave'));
    liftLines(p, () => assert.fail('lift in cave'));
  }
});
function collide(type, u, rate = 120) {
  const r = run(0, rate),
    p = r.p;
  p.speed = 23;
  p.combo = 4;
  p.chain = 7;
  p.score = 1500;
  p.next = 500;
  p.energy = 10;
  p.items = [{ type, x: center(0.28) + u, u, d: 0.28, h: 1.15 }];
  return r;
}
test('direct rock and tree hits have distinct recoil and roll toward the free side', () => {
  for (const type of ['rock', 'tree'])
    for (const side of [-1, 1]) {
      const { p, tick, ev, events } = collide(type, -side * 0.15);
      tick();
      assert.equal(p.combo, 0);
      assert.equal(p.score, 1500);
      assert.equal(p.impact.side, side);
      assert.ok(p.impact.hard);
      const phases = new Set();
      let peak = 0,
        other = false,
        previous = p.gap;
      while (p.impact && p.start < 4) {
        const a = p.impact;
        phases.add(a.phase);
        peak = Math.max(peak, Math.abs(a.tilt));
        if (a.age > 0.194 && a.age < 0.249) other = type === 'tree' ? a.pitch > 0 : a.pitch < 0;
        jump(p, c, ev);
        turbo(p, ev);
        freestyle(p, 'front', c, ev);
        assert.equal(p.boost, 0);
        assert.equal(p.air, 0);
        assert.equal(p.queued, null);
        assert.ok(p.gap <= previous + 0.01);
        previous = p.gap;
        tick();
      }
      assert.ok(other && peak > 6.27);
      assert.equal(p.impact, null);
      assert.deepEqual([...phases], ['stumble', 'slide', 'roll', 'rise']);
      assert.ok(p.gap < 34 && p.gap > 22);
      assert.equal(events.filter((e) => e === 'tumble').length, 1);
      assert.ok(p.hurt > 0.2);
      jump(p, c, ev);
      assert.ok(p.air > 0);
    }
});
test('a low-speed hit or a glancing blow only unbalances the skier', () => {
  for (const [u, speed] of [
    [0.95, 23],
    [0, 6],
  ]) {
    const { p, tick, events } = collide('tree', u);
    p.speed = speed;
    tick();
    assert.equal(p.impact.hard, false);
    for (let n = 0; n < 145; n++) tick();
    assert.equal(p.impact, null);
    assert.ok(!events.includes('tumble'));
    assert.ok(p.gap > 40);
  }
});
test('shield and Turbo cancel the entire fall', () => {
  for (const key of ['shield', 'boost']) {
    const { p, tick } = collide('rock', 0);
    p[key] = key === 'shield' ? true : 2;
    tick();
    assert.ok(!p.impact);
    assert.equal(p.gap, 54);
    assert.equal(p.combo, 4);
  }
});
test('avalanche can catch a downed rider before recovery', () => {
  const { p, tick, events } = collide('rock', 0);
  p.gap = 14;
  for (let i = 0; i < 250 && !events.includes('end'); i++) tick();
  assert.ok(events.includes('end'));
  assert.equal(p.gap, 0);
  assert.ok(p.impact);
});
test('recovery is consistent across simulation step sizes', () => {
  const cases = [90, 120, 180].map((rate) => {
    const { p, tick } = collide('tree', 0.21, rate);
    for (let i = 0; i < rate * 3; i++) tick();
    assert.equal(p.impact, null);
    return p.gap;
  });
  assert.ok(Math.max(...cases) - Math.min(...cases) < 0.3);
});
test('3D joints and ground support remain finite across a full roll', async () => {
  const { rider } = await loadSkier();
  const { p, tick } = collide('tree', 0.18);
  tick();
  const rot = new Quaternion();
  for (let i = 0; i < 340 && p.impact; i++) {
    const f = p.impact;
    rider.update(p, p.start, 1 / 120);
    const floor = rider.support(rot.setFromEuler(new Euler(f.pitch, f.twist, f.tilt, 'YXZ')).invert());
    assert.ok(Number.isFinite(floor) && floor < 1.45 && floor > -0.28);
    for (const m of rider.root.children)
      assert.ok(Number.isFinite(m.quaternion.w) && Number.isFinite(m.position.y));
    tick();
  }
});
