import test from 'node:test';
import assert from 'node:assert/strict';
import { newSkier, advance, jump, freestyle, landingWindow } from '../js/physics.js';
import { eventKeys, checkBehind, warning, atLip, watch, nearEvent } from '../js/signature.js';
import { celebration } from '../js/tricks.js';
import { timeScale } from '../js/cinema.js';
const c = { steer: 0 },
  noop = () => {};
function start(i = -1) {
  const p = newSkier(48, i, i >= 0);
  p.cinematic = true;
  p.speed = 10.5;
  return p;
}
function run(p, d, step = noop, notify = noop) {
  for (let n = 0; n < 3800 && p.d - p.outdoors.origin < d && p.gap > 0; n++) {
    const input = step(p, p.d - p.outdoors.origin) ?? c;
    advance(p, input, timeScale(p) / 120, notify);
  }
  return p;
}
function combo(kind, when, perfect) {
  const p = start();
  let peakRoll = 0;
  run(p, 65, () => {
    if (p.d > 16 && p.d < 20 && !p.queued) freestyle(p, kind, c, noop);
    if (!p.stunt) return;
    if (!p.grabbing) freestyle(p, 'grab', c, noop);
    if (p.airAge >= when && !p.stunt.link) freestyle(p, 'link', c, noop);
    if (perfect && landingWindow(p)) jump(p, c, noop);
    peakRoll = Math.max(peakRoll, Math.abs(p.roll));
  });
  return { p, peakRoll };
}
for (const [kind, base] of [
  ['cork', 700],
  ['rodeo', 650],
  ['back2', 850],
]) {
  test(kind + ' combines a grab, a linked 360 and a timed landing', () => {
    const { p, peakRoll } = combo(kind, 0.42, true);
    assert.equal(p.score, base + 300 + 150 + 100);
    assert.equal(p.lastLanding, 'Perfect');
    assert.equal(p.combo, 1);
    assert.match(p.award.name, /360° \+ Grab/);
    assert.ok(peakRoll > (kind === 'back2' ? 0.3 : 1));
    assert.ok(p.salute);
    assert.ok(celebration({ ...p, start: p.salute.at + 0.38 }) > 0.95);
    assert.equal(celebration({ ...p, start: p.salute.at + 1 }), 0);
  });
  test(kind + ' distinguishes a clean untimed landing from a late link', () => {
    const { p } = combo(kind, 0.42, false),
      late = combo(kind, 0.91, false).p;
    assert.equal(p.lastLanding, 'Good');
    assert.equal(p.score, base + 450);
    assert.equal(late.lastLanding, 'Failed');
    assert.ok(late.impact && late.gap < 52);
    assert.equal(late.score, 0);
    assert.equal(late.combo, 0);
  });
}
test('Six practice starts with clear approaches and readable warnings', () => {
  for (const [i, kind] of eventKeys.entries()) {
    const p = start(i);
    assert.equal(nearEvent(p).kind, kind);
    assert.ok(p.items.every((o) => o.type === 'coin'));
    assert.equal(warning(p), null);
    run(p, 26);
    assert.ok(warning(p));
    assert.equal(checkBehind(p, true), false);
  }
});
test('Cliff supports a lip jump with Rodeo, bypass, shield, boost and a miss', () => {
  const missed = run(start(0), 70);
  assert.equal(missed.missed, true);
  assert.equal(missed.gap, 0);
  const p = run(start(0), 43);
  assert.ok(atLip(p));
  assert.equal(warning(p)[2], 'jump');
  jump(p, c, noop);
  freestyle(p, 'rodeo', c, noop);
  run(p, 82, () => {
    if (landingWindow(p)) jump(p, c, noop);
  });
  assert.equal(p.lastLanding, 'Perfect');
  assert.ok(!p.missed);
  const right = run(start(0), 70, () => ({ steer: 1 }));
  assert.ok(right.gap > 0 && right.u > 6.22);
  for (const key of ['shield', 'boost']) {
    const skier = start(0);
    skier[key] = key === 'shield' ? true : 10;
    run(skier, 65);
    assert.ok(skier.gap > 0 && !skier.missed && skier.air > 0);
    assert.ok(!skier.shield);
  }
});
test('A moving fir and a side slide leave an open line on the warned side', () => {
  for (const i of [1, 5]) {
    const crash = run(start(i), 56);
    assert.ok(crash.impact && crash.gap < 54);
    const safe = start(i);
    run(safe, 33);
    const steer = warning(safe)[2] === 'left' ? -1 : 1;
    run(safe, 68, (_, d) => ({ steer: d < 42 ? steer : 0 }));
    assert.ok(!safe.impact && !nearEvent(safe).hit);
  }
  const hop = run(start(1), 47);
  jump(hop, c, noop);
  run(hop, 64);
  assert.ok(!hop.impact && !nearEvent(hop).hit);
});
test('Tunnel bonus needs the marked entrance even with a magnet', () => {
  const pass = (follow) => {
    const p = start(2);
    p.magnet = 18;
    run(p, 96, (_, d) => ({ steer: follow && d > 28 && d < 36 ? -1 : 0 }));
    return p;
  };
  assert.equal(pass(false).coins, 5);
  assert.equal(pass(true).coins, 18);
});
test('Ice fractures as the skier passes and ends on exit', () => {
  const p = start(3);
  let cracks = 0;
  run(p, 77, noop, (e) => {
    if (e === 'ice') cracks++;
  });
  assert.ok(p.onIce && cracks >= 5);
  run(p, 99);
  assert.equal(p.onIce, false);
});
test('Look back on safe stretches only, abort on input, respect steady mode', () => {
  for (const i of [3, 4]) {
    const p = run(start(i), 64);
    assert.ok(p.rear > 0);
    watch(p, 0.01, { steer: -1 });
    assert.equal(p.rear, 0);
    p.cinematic = false;
    assert.equal(checkBehind(p, true), false);
    p.cinematic = true;
    assert.ok(checkBehind(p, true));
    jump(p, c, noop);
    watch(p, 0.01, c);
    assert.equal(p.rear, 0);
  }
  const begin = start();
  assert.equal(checkBehind(begin, true), false);
  const steady = start(4);
  steady.cinematic = false;
  run(steady, 67);
  assert.equal(steady.rear, 0);
});
test('A full descent reaches all six events with no overlapping hazards', () => {
  const p = start();
  p.boost = 9999;
  const seen = new Set();
  for (let i = 0; i < 31000 && p.d < 4500; i++) {
    advance(p, c, 1 / 120, (e, a) => {
      if (e !== 'warning') return;
      seen.add(a.kind);
      assert.ok(!p.items.some((o) => o.type !== 'coin' && Math.abs(o.d - a.d) < 38));
    });
  }
  assert.ok(p.d >= 4500);
  assert.deepEqual(seen, new Set(eventKeys));
  assert.ok(p.sections.length <= 2);
});
