import { test } from 'node:test';
import assert from 'node:assert/strict';
import { newSkier, jump, advance, turbo } from '../js/physics.js';
import { grade, height } from '../js/mountain.js';

function skier(seed = 1126) {
  const p = newSkier(seed),
    controls = { steer: 0, drag: null },
    events = [];
  const ev = (e) => events.push(e);
  function go(d) {
    for (let i = 0; p.d < d && i < 10000; ++i) advance(p, controls, 1 / 120, ev);
    assert.ok(p.d >= d);
  }
  return { p, go, events, controls, jump: () => jump(p, controls, ev), turbo: () => turbo(p, ev) };
}
test('summit rolls into a steep descent and the first snow jump launches a spin', () => {
  const { p, go, events } = skier();
  const start = grade(0, 0);
  go(22);
  assert.ok(grade(p.x, p.z) > start + 0.3);
  go(28);
  assert.ok(p.onRamp && p.air > 0.6 && p.air < 1.5);
  go(36);
  assert.ok(p.air > 3 && p.flying);
  go(62);
  assert.equal(p.air, 0);
  assert.equal(p.tricks, 1);
  assert.deepEqual(
    events.filter((e) => e !== 'coin' && e !== 'flock'),
    ['takeoff', 'spin', 'landTrick']
  );
  assert.equal(p.y, height(p.x, p.z));
  assert.ok(p.drop > 37);
});
test('jump at the lip selects a flip, then ride the rail to its end', () => {
  const { go, p, events, jump } = skier();
  go(28);
  jump();
  go(41);
  assert.ok(p.flip > 1);
  go(68);
  assert.ok(events.includes('flip'));
  assert.equal(p.tricks, 1);
  go(88);
  assert.ok(p.grind);
  assert.equal(p.air, 0.82);
  assert.ok(Math.abs(p.grindAngle) > 1.36);
  assert.equal(p.u, 0);
  go(111);
  assert.equal(p.tricks, 2);
  assert.equal(p.grind, null);
  assert.equal(p.grindAngle, 0);
  assert.equal(p.air, 0);
  assert.ok(events.includes('railEnd'));
  assert.ok(p.coins >= 17);
  assert.equal(p.energy, 10);
});
test('jump off the rail for a second trick, including a jump to either side', () => {
  for (const dir of [-1, 1]) {
    const { go, p, events, jump, controls, turbo } = skier();
    go(87);
    controls.steer = dir;
    jump();
    controls.steer = 0;
    assert.equal(p.grind, null);
    assert.ok(p.flying);
    go(94);
    assert.ok(p.air > 1 && p.u * dir > 0.65);
    go(117);
    assert.equal(p.air, 0);
    assert.equal(p.tricks, 3);
    assert.ok(events.includes('railJump'));
    assert.ok(!events.includes('railEnd'));
    let coins = p.coins;
    turbo();
    assert.ok(p.boost > 0);
    assert.equal(p.coins, coins);
  }
});
test('a skier can bypass the rail and rejoin the course', () => {
  const { go, p, events, controls } = skier();
  go(62);
  controls.drag = 2.55;
  go(81);
  controls.drag = 0;
  go(109);
  assert.ok(!events.includes('railStart'));
  assert.equal(p.grind, null);
  assert.equal(p.tricks, 1);
  assert.ok(!events.includes('crash'));
});
test('endless sections offer jumps and rails, with bounded scenery', () => {
  const allowed = ['rock', 'tree', 'coin', 'ramp', 'shield', 'magnet', 'rail'];
  for (let seed = 1; seed <= 5; seed++) {
    const p = newSkier(seed),
      seen = new Set();
    for (let i = 0; i < 18000; i++) {
      p.gap = 54;
      advance(p, { steer: Math.sin(i * 0.012) }, 1 / 120, () => {});
      assert.ok(Number.isFinite(p.y) && p.air >= 0 && p.items.length < 108 && Math.abs(p.u) <= 8.401);
      if (i % 60 === 0)
        for (const o of p.items) {
          assert.ok(allowed.includes(o.type));
          if (o.d > 250 && ['ramp', 'rail'].includes(o.type)) seen.add(o);
        }
    }
    assert.ok(seen.size > 10);
  }
});
