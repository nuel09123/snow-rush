import { locker, tiers, cleanLook, readLook, prices, rarity } from './locker.js';
// Each purchase is permanent in this browser. Only one item per category is active.
export const catalogue = [
  {
    id: 'bara',
    type: 'outfit',
    name: 'Ember',
    price: 0,
    description: 'A bright alpine shell with charcoal panels.',
  },
  {
    id: 'arktik',
    type: 'outfit',
    name: 'Frost',
    price: 140,
    description: 'A knitted cap and a fleece-lined collar.',
  },
  {
    id: 'obsidian',
    type: 'outfit',
    name: 'Obsidian',
    price: 270,
    description: 'Dark shoulder guards and a gold-edged cape.',
  },
  {
    id: 'santa',
    type: 'outfit',
    name: 'Santa',
    price: 450,
    description: 'A scarlet coat, white trim and a pom-pom hat.',
  },
  {
    id: 'street',
    type: 'outfit',
    name: 'Street',
    price: 190,
    description: 'A heather gray hoodie with loose blue jeans.',
  },
  {
    id: 'flannel',
    type: 'outfit',
    name: 'Lumberjack',
    price: 330,
    description: 'A plaid jacket, trapper hat and canvas pack.',
  },
  {
    id: 'racer',
    type: 'outfit',
    name: 'Volt',
    price: 390,
    description: 'Lime shoulder pads and a racing pack.',
  },
  {
    id: 'cosmic',
    type: 'outfit',
    name: 'Nebula',
    price: 540,
    description: 'A violet shell and a ringed planet backpack.',
  },
  {
    id: 'tux',
    type: 'outfit',
    name: 'Tuxedo',
    price: 480,
    description: 'A tailored tailcoat, red bow tie and top hat.',
  },
  {
    id: 'alien',
    type: 'outfit',
    name: 'Alien',
    price: 900,
    description: 'A lime alien mask and a twin jet pack.',
  },
  {
    id: 'pirate',
    type: 'outfit',
    name: 'Pirate',
    price: 750,
    description: 'A feathered tricorn and a gold-trimmed coat.',
  },
  {
    id: 'panda',
    type: 'outfit',
    name: 'Red Panda',
    price: 620,
    description: 'A red panda hood and a fluffy ringed tail.',
  },
  {
    id: 'glacier',
    type: 'ski',
    name: 'Glacier',
    price: 0,
    description: 'Long alpine skis with rounded blue tips.',
  },
  {
    id: 'inferno',
    type: 'ski',
    name: 'Inferno',
    price: 90,
    description: 'Flame graphics on pointed racing skis.',
  },
  {
    id: 'aurora',
    type: 'ski',
    name: 'Aurora',
    price: 155,
    description: 'Broad twin tips with a violet crescent.',
  },
  {
    id: 'candy',
    type: 'ski',
    name: 'Candy Cane',
    price: 195,
    description: 'Short, round twin tips in peppermint stripes.',
  },
  {
    id: 'timber',
    type: 'ski',
    name: 'Timber',
    price: 240,
    description: 'Square walnut tails with brass inlays.',
  },
  {
    id: 'tidal',
    type: 'ski',
    name: 'Tidal',
    price: 280,
    description: 'Blue powder skis with a deep swallowtail.',
  },
  {
    id: 'volt',
    type: 'ski',
    name: 'Voltage',
    price: 340,
    description: 'Fins and sharp lime lightning bolts.',
  },
  {
    id: 'nova',
    type: 'ski',
    name: 'Supernova',
    price: 420,
    description: 'Pink starbursts on flared, split tails.',
  },
  {
    id: 'cutlass',
    type: 'ski',
    name: 'Cutlass',
    price: 490,
    description: 'Curved blades with brass rails and ruby inlays.',
  },
  {
    id: 'manta',
    type: 'ski',
    name: 'Manta',
    price: 700,
    description: 'Swept wings and twin turquoise tail fins.',
  },
  {
    id: 'paws',
    type: 'ski',
    name: 'Paw Print',
    price: 380,
    description: 'Short, paw-shaped skis with amber pads.',
  },
  {
    id: 'valkyrie',
    type: 'ski',
    name: 'Valkyrie',
    price: 590,
    description: 'Ivory tips and raised golden feathers.',
  },
  { id: 'none', type: 'skill', name: 'No skill', price: 0, description: 'Start with only your gear.' },
  {
    id: 'magnet',
    type: 'skill',
    name: 'Magnet',
    price: 20,
    description: 'Pull in nearby coins for the first 15 seconds of every run.',
  },
  {
    id: 'perisai',
    type: 'skill',
    name: 'Shield',
    price: 35,
    description: 'Block the first collision of each run.',
  },
  {
    id: 'turbo',
    type: 'skill',
    name: 'Turbo',
    price: 50,
    description: 'Start each run with a full Turbo meter.',
  },
];

