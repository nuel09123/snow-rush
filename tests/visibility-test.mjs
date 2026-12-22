import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Scene, Vector3 } from 'three';
import { DRAW, PLAN, TILES, curve, treeWeights, liteVisibility } from '../js/horizon.js';
import { terrain } from '../js/mountain.js';
import { newSkier, advance } from '../js/physics.js';
import { visibleEvent, nearEvent } from '../js/signature.js';
import { liftLines } from '../js/outdoors.js';

test('even at top speed new course items are planned outside the draw range', () => {
  let total = 0;
  for (const mode of ['free', 'trial', 'style', 'hard', 'endless']) {
    const p = newSkier(2151, -1, false, mode);
    assert.ok(p.next >= PLAN);
    const seen = new Set(p.items);
    for (let i = 0; i < 12000 && !p.result && p.d < 5120; i++) {
      p.speed = 32;
      p.boost = 1;
      advance(p, { steer: 0 }, 1 / 60, () => {});
      for (const o of p.items)
        if (!seen.has(o)) {
          const lip = o.type === 'ramp' ? 6.4 : 0;
          assert.ok(o.d - p.d - lip > DRAW, mode + ' ' + o.type + ' at ' + p.d);
          total++;
          seen.add(o);
        }
      assert.ok(p.items.length < 108);
    }
    if (mode === 'free') assert.ok(p.d > 5000);
  }
  assert.ok(total > 1200);
});

test('tile changes keep all visible snow meshes, rocks, flags and trees in place', () => {
  const scene = new Scene(),
    sky = new Vector3();
  sky.day = new Vector3();
  const slope = terrain(scene, true, sky);
  const ahead = (objects, d) =>
    [...objects.forest, ...objects.flags]
      .filter((o) => -o.z >= d && -o.z < d + DRAW)
      .map((o) => [o.type, o.x, o.y, o.z, o.h, o.id]);
  for (const d of [
    20, 40, 60, 80, 120, 280, 400, 460, 680, 1200, 1920, 2000, 2780, 2800, 2880, 3040, 4000, 4700,
  ]) {
    const prev = slope.update(d - 0.01, 0.5);
    const meshes = scene.children.slice();
    assert.ok(meshes.length === TILES + 5);
    const next = slope.update(d, 0.5);
    assert.deepEqual(ahead(next, d), ahead(prev, d));
    assert.equal(scene.children.filter((o) => !meshes.includes(o)).length, 1);
    assert.equal(scene.children.filter((o) => meshes.includes(o)).length, meshes.length - 1);
    const g = scene.children.at(-1).geometry.attributes.position;
    assert.ok(-g.getZ(0) > d + DRAW);
  }
});

test('tree detail and fallback opacity change continuously through the entire descent', () => {
  for (const cheap of [true, false]) {
    let old = treeWeights(0, cheap),
      visibility = 1;
    for (let i = 1; i <= DRAW * 10; i++) {
      const d = i / 10,
        band = treeWeights(d, cheap);
      assert.ok(band[0] >= 0 && band[1] <= 1 && band[1] >= band[0]);
      assert.ok(band.every((v, k) => old[k] - v >= 0 && old[k] - v < 0.02));
      const next = liteVisibility(d);
      assert.ok(next <= visibility && visibility - next < 0.003);
      visibility = next;
      old = band;
    }
    assert.deepEqual(old, [0, 0]);
    assert.equal(visibility, 0);
  }
  assert.equal(curve(80), 0);
  assert.ok(curve(DRAW - 10) > 50);
  assert.ok(DRAW >= 160 && TILES * 20 > DRAW + 10);
});

test('distant landmarks are available before gameplay cues', () => {
  const a = { kind: 'lake', d: 200 };
  const p = { d: 0, sections: [a] };
  assert.equal(visibleEvent(p), a);
  assert.equal(nearEvent(p), undefined);
  p.sections = [];
  p.d = 60;
  const cables = [];
  liftLines(p, (d) => cables.push(d));
  assert.ok(cables.includes(213));
});
