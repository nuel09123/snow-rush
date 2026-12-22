import { discipline, formatTime, unit, rank, distanceGoal, parkTime } from './modes.js';
import { createMenu } from './menu.js';
import { createShop } from './shop.js';
import { warning, checkBehind, titles } from './signature.js';
import { trickNames } from './tricks.js';
import { duration, smooth, prologue, launchSpeed } from './opening.js';
import { timeScale, cameraStep } from './cinema.js';
import { regions } from './route.js';
import { liteView } from './lite.js';
import { wallet, credit, persistent, currentLook as look } from './economy.js';
import { world } from './view.js';
import {
  newSkier,
  advance,
  jump,
  duck,
  turbo,
  maxGap,
  freestyle,
  landingWindow,
  nextFeature,
} from './physics.js';
import { recover } from './impact.js';
import { grade, clamp, height } from './mountain.js';
import { createWeather } from './weather.js';
import { makeSoundscape } from './soundscape.js';

// CSS variables resolve relative to the consuming stylesheet. Resolve each
// atlas against the game URL first so project subpaths work on GitHub Pages.
const displaySheet = new URL('./assets/images/collection.webp', document.baseURI).href;
const eventAtlas = new URL('./assets/images/events.webp', document.baseURI).href;
const areaAtlas = new URL('./assets/images/routes.webp', document.baseURI).href;
const gearAtlas = new URL('./assets/images/gear.webp', document.baseURI).href;
document.documentElement.style.setProperty('--collection', 'url("' + displaySheet + '")');
document.documentElement.style.setProperty('--gear', 'url("' + gearAtlas + '")');
const $ = (id) => document.getElementById(id);
let canvas = $('world');
let swipeTarget = 0,
  heldUntil = 0,
  lastKey = '';
let mode = 'loading',
  clock = 0,
  state,
  prev = 0,
  touch = matchMedia('(pointer:coarse)').matches;
let best = 0,
  mute = false,
  view,
  weather,
  gesture = null;
const held = new Set(),
  controls = { steer: 0, drag: null };
try {
  best = Number(localStorage.snowRush3DDistance) || 0;
  mute = localStorage.snowRushMuted === 'true';
} catch (_) {}
document.body.classList.toggle('mobile', touch);
const clearInput = () => {
  held.clear();
  swipeTarget = heldUntil = 0;
  controls.steer = 0;
  controls.drag = null;
  gesture = null;
};

const equipped = () => ({ ...wallet.equipped, look });
function reset(practice = -1, events = false, game = menu.selectedMode) {
  clearInput();
  state = newSkier(Math.floor(Math.random() * 0x100000000), practice, events, game);
  state.look = { ...look };
  view.reset(equipped());
  weather.draw(state, clock, view.lite);
}
// Audio is synthesized once the user interacts with the page.
let score;
async function loadScore() {
  try {
    const response = await fetch('./assets/audio/score.bin');
    if (!response.ok) throw Error('Audio bank unavailable');
    score = new Uint8Array(await response.arrayBuffer());
  } catch (error) {
    console.warn('Using synthesized sound only', error);
  }
}
let audio, master, accents, wind, rumble, fracture, gale, whistle, scape;
const motionPref = matchMedia('(prefers-reduced-motion: reduce)');
let music = true,
  cinematic = !motionPref.matches;
