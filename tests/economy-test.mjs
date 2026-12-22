// Run with Node 22.12+ via node --test economy-test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';

let record = null;
const storage = {
  getItem: () => record,
  setItem: (key, value) => {
    record = value;
  },
};
Object.defineProperty(globalThis, 'localStorage', { value: storage, writable: true });
const { wallet, credit, buy, equip, catalogue } = await import('../js/economy.js');
const { newSkier, advance, turbo } = await import('../js/physics.js');
const fresh = {
  balance: 0,
  owned: ['bara', 'glacier', 'none'],
  equipped: { outfit: 'bara', ski: 'glacier', skill: 'none' },
};

test('new wallet, invalid credits, locked items and insufficient funds', () => {
  assert.deepEqual(wallet, fresh);
  assert.equal(catalogue.length, 28);
  for (const n of [0, -1, 0.5, '1', Infinity, NaN, Number.MAX_SAFE_INTEGER + 1])
    assert.equal(credit(n), false);
  for (const id of ['missing', '__proto__', 'magnet', null]) {
    assert.equal(equip(id), false);
    assert.equal(buy(id), false);
  }
  assert.deepEqual(wallet, fresh);
});

test('purchases spend once and are equipped and persisted across reloads', async () => {
  const profile = await import('../js/economy.js?shop');
  assert.equal(profile.credit(230), true);
  assert.equal(profile.buy('arktik'), true);
  assert.equal(profile.buy('inferno'), true);
  assert.equal(profile.wallet.balance, 0);
  assert.deepEqual(profile.wallet.equipped, { outfit: 'arktik', ski: 'inferno', skill: 'none' });
  const other = await import('../js/economy.js?reload');
  assert.deepEqual(other.wallet.equipped, profile.wallet.equipped);
  assert.equal(other.credit(40), true);
  assert.equal(other.equip('bara'), true);
  assert.equal(profile.buy('arktik'), false);
  assert.equal(profile.wallet.balance, 40);
  assert.equal(profile.wallet.equipped.outfit, 'bara');
  assert.equal(profile.equip('arktik'), true);
  assert.equal(profile.wallet.balance, 40);
});

test('skills apply only at run start, give the right effect and reset on replay', () => {
  record = null;
  credit(105);
  const initial = newSkier();
  const events = [];
  const advanceOne = (p) => advance(p, { steer: 0, drag: null }, 0.01, (event) => events.push(event));
  const stats = (p) => [p.magnet, p.shield, p.energy];
  assert.deepEqual(stats(initial), [0, false, 0]);

  assert.equal(buy('magnet'), true);
  const mag = newSkier();
  assert.deepEqual(stats(mag), [15, false, 0]);
  mag.items = [
    { type: 'magnet', x: 0, d: 0, h: 1 },
    { type: 'coin', x: 4, d: 3, h: 1 },
  ];
  advanceOne(mag);
  advanceOne(mag);
  assert.deepEqual(events.splice(0), ['magnet', 'coin']);
  assert.ok(mag.magnet > 15);
  assert.equal(mag.coins, 1);
  assert.equal(wallet.balance, 85); // crediting the wallet belongs to the UI
  assert.equal(newSkier().magnet, 15);

  assert.equal(buy('perisai'), true);
  const protectedRun = newSkier();
  assert.deepEqual(stats(protectedRun), [0, true, 0]);
  protectedRun.items = [{ type: 'tree', x: 0, d: 0, h: 4 }];
  advanceOne(protectedRun);
  assert.deepEqual(events.splice(0), ['saved']);
  assert.equal(protectedRun.shield, false);
  assert.equal(newSkier().shield, true);

  assert.equal(buy('turbo'), true);
  const powered = newSkier();
  assert.deepEqual(stats(powered), [0, false, 10]);
  turbo(powered, (event) => events.push(event));
  assert.deepEqual(events, ['turbo']);
  assert.ok(powered.boost > 0);
  assert.equal(powered.energy, 0);
  assert.equal(newSkier().energy, 10);
  assert.equal(wallet.balance, 0);
  assert.equal(equip('none'), true);
  assert.deepEqual(stats(newSkier()), [0, false, 0]);
});

test('bad saves are repaired with safe defaults', async () => {
  record = '{';
  assert.deepEqual((await import('../js/economy.js?broken')).wallet, fresh);
  record = JSON.stringify({
    balance: -5,
    owned: ['unknown', 'bara', 'bara'],
    equipped: { ski: 'bara', skill: 'turbo' },
  });
  assert.deepEqual((await import('../js/economy.js?bad')).wallet, fresh);
});

test('storage access and quota failures keep gameplay working in memory', async () => {
  for (const mode of ['read', 'write']) {
    globalThis.localStorage = {
      getItem() {
        if (mode === 'read') throw Error('disabled');
        return null;
      },
      setItem() {
        throw Error('quota');
      },
    };
    const profile = await import('../js/economy.js?' + mode);
    profile.credit(30);
    assert.equal(profile.persistent, false);
    assert.equal(profile.buy('magnet'), true);
    assert.equal(profile.wallet.balance, 10);
    assert.equal(profile.wallet.equipped.skill, 'magnet');
    assert.equal(profile.buy('inferno'), false);
  }
});

test('all v3 unlocks remain available alongside the new catalog', async () => {
  const old = {
    ...fresh,
    balance: 309,
    owned: [...fresh.owned, 'perisai', 'arktik', 'aurora'],
    equipped: { outfit: 'arktik', ski: 'aurora', skill: 'perisai' },
  };
  let save = JSON.stringify(old);
  globalThis.localStorage = {
    getItem: () => save,
    setItem: (key, value) => {
      assert.equal(key, 'snowRush.wallet.v1');
      save = value;
    },
  };
  const store = await import('../js/economy.js?upgrade');
  assert.equal(store.wallet.balance, 309);
  assert.deepEqual(store.wallet.equipped, old.equipped);
  assert.equal(store.buy('santa'), false);
  assert.equal(store.credit(600), true);
  assert.equal(store.buy('santa'), true);
  assert.equal(store.buy('candy'), true);
  assert.equal(store.buy('santa'), false);
  const again = await import('../js/economy.js?upgraded');
  assert.equal(again.wallet.balance, 264);
  assert.deepEqual(again.wallet.equipped, { outfit: 'santa', ski: 'candy', skill: 'perisai' });
  assert.equal(again.equip('arktik'), true);
});

test('every outfit and ski can be bought once at its displayed price and remains unlocked', async () => {
  for (const item of catalogue.filter((i) => i.type !== 'skill' && i.price > 0)) {
    let save = JSON.stringify({ ...fresh, balance: item.price - 1 });
    globalThis.localStorage = {
      getItem: () => save,
      setItem: (key, value) => {
        save = value;
      },
    };
    const store = await import('../js/economy.js?item=' + item.id);
    assert.equal(store.buy(item.id), false);
    assert.equal(store.credit(1), true);
    assert.equal(store.buy(item.id), true);
    assert.equal(store.wallet.balance, 0);
    const again = await import('../js/economy.js?again=' + item.id);
    assert.equal(again.wallet.equipped[item.type], item.id);
    assert.equal(again.buy(item.id), false);
    assert.equal(again.wallet.balance, 0);
    assert.equal(again.equip(fresh.equipped[item.type]), true);
    assert.equal(again.equip(item.id), true);
  }
});