// Append the accessory ranges without changing any of the saved or model IDs.
export const parts = locker.flatMap(([type, label, names, colors, ranks]) =>
  names.map((name, index) => {
    const custom = prices[type],
      edition = custom ? index - names.length + custom.length : -1;
    const description = {
      athlete: 'Choose your skier. Your gear stays on.',
      helmet: index ? 'Replaces the costume headpiece.' : 'Use the headpiece that comes with your outfit.',
      lens: index
        ? 'A mirrored lens replaces a closed costume mask.'
        : 'Keep the original goggles or costume mask.',
      glove: 'A matching pair for both hands.',
      pack:
        index === 0
          ? 'Use the pack that comes with your outfit.'
          : index === 1
            ? 'Remove the backpack.'
            : 'Turn the skier to see the pack from the side.',
      dye: index ? 'Change the jacket color. Keep your gear.' : 'Restore the original fabric colors.',
      trail: 'Leave two tracks behind your skis.',
      cheer: 'Celebrate after a big combo or a timed finish.',
    }[type];
    return {
      id: type + '-' + index,
      type,
      name,
      index,
      label,
      description,
      tone: colors[index],
      tier: tiers[ranks[index]],
      price: edition < 0 ? 0 : custom[edition],
    };
  })
);
const singles = [...catalogue, ...parts];
const index = new Map(singles.map((x) => [x.id, x]));
export const sets = [
  // Name, outfit, skis, headgear, goggles, gloves, backpack
  ['Basecamp', 'bara', 'glacier', 0, 0, 0, 0],
  ['Whiteout', 'arktik', 'aurora', 0, 1, 1, 2],
  ['Aurum', 'obsidian', 'valkyrie', 4, 4, 4, 7],
  ['North Pole', 'santa', 'candy', 0, 2, 1, 2],
  ['Riptide', 'street', 'tidal', 5, 5, 5, 8],
  ['Timberline', 'flannel', 'timber', 0, 0, 2, 3],
  ['Circuit', 'racer', 'volt', 2, 1, 3, 4],
  ['Pulse', 'cosmic', 'nova', 6, 6, 6, 9],
  ['Gala', 'tux', 'inferno', 0, 3, 1, 1],
  ['Invasion', 'alien', 'manta', 0, 0, 3, 5],
  ['Black Flag', 'pirate', 'cutlass', 0, 4, 0, 3],
  ['Wildwood', 'panda', 'paws', 0, 0, 2, 1],
].map(([name, outfit, ski, h, l, g, p], i) => {
  const pieces = [outfit, ski, 'helmet-' + h, 'lens-' + l, 'glove-' + g, 'pack-' + p].map((id) =>
    index.get(id)
  );
  const price = pieces.reduce((n, x) => n + x.price, 0);
  return {
    id: 'set-' + outfit,
    type: 'set',
    name,
    index: i,
    pieces,
    price,
    tier: rarity({ price }),
    description: pieces.map((x) => x.name).join(' · '),
  };
});
export const inventory = [...sets, ...singles];
export const byId = new Map(inventory.map((item) => [item.id, item]));
const key = 'snowRush.wallet.v1';
const defaults = catalogue.filter((item) => item.price === 0);

