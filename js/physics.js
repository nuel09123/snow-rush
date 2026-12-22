import { PLAN } from './horizon.js';
import { discipline, runRules, parkTime, distanceGoal } from './modes.js';
import { schedule, eventFor, eventKeys, encounter, watch, atLip } from './signature.js';
import {
  trickNames as names,
  trickPoints as points,
  durationFor,
  advanced,
  link,
  aerial,
} from './tricks.js';
import { strike, recover } from './impact.js';
import { environment, wildlife } from './outdoors.js';
import { zoneAt, trailhead, isBridge, forkRoute } from './route.js';
import { height, center, grade, direction, clamp, rng, mix, damp } from './mountain.js';
import { forecast, advanceWeather } from './forecast.js';
import { wallet } from './economy.js';
const { sin, abs, PI, atan, sign } = Math;
export const maxGap = 54;
// Distances are horizontal metres along the piste; all heights are above local snow.
const railLength = 21,
  railLead = 2,
  railHeight = 0.82;
const rampLength = 6.4,
  rampHeight = 2.05;
function ease(t) {
  t = clamp(t);
  return t * t * (3 - 2 * t);
}
export function newSkier(seed = 7331, practice = -1, events = false, game = 'endless') {
  game = practice < 0 ? discipline(game)[0] : 'endless';
  if (game === 'trial') seed = 71249;
  if (game === 'style') seed = 3511;
  const skill = wallet.equipped.skill;
  let p = {
    discipline: game,
    chase: ['endless', 'hard'].includes(game),
    penalty: 0,
    result: null,
    sections: [],
    events: events && practice >= 0,
    rear: 0,
    lookAgain: 1.6,
    x: 0,
    y: height(0, 0),
    z: 0,
    d: 0,
    u: 0,
    progress: 0,
    offsetV: 0,
    steering: 0,
    yaw: 0,
    lean: 0,
    pitch: 0,
    bank: 0,
    bend: 0.075,
    weather: forecast(seed),
    speed: 0,
    start: 0,
    air: 0,
    vy: 0,
    duck: 0,
    boost: 0,
    boostRatio: 0,
    coins: 0,
    hurt: 0,
    slow: 0,
    skill,
    energy: skill === 'turbo' ? 10 : 0,
    shield: skill === 'perisai' && game !== 'hard',
    magnet: skill === 'magnet' ? 15 : 0,
    trick: 0,
    spin: 0,
    roll: 0,
    flip: 0,
    stunt: null,
    tricks: 0,
    notice: 0,
    landing: 0,
    gap: maxGap,
    items: [],
    seed: rng(seed),
    next: 135,
    points: 0,
    practice,
    zone: Math.max(0, practice),
    forks: [],
    runs: [0, 0],
    combo: 0,
    topCombo: 0,
    chain: 0,
    score: 0,
    award: null,
    grab: 0,
    grabbing: false,
    perfect: false,
    queued: null,
    flying: false,
    onRamp: false,
    grind: null,
    grindAngle: 0,
    buffer: 0,
    ending: 0,
    drop: 0,
  };
  let put = (type, u, d, h = 0) => place(p, type, u, d, h);
  // A short curve of coins leads over the crest and straight to the first jump.
  for (let j = 0; j < 7; j++)
    put('coin', 2.51 + 0.78 * sin((PI * j) / 7) - 0.133 * j, 2.95 + j * 3.0, 0.88);
  put('tree', -4.58, 12.5, 4.65);
  put('rock', 5.83, 15.4, 1.25);
  put('rock', -2.43, 20, 1.22);
  put('tree', 5.7, 25.6, 5.6);
  addRamp(p, 0.45, 30);
  put('tree', -5.6, 40, 6.2);
  put('rock', 5.2, 48.5, 1.28);
  // A clean landing leads directly onto the first rail. The outer lines
  // let a skier pass either side or take a pickup without grinding.
  put('tree', 4.53, 59, 5.3);
  put('rock', -4.94, 62.5, 1.17);
  put('shield', -3.78, 69, 1.12);
  for (let j = 0; j < 4; j++) put('coin', 0, 66 + j * 3, 0.84);
  addRail(p, 0, 78);
  put('tree', -5.25, 88, 4.94);
  put('rock', 5.6, 93, 1.13);
  put('magnet', 3.5, 105, 1.1);
  for (let j = 0; j < 5; j++) put('coin', 3.5 - j * 0.93, 108 + j * 2.8, 0.94);
  put('tree', 7, 120, 5.17);
  put('rock', -6.4, 117, 1.3);
  p.items.sort((a, b) => a.d - b.d);
  if (practice > 0) {
    const origin = trailhead(practice);
    const course = p.items;
    p.d = origin;
    p.progress = p.d * 1.25;
    p.x = center(origin);
    p.z = -origin;
    p.y = height(p.x, p.z);
    p.next += origin;
    p.items = [];
    for (const o of course) place(p, o.type, o.u, o.d + origin, o.h);
  }
  if (p.events) {
    p.items = [];
    schedule(p, p.d, eventKeys[practice], practice === 1 ? 1 : -1, put);
    p.items.sort((a, b) => a.d - b.d);
  }
  if (!p.events) populate(p);
  p.outdoors = environment(p.d);
  p.lightOffset = 0;
  p.manualLight = false;
  p.startY = practice > 0 ? p.y : 0;
  return p;
}
function place(p, type, u, d, h) {
  if (type === 'shield' && p.discipline === 'hard') type = 'coin';
  if (type === 'tree' && (zoneAt(d) === 3 || isBridge(d))) {
    type = 'rock';
    h = 1.08;
  }
  let x = center(d) + u;
  p.items.push({ type, u, d, h, x, y: height(x, -d), z: -d, id: Math.floor(d * 31 + 117 * u) });
}
function addRamp(p, u, d) {
  place(p, 'ramp', u, d, 0);
  for (let i = 0; i < 7; i++) {
    let f = i / 6;
    place(p, 'coin', u, d + 1.5 + i * 3.85, 0.95 + rampHeight * (1 - f) + 3.34 * sin(PI * f));
  }
}
function addRail(p, u, d) {
  place(p, 'rail', u, d, railHeight);
  for (let j = 0; j < 6; j++) place(p, 'coin', u + 0.91, d + railLead + 1.4 + j * 3.22, railHeight + 0.74);
}
function fork(p, d, expert) {
  const gate = { d, expert, side: 0 };
  p.forks.push(gate);
  const k = p.items.length;
  for (let j = 0; j < 5; j++) place(p, 'coin', -expert * 4.65, d + 13 + j * 13, 0.96);
  for (let j = 0; j < 3; j++) place(p, 'coin', expert * 4.65, d + 10 + j * 3, 0.94);
  addRamp(p, expert * 4.65, d + 24);
  for (let j = 0; j < 4; j++) place(p, 'coin', expert * (4.65 + j * 0.51), d + 53 + j * 3.75, 0.97);
  place(p, 'rock', expert * 4.2, d + 68, 1.13);
  place(p, 'rock', expert * 7.42, d + 18, 1);
  for (let i = k; i < p.items.length; i++) p.items[i].gate = gate;
  p.items.sort((a, b) => a.d - b.d);
}
function populate(p) {
  while (p.next < p.d + PLAN) {
    let n = p.points++,
      R = p.seed,
      d = p.next,
      diff = clamp(d / 1350);
    if (p.discipline === 'trial' && d >= distanceGoal / 1.25 - 76) {
      p.next = Infinity;
      break;
    }
    if (p.discipline === 'style') {
      // A marked, obstacle-free line. Give a full jump enough landing room
      // even at top speed, then guide the skier to the next feature.
      const lane = [0, 0, -2, -2, 1.8, 1.8, 0, 0][n % 8],
        rail = n % 2 === 1;
      for (let i = 0; i < 5; i++) place(p, 'coin', lane, d - 16 + 3 * i, 0.9);
      if (rail) addRail(p, lane, d);
      else addRamp(p, lane, d);
      p.next = d + (rail ? 60 : 71);
      p.items.sort((a, b) => a.d - b.d);
      continue;
    }
    if (n % 8 === 0) {
      fork(p, d + 16, n % 16 === 0 ? 1 : -1);
      p.next = d + 116;
      continue;
    }
    if (n % 8 === 1 || n % 8 === 6) {
      let kind = eventFor(p, n);
      if (p.discipline === 'free' && kind === 'slide') kind = 'pass';
      if (kind === 'bridge') {
        const slot = (d + 54 - 2800) % 240;
        if (slot > 115) d += 240 - slot + 32;
        else if (slot < 30) d += 30 - slot;
      }
      schedule(p, d, kind, R() < 0.5 ? -1 : 1, (...args) => place(p, ...args));
      p.items.sort((a, b) => a.d - b.d);
      p.next = d + 118;
      continue;
    }
    let route = 6.0 * sin(n * 1.245 + 0.37) * (R() * 0.4 + 0.6);
    let jump = n % 4 === 1,
      rail = n % 4 === 3;
    let blockers = [],
      put = (kind, x, z, h) => place(p, kind, x, z, h);
    for (let i = 0; i < 18 && blockers.length < 2 + (diff > 0.32 ? 1 : 0); i++) {
      let x = (R() - 0.5) * 15.7;
      if (abs(x - route) < (jump || rail ? 3.7 : 2.75) || blockers.some((e) => abs(e - x) < 3.95)) continue;
      blockers.push(x);
      let kind = R() < 0.57 ? 'tree' : 'rock';
      put(kind, x, d - 2 + 5 * R(), kind === 'tree' ? 4.2 + 2.21 * R() : 0.92 + R() * 0.39);
    }
    if (jump) {
      addRamp(p, route, d);
      p.next += 53 + R() * 8;
    } else if (rail) {
      addRail(p, route, d);
      p.next += railLength + 24 + R() * 7;
    } else {
      if (n % 5 === 3) put('rock', route, d, 1.08);
      let goal = clamp(route + R() * 6 - 3, -5, 5);
      for (let i = 0; i < 6; i++)
        put(
          i === 3 && n % 7 === 2 ? 'shield' : i === 3 && n % 7 === 5 ? 'magnet' : 'coin',
          mix(route, goal, i / 6),
          d + 4 + i * 2.8,
          1.02
        );
      p.next += 32 - diff * 5 + R() * 5;
    }
    p.items.sort((a, b) => a.d - b.d);
  }
  // Keep the back of the rail on screen until the chase camera has passed.
  while (p.items.length && p.items[0].d + (p.items[0].type === 'rail' ? railLength : 0) < p.d - 12)
    p.items.shift();
}
function scoreTrick(p, style) {
  const grabbed = p.grabbing && style !== 'grab' && style !== 'rail';
  const perfect = p.perfect && style !== 'rail';
  p.tricks++;
  p.combo = Math.min(5, p.combo + 1);
  p.topCombo = Math.max(p.topCombo, p.combo);
  const linked = style !== 'rail' && p.stunt?.link;
  const gain = (points[style] + (linked ? 300 : 0) + (grabbed ? 150 : 0) + (perfect ? 100 : 0)) * p.combo;
  p.score += gain;
  p.chain = 8;
  const grade = style === 'rail' ? '' : perfect ? 'Perfect' : 'Good';
  p.award = {
    name: names[style] + (linked ? ' + 360°' : '') + (grabbed ? ' + Grab' : ''),
    gain,
    perfect,
    grade,
  };
  if (style !== 'rail') {
    p.lastLanding = grade;
    if (linked || grabbed || p.combo >= 3 || (advanced(style) && perfect)) p.salute = { at: p.start };
  }
  p.energy = Math.min(10, p.energy + 2);
}
export function landingWindow(p) {
  return p.flying && p.stunt && p.vy < 0 && p.air > 0 && p.air < 3.7 && !p.perfect;
}
export function nextFeature(p) {
  if (p.grind) return 'rail';
  if (p.flying || p.onRamp) return 'ramp';
  for (const o of p.items) {
    if (o.d - p.d > 26) break;
    if (
      (o.type === 'rail' || o.type === 'ramp') &&
      !o.passed &&
      o.d >= p.d &&
      Math.abs(o.u - p.u) < 3.8 &&
      (!o.gate || o.gate.side === Math.sign(o.u))
    )
      return o.type;
  }
  return null;
}
// A trick can be queued on approach. The camera and controls continue
// following the fall line throughout the rotation.
export function freestyle(p, kind, c, ev) {
  if (p.impact) return;
  if (kind === 'link') {
    link(p, ev);
    return;
  }
  if (!['double', 'front', 'grab'].includes(kind) && !advanced(kind)) return;
  if (p.grind) {
    if (p.d - p.grind.d < 3.8) {
      p.queued = { kind, until: p.start + 1 };
      return;
    }
    releaseRail(p, ev, true, c.steer, kind);
    return;
  }
  if (p.flying) {
    if (kind === 'grab' && p.vy > -3.7 && !p.grabbing) {
      p.grabbing = true;
      ev('grab');
      if (!p.stunt) stunt(p, c.steer, ev, 'spin');
    } else if (!p.stunt && p.airAge < 0.55) stunt(p, c.steer, ev, kind);
    return;
  }
  if (nextFeature(p)) {
    p.queued = { kind, until: p.start + 2.7 };
    ev('queue', names[kind]);
  }
}
function enterRail(p, o, steer, ev) {
  o.passed = true;
  // Catch the line gradually across the snow approach instead of teleporting.
  const dir = abs(steer) > 0.1 ? sign(steer) : o.u > 0 ? -1 : 1;
  p.grind = { d: o.d, u: o.u, offset: p.u - o.u, dir, entryHeight: p.air };
  p.offsetV = p.duck = p.vy = p.buffer = p.spin = p.flip = p.roll = p.trick = 0;
  p.stunt = null;
  p.onRamp = p.flying = false;
  ev('railStart');
}
function releaseRail(p, ev, spinOut, steer = 0, kind = 'spin') {
  const ride = p.grind;
  const scored = p.d - ride.d >= 3.75;
  if (scored) scoreTrick(p, 'rail');
  p.queued = null;
  if (spinOut) {
    const dir = abs(steer) > 0.1 ? sign(steer) : ride.dir;
    // Continue the board rotation from the live slide angle and pop to the side.
    // A slow early jump must clear the rail even if no steering key is held.
    p.spin = p.grindAngle;
    p.offsetV = 6.2 * dir;
    p.stunt = {
      style: kind === 'grab' ? 'spin' : kind,
      start: 0,
      length: durationFor(kind, 1),
      dir,
      from: p.grindAngle,
    };
    p.grabbing = kind === 'grab';
    p.flying = true;
    p.vy = 7.4;
  } else p.vy = 1.75;
  p.air = Math.max(0.01, p.air);
  p.airAge = 0;
  p.grind = null;
  p.grindAngle = 0;
  ev(spinOut ? 'railJump' : 'railEnd', scored ? p.award : null);
}
export function jump(p, controls, ev) {
  if (p.impact) return;
  if (landingWindow(p)) {
    p.perfect = true;
    ev('balanced');
    return;
  }
  if (p.grind) {
    releaseRail(p, ev, true, controls.steer);
    return;
  }
  if (p.flying) {
    if (!p.stunt && p.airAge < 0.74) stunt(p, controls.steer, ev, 'flip');
    return;
  }
  if (p.onRamp) {
    p.queued = null;
    p.buffer = 0.59;
    return;
  }
  if (atLip(p)) {
    p.duck = 0;
    p.vy = 10.6;
    p.air = 0.035;
    p.airAge = 0;
    p.speed = Math.max(p.speed, 19);
    p.flying = true;
    ev('takeoff');
    return;
  }
  if (p.air > 0.01) return;
  p.duck = 0;
  p.vy = 6.78;
  p.air = 0.003;
  p.airAge = 0;
  ev('jump');
}
export function duck(p) {
  if (p.impact) return;
  if (p.flying || p.grind || p.onRamp) return;
  if (p.air > 0) p.vy = -9;
  p.duck = 0.97;
}
export function turbo(p, ev) {
  if (p.impact) return;
  if (p.boost) return;
  if (p.energy < 10) {
    ev('need');
    return;
  }
  p.boost = 3.6;
  p.energy = 0;
  p.hurt = 0;
  p.slow = 0;
  ev('turbo');
}
function stunt(p, steer, ev, style = 'spin') {
  p.stunt = {
    start: p.airAge,
    dir: steer < -0.12 ? -1 : 1,
    style,
    length: durationFor(style, Math.min(1.19, 1.36 - p.airAge)),
  };
  ev(style);
}
function hit(p, o, ev) {
  if (p.boost && p.discipline !== 'hard') {
    o.gone = true;
    ev('smash');
    return;
  }
  if (p.hurt > 0) return;
  if (p.shield) {
    p.shield = false;
    o.gone = true;
    p.hurt = 0.21;
    ev('saved');
    return;
  }
  strike(p, o);
  ev('crash', p.impact);
}
function pickup(p, o, ev) {
  o.gone = true;
  if (o.type === 'coin') {
    p.coins++;
    let old = p.energy;
    p.energy = Math.min(10, p.energy + 1);
    ev('coin', o);
    if (old === 9) ev('full');
  } else {
    if (o.type === 'magnet') p.magnet += 8;
    else p.shield = true;
    ev(o.type);
  }
}
export function advance(p, c, dt, ev) {
  if (p.result) return;
  if (p.discipline === 'style') dt = Math.min(dt, parkTime - p.start);
  for (let key of ['duck', 'hurt', 'magnet', 'boost', 'notice', 'buffer', 'landing'])
    p[key] = Math.max(0, p[key] - dt);
  p.start += dt;
  recover(p, dt, ev);
  if (p.zone !== 3) advanceWeather(p.weather, dt);
  if (p.queued && p.start >= p.queued.until) p.queued = null;
  p.chain = Math.max(0, p.chain - dt);
  if (!p.chain) p.combo = 0;
  p.boostRatio = damp(p.boostRatio, p.boost ? 1 : 0, 6, dt);
  p.slow = Math.max(0, p.slow - dt * 4.8);
  let steep = clamp(grade(p.x, p.z), 0.095, 1.32);
  const control = p.impact?.control ?? 1;
  const steer = clamp(c.steer, -1, 1) * control;
  if (p.impact) p.duck = 0;
  let reversing = steer * p.offsetV < -0.08;
  p.steering = damp(p.steering, steer, p.flying ? 5.1 : reversing ? 21 : 16, dt);
  // Gravity accelerates downhill. Edge pressure, drag and turning across the
  // slope bleed speed. The first seconds include a push with the poles.
  let drag = 0.0104 - 0.00195 * clamp(p.d / 1400);
  let gravity = (9.81 * steep) / Math.sqrt(1 + steep * steep);
  let acceleration =
    gravity + 0.48 + clamp(1 - p.start / 2) * 6.5 - drag * p.speed * p.speed - 0.95 * abs(p.steering);
  let target =
    clamp(13 + steep * 13.8 + clamp(p.d / 1450) * 3.8 + (p.duck ? 1.4 : 0), 13.5, 27) + 8 * p.boostRatio;
  p.speed = clamp(
    p.speed +
      dt * (acceleration + clamp((target - p.speed) * 0.94, -3.2, p.boost ? 12 : 3) + (p.boost ? 4.2 : 0)),
    0,
    32
  );
  let edge = clamp((abs(p.u) - 6.5) / 2),
    out = sign(steer) === sign(p.u);
  let natural = 0.61 * sin(p.d * 0.173) + 0.18 * sin(0.52 * p.d);
  let desired =
    p.steering * (5.1 + p.speed * 0.245) * (out ? 1 - 0.92 * edge : 1) +
    natural * (1 - abs(steer)) -
    edge * 2.45 * sign(p.u);
  if (c.drag != null) desired = clamp((c.drag - p.u) * 6.75, -11, 11);
  if (p.impact)
    desired = mix(
      p.impact.side * (1.85 + 0.48 * p.impact.severity) * Math.exp(-1.65 * p.impact.age),
      desired,
      control
    );
  let sideFriction = p.air > 0.05 ? 3.4 : p.onIce ? 4.15 : reversing ? 13.1 : 9.4;
  p.offsetV = p.grind ? 0 : damp(p.offsetV, desired * clamp(p.speed / 5), sideFriction, dt);
  let vx = clamp(p.offsetV, -p.speed * 0.64, p.speed * 0.64);
  let forward = Math.sqrt(Math.max(0, p.speed * p.speed - vx * vx)) / Math.sqrt(1 + steep * steep);
  let delta = forward * dt;
  if (p.discipline === 'trial' && p.d + delta >= distanceGoal / 1.25) {
    p.start -= dt - (distanceGoal / 1.25 - p.d) / Math.max(0.1, forward);
    delta = distanceGoal / 1.25 - p.d;
  }
  p.u = clamp(p.u + vx * dt, -8.4, 8.4);

  p.d += delta;
  p.progress = p.d * 1.25;
  p.z = -p.d;
  p.zone = zoneAt(p.d);
  forkRoute(p, steer, dt);
  if (p.grind) {
    const ride = p.grind,
      along = p.d - ride.d,
      enter = clamp(along / railLead);
    p.u = ride.u + ride.offset * (1 - ease(enter));
    p.air = mix(ride.entryHeight, railHeight, enter);
    const turn = ease(along / 4) * ease((railLength - along) / 3.7);
    // Edge-on balance, with a little steering authority over the slide.
    p.grindAngle = turn * (ride.dir * (0.48 * PI + 0.056 * sin(along * 0.59)) + 0.12 * p.steering);
  }
  p.x = center(p.d) + p.u;
  let y0 = height(p.x, p.z);
  p.drop = Math.max(0, Math.floor(p.startY - y0));
  let courseDir = direction(p.d);
  let angle = atan(courseDir + vx / Math.max(3.1, forward));
  p.yaw = damp(p.yaw, angle, 12, dt);
  let targetLean = clamp(
    (vx / Math.max(6, p.speed * 0.43)) * 0.85 + p.steering * 0.43 + 0.15 * sin(0.171 * p.d),
    -1,
    1
  );
  if (p.grind) targetLean = p.steering * 0.31 + 0.13 * sin((p.d - p.grind.d) * 0.72);
  p.lean = damp(p.lean, targetLean, 10.4, dt);
  p.bend = damp(
    p.bend,
    p.duck
      ? 1
      : p.landing > 0.12
        ? 0.79
        : p.boost
          ? 0.45
          : 0.21 + 0.055 * sin(p.d * 0.47) + abs(p.lean) * 0.16,
    16,
    dt
  );
  let airborne = p.air > 0 && !p.onRamp && !p.grind;
  let wasRamp = p.onRamp;
  p.onRamp = false;

  if (airborne) {
    p.airAge += dt;
    let grav = p.flying ? 13.8 : 17.4;
    p.air += p.vy * dt - 0.5 * grav * dt * dt;
    p.vy -= grav * dt;
    if (p.flying && !p.stunt && (abs(steer) > 0.28 || p.airAge > 0.47)) stunt(p, steer, ev);
    if (p.stunt) aerial(p, dt);
    if (p.air <= 0) {
      p.landing = p.flying ? 0.37 : 0.27;
      if (p.stunt && p.stunt.risk && p.stunt.unfinished > 0.145) {
        const severity = p.stunt.unfinished;
        strike(p, { type: 'landing', u: p.u + (severity > 0.34 ? 0.08 : 0.85) * p.stunt.dir, d: p.d });
        p.lastLanding = 'Failed';
        p.award = { name: 'Incomplete rotation', gain: 0, grade: 'Failed', perfect: false };
        ev('failed', p.award);
      } else if (p.stunt) {
        scoreTrick(p, p.stunt.style);
        ev('landTrick', p.award);
      } else ev('land');
      p.air = p.vy = p.spin = p.roll = p.flip = p.trick = 0;
      p.grab = 0;
      p.perfect = p.grabbing = false;
      p.stunt = null;
      p.flying = false;
    }
  }
  if (p.grind && p.queued && p.d - p.grind.d >= 3.8) releaseRail(p, ev, true, steer, p.queued.kind);
  if (p.grind && p.d - p.grind.d >= railLength) releaseRail(p, ev, false);
  populate(p);
  encounter(p, ev, hit);
  wildlife(p, ev);
  for (let o of p.items) {
    if (p.impact) break;
    if (o.gone || o.passed || (o.secret && !o.secret.entered) || (o.gate && o.gate.side !== sign(o.u)))
      continue;
    let dz = o.d - p.d,
      dx = abs(o.x - p.x);
    if (dz > 28) break;
    if (o.type === 'coin' || o.type === 'shield' || o.type === 'magnet') {
      if (
        (o.type === 'coin' && (p.magnet || p.boost) && dz < 4.7 && dz > -0.9) ||
        ((dx < 1.12 || (p.grind && abs(o.u - p.u) < 1.12)) &&
          dz < 0.92 &&
          dz > -0.88 &&
          (abs(p.air + 0.9 - o.h) < 1.54 || p.flying))
      )
        pickup(p, o, ev);
      continue;
    }
    if (o.type === 'rail') {
      if (dz <= 0 && dz >= -railLead && abs(o.u - p.u) <= 1.55 && p.air < 1.1 && !p.flying && !p.grind) {
        enterRail(p, o, steer, ev);
      }
      continue;
    }
    if (o.type === 'ramp') {
      if (dz >= -0.35 && dz < rampLength && abs(o.u - p.u) < 1.78 && !p.flying && !p.grind) {
        let u = clamp(1 - dz / rampLength),
          rise = rampHeight * u * u;
        // A short hop before the takeoff can meet the rising snow again.
        if (airborne && p.air > rise) continue;
        if (airborne) p.buffer = 0.59;
        p.air = rise;
        p.onRamp = true;
        p.duck = 0;
        if (dz <= 0.08) {
          p.air = rampHeight;
          p.vy = clamp(6.15 + forward * 0.143, 8.6, 9.55);
          p.flying = true;
          p.onRamp = false;
          p.airAge = 0;
          o.passed = true;
          ev('takeoff');
          if (p.queued) {
            const { kind } = p.queued;
            p.queued = null;
            p.grabbing = kind === 'grab';
            stunt(p, steer, ev, p.grabbing ? 'spin' : kind);
            if (p.grabbing) ev('grab');
          } else if (p.buffer > 0) stunt(p, 0, ev, 'flip');
        }
      }
      continue;
    }
    if (
      p.d < 157 &&
      abs(o.u - p.u) < 1.2 &&
      !o.hint &&
      dz > 0 &&
      dz < p.speed * (o.type === 'rock' ? 0.69 : 1.08) &&
      !p.boost &&
      !p.flying
    ) {
      o.hint = true;
      if (!p.notice && p.air < 0.4 && !p.duck) ev('hint', o);
    }
    if (dz < 0.54 && dz > -0.24 && dx < (o.type === 'tree' ? 1.05 : 1.22)) {
      o.passed = true;
      if (!(o.type === 'rock' && p.air > 0.73)) hit(p, o, ev);
    }
  }
  // Skis leaving the shoulder retain their height and some upward momentum.
  if (wasRamp && !p.onRamp && !p.flying && p.air > 0) {
    p.vy = clamp((2 * Math.sqrt(p.air * rampHeight) * forward) / rampLength, 0, 5.5);
    p.airAge = 0;
  }
  p.y = y0 + p.air;
  let risk = p.speed < 4 && p.start < 1 ? 0 : 1;
  p.gap = clamp(
    p.gap +
      dt *
        (0.78 -
          (p.impact ? (p.impact.hard ? 8.6 : 5.8) * (1 - control) + 2.7 : p.slow) +
          4.1 * p.boostRatio -
          1.15 * abs(p.steering) * risk),
    0,
    maxGap
  );
  if (p.chase) watch(p, dt, c);
  else {
    p.gap = maxGap;
    p.rear = 0;
  }
  if (p.missed) p.gap = 0;
  runRules(p, ev);
}
