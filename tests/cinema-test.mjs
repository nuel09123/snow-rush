import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { advance, newSkier, freestyle, jump, landingWindow } from '../js/physics.js';
import { contact, levels, decodeBank } from '../js/soundscape.js';
import { cameraMotion, cameraStep, highlight, timeScale } from '../js/cinema.js';
test('12 original samples, exact downbeats, stereo mix and bounded decoder', () => {
  const data = readFileSync(new URL('../assets/audio/score.bin', import.meta.url));
  const { tracks, rate } = decodeBank(data);
  assert.equal(rate, 24000);
  assert.deepEqual(Object.keys(tracks), [
    'theme',
    'chase',
    'panic',
    'pack',
    'powder',
    'ice',
    'timber',
    'rail',
    'wind',
    'edge',
    'land',
    'sweep',
  ]);
  for (const [key, channels] of Object.entries(tracks)) {
    for (const x of channels) {
      const power = x.reduce((n, s) => n + s * s, 0) / x.length;
      assert.ok(power > 0.009 && power < 0.05, key);
      assert.ok(x.every((v) => Number.isFinite(v) && Math.abs(v) <= 1));
    }
  }
  for (const [key, seconds] of [
    ['theme', 32],
    ['chase', 16],
    ['panic', 8],
  ]) {
    const [l, r] = tracks[key];
    assert.equal(l.length, rate * seconds);
    assert.equal(l.length, r.length);
    assert.ok(l.some((v, i) => Math.abs(v - r[i]) > 0.05));
  }
  assert.throws(() => decodeBank(data.subarray(0, data.length - 1)));
});
test('snow, soft edges, ice, bridges, kickers, rails and airtime are distinct', () => {
  const p = newSkier();
  p.speed = 21;
  assert(rmsOfSurfaces(p) > 0);
  assert.deepEqual(contact(p), { pack: 1, powder: 0 });
  p.u = 6.88;
  const { pack, powder } = contact(p);
  assert.ok(pack > 0 && powder > 0 && Math.abs(pack ** 2 + powder ** 2 - 1) < 1e-7);
  p.u = -8.28;
  assert.equal(contact(p).powder, 1);
  p.zone = 3;
  p.d = 2030;
  assert.deepEqual(contact(p), { ice: 1 });
  p.zone = 4;
  p.d = 2802;
  assert.deepEqual(contact(p), { timber: 1 });
  p.air = 1.2;
  p.onRamp = true;
  assert.equal(contact(p).pack, 1);
  p.onRamp = false;
  p.grind = {};
  assert.deepEqual(contact(p), { rail: 1 });
  p.grind = null;
  p.lean = 0.94;
  assert.equal(rmsOfSurfaces(p), 0);
  assert.ok(levels(p).wind > 0);
  function rmsOfSurfaces(s) {
    const z = levels(s);
    return Math.hypot(...['pack', 'powder', 'ice', 'timber', 'rail', 'edge'].map((n) => z[n]));
  }
});
test('wind follows speed and shelter, edge hiss follows pressure', () => {
  const p = newSkier();
  p.speed = 7;
  const gentle = levels(p);
  p.speed = 26;
  const fast = levels(p);
  assert(fast.wind > gentle.wind * 5 && fast.windRate > gentle.windRate);
  p.weather.gust = 0.85;
  assert(levels(p).wind > fast.wind);
  p.zone = 3;
  assert(levels(p).wind < fast.wind);
  p.lean = 1;
  assert(levels(p).edge > fast.edge);
  assert(levels(p).pan < 0);
  p.lean = -1;
  assert(levels(p).pan > 0);
});
test('tension enters in two stages and recedes with the danger', () => {
  const p = newSkier();
  p.speed = 21;
  const z = (d) => {
    p.gap = d;
    return levels(p);
  };
  const a = z(54),
    b = z(30),
    c = z(17),
    d = z(5);
  assert.equal(a.chase, 0);
  assert.equal(b.panic, 0);
  assert(b.chase > 0 && c.chase > b.chase && c.panic > 0 && d.panic > c.panic);
  const silent = levels(p, false);
  assert.equal(silent.chase + silent.panic + silent.theme, 0);
  assert.equal(silent.wind, d.wind);
  assert.deepEqual(z(54), a);
});
function performanceRun(style, on = true, fps = 60, rail = false) {
  const p = newSkier(),
    c = { steer: 0, drag: null },
    ev = () => {};
  p.speed = 10.5;
  let focus = 0,
    extra = 0,
    land = 0,
    phase = 0,
    queued = false;
  const n = Math.ceil(110 / fps);
  for (let j = 0; j < fps * 11 && !land; j++) {
    if (!queued && style && (rail ? p.grind && p.d > 85 : p.d >= 14)) {
      freestyle(p, style, c, ev);
      queued = true;
    }
    for (let k = 0; k < n; k++) {
      const slow = timeScale(p, on),
        dt = slow / (fps * n);
      assert(slow >= 0.45999 && slow <= 1);
      if (slow < 0.999) {
        assert.ok(p.stunt && p.flying && p.air > 1.4);
        phase = 1;
        extra += (1 - slow) / (fps * n);
      }
      if (landingWindow(p)) {
        assert.equal(slow, 1);
        if (!rail || p.d > 82) jump(p, c, ev);
      }
      advance(p, c, dt, ev);
      cameraStep(p, dt, on);
      focus = Math.max(focus, p.focus);
      if (p.award?.perfect && (!rail || p.d > 90)) {
        land = p.score;
        break;
      }
    }
  }
  return { extra, focus, land, phase, p };
}
test('720s, grabs, flips and rail tricks slow briefly, finishing before Land Now', () => {
  for (const style of ['double', 'front', 'grab']) {
    for (const rail of [false, true]) {
      const r = performanceRun(style, true, 60, rail);
      assert.ok(r.extra > 0.07 && r.extra < 0.67, style + ' ' + rail + ' ' + r.extra);
      assert(r.focus > 0.58);
      assert(r.land > 0);
    }
  }
  const normal = performanceRun(null);
  assert.equal(normal.extra, 0);
  const p = normal.p;
  p.flying = true;
  p.stunt = { style: 'flip', start: 0 };
  p.vy = 0;
  p.airAge = 0.59;
  p.air = 4.6;
  assert.equal(highlight(p), 1);
  p.impact = {};
  assert.equal(highlight(p), 0);
});
test('cinematic and steady modes award the same trick at multiple frame rates', () => {
  for (let fps of [15, 30, 60, 120]) {
    let normal = performanceRun('double', false, fps),
      shot = performanceRun('double', true, fps);
    assert.equal(shot.land, 600);
    assert.equal(normal.land, 600);
    assert.equal(normal.focus, 0);
    assert.equal(normal.extra, 0);
    assert(Math.abs(shot.p.d - normal.p.d) < 0.3);
    assert(Math.abs(shot.p.gap - normal.p.gap) < 0.02);
    assert(shot.extra > 0.28 && shot.extra < 0.48);
  }
});
test('camera banks into turns, arcs around a trick and settles after touchdown', () => {
  const p = newSkier();
  p.speed = 24;
  p.offsetV = 9;
  p.lean = 0.92;
  const r = cameraMotion(p);
  p.offsetV = -9;
  p.lean = -0.92;
  const l = cameraMotion(p);
  assert(r.yaw === -l.yaw && r.rolling === -l.rolling && r.yaw > 0);
  p.air = 4.72;
  p.flying = true;
  p.vy = 0.32;
  p.orbit = 1;
  p.focus = 1;
  const q = cameraMotion(p);
  assert(q.yaw > 0.35 && q.lens < r.lens);
  assert.equal(cameraMotion(p, false).rolling, 0);
  p.landForce = 1;
  p.landAge = 0;
  cameraStep(p, 0.08);
  assert(cameraMotion(p).spring > 0.4);
  cameraStep(p, 0.51);
  assert.equal(cameraMotion(p).spring, 0);
});