try {
  music = localStorage.snowRushMusic !== 'false';
  if (localStorage.snowRushCinema != null) cinematic = localStorage.snowRushCinema === 'true';
} catch {}
function options() {
  for (const [id, on] of [
    ['music', music],
    ['cinema', cinematic],
  ]) {
    const b = $(id);
    b.setAttribute('aria-pressed', String(on));
    b.querySelector('b').textContent = on ? 'On' : 'Off';
  }
  if (state) {
    state.cinematic = cinematic;
    if (!cinematic) state.rear = 0;
  }
}
$('music').onclick = () => {
  music = !music;
  try {
    localStorage.snowRushMusic = music;
  } catch {}
  options();
};
$('cinema').onclick = () => {
  cinematic = !cinematic;
  try {
    localStorage.snowRushCinema = cinematic;
  } catch {}
  options();
  if (state && !cinematic) state.focus = state.orbit = state.touchdown = 0;
};
options();
// Fade already scheduled notes and one-shots together. A quick restart
// cannot unmute the tail of a landing, impact or countdown from the last run.
function newAccents() {
  if (!audio) return;
  if (accents) accents.gain.setTargetAtTime(0, audio.currentTime, 0.006);
  accents = audio.createGain();
  accents.connect(master);
}
function volume() {
  if (!audio) return;
  const at = audio.currentTime;
  master.gain.setTargetAtTime(mute || mode === 'paused' || document.hidden ? 0 : 0.57, at, 0.008);
}
function enableAudio() {
  if (mute) return;
  if (!audio) {
    const AudioEngine = window.AudioContext || window.webkitAudioContext;
    if (!AudioEngine) return;
    try {
      audio = new AudioEngine();
      master = audio.createGain();
      master.gain.value = 0.57;
      master.connect(audio.destination);
      newAccents();
      let buf = audio.createBuffer(1, audio.sampleRate * 2, audio.sampleRate),
        samples = buf.getChannelData(0);
      for (let n = 0; n < samples.length; n++) samples[n] = Math.random() * 2 - 1;
      function noise(hz, kind, resonance = 0.6) {
        let src = audio.createBufferSource(),
          filter = audio.createBiquadFilter(),
          volume = audio.createGain();
        src.buffer = buf;
        src.loop = true;
        filter.type = kind;
        filter.frequency.value = hz;
        filter.Q.value = resonance;
        volume.filter = filter;
        volume.gain.value = 0;
        src.connect(filter);
        filter.connect(volume);
        volume.connect(master);
        src.start();
        return volume;
      }
      wind = noise(700, 'bandpass');
      rumble = noise(125, 'lowpass');
      fracture = noise(1630, 'highpass');
      gale = noise(360, 'lowpass');
      whistle = noise(935, 'bandpass', 6.4);
    } catch (_) {
      audio = null;
      return;
    }
    if (score)
      try {
        scape = makeSoundscape(audio, master, score, () => accents);
      } catch (e) {
        console.warn('Soundtrack unavailable', e);
      }
  }
  if (audio.state === 'suspended') audio.resume().catch(() => {});
  volume();
}
function sound(a, b, d = 0.13, v = 0.2, type = 'sine', wait = 0) {
  if (!audio || mute) return;
  let start = audio.currentTime + wait,
    o = audio.createOscillator(),
    gain = audio.createGain();
  o.type = type;
  o.frequency.setValueAtTime(a, start);
  o.frequency.exponentialRampToValueAtTime(b, start + d);
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(v, start + 0.009);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + d);
  o.connect(gain);
  gain.connect(accents);
  o.start(start);
  o.stop(start + d + 0.02);
}
function ambience() {
  if (!audio) return;
  let p = state,
    r = mode === 'run';
  const gust = r && p.zone !== 3 ? Math.abs(p.weather.gust) : 0,
    cover = r && p.zone !== 3 ? p.weather.blizzard : 0;
  const now = audio.currentTime;
  gale.gain.setTargetAtTime(0.55 * gust + 0.26 * cover, now, r ? 0.105 : 0.02);
  whistle.filter.frequency.setTargetAtTime(
    560 + gust * 410 + cover * 120 * Math.sin(p.start * 1.91),
    now,
    0.123
  );
  whistle.gain.setTargetAtTime(0.29 * gust * gust, now, r ? 0.085 : 0.02);
  const cut = mode === 'intro',
    t = cut ? elapsed : 0;
  const surge = smooth(0.46, 2.96, t) * (1 - 0.98 * smooth(3.62, 5.58, t));
  const crack =
    smooth(0.39, 0.45, t) * (1 - smooth(0.46, 0.72, t)) +
    0.55 * smooth(0.64, 0.69, t) * (1 - smooth(0.69, 0.91, t));
  fracture.gain.setTargetAtTime(0.145 * crack + 0.068 * surge, audio.currentTime, 0.019);
  scape?.update(r && !mute ? p : null, music);
  wind.gain.setTargetAtTime(
    cut
      ? 0.017 + surge * 0.52 + 0.093 * smooth(2, 4.7, t)
      : r
        ? 0.16 * gust + (scape ? 0 : 0.022 + p.speed * 0.003)
        : 0,
    audio.currentTime,
    cut || r ? 0.12 : 0.02
  );
  rumble.gain.setTargetAtTime(
    cut
      ? 0.04 + surge * 2.1
      : mode === 'end'
        ? 1.7
        : r && p.chase
          ? 0.04 + 1.12 * (1 - p.gap / maxGap) ** 2
          : 0,
    audio.currentTime,
    cut || r || mode === 'end' ? 0.16 : 0.02
  );
}
function chime() {
  [523, 660, 784, 1047].forEach((v, i) => sound(v, v * 1.01, 0.24, 0.17, 'triangle', i * 0.066));
}
function say(word, duration = 1) {
  state.notice = duration;
  $('msg').classList.toggle(
    'aerial',
    ['360° spin', 'Backflip!', 'Rail slide', 'Spin out!', 'Clean slide!'].includes(word)
  );
  $('msg').textContent = word;
}
function announce(award) {
  say(award.perfect ? 'Perfect landing!' : award.grade ? 'Good landing' : award.name, 1.25);
  $('msg').classList.add('aerial');
  const points = document.createElement('span');
  points.className = 'combo';
  points.textContent =
    (award.grade ? award.name + '  •  ' : '') +
    '+' +
    award.gain.toLocaleString('en-US') +
    ' pts  •  ' +
    state.combo +
    '×';
  $('msg').append(points);
  chime();
}
const actionButtons = [...document.querySelectorAll('[data-trick]')];
for (const button of actionButtons)
  button.onclick = () => {
    if (mode === 'run') {
      freestyle(state, button.dataset.trick, controls, event);
      readout();
    }
    button.blur();
  };
