import { test } from 'node:test';
import assert from 'node:assert/strict';
import { newSkier, advance, freestyle, jump, landingWindow } from '../js/physics.js';
import { regions, trailhead, zoneAt, isBridge } from '../js/route.js';

function course(practice = -1) {
  const p = newSkier(2026, practice),
    c = { steer: 0, drag: null },
    events = [];
  const ev = (type, item) => events.push({ type, item });
  p.speed = 10.5;
  function until(stop) {
    for (let i = 0; i < 30000 && !stop(); i++) advance(p, c, 1 / 120, ev);
    assert.ok(stop(), 'target past ' + p.d);
  }
  return {
    p,
    c,
    events,
    until,
    to: (d) => until(() => p.d >= d),
    trick: (name) => freestyle(p, name, c, ev),
    tap: () => jump(p, c, ev),
  };
}

test('each practice gate starts at its distance, with a playable jump and rail', () => {
  for (let i = 0; i < 6; i++) {
    const { p, to } = course(i),
      origin = trailhead(i);
    assert.equal(zoneAt(origin - 0.01), Math.max(0, i - 1));
    assert.equal(zoneAt(origin), i);
    assert.equal(p.zone, i);
    assert.equal(p.progress, regions[i][1]);
    to(origin + 85);
    assert.ok(p.grind);
    assert.equal(p.score, 200);
    if (i === 3 || i === 4)
      assert.ok(!p.items.some((o) => o.type === 'tree' && (zoneAt(o.d) === 3 || isBridge(o.d))));
    if (i === 3) assert.equal(p.weather.time, 0);
  }
});
test('bridge decks alternate with snow and stop at Aurora Ridge', () => {
  assert.deepEqual([2799, 2800, 2943, 2944, 3040, 4000].map(isBridge), [
    false,
    true,
    true,
    false,
    true,
    false,
  ]);
});
for (const lane of [1, -1])
  test((lane === 1 ? 'Expert' : 'Easy') + ' fork has its own coins even with Magnet', () => {
    const { p, c, to, events } = course();
    to(116);
    p.magnet = 20;
    c.drag = 4.65 * lane;
    to(154);
    assert.deepEqual(p.runs, lane === 1 ? [0, 1] : [1, 0]);
    const gate = p.forks[0];
    assert.equal(gate.side, lane);
    to(180);
    assert.equal(p.flying, lane === 1);
    c.drag = -lane * 6;
    to(194);
    assert.ok(p.u * lane >= 2.33);
    c.drag = 6.7 * lane;
    to(228);
    const coins = events.filter((e) => e.type === 'coin' && e.item.gate === gate);
    assert.equal(coins.length, lane === 1 ? 14 : 5);
    assert.ok(coins.every((e) => e.item.u * lane > 0));
    if (lane < 0) assert.ok(!events.some((e) => e.type === 'crash'));
    c.drag = -lane * 5;
    to(246);
    assert.ok(p.u * lane < 0);
  });
test('720 + grab and perfect landing chain into a rail and frontflip', () => {
  const { p, until, to, trick, tap } = course();
  to(19);
  trick('double');
  to(34);
  trick('grab');
  until(() => p.grab > 0.95);
  until(() => p.spin > Math.PI * 2);
  until(() => landingWindow(p));
  tap();
  assert.ok(!landingWindow(p));
  to(65);
  assert.equal(p.award.perfect, true);
  assert.equal(p.score, 750);
  to(79);
  trick('front');
  until(() => p.flip < -1);
  assert.equal(p.combo, 2);
  assert.equal(p.score, 1250);
  to(110);
  assert.equal(p.combo, 3);
  assert.equal(p.score, 2300);
  p.items = [];
  p.next = 1e6;
  p.forks = [];
  until(() => p.start > 15);
  assert.equal(p.combo, 0);
  assert.equal(p.topCombo, 3);
  assert.equal(p.score, 2300);
});
test('a crash resets the chain but keeps score', () => {
  const { p, to } = course();
  to(65);
  assert.equal(p.combo, 1);
  p.items = [{ type: 'tree', d: p.d + 0.18, x: p.x, u: p.u }];
  to(66);
  assert.equal(p.combo, 0);
  assert.equal(p.chain, 0);
  assert.equal(p.score, 200);
});
test('combo multiplier stops at five on repeated clean slides', () => {
  const { p, to } = course();
  to(101);
  p.next = 1e6;
  p.forks = [];
  p.items = [];
  for (let j = 0; j < 5; j++) {
    const d = p.d + 5;
    p.items = [{ type: 'rail', d, u: p.u }];
    to(d + 22);
    assert.equal(p.combo, Math.min(5, 3 + j));
  }
  assert.equal(p.award.gain, 1250);
});
test('a continuous run visits every zone and alternates fork sides', () => {
  const { p, c, until } = course();
  const visited = new Set(),
    forks = new Set();
  p.magnet = 300;
  p.boost = 300;
  until(() => {
    visited.add(p.zone);
    for (const gate of p.forks) forks.add(gate);
    c.drag = p.forks[0]?.side ? 4.65 * p.forks[0].side : 0;
    // The extra event stretches put the eighth fork beyond the last zone gate.
    return p.d > 4900;
  });
  assert.deepEqual([...visited], [0, 1, 2, 3, 4, 5]);
  assert.ok(forks.size > 7);
  [...forks].forEach((gate, i) => assert.equal(gate.expert, i % 2 ? -1 : 1));
  assert.equal(p.zone, 5);
  assert.ok(p.progress >= 5000);
});
