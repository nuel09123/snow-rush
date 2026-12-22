import { test } from 'node:test';
import assert from 'node:assert/strict';
import { catalogue } from '../js/economy.js';
import { loadSkier } from './rider.mjs';

const ids = (category) => catalogue.filter((item) => item.type === category).map((item) => item.id);
const outfits = ids('outfit'),
  skis = ids('ski');
test('each ski has a different 3D profile and every kit keeps exactly one pair', async () => {
  const { rider } = await loadSkier();
  assert.equal(outfits.length, 12);
  assert.equal(skis.length, 12);
  const shapes = new Set();
  for (const outfit of outfits)
    for (const ski of skis) {
      rider.setGear(outfit, ski);
      rider.display();
      rider.update({ lean: 0.47, air: 1.5, speed: 19, bend: 0.2 }, 1.8, 0.01);
      const visible = [];
      rider.root.traverseVisible((m) => {
        if (m.isMesh && m.material.visible) visible.push(m);
      });
      const decks = visible.filter((m) => m.name.startsWith('Deck'));
      assert.equal(decks.length, 2);
      const names = visible.map((o) => o.name);
      const left = decks.find((m) => m.parent.name === 'SkiL');
      assert(left && decks.some((m) => m.parent.name === 'SkiR'));
      assert.equal(left.userData.slot, 12 + skis.indexOf(ski));
      left.geometry.computeBoundingBox();
      const box = left.geometry.boundingBox;
      shapes.add([box.min.x, box.max.x, box.min.z, box.max.z].map((n) => n.toFixed(3)).join(','));
      assert.equal(names.includes('Core'), outfits.indexOf(outfit) < 8);
      assert.equal(names.includes('Crown'), !['alien', 'panda'].includes(outfit));
      assert.equal(names.includes('Lens'), names.includes('Crown'));
      const extras = visible.filter(
        (o) => o.userData.slot >= 26 || (o.userData.slot >= 3 && o.userData.slot < 12)
      );
      assert.equal(extras.length > 0, outfits.indexOf(outfit) > 0);
      assert(
        extras.every(
          (o) =>
            (o.userData.slot >= 26 ? o.userData.slot - 25 : o.userData.slot) === outfits.indexOf(outfit)
        )
      );
      assert(names.includes('BootL') && names.includes('BootR'));
      rider.display('boards');
      rider.root.traverseVisible((o) => {
        if (o.isMesh && o.material.visible) assert.match(o.name, /^(Deck|Ski)/);
      });
    }
  assert.equal(shapes.size, skis.length);
});