$('balance').onclick = () => {
  if (mode === 'run' && landingWindow(state)) jump(state, controls, event);
  $('balance').blur();
};
function courseInfo(p) {
  $('practice').hidden = p.practice < 0 && p.discipline === 'endless';
  $('practice').textContent = p.practice >= 0 ? 'Practice' : discipline(p.discipline)[1];
  const obj = $('objective'),
    time = p.discipline === 'trial',
    style = p.discipline === 'style';
  obj.hidden = p.chase;
  $('danger').hidden = !p.chase;
  if (!p.chase) {
    obj.children[0].textContent = time
      ? formatTime(p.start + p.penalty)
      : style
        ? formatTime(Math.max(0, parkTime - p.start))
        : 'Free Ride';
    obj.children[1].textContent = time
      ? Math.max(0, Math.ceil(distanceGoal - p.progress)) + ' m left'
      : style
        ? 'Time left'
        : 'No chase';
    obj.children[2].style.width =
      (time
        ? Math.min(100, p.progress / 10)
        : style
          ? Math.max(0, 100 - (100 * p.start) / parkTime)
          : 100) + '%';
    obj.classList.toggle('urgent', style && p.start >= 80);
  }
  $('place').textContent = regions[p.zone][0];
  $('pts').textContent = p.score.toLocaleString('en-US') + ' pts';
  $('combo').textContent = p.combo ? '×' + p.combo : '';
  $('timer').style.transform = 'scaleX(' + p.chain / 8 + ')';
  const f = p.forks[0];
  const show = !!f && !f.side && f.d - p.d <= 40;
  $('routeChoice').hidden = !show;
  if (show) $('routeChoice').classList.toggle('reverse', f.expert < 0);
  $('msg').hidden = show && !$('msg').querySelector('.combo');
  $('msg').classList.toggle('underFork', show);
  const landing = !!landingWindow(p);
  const active = !p.impact && nextFeature(p);
  const warn = warning(p);
  $('caution').hidden = !warn;
  if (warn) {
    const b = $('caution');
    b.dataset.type = warn[2];
    b.querySelector('b').textContent = warn[0];
    b.querySelector('span').textContent = warn[1];
  }
  $('rearLabel').hidden = !p.rear;
  if (warn || p.rear) $('msg').hidden = true;
  $('balance').hidden = !landing;
  let available = 0;
  for (const key of actionButtons) {
    const kind = key.dataset.trick;
    const ok = !p.stunt
      ? kind !== 'link'
      : p.vy > -3.7 && ((kind === 'grab' && !p.grabbing) || (kind === 'link' && !p.stunt.link));
    key.hidden = landing || !ok;
    if (ok) available++;
    key.classList.toggle('queued', kind === p.queued?.kind);
  }
  $('freestyle').classList.toggle('rack', !p.stunt);
  $('freestyle').hidden = !active || !!p.perfect || (!available && !landing) || p.rear > 0;
}
function readout() {
  let p = state,
    time = Math.floor(p.progress);
  courseInfo(p);
  $('power').disabled = !!p.impact;
  $('velocity').textContent = Math.round(p.speed * 3.6);
  $('speed').style.color = p.boost ? '#ffe737' : p.slow ? '#ffb9a2' : '#ffffff';
  $('drop').textContent = 'Drop ' + Math.max(0, p.drop) + ' m';
  $('slope').textContent = Math.round((Math.atan(grade(p.x, p.z)) * 180) / Math.PI) + '°';
  $('coins').textContent = p.coins;
  $('metres').textContent = time;
  $('energy').textContent = p.boost
    ? Math.ceil(p.boost) + 's'
    : p.energy >= 10
      ? touch
        ? 'Tap'
        : 'Space'
      : p.energy + '/10';
  $('charge').style.width = (p.boost ? p.boost / 3.6 : p.energy / 10) * 100 + '%';
  $('power').classList.toggle('ready', p.energy >= 10 || p.boost > 0);
  $('gap').textContent = Math.ceil(p.gap) + ' m';
  $('gapBar').style.width = (p.gap / maxGap) * 100 + '%';
  $('danger').classList.toggle('risk', p.gap <= 18);
  let power = [p.shield ? 'Shield' : '', p.magnet ? 'Magnet ' + Math.ceil(p.magnet) + 's' : '']
    .filter(Boolean)
    .join('  ·  ');
  $('pickup').hidden = !power;
  $('pickup').textContent = power;
  $('msg').style.opacity = clamp(p.notice * 5);
}
function switchMenu(target) {
  document.activeElement?.blur();
  clearInput();
  $('shade').hidden = true;
  $('trailMap').hidden = true;
  $('opening').hidden = target !== 'intro';
  $('hud').hidden = target === 'intro';
  $('home').hidden = target !== 'home';
  $('shop').hidden = target !== 'shop';
  $('run').hidden = target !== 'run';
  $('tab-play').setAttribute('aria-pressed', String(target === 'home'));
  $('tab-store').setAttribute('aria-pressed', String(target === 'shop' && !shop.inLocker));
  $('tab-lock').setAttribute('aria-pressed', String(target === 'shop' && shop.inLocker));
  $('modes').hidden = true;
  document.body.classList.toggle('shopping', target === 'shop');
  document.body.classList.toggle('racing', target === 'run' || target === 'intro');
  $('storage').hidden = persistent || target === 'run';
  $('coins').parentElement.title = target === 'run' ? 'Coins this run' : 'Coin balance';
  $('coins').textContent = wallet.balance;
  if (target === 'home' || target === 'shop' || target === 'intro') newAccents();
  mode = target;
  volume();
}
// The opening plays on Start. A quick retry drops straight onto the course.
let elapsed = 0;
function takeControl(skipped = false) {
  if (mode !== 'intro') return;
  switchMenu('run');
  state.cinematic = cinematic;
  state.speed = launchSpeed;
  state.bend = 0.21;
  if (skipped) view.reset(equipped());
  $('msg').textContent = '';
  readout();
  ambience();
  if (skipped) {
    render(0);
    prev = performance.now();
  }
}
let startTime = 'auto',
  eventMode = false;
$('classic').onclick = () => training(false);
$('events').onclick = () => training(true);
function training(events) {
  eventMode = events;
  $('zones').style.setProperty('--map', 'url("' + (events ? eventAtlas : areaAtlas) + '")');
  $('classic').setAttribute('aria-pressed', String(!events));
  $('events').setAttribute('aria-pressed', String(events));
  $('zones').classList.toggle('special', events);
  for (const [i, b] of Array.from($('zones').children).entries()) {
    const [name, d] = regions[i];
    b.querySelector('span').textContent = events ? name : d.toLocaleString('en-US') + ' m';
    b.querySelector('b').textContent = events ? titles[i] : name;
  }
}
for (const b of document.querySelectorAll('[data-time]'))
  b.onclick = () => {
    startTime = b.dataset.time;
    for (const key of document.querySelectorAll('[data-time]'))
      key.setAttribute('aria-pressed', String(key === b));
  };
