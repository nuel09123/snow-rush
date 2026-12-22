import { test } from 'node:test';
import assert from 'node:assert/strict';
import { forecast, advanceWeather } from '../js/forecast.js';
import { newSkier, advance } from '../js/physics.js';

test('storms vary in timing and direction and leave clear intervals between them', () => {
  const times = new Set(),
    sides = new Set();
  for (let seed = 0; seed < 80; seed++) {
    const w = forecast(seed);
    times.add(w.begin);
    assert(w.begin >= 8 && w.begin <= 12);
    for (let cycle = 0; cycle < 25; cycle++) {
      const { begin, end } = w;
      assert(end - begin >= 5 && end - begin <= 8);
      assert.equal(w.blizzard, 0);
      sides.add(w.side);
      advanceWeather(w, begin + 0.49 - w.time);
      assert(Math.abs(w.blizzard - 0.5) < 1e-8);
      advanceWeather(w, 1);
      assert.equal(w.blizzard, 1);
      assert(w.gust * w.side >= 0.68 && Math.abs(w.gust) <= 1);
      advanceWeather(w, end - 0.87 - w.time);
      assert(Math.abs(w.blizzard - 0.5) < 1e-8);
      advanceWeather(w, 0.871);
      assert.equal(w.blizzard, 0);
      assert.equal(Math.abs(w.gust), 0);
      assert(w.begin - end >= 16 && w.begin - end <= 25);
    }
  }
  assert.equal(times.size, 80);
  assert.deepEqual([...sides].sort(), [-1, 1]);
});
test('the forecast follows game time across frame rates and restarts', () => {
  const slow = forecast(42),
    fast = forecast(42);
  for (let n = 0; n < 1800; n++) {
    advanceWeather(slow, 1 / 20);
    for (let i = 0; i < 6; i++) advanceWeather(fast, 1 / 120);
    assert(Math.abs(slow.blizzard - fast.blizzard) < 1e-8);
    assert(Math.abs(slow.gust - fast.gust) < 1e-8);
    assert.equal(slow.begin, fast.begin);
  }
  const run = newSkier(42);
  assert.equal(run.weather.time, 0);
  assert.equal(run.weather.blizzard, 0);
  assert.equal(run.weather.drift, 0);
  assert.equal(run.weather.fall, 0);
});
test('wind cannot change turns, speed, course layout, earnings or avalanche distance', () => {
  const a = newSkier(26),
    b = newSkier(26);
  b.weather = forecast(17);
  a.speed = b.speed = 10.5;
  const left = [],
    right = [];
  let different = false;
  for (let i = 0; i < 1800; i++) {
    const input = { steer: Math.sin(i / 95) * 0.43, drag: null };
    advance(a, input, 1 / 120, (e) => left.push(e));
    advance(b, input, 1 / 120, (e) => right.push(e));
    different ||= a.weather.blizzard !== b.weather.blizzard;
    for (const k of ['d', 'u', 'speed', 'coins', 'gap', 'tricks']) assert.equal(a[k], b[k]);
  }
  assert(different);
  assert.deepEqual(a.items, b.items);
  assert.deepEqual(left, right);
});
