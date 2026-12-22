import { DRAW } from './horizon.js';
// Dedicated, obstacle-free stretches are scheduled by distance, independent
// of render rate. The same objects drive collision tests, warnings and props.
import { isBridge, zoneAt } from './route.js';
import { clamp, hash } from './mountain.js';
import { smooth } from './opening.js';
export const eventKeys = ['cliff', 'tree', 'pass', 'lake', 'bridge', 'slide'];
export const titles = [
  'Summit Leap',
  'Falling Fir',
  'Secret Pass',
  'Fracture Lake',
  'Last Crossing',
  'Side Avalanche',
];
export function schedule(p, base, kind, side, place) {
  const d = base + 54;
  const a = { kind, d, side, done: false, reported: false };
  p.sections.push(a);
  const coin = (u, along, h = 0.9) => {
    place('coin', u, d + along, h);
    return p.items.at(-1);
  };
  if (kind === 'pass') {
    for (let i = 0; i < 13; i++) coin(side * 4.7, -9 + i * 3.45, 1.08).secret = a;
    for (let j = 0; j < 5; j++) coin(-side * 3.9, -5 + j * 7.5);
  } else if (kind === 'cliff') {
    for (let i = 0; i < 6; i++) coin(7.25, -18 + i * 6);
    for (let i = 0; i < 9; i++) {
      const f = i / 8;
      coin(0, -9 + i * 3.8, 0.84 + 3.6 * Math.sin(f * Math.PI));
    }
  } else {
    for (let i = 0; i < 14; i++) {
      const t = i / 13,
        safe = kind === 'slide' || kind === 'tree';
      coin(
        safe ? -side * (3.93 + 0.61 * Math.sin(t * 3.14)) : kind === 'bridge' ? 0 : Math.sin(6 * t) * 3.2,
        -28 + 4.48 * i
      );
    }
  }
  return a;
}
export function eventFor(p, n) {
  const d = p.next + 54,
    z = zoneAt(d);
  // Keep the first encounter in a zone characteristic of the location.
  const alternate = n % 8 === 6;
  if (z === 4) return d < 3860 ? 'bridge' : 'slide';
  if (z === 3) return 'lake';
  if (z === 2) return 'pass';
  if (z === 1) return alternate ? 'slide' : 'tree';
  if (!z) return 'cliff';
  return ['slide', 'pass', 'cliff', 'tree', 'lake'][Math.floor(hash(d + n) * 5)];
}
// Static scenery has a longer lead than warnings, collisions and camera cues.
export function visibleEvent(p) {
  return p.sections?.find((a) => a.d - p.d < DRAW + 46 && a.d - p.d > -64);
}
export function nearEvent(p) {
  return p.sections?.find((a) => a.d - p.d < 118 && a.d - p.d > -94);
}
export function atLip(p) {
  const a = nearEvent(p);
  return a?.kind === 'cliff' && !a.done && a.d - p.d <= 14 && a.d >= p.d - 1.2;
}
export function slideEdge(a, d) {
  return 10.35 - 12.28 * smooth(-41, -6, d - a.d);
}
export function warning(p) {
  const a = nearEvent(p);
  if (!a || p.impact || p.stunt || p.rear > 0 || p.flying || a.entered) return null;
  const v = a.d - p.d;
  if (v > 51 || v < -5 || a.done) return null;
  const turn = a.side > 0 ? 'left' : 'right';
  switch (a.kind) {
    case 'cliff':
      return [
        v <= 14 ? 'Jump now!' : 'Cliff ahead',
        v <= 14 ? 'Tap or press W' : 'Jump on blue or stay far right',
        v <= 14 ? 'jump' : 'risk',
      ];
    case 'pass':
      return ['Snow tunnel', 'Look for the turquoise lights', 'info'];
    case 'bridge':
      return ['Bridge collapse', 'Keep moving', 'risk'];
    case 'lake':
      return ['Cracking ice', 'Steer early', 'info'];
    case 'tree':
      return ['Falling fir', 'Steer ' + turn + ' or jump', turn];
    case 'slide':
      return ['Side avalanche', 'Steer ' + turn, turn];
  }
}
export function encounter(p, ev, hit) {
  while (p.sections.length && p.sections[0].d < p.d - 112) p.sections.shift();
  const a = nearEvent(p);
  p.onIce = !!(a?.kind === 'lake' && p.d >= a.d - 33 && p.d < a.d + 39);
  if (!a || a.done) return;
  if (a.kind === 'lake' && p.onIce) {
    const phase = Math.floor((p.d - a.d + 33) / 10);
    if (phase !== a.shard) {
      a.shard = phase;
      ev('ice', a);
    }
  }
  const t = p.d - a.d;
  if (t >= -51 && !a.warned) {
    a.warned = true;
    ev('warning', a);
  }
  if (t >= -23 && !a.sounded) {
    a.sounded = true;
    ev('fracture', a);
  }
  if (t < -16) return;
  const side = a.side;
  if (a.kind === 'cliff') {
    // In touring and race modes a missed takeoff triggers a rescue hop.
    // The right-hand bypass is always clear and carries no time penalty.
    const rescue = !p.chase && t >= -0.24;
    if (
      t < 0.55 &&
      t >= -8 &&
      !p.air &&
      p.u < 6.22 &&
      (rescue || (p.discipline !== 'hard' && (p.boost || p.shield)))
    ) {
      if (!p.boost && p.shield) {
        p.shield = false;
        ev('saved');
      } else if (rescue && p.discipline === 'trial') {
        p.penalty += 3;
        ev('penalty');
      }
      p.air = 0.03;
      p.airAge = 0;
      p.vy = 10.6;
      p.speed = Math.max(19, p.speed);
      ev('jump');
    }
    if (!p.chase && t > 0 && t < 6.7 && p.u < 6.22 && p.air <= 0.03 && p.vy <= 0) {
      p.air = 0.04;
      p.vy = 7;
      p.airAge = 0;
      if (p.discipline === 'trial') {
        p.penalty += 3;
        ev('penalty');
      }
    }
    if (
      p.chase &&
      t < 6.7 &&
      t > 1.1 &&
      p.u < 6.22 &&
      p.air <= 0.03 &&
      (!p.boost || p.discipline === 'hard')
    ) {
      a.done = true;
      p.missed = true;
      p.gap = 0;
      p.lastHit = 'cliff';
      return;
    }
    if (t >= 6.7) {
      a.done = true;
      if (p.air > 0) ev('clear', a);
    }
  } else if (a.kind === 'pass') {
    if (t >= -12 && !a.entered && side * p.u > 2.15 && t < 10) {
      a.entered = true;
      ev('secret', a);
    }
    if (t > 34) a.done = true;
  } else if (a.kind === 'lake' || a.kind === 'bridge') {
    if (t >= -6 && !a.rumble) {
      a.rumble = true;
      ev('break', a);
    }
    if (t > 28) a.done = true;
  } else {
    const fir = a.kind === 'tree';
    const touching = fir ? Math.abs(t) < 0.71 : t > -6 && t < 5;
    const blocked = fir
      ? p.u * side > -1.41 && p.air < 1.08
      : p.u * side > slideEdge(a, p.d) - 0.35 && p.air < 2.05;
    if (touching && blocked && !p.impact) {
      a.done = true;
      a.hit = true;
      hit(p, { type: fir ? 'tree' : 'rock', d: p.d, u: p.u + side * 0.18 }, ev);
    }
    if (t > 5 && !a.done) {
      a.done = true;
      ev('clear', a);
    }
  }
}
// Only cut to a reverse shot on a clear approach. A tap on the avalanche
// gauge requests a short look back that the player can cancel by steering.
export function clearLine(p) {
  const reach = 12 + 1.32 * p.speed;
  return (
    !p.air &&
    !p.grind &&
    !p.stunt &&
    !p.impact &&
    !p.flying &&
    !p.ending &&
    !p.onRamp &&
    !p.items.some(
      (o) =>
        !o.passed &&
        !o.gone &&
        o.d >= p.d - 1 &&
        o.d < p.d + reach &&
        ['ramp', 'rail', 'tree', 'rock'].includes(o.type)
    ) &&
    !p.forks.some((f) => f.d < p.d + reach && f.d + 78 > p.d) &&
    !p.sections.some((a) => !a.done && a.d > p.d - 5 && a.d < p.d + Math.max(52, reach + 17))
  );
}
export function checkBehind(p, manual = false) {
  if (
    p.chase === false ||
    !p.cinematic ||
    p.rear > 0 ||
    (p.steering && Math.abs(p.steering) > 0.24) ||
    !clearLine(p)
  )
    return false;
  p.rear = 1.24;
  p.lookAgain = p.start + 13;
  return true;
}
export function watch(p, dt, c) {
  if (!p.cinematic) {
    p.rear = 0;
    return;
  }
  const a = nearEvent(p);
  const cross = a && ['lake', 'bridge'].includes(a.kind) && p.d > a.d - 12 && p.d < a.d + 22;
  if (p.rear > 0) {
    p.rear = Math.max(0, p.rear - dt);
    if (
      Math.abs(c.steer) > 0.25 ||
      p.air ||
      p.impact ||
      p.grind ||
      p.ending ||
      (a && !a.done && a.d >= p.d - 5 && a.d - p.d < 51)
    )
      p.rear = 0;
  } else if (p.start > p.lookAgain && (cross || p.gap < 35)) checkBehind(p);
}
