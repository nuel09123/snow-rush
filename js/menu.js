import { disciplines, discipline, bestFor, unit } from './modes.js';
const $ = (id) => document.getElementById(id);
export function createMenu({ home, onOpen, motionPref, preferences }) {
  let selectedMode = 'endless';
  // Tiny single-stroke symbols stay legible on the HUD and phone tabs.
  const marks = {
    endless: 'M12 12C9 7 7 6 5 7C1 8 1 16 5 17C11 19 13 5 19 7C23 8 23 16 19 17C17 18 15 17 12 12Z',
    trial: 'M9 2h6m-3 0v3m6 2 2-2m-8 8 4-4M12 5a8 8 0 1 0 .01 0',
    style: 'M12 2l2.9 6.6L22 10l-5.2 4.8 1 7.2L12 18l-6 4 1-7.2L2 10l7-1.4Z',
    free: 'M1 20 8 7l3 4 4-8 8 17ZM6 11l3 2 2-2m1-2 3 3 3-3',
    hard: 'M12 2 3 5v6q0 6 9 11 9-5 9-11V5ZM12 7v5m0 4v.2',
    athlete: 'M12 3a4 4 0 1 0 .01 0M4 21v-2a8 6 0 0 1 16 0v2z',
    helmet: 'M3 15V11a9 9 0 0 1 18 1h-8l-2 8H6ZM6 11h3m-1 4v1',
    lens: 'M2 7q9-3 20 0l-1 9q-3 4-7-1l-2-2-3 3q-4 3-6 0ZM6 10l2-1m8 0 3 1',
    glove: 'M7 20q-5-7-5-10t4-1l1 2V5q2-4 3 0v4-6q2-3 3 0v6-4q2-3 3 0v5-3q3-3 3 0v7l-2 6zm0-3h10',
    pack: 'M5 21V9a7 5 0 0 1 14 0v12ZM9 5V2h6v3M8 20v-7h8v7M9 9h6',
    dye: 'M12 2Q5 10 5 14a7 7 0 1 0 14 0Q19 10 12 2ZM9 14q0 3 3 3',
    trail: 'M7 3q7 3 0 9t0 9M16 3q7 3 0 9t0 9',
    cheer: 'M3 5l6 8v8m6 0v-8l6-8M12 4a3 3 0 1 0 .01 0',
  };
  function emblem(k) {
    return '<svg viewBox="0 0 24 24" aria-hidden="true"><path class="stroke" d="' + marks[k] + '"/></svg>';
  }
  function showMode() {
    const [id, name, , metric] = discipline(selectedMode),
      value = bestFor(id);
    $('modeName').textContent = name;
    $('modeGlyph').innerHTML = emblem(id);
    $('pickMode').setAttribute('aria-label', 'Game mode, ' + name);
    $('bestLabel').textContent = id === 'endless' ? 'Personal best' : metric;
    $('best').textContent = !value && id === 'trial' ? '—' : unit(id, value);
    $('fullRun').textContent = 'Start ' + (id === 'endless' ? 'full run' : name);
  }
  function closeModes() {
    home();
    $('pickMode').focus({ preventScroll: true });
  }
  for (const [id, name, info] of disciplines) {
    const b = document.createElement('button');
    b.dataset.mode = id;
    b.innerHTML =
      emblem(id) + '<span><b>' + name + '</b><small>' + info + '</small></span><strong></strong>';
    b.onclick = () => {
      selectedMode = id;
      closeModes();
    };
    $('modeList').append(b);
  }
  $('pickMode').onclick = () => {
    onOpen();
    $('hud').hidden = $('home').hidden = true;
    $('modes').hidden = false;
    for (const b of $('modeList').children) {
      const id = b.dataset.mode,
        record = bestFor(id);
      b.setAttribute('aria-pressed', String(id === selectedMode));
      b.lastChild.textContent = record ? unit(id, record) : '—';
      if (id === selectedMode) b.focus({ preventScroll: true });
    }
  };
  $('backModes').onclick = closeModes;
  $('modes').onclick = (e) => {
    if (e.target === $('modes')) closeModes();
  };

  // The arrows cycle modes without leaving the summit. Selecting the name
  // still opens the full list, with instructions and records for each run.
  function cycleMode(step) {
    const at = disciplines.findIndex(([id]) => id === selectedMode);
    selectedMode = disciplines[(at + step + disciplines.length) % disciplines.length][0];
    showMode();
    if (!motionPref.matches) {
      $('pickMode').animate(
        [
          { opacity: 0.38, translate: step * 7 + 'px 0' },
          { opacity: 1, translate: '0 0' },
        ],
        { duration: 175, easing: 'ease-out' }
      );
    }
  }
  $('prevMode').onclick = () => cycleMode(-1);
  $('nextMode').onclick = () => cycleMode(1);
  const settingsPanel = $('settingsPanel');
  let menuSnow = !motionPref.matches;
  try {
    if (localStorage.snowRushMenuSnow != null) menuSnow = localStorage.snowRushMenuSnow === 'true';
  } catch {}
  function syncSettings() {
    document.body.classList.toggle('snowOn', menuSnow);
    const values = { ...preferences(), snow: menuSnow };
    for (const item of settingsPanel.querySelectorAll('[data-pref]')) {
      const enabled = values[item.dataset.pref];
      item.setAttribute('aria-pressed', String(enabled));
      item.querySelector('b').textContent = enabled ? 'On' : 'Off';
    }
  }
  for (const item of settingsPanel.querySelectorAll('[data-pref]')) {
    item.onclick = () => {
      if (item.dataset.pref === 'snow') {
        menuSnow = !menuSnow;
        try {
          localStorage.snowRushMenuSnow = menuSnow;
        } catch {}
      } else $(item.dataset.pref).click();
      syncSettings();
    };
  }
  $('settingsBtn').onclick = () => {
    syncSettings();
    settingsPanel.showModal();
  };
  settingsPanel.onclick = (e) => {
    if (e.target !== settingsPanel) return;
    const r = settingsPanel.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
      settingsPanel.close();
  };
  syncSettings();

  // Two depths of slow wind-blown flurries. Stable spacing keeps this visual
  // effect independent of the course RNG and the in-run weather simulation.
  const flakes = document.querySelector('.snowfall');
  for (let i = 0; i < 56; i++) {
    const flake = document.createElement('i');
    const f = ((i * 73) % 101) / 101;
    flake.style.cssText =
      '--x:' +
      ((i * 77.41) % 116) +
      '%;--size:' +
      (1 + f * f * 3.3) +
      'px;--ice:' +
      (0.22 + f * 0.52) +
      ';--fall:' +
      (17 - 10 * f) +
      's;--start:-' +
      ((i * 47.39) % 35) +
      's';
    flakes.append(flake);
  }
  return {
    get selectedMode() {
      return selectedMode;
    },
    settingsPanel,
    showMode,
    cycleMode,
    closeModes,
  };
}