function restore(raw) {
  let data;
  try {
    data = JSON.parse(raw);
  } catch {}
  const balance = Number.isSafeInteger(data?.balance) && data.balance >= 0 ? data.balance : 0;
  const ids = new Set(Array.isArray(data?.owned) ? data.owned : []);
  const owned = singles.filter((x) => (x.price === 0 ? !x.label : ids.has(x.id))).map((x) => x.id);
  const equipped = {};
  for (const { id, type } of defaults) {
    const candidate = data?.equipped?.[type];
    equipped[type] = owned.includes(candidate) && byId.get(candidate)?.type === type ? candidate : id;
  }
  const look = data?.look ? cleanLook(data.look) : readLook();
  for (const k of Object.keys(look)) {
    const id = k + '-' + look[k];
    if (index.get(id).price && !owned.includes(id)) look[k] = 0;
  }
  return { balance, owned, equipped, look };
}

export const wallet = {
  balance: 0,
  owned: defaults.map((x) => x.id),
  equipped: Object.fromEntries(defaults.map((x) => [x.type, x.id])),
};
export let currentLook = cleanLook();
export let persistent = true;
// Store ownership, deductions and every worn slot in one localStorage record.
// A V12 profile supplies the legacy look until the first V13 write.
let previous;
function refresh() {
  if (!persistent) return;
  try {
    const raw = localStorage.getItem(key);
    if (raw !== previous) {
      const { look, ...profile } = restore(raw);
      Object.assign(wallet, profile);
      currentLook = look;
      previous = raw;
    }
  } catch {
    persistent = false;
  }
}
function save() {
  if (!persistent) return;
  try {
    const raw = JSON.stringify({ ...wallet, look: currentLook });
    localStorage.setItem(key, raw);
    previous = raw;
  } catch {
    persistent = false;
  }
}
refresh();
globalThis.addEventListener?.('storage', (event) => {
  if (event.key === key || event.key === null) refresh();
});

export function credit(n) {
  if (!Number.isSafeInteger(n) || n <= 0) return false;
  refresh();
  if (!Number.isSafeInteger(wallet.balance + n)) return false;
  wallet.balance += n;
  save();
  return true;
}
export function owns(item) {
  return item.pieces ? item.pieces.every(owns) : item.price === 0 || wallet.owned.includes(item.id);
}
export function cost(item) {
  if (item.pieces) return item.pieces.reduce((n, x) => n + cost(x), 0);
  return owns(item) ? 0 : item.price;
}
export function active(item) {
  if (item.pieces) return !currentLook.dye && item.pieces.every(active);
  return item.label ? currentLook[item.type] === item.index : wallet.equipped[item.type] === item.id;
}
export function preview(item) {
  const gear = { ...wallet.equipped, look: { ...currentLook } };
  if (!item) return gear;
  if (item.pieces) gear.look.dye = 0;
  for (const part of item.pieces || [item]) {
    if (part.label) gear.look[part.type] = part.index;
    else gear[part.type] = part.id;
  }
  return gear;
}
function apply(item) {
  const { look, ...gear } = preview(item);
  currentLook = look;
  wallet.equipped = gear;
  save();
  return true;
}
export function equip(id) {
  refresh();
  const item = byId.get(id);
  return !!item && owns(item) && apply(item);
}
export function buy(id, quotedPrice) {
  refresh();
  const item = byId.get(id);
  if (!item || owns(item)) return false;
  const amount = cost(item);
  if (wallet.balance < amount || (quotedPrice !== undefined && amount !== quotedPrice)) return false;
  wallet.balance -= amount;
  for (const piece of item.pieces || [item]) if (!owns(piece)) wallet.owned.push(piece.id);
  return apply(item);
}
export function resetLook() {
  refresh();
  currentLook = cleanLook();
  apply(sets[0]);
}
