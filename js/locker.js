// Selections are indices into append-only lists, shared by the wardrobe and the renderer.
export const tiers = ['Common', 'Rare', 'Epic', 'Legendary'];
export const locker = [
  ['athlete', 'Skier', ['Kai · Male', 'Mira · Female'], ['#ff6636', '#44ddd2'], [0, 0]],
  [
    'helmet',
    'Helmet',
    ['Original', 'Alpine white', 'Patrol', 'Dragon'],
    ['', '#f4f8ff', '#ff4917', '#773eea'],
    [0, 1, 2, 3],
  ],
  [
    'lens',
    'Goggles',
    ['Amber', 'Glacier', 'Rose gold', 'Plasma'],
    ['#f99b1a', '#17dfff', '#ff466e', '#9150ff'],
    [0, 1, 2, 3],
  ],
  [
    'glove',
    'Gloves',
    ['Carbon', 'Polar', 'Inferno', 'Volt'],
    ['#243348', '#ecf6ff', '#ff411c', '#adff17'],
    [0, 1, 2, 3],
  ],
  [
    'pack',
    'Backpack',
    ['Original', 'None', 'Rescue', 'Summit', 'Sprint', 'Jetpack', 'Orbit'],
    ['', '#39485f', '#f74020', '#bc8051', '#c2eb19', '#30eadd', '#b637ff'],
    [0, 0, 1, 1, 2, 3, 3],
  ],
  [
    'dye',
    'Jacket',
    ['Original', 'Arctic', 'Coral', 'Lagoon', 'Cobalt', 'Iris', 'Lime', 'Solar', 'Midnight'],
    ['', '#effaff', '#fc224e', '#00e4c0', '#2465fc', '#b843fc', '#a9ff09', '#ffaf0b', '#19263e'],
    [0, 0, 1, 1, 1, 2, 2, 3, 0],
  ],
  [
    'trail',
    'Ski trail',
    ['Powder', 'Blue ice', 'Wildfire', 'Aurora', 'Stardust'],
    ['#e9f6ff', '#00baff', '#ff4c19', '#01ebbf', '#ffb319'],
    [0, 1, 2, 2, 3],
  ],
  [
    'cheer',
    'Celebration',
    ['Victory', 'Fist pump', 'Wings', 'Salute'],
    ['#f9fafc', '#35dbff', '#bf91ff', '#ffcc4d'],
    [0, 1, 2, 3],
  ],
];
// The original styles stay unlocked. These three new collections are sold
// both as standalone pieces and as part of matching kits.
export const editions = ['Aurum', 'Riptide', 'Pulse'];
const inks = ['#ffb226', '#03efc5', '#ff2473'];
export const prices = {
  helmet: [180, 115, 145],
  lens: [115, 75, 90],
  glove: [95, 55, 70],
  pack: [210, 145, 165],
};
for (const [key, , names, colors, ranks] of locker)
  if (prices[key]) {
    names.push(...editions);
    colors.push(...inks);
    ranks.push(3, 1, 2);
  }
export const slots = Object.fromEntries(locker.map((row) => [row[0], row]));
export const color = (key, index) => (index ? slots[key][3][index] : '');
export function cleanLook(raw = {}) {
  return Object.fromEntries(
    locker.map(([key, , opts]) => {
      const v = raw?.[key];
      return [key, Number.isInteger(v) && v >= 0 && v < opts.length ? v : 0];
    })
  );
}
export function readLook() {
  try {
    return cleanLook(JSON.parse(localStorage.getItem('snowRush.look.v1')));
  } catch {
    return cleanLook();
  }
}
export function saveLook(look) {
  try {
    localStorage.setItem('snowRush.look.v1', JSON.stringify(cleanLook(look)));
    return true;
  } catch {
    return false;
  }
}
export const rarity = (item) =>
  item.tier ?? tiers[item.price >= 600 ? 3 : item.price >= 300 ? 2 : item.price > 0 ? 1 : 0];
export function trailColor(n, d, side) {
  if (n === 3) return Math.sin(d * 1.65 + side * 0.87) > 0.05 ? '#00ecc3' : '#9235ff';
  if (n === 4) return Math.sin(d * 4.2) > 0.36 ? '#ffe296' : '#ff9400';
  return color('trail', n);
}
