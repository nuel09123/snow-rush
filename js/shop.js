import { rarity } from './locker.js';
import {
  wallet,
  catalogue,
  equip,
  buy,
  persistent,
  inventory,
  cost,
  owns,
  active,
  preview,
  resetLook,
} from './economy.js';
const $ = (id) => document.getElementById(id);
export function createShop({
  screen,
  renderer,
  home,
  switchMenu,
  ambience,
  render,
  enableAudio,
  chime,
  touchButton,
}) {
  function glyph(id) {
    return '<svg aria-hidden="true"><use href="#' + id + '"/></svg>';
  }
  function illustration(item) {
    const { id, type } = item;
    if (type === 'trail') {
      const ink = ['#d6e9ff', '#1ec5ff', '#ff5819', '#01ebb4', '#ffce37'][item.index];
      return (
        '<svg class="art" viewBox="0 0 60 60" aria-hidden="true"><path stroke="' +
        ink +
        '" fill="none" stroke-width="5" stroke-linecap="round" d="M8 53C55 34 -6 24 34 7"/><path stroke="' +
        (item.index === 3 ? '#bd8aff' : ink) +
        '" fill="none" stroke-width="5" stroke-linecap="round" d="M25 53C72 34 11 24 51 7"/></svg>'
      );
    }
    if (type === 'pack' && item.index < 2)
      return (
        '<svg class="art empty" viewBox="0 0 24 24" aria-hidden="true"><path class="stroke" d="' +
        (item.index
          ? 'M4 4l16 16 M12 2a10 10 0 1 0 .01 0'
          : 'M5 21V9a7 5 0 0 1 14 0v12ZM9 5V2h6v3M8 20v-7h8v7M9 9h6') +
        '"/></svg>'
      );
    const row = ['set', 'helmet', 'lens', 'glove', 'pack', 'athlete', 'cheer', 'dye'].indexOf(type);
    if (row >= 0) {
      const art =
        '<i aria-hidden="true" class="art accessory" style="background-position:' +
        (item.index * 100) / 11 +
        '% ' +
        (row * 100) / 7 +
        '%"></i>';
      return row === 0 ? '<span class="art combo">' + art + illustration(item.pieces[1]) + '</span>' : art;
    }
    if (type !== 'skill') {
      const slot = catalogue.filter((i) => i.type === type).findIndex((i) => i.id === id);
      return (
        '<i aria-hidden="true" class="art model" style="background-position:' +
        (slot * 100) / 11 +
        '% ' +
        (type === 'ski' ? 20 : 0) +
        '%"></i>'
      );
    }
    const path = {
      none: '<circle cx="30" cy="30" r="20" fill="none" stroke="#aac3d9" stroke-width="4"/><path d="m16 16 28 28" stroke="#aac3d9" stroke-width="4"/>',
      magnet:
        '<g transform="rotate(35 30 30)" fill="none" stroke-width="12"><path d="M13 7v24a17 17 0 0 0 34 0V7" stroke="#ff4b26"/><path d="M13 7v12M47 7v12" stroke="#f5fbff"/></g>',
      perisai:
        '<path fill="#1eaced" stroke="#9df4ff" stroke-width="4" d="M30 4 8 12V24Q8 43 30 56 52 43 52 24V12Z"/><path stroke="#fff" stroke-width="5" d="m18 26 9 9 14-15" fill="none"/>',
      turbo: '<use width="58" height="58" fill="#ffce58" href="#bolt"/>',
    }[id];
    return '<svg class="art" viewBox="0 0 60 60" aria-hidden="true">' + path + '</svg>';
  }
  // Both screens share the exact same item IDs, previews, prices and equipped state.
  // Locker can open a listing in Shop, but never spends coins.
  const sections = [
    ['kit', 'My kit'],
    ['set', 'Sets'],
    ['outfit', 'Outfits'],
    ['ski', 'Skis'],
    ['gear', 'Gear', ['helmet', 'lens', 'glove', 'pack']],
    ['style', 'Style', ['athlete', 'dye', 'trail', 'cheer']],
    ['skill', 'Skills'],
  ];
  const slotNames = {
    set: 'Set',
    outfit: 'Outfit',
    ski: 'Skis',
    helmet: 'Helmet',
    lens: 'Goggles',
    glove: 'Gloves',
    pack: 'Backpack',
    athlete: 'Skier',
    dye: 'Color',
    trail: 'Trail',
    cheer: 'Celebration',
    skill: 'Skill',
  };
  const labels = {
    helmet: 'Helmets',
    lens: 'Goggles',
    glove: 'Gloves',
    pack: 'Packs',
    athlete: 'Skier',
    dye: 'Colors',
    trail: 'Trails',
    cheer: 'Celebrations',
  };
  const groups = { gear: 'helmet', style: 'athlete' };
  const current = (type) => inventory.find((x) => x.type === type && active(x));
  let inLocker = false,
    category = 'set',
    choice = null,
    angle = 0.51,
    turnStart = null,
    quote = 0,
    returnSet = null;
  const itemMap = new Map();
  function tab(parent, key, label) {
    const b = document.createElement('button');
    b.dataset.type = key;
    b.textContent = label;
    b.onclick = () => browse(groups[key] || key);
    $(parent).append(b);
  }
  for (const [key, name, list] of sections) {
    tab('categories', key, name);
    if (list) for (const k of list) tab('subtabs', k, labels[k]);
  }
  for (const item of inventory) {
    const b = document.createElement('button');
    b.className = 'item';
    b.dataset.id = item.id;
    if (item.type !== 'skill' && item.type !== 'athlete') {
      b.dataset.tier = rarity(item);
      b.title = item.name + ' · ' + rarity(item);
    }
    b.innerHTML = illustration(item) + '<span>' + item.name + '</span><span class="status"></span>';
    b.onclick = () => {
      choice = item;
      if (category === 'athlete') angle = item.index ? 0.93 : 0.36;
      refreshShop();
    };
    $('items').append(b);
    itemMap.set(item, b);
  }
  const kitButtons = new Map();
  for (const [type, label] of Object.entries(slotNames)) {
    const b = document.createElement('button');
    b.className = 'item kitCard';
    b.dataset.slot = type;
    b.onclick = () => browse(type);
    $('items').append(b);
    kitButtons.set(type, b);
  }
  function openShop(locker) {
    const keep = screen() === 'shop';
    inLocker = locker;
    switchMenu('shop');
    ambience();
    $('storeTitle').textContent = locker ? 'Locker' : 'Shop';
    $('shop').setAttribute('aria-label', $('storeTitle').textContent);
    if (keep) refreshShop();
    else {
      returnSet = null;
      browse(locker ? 'kit' : 'set');
    }
  }
  function browse(type, selected, source = null) {
    if (type === 'set' && returnSet) selected = returnSet;
    returnSet = source;
    $('done').textContent = source ? 'Back to set' : 'Done';
    category = type;
    const [group, , list] = sections.find(([k, , keys]) => k === type || keys?.includes(type));
    if (list) groups[group] = type;
    choice = selected || current(type) || inventory.find((x) => x.type === type);
    angle =
      { ski: 0.98, glove: 0.66, pack: Math.PI - 0.24, trail: Math.PI - 0.28, lens: 0.27, helmet: 0.69 }[
        type
      ] ?? 0.43;
    turnStart = null;
    for (const b of $('categories').children)
      b.setAttribute('aria-pressed', String(b.dataset.type === group));
    for (const b of $('subtabs').children) {
      b.hidden = !list?.includes(b.dataset.type);
      b.setAttribute('aria-pressed', String(type === b.dataset.type));
    }
    $('subtabs').hidden = !list;
    $('rack').scrollTop = 0;
    refreshShop();
  }
  function drawShop(view, clock) {
    const gear = preview(choice);
    view.preview({ ...gear, focus: category }, angle, category === 'ski', clock);
  }
  function showPieces(item) {
    const strip = $('kitParts');
    strip.replaceChildren();
    strip.hidden = !item?.pieces;
    $('progress').textContent = '';
    if (!item?.pieces) return;
    $('progress').textContent = item.pieces.filter(owns).length + '/6 owned';
    for (const part of item.pieces) {
      const b = document.createElement('button'),
        title = slotNames[part.type] + ' · ' + part.name;
      b.title = title;
      b.dataset.piece = part.id;
      const status = owns(part) ? 'Owned' : cost(part) + ' coins';
      b.setAttribute('aria-label', title + ' · ' + status);
      b.innerHTML =
        illustration(part) +
        '<em>' +
        slotNames[part.type] +
        '</em><span>' +
        part.name +
        '</span><small>' +
        (owns(part) ? glyph('check') : glyph('coin') + cost(part)) +
        '</small>';
      b.onclick = () => {
        browse(part.type, part, item);
        itemMap.get(part).focus({ preventScroll: true });
      };
      touchButton(b);
      strip.append(b);
    }
  }
  function refreshShop(message = '') {
    const kit = category === 'kit',
      set = category === 'set',
      action = $('purchase');
    $('coins').textContent = wallet.balance;
    $('storage').hidden = persistent;
    $('stock').dataset.category = category;
    $('stock').classList.toggle('locker', inLocker);
    $('items').dataset.category = category;
    $('feedback').textContent = message;
    $('feedback').hidden = !message;
    const range = inventory.filter((x) => (kit ? x.type === 'set' : x.type === category));
    $('collected').textContent =
      range.filter(owns).length + ' / ' + range.length + (kit ? ' sets owned' : ' owned');
    for (const [item, b] of itemMap) {
      b.hidden = item.type !== category;
      if (b.hidden) continue;
      const owned = owns(item),
        worn = active(item);
      b.setAttribute('aria-pressed', String(item === choice));
      const status = b.lastElementChild;
      status.className = 'status ' + (worn ? 'active' : owned ? '' : 'price');
      status.innerHTML = worn ? glyph('check') + 'Equipped' : owned ? 'Owned' : glyph('coin') + cost(item);
    }
    for (const [key, b] of kitButtons) {
      b.hidden = !kit;
      if (!kit) continue;
      const item = current(key);
      const art = item
        ? illustration(key === 'dye' && !item.index ? current('outfit') : item)
        : '<svg class="art empty"><use href="#jacket"/></svg>';
      b.innerHTML = art + '<span>' + slotNames[key] + '</span><b>' + (item?.name || 'Custom') + '</b>';
      b.title = 'Change ' + slotNames[key].toLowerCase();
    }
    showPieces(choice);
    action.hidden = !choice;
    $('resetLook').hidden = !kit;
    if (kit) {
      $('description').textContent = 'Select a slot to change it. Equip a set or mix individual pieces.';
    } else {
      const worn = active(choice),
        owned = owns(choice);
      quote = cost(choice);
      const lack = quote - wallet.balance;
      const tier =
        category === 'skill' || category === 'athlete'
          ? ''
          : '<strong data-tier="' + rarity(choice) + '">' + rarity(choice) + '</strong>';
      $('description').innerHTML = tier + (set ? '<b>' + choice.name + '</b>' : choice.description);
      action.disabled = worn || (!owned && !inLocker && lack > 0);
      action.innerHTML = worn
        ? glyph('check') + 'Equipped'
        : owned
          ? set
            ? 'Equip set'
            : 'Equip'
          : inLocker
            ? 'View in Shop ' + glyph('bag')
            : lack > 0
              ? 'Need ' + lack + ' more ' + (lack === 1 ? 'coin' : 'coins')
              : 'Buy & equip' + ' ' + glyph('coin') + quote;
    }
    render();
  }
  $('purchase').onclick = () => {
    if (!choice) return;
    const owned = owns(choice);
    if (inLocker && !owned) {
      openShop(false);
      return;
    }
    const ok = owned ? equip(choice.id) : buy(choice.id, quote);
    if (ok) {
      enableAudio();
      chime();
    }
    refreshShop(
      ok
        ? choice.name + (owned ? ' equipped.' : ' purchased and equipped.')
        : 'Balance updated. Check the price and try again.'
    );
  };
  $('tab-lock').onclick = () => openShop(true);
  $('endShop').onclick = $('tab-store').onclick = () => openShop(false);
  $('done').onclick = () => (returnSet ? browse('set') : home());
  $('resetLook').onclick = () => {
    resetLook();
    refreshShop('Default gear restored. Your purchases are safe.');
  };
  $('rotateL').onclick = () => {
    angle -= renderer().lite ? Math.PI : Math.PI / 4;
    render();
  };
  $('rotateR').onclick = () => {
    angle += renderer().lite ? Math.PI : Math.PI / 4;
    render();
  };
  function wireShop(canvas) {
    canvas.addEventListener('pointerdown', (e) => {
      if (screen() !== 'shop' || turnStart) return;
      turnStart = { x: e.clientX, id: e.pointerId, a: angle };
      canvas.setPointerCapture(e.pointerId);
    });
    canvas.addEventListener('pointermove', (e) => {
      if (screen() !== 'shop' || e.pointerId !== turnStart?.id) return;
      angle = turnStart.a + (e.clientX - turnStart.x) * 0.013;
      render();
    });
    canvas.addEventListener('lostpointercapture', () => (turnStart = null));
  }
  window.addEventListener('storage', () => {
    if (screen() === 'shop') refreshShop();
    if (screen() === 'home') $('coins').textContent = wallet.balance;
  });

  return {
    get inLocker() {
      return inLocker;
    },
    get category() {
      return category;
    },
    wireShop,
    drawShop,
    rotate(step) {
      angle += step;
      render();
    },
  };
}
