import { DRAW } from './horizon.js';
import { clamp, center, height, hash } from './mountain.js';
import { isBridge, zoneAt } from './route.js';
const { sin, cos, abs, PI } = Math;
export function curve(a, b, x) {
  const t = clamp((x - a) / (b - a));
  return t * t * (3 - 2 * t);
}
// One simulated day per 84 seconds of skiing. Practice can start partway
// through the cycle. The ridge stays under polar skies on a full descent.
export function sunlightAt(p) {
  const time = ((p.start || 0) + (p.lightOffset || 0)) % 84;
  const ridge = p.manualLight ? 0 : curve(3910, 4000, p.d);
  const night = Math.max(ridge, curve(31, 46, time) * (1 - curve(65, 82, time)));
  const evening = curve(12, 28, time) * (1 - curve(32, 44, time)) * (1 - ridge);
  const dawn = (1 - curve(1, 12, time) + curve(66, 78, time)) * (1 - night);
  return { night, evening, dawn, time };
}
export function environment(start) {
  return { origin: start, nextBirds: start + 29, nextDeer: start + 63, birds: null, deer: null, round: 0 };
}
const outside = (d) => zoneAt(d) !== 3 && !isBridge(d);
export function wildlife(p, ev) {
  const w = p.outdoors;
  if (!w) return;
  if (w.birds && p.start - w.birds.at > 3.1) w.birds = null;
  if (w.deer && p.start - w.deer.at > 2.75) w.deer = null;
  if (w.nextBirds - p.d < 27) {
    const d = w.nextBirds;
    if (outside(d) && outside(p.d) && d - p.d > 10) {
      w.birds = { d, at: p.start, side: hash(d + 4) < 0.5 ? 1 : -1 };
      ev('flock');
    }
    w.nextBirds += 158 + Math.floor(130 * hash(d));
  }
  // Reserve a clear cross-section, giving the stag time to bound off the
  // piste before the player arrives, even with Turbo. Never reroll the course.
  if (w.nextDeer - p.d < 33) {
    let d = w.nextDeer;
    const clear = (x) =>
      outside(x) &&
      !p.sections?.some((a) => Math.abs(a.d - x) < 39) &&
      !p.forks.some((f) => x >= f.d - 2 && x <= f.d + 80) &&
      !p.items.some(
        (o) =>
          !o.gone &&
          o.type !== 'coin' &&
          o.d < x + (o.type === 'ramp' ? 8 : 2.3) &&
          o.d > x - (o.type === 'rail' ? 23 : 2.3)
      );
    while (d < w.nextDeer + 24 && !clear(d)) d++;
    if (d < w.nextDeer + 24 && outside(p.d) && d - p.d > 27) {
      if (d - p.d > 34) {
        w.nextDeer = d;
        return;
      }
      w.deer = { d, at: p.start, side: w.round++ % 2 === 0 ? -1 : 1 };
    }
    w.nextDeer = d + 191 + Math.floor(122 * hash(d + 8));
  }
}
// Herd and flock animation use elapsed time, not a frame count.
export function stag(p) {
  const o = p.outdoors?.deer;
  if (!o) return null;
  const age = p.start - o.at;
  const dist = Math.max(age * 14.2, Math.max(0, 32 - (o.d - p.d)) * 0.91);
  const u = o.side * (12.7 - dist);
  if (abs(u) > 18) return null;
  const d = o.d + 0.7 * sin(dist * 0.19),
    x = center(d) + u;
  const beat = (dist * PI) / 3.65,
    hop = Math.max(0, sin(beat)) ** 1.45;
  return { x, y: height(x, -d), u, d, beat, hop, dir: -o.side };
}
export function birds(p, draw) {
  const o = p.outdoors?.birds;
  if (!o) return;
  for (let i = 0; i < 6; i++) {
    const t = Math.max(0, p.start - o.at - i * 0.074);
    const d = o.d + i * 0.91 + 6.4 * t;
    const x = center(o.d) + o.side * (4.46 + 0.62 * i - t * (5.5 + i * 0.48)) + sin(4 * i + 0.8 * t);
    const y = height(x, -o.d - i * 0.91) + (i % 3) * 0.26 + 0.31 + 3.25 * t + 0.35 * sin(i + 2.7 * t);
    draw(i, x, y, d, 0.67 * sin(i + 21 * t) + 0.17 * sin(i + 41 * t));
  }
}
export const cableSpacing = 165;
export function liftLines(p, visit) {
  const origin = p.outdoors?.origin ?? 0;
  const k = Math.floor((p.d - origin - 48) / cableSpacing);
  for (let j = Math.max(0, k); j <= k + 1; j++) {
    const d = origin + 48 + j * cableSpacing;
    if (d - p.d > DRAW || d < p.d - 24 || zoneAt(d - 15) === 3 || zoneAt(d + 15) === 3 || isBridge(d))
      continue;
    if (!p.sections?.some((a) => Math.abs(a.d - d) < 52)) visit(d, j % 2 ? -1 : 1, j);
  }
}