function start(zone = -1) {
  if (mode === 'run' || mode === 'intro') return;
  const retry = mode === 'lost';
  const practice = retry ? state.practice : Number.isInteger(zone) ? zone : -1;
  switchMenu('intro');
  reset(practice, retry ? state.events : eventMode, retry ? state.discipline : menu.selectedMode);
  elapsed = 0;
  if (practice >= 0) {
    state.manualLight = startTime !== 'auto';
    state.lightOffset = state.manualLight ? Number(startTime) : [0, 10, 27, 33, 15, 47][practice];
  }

  enableAudio();
  if (!state.chase || practice >= 0 || retry || matchMedia('(prefers-reduced-motion: reduce)').matches) {
    takeControl(true);
    return;
  }
  ambience();
  render(0);
  prev = performance.now();
}
$('skip').onclick = () => takeControl(true);
function playOpening(dt) {
  const from = elapsed;
  elapsed = Math.min(duration, elapsed + dt);
  const crosses = (t) => from < t && elapsed >= t;
  if (crosses(0.42)) {
    sound(241, 46, 0.29, 0.5, 'triangle');
    sound(977, 123, 0.135, 0.107, 'sawtooth');
  }
  if (crosses(0.65)) {
    sound(183, 34, 0.48, 0.51, 'triangle');
    sound(87, 38, 0.68, 0.42);
  }
  if (crosses(1.71)) {
    sound(262, 73, 0.21, 0.18, 'triangle');
    sound(311, 92, 0.18, 0.13, 'triangle', 0.079);
  }
  if (crosses(4.32)) sound(143, 470, 0.25, 0.084, 'triangle');
  if (crosses(5.24)) {
    sound(124, 39, 0.29, 0.55, 'triangle');
    sound(215, 93, 0.14, 0.14);
  }
  if (elapsed >= duration) takeControl();
  else ambience();
}
function home() {
  switchMenu('home');
  if (!state) state = newSkier();
  ambience();
  showMode();
}
function beginEnd() {
  let p = state;
  mode = 'end';
  p.ending = 0;
  p.gap = 0;
  ambience();
  readout();
  $('run').hidden = true;
  sound(280, 38, 0.75, 0.42, 'triangle');
}
function modal(next) {
  clearInput();
  mode = next;
  newAccents();
  ambience();
  volume();
  let over = next === 'lost',
    help = next === 'help';
  $('heading').textContent = help
    ? 'How to play'
    : over
      ? state.missed
        ? 'Missed the jump!'
        : 'Avalanche!'
      : 'Paused';
  const id = help ? menu.selectedMode : state.discipline,
    ride = id === 'free' && next === 'paused';
  $('modeHelp').textContent = discipline(id)[1] + ' — ' + discipline(id)[2];
  $('secondary').textContent = ride ? 'End ride' : 'Main menu';
  if (over && state.result)
    $('heading').textContent = {
      time: 'Time’s up!',
      ride: 'Ride complete',
      finish: 'Finish!',
      crash: 'Run over!',
    }[state.result];
  $('instructions').hidden = over;
  $('result').hidden = !over;
  $('close').hidden = over;
  $('primary').textContent = help ? 'Start' : over ? 'Try again' : 'Resume';
  $('secondary').hidden = help;
  $('endShop').hidden = !over;
  $('downloads').hidden = !help || document.documentElement.hasAttribute('data-offline');
  $('shade').hidden = false;
  $('hud').hidden = true;
  $('home').hidden = $('run').hidden = true;
  if (over) {
    let d = Math.floor(state.progress);
    const ranked = rank(state);
    if (id === 'endless' && state.practice < 0) best = ranked.best;
    let high = 0;
    try {
      high = Number(localStorage.snowRushStyle) || 0;
      if (id === 'endless' && state.practice < 0 && state.score > high) {
        high = state.score;
        localStorage.snowRushStyle = String(high);
      }
    } catch {}
    $('styleResult').textContent =
      state.score.toLocaleString('en-US') + ' pts  •  Best combo ×' + state.topCombo;
    if (state.practice < 0 && id === 'endless') {
      const extra = document.createElement('small');
      extra.textContent = 'Style record   ' + high.toLocaleString('en-US') + ' pts';
      $('styleResult').append(extra);
    }
    $('record').textContent =
      state.practice >= 0
        ? 'Practice  •  ' + regions[state.practice][0]
        : discipline(id)[1] + '  •  ' + (ranked.record ? 'New record!' : 'Best  ' + unit(id, ranked.best));
    $('resultLabel').textContent = id === 'trial' ? 'Time' : id === 'style' ? 'Score' : 'Distance';
    $('trickCount').textContent =
      'Drop ' +
      state.drop +
      ' m  •  ' +
      state.tricks +
      (state.tricks === 1 ? ' trick' : ' tricks') +
      '  •  Balance ' +
      wallet.balance;
    $('finalDist').textContent = d - (regions[state.practice]?.[1] || 0) + ' m';
    $('finalCoin').textContent = state.coins;
    $('tip').textContent = state.missed
      ? 'Jump on the blue strip or follow the right-hand trail.'
      : state.practice >= 0
        ? 'Practice coins and records are separate. Choose Start on the main menu to earn coins.'
        : state.energy === 10
          ? 'When Turbo is ready, ' +
            (touch ? 'tap Turbo' : 'press Space') +
            ' to pull ahead of the avalanche.'
          : {
              rock: 'Jump just before you reach a rock.',
              tree: 'Start your turn early to carve around trees.',
            }[state.lastHit] || 'Follow the coins over snow jumps to charge Turbo.';
    if (id === 'trial' || id === 'style') {
      $('finalDist').textContent = unit(id, ranked.value);
      $('tip').textContent =
        id === 'trial'
          ? '1,000 m  •  ' + formatTime(state.start) + '  +  ' + state.penalty + ' s in penalties'
          : '90 seconds  •  ' + d.toLocaleString('en-US') + ' m skied';
      if (id === 'style') $('styleResult').textContent = 'Best combo ×' + state.topCombo;
    }
    if (id === 'free') $('tip').textContent = 'Explore another route, or take your coins to the shop.';
    if (id === 'hard' && state.result === 'crash')
      $('tip').textContent = state.missed
        ? 'Jump on blue or take the right edge.'
        : state.lastHit === 'landing'
          ? 'Incomplete rotation. Link your spin earlier.'
          : 'First collision. Try carving earlier next time.';
    if (!['finish', 'time', 'ride'].includes(state.result))
      [392, 330, 262].forEach((a, i) => sound(a, a, 0.4, 0.19, 'triangle', 0.16 * i));
  }
  $('panel').scrollTop = 0;
  $('primary').focus({ preventScroll: true });
}
function resume() {
  if (mode === 'help' || mode === 'shop') {
    home();
    return;
  }
  if (mode !== 'paused') return;
  mode = 'run';
  $('shade').hidden = true;
  $('hud').hidden = $('run').hidden = false;
  prev = performance.now();
  enableAudio();
  ambience();
}
function updateMute() {
  $('soundIcon').setAttribute('href', mute ? '#soundOff' : '#soundOn');
  $('sound').setAttribute('aria-label', mute ? 'Unmute sound' : 'Mute sound');
  $('sound').setAttribute('aria-pressed', String(!mute));
}
$('sound').onclick = () => {
  mute = !mute;
  try {
    localStorage.snowRushMuted = String(mute);
  } catch (_) {}
  if (audio) {
    if (mute) newAccents();
    volume();
  }
  if (!mute) {
    enableAudio();
    sound(619, 880, 0.21, 0.19);
  }
  ambience();
  updateMute();
  $('sound').blur();
};
$('play').onclick = () => start();
$('zones').style.setProperty('--map', 'url("' + areaAtlas + '")');
for (let i = 0; i < regions.length; i++) {
  const [name, d] = regions[i],
    b = document.createElement('button');
  b.innerHTML = '<span>' + d.toLocaleString('en-US') + ' m</span><b>' + name + '</b>';
  b.style.backgroundPosition = (i % 2) * 100 + '% ' + Math.floor(i / 2) * 50 + '%';
  b.onclick = () => start(i);
  b.dataset.zone = i;
  $('zones').append(b);
}
$('openMap').onclick = () => {
  mode = 'map';
  $('trailMap').hidden = false;
  $('hud').hidden = true;
  $('home').hidden = true;
  $('closeMap').focus({ preventScroll: true });
};
function closeMap() {
  home();
  $('openMap').focus({ preventScroll: true });
}
$('closeMap').onclick = closeMap;
$('trailMap').onclick = (e) => {
  if (e.target === $('trailMap')) closeMap();
};
$('fullRun').onclick = () => start();
$('more').onclick = () => modal('help');
$('pauseBtn').onclick = () => modal('paused');
$('primary').onclick = () => (mode === 'paused' ? resume() : start());
$('secondary').onclick = () => {
  if (mode === 'paused' && state.discipline === 'free') {
    state.result = 'ride';
    modal('lost');
  } else home();
};
$('close').onclick = resume;
$('tab-play').onclick = home;

