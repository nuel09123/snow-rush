import test from 'node:test';
import assert from 'node:assert/strict';
import { loadSkier } from './rider.mjs';

let seq = 0;
const key = 'snowRush.wallet.v1',
  legacy = 'snowRush.look.v1';
let writes = 0;
const data = new Map();
globalThis.localStorage = {
  getItem: (k) => data.get(k) ?? null,
  setItem: (k, v) => {
    writes++;
    data.set(k, v);
  },
};
const reload = () => import('../js/economy.js?wardrobe=' + seq++);
function fresh() {
  data.clear();
  writes = 0;
  return reload();
}
test('one catalog, all 12 kits contain the actual individual products', async () => {
  const m = await fresh();
  assert.equal(m.sets.length, 12);
  assert.equal(m.inventory.length, m.byId.size);
  assert.equal(m.parts.filter((x) => x.price > 0).length, 12);
  assert.equal(m.sets.filter(m.owns).length, 1);
  assert.ok(m.active(m.sets[0]));
  for (const kit of m.sets) {
    assert.deepEqual(
      kit.pieces.map((x) => x.type),
      ['outfit', 'ski', 'helmet', 'lens', 'glove', 'pack']
    );
    assert.ok(kit.pieces.every((part) => m.byId.get(part.id) === part));
    assert.equal(kit.price, m.cost(kit));
  }
});
test('all V12 choices stay free, including a migrated custom look', async () => {
  const m = await fresh();
  const old = { athlete: 1, helmet: 3, lens: 3, glove: 3, pack: 6, dye: 8, trail: 4, cheer: 3 };
  data.set(legacy, JSON.stringify(old));
  data.set(
    key,
    JSON.stringify({
      balance: 91,
      owned: ['pirate', 'manta', 'magnet'],
      equipped: { outfit: 'pirate', ski: 'manta', skill: 'magnet' },
    })
  );
  const copy = await reload();
  assert.deepEqual(copy.currentLook, old);
  assert.equal(copy.wallet.balance, 91);
  for (const [k, index] of Object.entries(old))
    for (let i = 0; i <= index; i++) assert.equal(copy.owns(copy.byId.get(k + '-' + i)), true);
  assert.ok(copy.buy('glove-5'));
  const loaded = await reload();
  assert.deepEqual(loaded.currentLook, { ...old, glove: 5 });
  assert.equal(loaded.wallet.balance, 36);
  assert.deepEqual(loaded.wallet.equipped, { outfit: 'pirate', ski: 'manta', skill: 'magnet' });
  assert.equal(loaded.equip('glove-6'), false);
  assert.equal(m.buy('manta'), false);
});
test('tap preview never spends or equips, purchases charge for missing pieces exactly once', async () => {
  for (let i = 1; i < 12; i++) {
    const m = await fresh(),
      kit = m.sets[i];
    m.credit(kit.price - 1);
    const p = m.preview(kit);
    assert.ok(m.active(m.sets[0]));
    assert.equal(writes, 1);
    assert.equal(m.equip(kit.id), false);
    assert.equal(m.buy(kit.id), false);
    assert.equal(writes, 1);
    const partial = kit.pieces.filter((x) => x.price).at(-1);
    assert.ok(m.buy(partial.id));
    assert.equal(m.cost(kit), kit.price - partial.price);
    assert.equal(m.buy(kit.id), false);
    assert.ok(m.credit(1));
    assert.ok(m.buy(kit.id, m.cost(kit)));
    assert.equal(writes, 4);
    assert.equal(m.wallet.balance, 0);
    assert.equal(m.buy(kit.id), false);
    assert.ok(m.active(kit));
    const n = await reload();
    assert.deepEqual(n.preview(), p);
    assert.ok(n.owns(n.byId.get(kit.id)));
    assert.ok(n.equip('helmet-1'));
    assert.ok(!n.active(kit));
    assert.equal(n.wallet.equipped.ski, kit.pieces[1].id);
    n.resetLook();
    assert.ok(n.active(n.sets[0]));
    assert.ok(n.equip(kit.id));
    assert.ok(n.active(kit));
    assert.ok(kit.pieces.every((x) => n.equip(x.id)));
    assert.equal(n.wallet.balance, 0);
  }
});
test('mix individual items to unlock a full set, keep character, skill, trail and celebration', async () => {
  const m = await fresh(),
    kit = m.byId.get('set-cosmic');
  m.credit(kit.price + 20);
  for (const item of [...kit.pieces, m.byId.get('magnet')]) assert.ok(m.buy(item.id));
  assert.ok(m.owns(kit));
  assert.equal(m.cost(kit), 0);
  for (const id of ['athlete-1', 'cheer-3', 'dye-6', 'trail-3']) assert.ok(m.equip(id));
  assert.equal(m.active(kit), false);
  assert.ok(m.equip(kit.id));
  assert.equal(m.currentLook.dye, 0);
  assert.deepEqual(m.currentLook, {
    athlete: 1,
    cheer: 3,
    trail: 3,
    pack: 9,
    helmet: 6,
    lens: 6,
    glove: 6,
    dye: 0,
  });
  assert.equal(m.wallet.equipped.skill, 'magnet');
  assert.deepEqual(m.preview(), (await reload()).preview());
});
test('a stale set quote from a second tab cannot overcharge or double-unlock', async () => {
  const m = await fresh(),
    kit = m.byId.get('set-obsidian');
  m.credit(kit.price);
  const n = await reload();
  assert.ok(m.buy('helmet-4'));
  assert.equal(n.buy(kit.id, kit.price), false);
  assert.equal(n.cost(kit), kit.price - 180);
  assert.ok(n.buy(kit.id, n.cost(kit)));
  assert.equal(m.buy(kit.id), false);
  assert.equal(m.wallet.balance, 0);
  assert.equal(new Set(m.wallet.owned).size, m.wallet.owned.length);
});
test('invalid save cannot select an unowned premium piece or grant a kit via its set ID', async () => {
  data.set(key, JSON.stringify({ look: { pack: 7, helmet: 4 }, owned: ['set-obsidian', 'helmet-5'] }));
  const m = await reload();
  assert.equal(m.currentLook.pack, 0);
  assert.equal(m.currentLook.helmet, 0);
  assert.ok(!m.owns(m.byId.get('set-obsidian')));
  assert.ok(m.equip('helmet-5'));
});
test('edition packs change the visible mesh and its palette, and restore on removal', async () => {
  const { rider } = await loadSkier();
  for (const [name, base, premium] of [
    ['AlienPack', 5, 7],
    ['RacerArmor', 4, 8],
    ['CosmicOrbit', 6, 9],
  ]) {
    const part = rider.root.getObjectByName(name);
    const style = (pack) => {
      rider.setGear('bara', 'glacier', { pack });
      assert.ok(part.visible);
      return part.geometry.attributes.color.array.slice();
    };
    const original = style(base);
    assert.notDeepEqual(original, style(premium));
    assert.deepEqual(original, style(base));
    rider.setGear('bara', 'glacier', { pack: 1 });
    assert.ok(!part.visible);
  }
});
