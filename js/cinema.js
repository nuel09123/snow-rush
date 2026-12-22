// Keep the physical clocks together. Vertical velocity is a monotonic
// coordinate through the apex, including on a short pop from a rail.
import { smooth } from './opening.js';
import { clamp } from './mountain.js';
export function highlight(p, cinematic = true) {
  if (!cinematic || !p.flying || !p.stunt || p.impact || p.perfect) return 0;
  const special =
    p.grabbing ||
    p.stunt.link ||
    ['double', 'front', 'flip', 'cork', 'rodeo', 'back2'].includes(p.stunt.style);
  if (!special) return 0;
  // A late grab can qualify, but cannot pull the next landing into slow motion.
  const curtain = smooth(0, 0.14, p.airAge - p.stunt.start);
  if (p.stunt.from !== undefined) return curtain * smooth(0.09, 1.73, p.vy) * (1 - smooth(2.68, 5.8, p.vy));
  const exit = smooth(-4.1, -1.05, p.vy) * smooth(3.34, 3.94, p.air);
  return curtain * (1 - smooth(1.18, 4.9, p.vy)) * exit;
}
export function timeScale(p, cinematic = true) {
  return p.discipline === 'trial' || p.discipline === 'style' ? 1 : 1 - 0.54 * highlight(p, cinematic);
}
export function cameraMotion(p, cinematic = true) {
  const lean = clamp(0.57 * p.lean + 0.43 * clamp(p.offsetV / 9, -1, 1), -1, 1);
  const lift = smooth(0.04, 4.4, p.air);
  const flight = p.flying ? 1 : 0;
  const jump = lift * (p.grind ? 0 : p.onRamp ? 0.25 : 1);
  const frame = cinematic ? 1 : 0;
  const focus = frame * (p.focus || 0);
  const bank = frame * lean * (1 - 0.63 * jump) * (p.impact ? 0.28 : 1);
  const arc = frame * (p.orbit || 0);
  const spring = frame * (p.touchdown || 0);
  const speed = frame * smooth(11, 32, p.speed);
  const rolling = frame * (0.088 * bank + 0.035 * (p.grab || 0) + 0.032 * arc);
  return {
    bank,
    focus,
    arc,
    jump,
    spring,
    rolling,
    yaw: 0.113 * bank + 0.58 * arc,
    pitch: frame * (-0.074 * jump - 0.117 * focus + 0.022 * spring),
    distance: frame * (0.32 * speed + 0.36 * jump - 0.89 * focus - 0.26 * spring),
    lens: frame * (2.32 * speed + 1.26 * Math.abs(bank) + 1.85 * jump - 7.4 * focus - 1.24 * spring),
    lead: frame * flight * jump * clamp(p.vy / 9, -1, 1),
  };
}
// The optical move has a longer tail than the time ramp. Ease the lens
// back to the route before touchdown, without rolling with the athlete.
export function cameraStep(p, dt, on = true) {
  const target = highlight(p, on);
  const mix = 1 - Math.exp(-dt * (target > (p.focus || 0) ? 15 : 10));
  p.focus = (p.focus || 0) + (target - (p.focus || 0)) * mix;
  const orbit = target * (p.stunt?.dir || 1);
  p.orbit = (p.orbit || 0) + (orbit - (p.orbit || 0)) * (1 - Math.exp(-dt * 7.4));
  const t = (p.landAge = (p.landAge ?? 2) + dt);
  p.touchdown = t > 0.42 ? 0 : Math.sin(t * 16.4) * Math.exp(-t * 7) * (p.landForce || 0);
  if (!on) p.focus = p.orbit = p.touchdown = 0;
}