$('expandBtn').hidden = !document.fullscreenEnabled;
$('expandBtn').onclick = async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  } catch {
    $('expandBtn').hidden = true;
  }
  $('expandBtn').blur();
};
document.addEventListener('fullscreenchange', () => {
  const active = !!document.fullscreenElement;
  $('fullIcon').setAttribute('href', active ? '#contract' : '#expand');
  $('expandBtn').setAttribute(
    'aria-label',
    ($('expandBtn').title = active ? 'Exit full screen' : 'Full screen')
  );
});
const menu = createMenu({
  home,
  motionPref,
  onOpen() {
    mode = 'modes';
  },
  preferences: () => ({ sound: !mute, music, cinema: cinematic }),
});
const { settingsPanel, cycleMode, closeModes, showMode } = menu;
const shop = createShop({
  screen: () => mode,
  renderer: () => view,
  home,
  switchMenu,
  ambience,
  render,
  enableAudio,
  chime,
  touchButton,
});
shop.wireShop(canvas);
function event(name, o) {
  const p = state;
  if (name === 'land' || name === 'landTrick') {
    p.landAge = 0;
    p.landForce = clamp(-p.vy / 11, 0.29, 1.15);
    if (!mute) scape?.play('land', 0.5 + 0.54 * p.landForce, p.zone === 3 ? 1.29 : 0.93);
  }
  switch (name) {
    case 'cork':
    case 'rodeo':
    case 'back2':
      say(trickNames[name], 0.91);
      break;
    case 'link':
      say('Linked 360°', 0.72);
      sound(470, 1090, 0.25, 0.15, 'triangle');
      break;
    case 'failed':
      say('Failed landing', 1.05);
      sound(187, 33, 0.43, 0.41, 'triangle');
      break;
    case 'ice':
      sound(810, 97, 0.11, 0.064, 'triangle');
      sound(1290, 83, 0.12, 0.052, 'triangle', 0.07);
      break;
    case 'warning':
      sound(330, 500, 0.18, 0.13);
      sound(330, 660, 0.18, 0.13, 'sine', 0.21);
      break;
    case 'clear':
      say(o.kind === 'cliff' ? 'Gap cleared!' : 'Clear!', 0.61);
      break;
    case 'secret':
      say('Secret pass!', 0.94);
      chime();
      break;
    case 'fracture':
    case 'break':
      if (o.kind !== 'pass')
        for (let j = 0; j < 4; j++) {
          sound(
            o.kind === 'lake' ? 1180 : 260,
            62 + j * 19,
            0.18 + j * 0.046,
            0.083,
            'triangle',
            j * 0.103
          );
          sound(106, 37, 0.42, 0.22, 'sine', j * 0.14);
        }
      break;
    case 'penalty':
      say('Rescue jump  +3 s', 1.24);
      sound(230, 136, 0.37, 0.21);
      break;
    case 'complete':
      mode = 'podium';
      clearInput();
      p.finishAge = 0;
      $('run').hidden = true;
      ambience();
      if (o === 'crash') sound(190, 31, 0.45, 0.26, 'triangle');
      else chime();
      break;
    case 'end':
      beginEnd();
      break;
    case 'flock':
      if (p.zone !== 3)
        for (let j = 0; j < 3; j++) sound(1960 + j * 170, 1170 + j * 220, 0.19, 0.025, 'sine', 0.14 * j);
      break;
    case 'jump':
      sound(230, 552, 0.17, 0.14);
      break;
    case 'need':
      say('Turbo ' + p.energy + '/10', 0.85);
      break;
    case 'turbo':
      say('TURBO!', 1.1);
      sound(88, 760, 0.5, 0.28, 'triangle');
      sound(165, 1420, 0.46, 0.085, 'sine', 0.12);
      break;
    case 'coin': {
      if (p.practice < 0) credit(1);
      let f = 784 * 2 ** ([0, 2, 4, 7, 9, 12][(p.coins - 1) % 6] / 12);
      sound(f, 1.04 * f, 0.17, 0.15);
      sound(f * 1.5, f * 1.55, 0.16, 0.05, 'sine', 0.03);
      break;
    }
    case 'full':
      if (p.grind || p.flying) break;
      say(touch ? 'Tap Turbo!' : 'Turbo ready • Space', 1.21);
      chime();
      break;
    case 'shield':
    case 'magnet':
      say(name === 'shield' ? 'Shield up!' : 'Magnet on!');
      sound(310, 660, 0.21, 0.24);
      sound(660, 990, 0.23, 0.17, 'sine', 0.1);
      break;
    case 'saved':
      say('Shield used!', 0.8);
      sound(990, 330, 0.26, 0.16);
      break;
    case 'stand':
      sound(175, 389, 0.16, 0.056, 'triangle');
      break;
    case 'tumble':
      sound(110, 33, 0.34, 0.41, 'triangle');
      sound(152, 46, 0.19, 0.17, 'triangle', 0.34);
      break;
    case 'crash':
      say(o.hard ? 'Wipeout!' : 'Off balance!', 0.87);
      sound(164, 38, 0.32, 0.4, 'triangle');
      sound(95, 44, 0.32, 0.16, 'sawtooth');
      break;
    case 'smash':
      sound(242, 110, 0.13, 0.17);
      break;
    case 'hint':
      say({ tree: 'Turn!', rock: 'Jump!' }[o.type], 0.65);
      break;
    case 'railStart':
      say('Rail slide', 1.05);
      if (p.d < 101) {
        let cue = document.createElement('span');
        cue.className = 'combo';
        cue.textContent = touch ? 'Tap to spin out' : 'W or ↑ to spin out';
        $('msg').append(cue);
      }
      sound(460, 920, 0.18, 0.15, 'triangle');
      break;
    case 'railJump':
      say(
        (p.stunt.style !== 'spin' ? trickNames[p.stunt.style] : null) ||
          (p.grabbing ? 'Rail grab' : 'Spin out!'),
        0.91
      );
      sound(510, 1210, 0.27, 0.14, 'triangle');
      break;
    case 'railEnd':
      if (o) announce(o);
      else say('Rail exit', 0.6);
      break;
    case 'queue':
      say(o + ' ready', 0.64);
      sound(540, 690, 0.09, 0.09);
      break;
    case 'double':
      say('720° spin', 0.91);
      break;
    case 'front':
      say('Frontflip', 0.88);
      break;
    case 'grab':
      say('Ski grab', 0.86);
      break;
    case 'balanced':
      sound(840, 1190, 0.12, 0.16);
      break;
    case 'takeoff':
      sound(160, 630, 0.28, 0.17, 'triangle');
      break;
    case 'spin':
      say('360° spin', 0.94);
      break;
    case 'flip':
      say('Backflip!', 0.95);
      break;
    case 'landTrick':
      announce(o);
      break;
    case 'land':
      sound(154, 50, 0.18, 0.21, 'triangle');
      break;
  }
}
// Some touch browsers suppress their synthetic click after a quick swipe.
// Handle a short tap on release, then ignore only its duplicate native click.
let lastTouch = -1e5;
function touchButton(button) {
  let press = null;
  button.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'touch') press = { x: e.clientX, y: e.clientY, id: e.pointerId };
  });
  button.addEventListener('pointercancel', () => (press = null));
  button.addEventListener('pointerup', (e) => {
    if (!press || e.pointerId !== press.id) return;
    let { x, y } = press;
    press = null;
    if (Math.hypot(x - e.clientX, y - e.clientY) > 24) return;
    lastTouch = performance.now();
    e.preventDefault();
    button.click();
  });
}
for (const b of document.querySelectorAll('button')) touchButton(b);
document.addEventListener(
  'click',
  (e) => {
    if (
      e.isTrusted &&
      e.detail > 0 &&
      performance.now() - lastTouch < 400 &&
      (e.pointerType === 'touch' || e.sourceCapabilities?.firesTouchEvents)
    ) {
      e.preventDefault();
      e.stopImmediatePropagation();
    }
  },
  true
);
function controlsFromKeys() {
  if (!gesture && clock >= swipeTarget) controls.drag = null;
  let left = held.has('KeyA') || held.has('ArrowLeft'),
    right = held.has('KeyD') || held.has('ArrowRight');
  if (!left && !right && heldUntil > clock) {
    left = lastKey === 'left';
    right = !left;
  }
  controls.steer = Number(right) - Number(left);
  if (left || right) controls.drag = null;
  if (controls.drag !== null) controls.steer = clamp((controls.drag - state.u) * 0.48, -1, 1);
}
$('power').onclick = () => {
  if (mode === 'run') turbo(state, event);
  $('power').blur();
};
$('shade').addEventListener('click', (e) => {
  if (e.target === $('shade')) resume();
});
function lookBack() {
  if (mode !== 'run') return;
  if (state.rear > 0) {
    state.rear = 0;
    return;
  }
  if (!checkBehind(state, true)) say(cinematic ? 'Wait for a clear stretch' : 'Enable Cinematic', 0.81);
}
$('danger').onclick = () => {
  lookBack();
  $('danger').blur();
};
$('danger').onkeydown = (e) => {
  if (['Enter', 'Space'].includes(e.code)) {
    e.preventDefault();
    e.stopPropagation();
    lookBack();
  }
};
window.addEventListener('keydown', (e) => {
  if (e.metaKey || e.ctrlKey || e.altKey || mode === 'loading') return;
  if (settingsPanel.open) return;
  let k = e.code;
  if (mode === 'home') {
    if (k === 'ArrowLeft' || k === 'ArrowRight') {
      e.preventDefault();
      if (!e.repeat) cycleMode(k === 'ArrowRight' ? 1 : -1);
      return;
    }
    const shortcut = { KeyH: 'more', KeyM: 'openMap', KeyL: 'tab-lock', KeyT: 'tab-store' }[k];
    if (shortcut) {
      e.preventDefault();
      if (!e.repeat) $(shortcut).click();
      return;
    }
  }
  if (mode === 'modes') {
    if (k === 'Escape') closeModes();
    return;
  }
  if (mode === 'map') {
    if (k === 'Escape') {
      e.preventDefault();
      closeMap();
    }
    return;
  }
  if (mode === 'intro') {
    if (['Escape', 'Space', 'Enter'].includes(k)) {
      e.preventDefault();
      if (!e.repeat) takeControl(true);
    }
    return;
  }
  if (mode === 'shop' && (k === 'ArrowLeft' || k === 'ArrowRight')) {
    e.preventDefault();
    shop.rotate(k === 'ArrowLeft' ? -0.18 : 0.18);
    return;
  }
  if (k === 'Escape' || k === 'KeyP') {
    e.preventDefault();
    if (e.repeat) return;
    if (mode === 'run') modal('paused');
    else if (mode === 'lost') home();
    else resume();
    return;
  }
  if (
    (k === 'Space' || k === 'Enter') &&
    e.target.closest('button,a') &&
    e.target.getClientRects().length &&
    !e.repeat &&
    mode !== 'run'
  )
    return;
  if (mode === 'run' && k === 'KeyV') {
    e.preventDefault();
    if (!e.repeat) lookBack();
    return;
  }
  if (mode === 'run' && ['KeyQ', 'KeyE', 'KeyG', 'KeyZ', 'KeyX', 'KeyB', 'KeyR'].includes(k)) {
    e.preventDefault();
    if (!e.repeat)
      freestyle(
        state,
        {
          KeyQ: 'double',
          KeyE: 'front',
          KeyG: 'grab',
          KeyZ: 'cork',
          KeyX: 'rodeo',
          KeyB: 'back2',
          KeyR: 'link',
        }[k],
        controls,
        event
      );
    return;
  }
  if (
    ![
      'ArrowUp',
      'ArrowDown',
      'ArrowLeft',
      'ArrowRight',
      'KeyW',
      'KeyA',
      'KeyS',
      'KeyD',
      'Enter',
      'Space',
    ].includes(k)
  )
    return;
  e.preventDefault();
  if (e.repeat) return;
  if (k === 'Space' || k === 'Enter') {
    if (mode === 'home' || mode === 'lost' || mode === 'help') {
      start();
      return;
    }
    if (mode === 'paused') {
      resume();
      return;
    }
  }
  if (mode !== 'run') return;
  held.add(k);
  if (['ArrowLeft', 'KeyA', 'ArrowRight', 'KeyD'].includes(k)) {
    lastKey = k === 'ArrowLeft' || k === 'KeyA' ? 'left' : 'right';
    heldUntil = clock + 0.112;
  }
  controlsFromKeys();
  if (k === 'ArrowUp' || k === 'KeyW') jump(state, controls, event);
  if (k === 'ArrowDown' || k === 'KeyS') duck(state);
  if (k === 'Space') turbo(state, event);
});
window.addEventListener('keyup', (e) => {
  held.delete(e.code);
  controlsFromKeys();
});
wireCanvas();
function wireCanvas() {
  canvas.addEventListener('pointerdown', (e) => {
    if (mode !== 'run' || gesture) return;
    controls.drag = null;
    gesture = { id: e.pointerId, x: e.clientX, y: e.clientY, u: state.u, moved: false };
    canvas.setPointerCapture(e.pointerId);
  });
  function swipe(e) {
    if (!gesture || gesture.id !== e.pointerId || mode !== 'run') return;
    let dx = e.clientX - gesture.x,
      dy = e.clientY - gesture.y;
    if (Math.abs(dy) > clamp(innerHeight * 0.058, 22, 46) && Math.abs(dy) > Math.abs(dx) * 0.82) {
      if (dy < 0) jump(state, controls, event);
      else duck(state);
      gesture.y = e.clientY;
      gesture.x = e.clientX;
      gesture.u = state.u;
      gesture.moved = true;
      return;
    }
    if (Math.abs(dx) > 4) {
      gesture.moved = true;
      controls.drag = clamp(gesture.u + (dx * 18) / Math.min(innerWidth, innerHeight), -8.25, 8.25);
    }
  }
  canvas.addEventListener('pointermove', swipe);
  function finishGesture(e) {
    if (!gesture || gesture.id !== e.pointerId) return;
    if (!gesture.moved && e.type === 'pointerup') jump(state, controls, event);
    if (controls.drag !== null)
      swipeTarget = clock + clamp(Math.abs(controls.drag - state.u) / 9, 0.1, 0.41);
    gesture = null;
    controlsFromKeys();
  }
  canvas.addEventListener('pointerup', finishGesture);
  canvas.addEventListener('pointercancel', finishGesture);
}
window.addEventListener('blur', () => {
  if (mode === 'run') modal('paused');
});
document.addEventListener('visibilitychange', () => {
  if (document.hidden && mode === 'run') modal('paused');
  if (mode === 'intro') prev = performance.now();
  volume();
});
let visualStep = 0;
function update(dt) {
  visualStep = mode === 'run' ? 0 : dt;
  if (mode !== 'run' && mode !== 'paused') clock += dt;
  if (mode === 'intro') playOpening(dt);
  else if (mode === 'podium') {
    const p = state;
    p.finishAge += dt;
    const crash = p.result === 'crash';
    if (crash && p.impact) {
      p.air = Math.max(0, p.air - 6 * dt);
      p.y = height(p.x, p.z) + p.air;
      recover(p, dt, () => {});
    } else if (!crash) {
      p.air = Math.max(0, p.air - 10 * dt);
      p.y = height(p.x, p.z) + p.air;
      p.impact = p.grind = null;
      p.onRamp = p.flying = false;
      p.spin = p.grab = p.trick = p.flip = p.grindAngle = p.roll = p.bend = p.lean = 0;
      p.podium = smooth(0.03, 0.32, p.finishAge);
    }
    if (p.finishAge > (crash ? 0.68 : 1.12)) modal('lost');
  } else if (mode === 'end') {
    state.ending += dt;
    if (state.ending > 0.98) modal('lost');
  } else if (mode === 'run') {
    let n = Math.max(1, Math.ceil(dt * 110));
    for (let i = 0; i < n && mode === 'run'; i++) {
      controlsFromKeys();
      if (!state.flying && (held.has('ArrowDown') || held.has('KeyS')))
        state.duck = Math.max(state.duck, 0.18);
      const seconds = (dt / n) * timeScale(state, cinematic);
      advance(state, controls, seconds, event);
      cameraStep(state, seconds, cinematic);
      clock += seconds;
      visualStep += seconds;
    }
    readout();
    ambience();
  }
}
function render(dt = 0) {
  if (mode === 'shop') {
    shop.drawShop(view, clock);
    return;
  }
  if (mode === 'intro') {
    const p = prologue(elapsed);
    p.items = state.items;
    p.outdoors = state.outdoors;
    p.forks = state.forks;
    p.sections = state.sections;
    const out = smooth(4.78, duration, elapsed);
    $('opening').style.setProperty('--bars', (1 - out) * 6 + 'vh');
    $('opening').style.opacity = 1 - out;
    $('summit').style.opacity = smooth(0, 0.27, elapsed) * (1 - smooth(1.36, 2.27, elapsed));
    view.draw(p, elapsed, dt, false);
    weather.draw(p, elapsed, view.lite);
    return;
  }
  if (mode === 'home' || mode === 'help' || mode === 'loading') return;
  view.draw(state, clock, dt > 0 ? visualStep : 0, mode === 'run');
  weather.draw(state, clock, view.lite);
}
function loop(ms) {
  requestAnimationFrame(loop);
  if (
    document.hidden ||
    (mode !== 'shop' && mode !== 'run' && mode !== 'end' && mode !== 'podium' && mode !== 'intro')
  )
    return;
  if (
    mode === 'shop' &&
    (ms - prev < (view.slow ? 76 : 42) ||
      (view.slow && shop.category !== 'cheer' && shop.category !== 'trail'))
  )
    return;
  let dt = clamp((ms - prev) / 1000, 0, mode === 'intro' ? 0.42 : 0.093);
  prev = ms;
  update(dt);
  render(dt);
}
async function boot() {
  const soundtrack = loadScore();
  const tmp = document.createElement('canvas').getContext('webgl2'),
    debug = tmp?.getExtension('WEBGL_debug_renderer_info');
  const soft =
    debug && /swiftshader|llvmpipe|software/i.test(tmp.getParameter(debug.UNMASKED_RENDERER_WEBGL));
  tmp?.getExtension('WEBGL_lose_context')?.loseContext();
  let gl = canvas.getContext('webgl2', {
    antialias: !soft,
    alpha: true,
    powerPreference: 'high-performance',
  });
  weather = createWeather($('weather'));
  if (gl) {
    try {
      view = await world(canvas, gl);
    } catch (err) {
      console.warn('3D unavailable', err);
      const next = canvas.cloneNode();
      canvas.replaceWith(next);
      canvas = next;
      wireCanvas();
      shop.wireShop(canvas);
    }
  }
  if (!view) {
    view = await liteView(canvas, gearAtlas, weather.mist);
    document.body.classList.add('lightweight');
    $('rotation').querySelector('span').lastChild.textContent = ' Drag to turn';
  }
  await soundtrack;
  home();
  updateMute();
  render();
  $('loading').hidden = true;
  canvas.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
    if (mode === 'run') modal('paused');
  });
  canvas.addEventListener('webglcontextrestored', () => render());
  window.addEventListener('resize', () => {
    if (mode !== 'shop') view.resize();
    weather.resize();
    render();
  });
  requestAnimationFrame(loop);
}
boot().catch((e) => {
  console.error(e);
  $('loading').innerHTML =
    '<span>Unable to load the slope.</span><button id="retry" class="outline">Try again</button>';
  $('retry').onclick = () => location.reload();
});
