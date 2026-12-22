import { clamp, mix } from './mountain.js';
import { smooth } from './opening.js';
const { sin, PI } = Math;
export const trickNames = {
  spin: '360° spin',
  double: '720° spin',
  flip: 'Backflip',
  front: 'Frontflip',
  rail: 'Rail grind',
  grab: 'Ski grab',
  cork: 'Cork 720°',
  rodeo: 'Rodeo',
  back2: 'Double backflip',
};
export const trickPoints = {
  spin: 200,
  double: 500,
  front: 350,
  flip: 350,
  rail: 250,
  grab: 150,
  cork: 700,
  rodeo: 650,
  back2: 850,
};
export const advanced = (k) => ['cork', 'rodeo', 'back2'].includes(k);
export function durationFor(k, normal) {
  return { cork: 1.24, rodeo: 1.26, back2: 1.44 }[k] || normal;
}
export function link(p, ev) {
  if (!p.stunt || p.stunt.link || !p.flying || p.perfect || p.vy < -3.7) return;
  const s = p.stunt;
  s.link = { start: Math.max(p.airAge, s.start + 0.48 * s.length) };
  ev('link');
}
export function aerial(p, dt) {
  const s = p.stunt,
    k = s.style;
  if (p.perfect) s.pull = (s.pull || 0) + dt * 0.72;
  const age = p.airAge + (s.pull || 0);
  const u = clamp((age - s.start) / s.length),
    f = smooth(0, 1, u);
  const twist = s.link ? smooth(0, 0.78, age - s.link.start) : 0;
  const axis = s.dir,
    from = s.from || 0;
  const revolutions = k === 'cork' || k === 'double' ? 2 : ['flip', 'back2', 'front'].includes(k) ? 0 : 1;
  const flips = k === 'front' ? -1 : k === 'flip' || k === 'rodeo' ? 1 : k === 'back2' ? 2 : 0;
  p.trick = u;
  p.spin = mix(from, 2 * PI * revolutions * axis, f) + twist * PI * 2 * axis;
  p.flip = flips * f * PI * 2;
  const peak = sin(PI * f);
  p.roll = axis * (k === 'cork' ? 1.35 * peak : k === 'rodeo' ? -1.06 * peak : sin(PI * u) * 0.37);
  if (k === 'cork') p.flip += peak * (0.48 + 0.44 * sin(2 * PI * f));
  p.grab = p.grabbing ? peak : 0;
  s.unfinished = Math.max((1 - f) * Math.max(Math.abs(flips), revolutions), s.link ? 1 - twist : 0);
  s.risk = !!s.link || advanced(k);
}
export function celebration(p) {
  if (p.podium != null) return p.podium;
  if (!p.salute || p.air || p.impact || p.grind || p.onRamp) return 0;
  const t = p.start - p.salute.at;
  return smooth(0.09, 0.28, t) * (1 - smooth(0.61, 0.96, t));
}
