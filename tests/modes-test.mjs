import assert from 'node:assert/strict';
import test from 'node:test';
import { advance, newSkier, jump } from '../js/physics.js';
import { atLip, checkBehind } from '../js/signature.js';
import { wallet } from '../js/economy.js';
import { timeScale } from '../js/cinema.js';
import { disciplines, rank, formatTime, unit } from '../js/modes.js';
import { locker, cleanLook, readLook, saveLook, tiers, rarity } from '../js/locker.js';
import { loadSkier } from './rider.mjs';
const empty = () => {},
  controls = { steer: 0 };
function make(mode, seed = 99) {
  const p = newSkier(seed, -1, false, mode);
  p.speed = 10.5;
  p.cinematic = true;
  return p;
}
function ski(p, step = empty, limit = 23000) {
  const events = [];
  for (let i = 0; i < limit && !p.result; i++) {
    step(p);
    advance(p, controls, 1 / 120, (e, o) => {
      if (['end', 'complete', 'penalty', 'warning'].includes(e)) events.push([e, o?.kind || o]);
    });
    if (events.at(-1)?.[0] === 'end') break;
  }
  return events;
}
test('Endless stays the default. Practice never inherits a timed course or rank', () => {
  assert.equal(make(undefined).discipline, 'endless');
  assert.equal(make('invalid').discipline, 'endless');
  for (const [id] of disciplines) {
    const s = newSkier(0, 4, true, id);
    assert.equal(s.discipline, 'endless');
    s.progress = 9300;
    assert.equal(rank(s).record, false);
  }
  const p = make('endless');
  p.gap = 0.001;
  p.slow = 4;
  assert.equal(ski(p).at(-1)[0], 'end');
});
test('Time Trial uses a repeatable course and reports a single finish with no avalanche', () => {
  const a = make('trial'),
    b = make('trial', 6732);
  const runs = [ski(a), ski(b)];
  assert.deepEqual(runs[0], runs[1]);
  assert.equal(a.start, b.start);
  assert.equal(a.penalty, 3);
  assert.deepEqual(runs[0].at(-1), ['complete', 'finish']);
  assert.equal(a.d, 800);
  assert.equal(b.progress, 1000);
  const saved = a.start;
  advance(a, controls, 0.1, () => assert.fail());
  assert.equal(a.start, saved);
  const c = make('trial');
  ski(c, (p) => {
    if (!p.air && atLip(p)) jump(p, controls, empty);
  });
  assert.equal(c.penalty, 0);
  assert.equal(c.result, 'finish');
});
test('A faster time wins, other records use the highest score or distance', () => {
  const finish = { ...make('trial'), result: 'finish', start: 51.657, penalty: 3 };
  assert.equal(rank(finish).best, 54.66);
  assert.equal(rank({ ...finish, start: 56.74 }).record, false);
  assert.equal(rank({ ...finish, start: 47.99 }).best, 50.99);
  assert.equal(rank({ ...finish, start: 3, result: null }).record, false);
  assert.equal(rank({ ...make('style'), score: 5600, result: 'time' }).best, 5600);
  assert.equal(rank({ ...make('style'), score: 3333, result: 'time' }).best, 5600);
  assert.equal(rank({ ...make('hard'), progress: 28 }).best, 28);
  assert.equal(rank({ ...make('free'), progress: 918 }).best, 918);
  assert.equal(formatTime(59.999), '1:00.00');
  assert.equal(unit('trial', 90.5), '1:30.50');
});
test('Freestyle has a 90 second clock and a separate terrain park', () => {
  const p = make('style'),
    features = new Set();
  const ev = ski(p, (p) => {
    assert.equal(timeScale(p), 1);
    for (const o of p.items) if (o.type === 'rail' || o.type === 'ramp') features.add(o.d);
    assert.ok(!p.forks.length && !p.sections.length);
  });
  assert.ok(features.size > 18);
  assert.ok(p.score > 0);
  assert.equal(p.result, 'time');
  assert.equal(p.start, 90);
  assert.equal(ev.length, 1);
  assert.deepEqual(ev[0], ['complete', 'time']);
});
test('Free Ride allows collisions and missed cliffs without any pursuing or side avalanche', () => {
  const p = make('free');
  p.gap = 0.002;
  p.slow = 5;
  let fell = false;
  const events = ski(p, (p) => {
    if (p.impact) fell = true;
  });
  assert.ok(fell);
  assert.equal(p.result, null);
  assert.equal(p.gap, 54);
  assert.ok(p.d > 1800);
  assert.equal(p.rear, 0);
  assert.equal(checkBehind(p, true), false);
  assert.ok(!events.some(([e, o]) => e === 'end' || o === 'slide'));
});
test('Hardcore ends on the first collision even during Turbo and ignores equipped shields', () => {
  const orig = wallet.equipped.skill;
  wallet.equipped.skill = 'perisai';
  const p = make('hard');
  wallet.equipped.skill = orig;
  assert.ok(!p.shield);
  assert.ok(!p.items.some((o) => o.type === 'shield'));
  p.d = 12.35;
  p.u = -4.58;
  p.boost = 2;
  assert.deepEqual(ski(p).at(-1), ['complete', 'crash']);
  assert.ok(p.impact);
  assert.ok(p.d < 13);
  const bad = make('hard');
  bad.d = 30;
  bad.flying = true;
  bad.air = 0.001;
  bad.airAge = 0.44;
  bad.vy = -4;
  bad.stunt = { style: 'back2', dir: 1, start: 0, length: 1.44 };
  ski(bad);
  assert.equal(bad.result, 'crash');
  assert.equal(bad.lastLanding, 'Failed');
});
test('All eight locker slots survive a reload without modifying the V11 wallet', () => {
  const values = new Map([['snowRush.wallet.v1', 'v11']]);
  globalThis.localStorage = { getItem: (k) => values.get(k), setItem: (k, v) => values.set(k, v) };
  const look = cleanLook(Object.fromEntries(locker.map(([key, , opts]) => [key, opts.length - 1])));
  assert.ok(saveLook(look));
  assert.deepEqual(readLook(), look);
  assert.equal(values.get('snowRush.wallet.v1'), 'v11');
  assert.deepEqual(cleanLook({ helmet: 102, lens: -1, pack: '2' }), cleanLook());
  assert.deepEqual(
    [0, 120, 330, 700].map((price) => rarity({ price })),
    tiers
  );
  delete globalThis.localStorage;
});
test('Independent pack and helmet choices override costume attachments and restore them', async () => {
  const { rider } = await loadSkier();
  const shown = () => {
    let names = [];
    rider.root.traverseVisible((o) => {
      if (o.isMesh && o.material.visible) names.push(o.name);
    });
    return names;
  };
  rider.setGear('alien', 'candy', { athlete: 1, pack: 2, helmet: 3, lens: 2, dye: 2, glove: 2 });
  const names = shown();
  for (const k of ['TwinBraids', 'RescuePack', 'ApexFins', 'Lens', 'Crown', 'AlienSuit'])
    assert.ok(names.includes(k), k);
  assert.ok(!names.includes('AlienMask') && !names.includes('AlienPack'));
  rider.setGear('alien', 'candy');
  assert.ok(shown().includes('AlienMask') && shown().includes('AlienPack'));
  assert.ok(!shown().includes('TwinBraids') && !shown().includes('Lens'));
  rider.setGear('flannel', 'glacier', { pack: 1 });
  assert.ok(!shown().includes('FlannelPack'));
});
test('Four victory poses and both body fits move the rig independently of the skis', async () => {
  const { rider } = await loadSkier(),
    hands = new Set(),
    heads = new Set();
  for (let athlete = 0; athlete < 2; athlete++)
    for (let cheer = 0; cheer < 4; cheer++) {
      rider.setGear('bara', 'glacier', { athlete, cheer });
      rider.update({ podium: 1, showcase: true }, 0.4, 0.04);
      const pos = (name) => rider.root.getObjectByName(name).position;
      hands.add(pos('GloveR').toArray().join());
      heads.add(pos('Crown').y);
      assert.equal(pos('SkiL').y, 0);
    }
  assert.ok(hands.size >= 7);
  assert.equal(heads.size, 2);
});
