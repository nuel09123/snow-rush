// The collision normal sets the direction of the slip. Timings are seconds
// of simulation time. An impact can start in flight, before ground contact.
import { clamp, center } from './mountain.js';
import { curve } from './outdoors.js';
const { sin, abs, PI, sign } = Math;
export function strike(p, o) {
  const tree = o.type === 'tree',
    dx = p.x - (center(p.d) + (o.u ?? o.x - center(o.d)));
  const side = abs(dx) > 0.055 ? sign(dx) : p.offsetV > 0 ? -1 : 1;
  const direct = clamp(1 - abs(dx) / (tree ? 1.05 : 1.22));
  const severity = clamp((tree ? 0.1 : 0) + 0.71 * direct + 0.33 * clamp((p.speed - 6) / 18));
  const hard = severity >= 0.566 && p.speed > 8;
  const duration = hard ? 1.77 + 0.39 * severity : 0.66 + 0.43 * severity;
  p.impact = {
    side,
    tree,
    hard,
    severity,
    duration,
    age: 0,
    soil: null,
    phase: 'stumble',
    skid: 0,
    curl: 0,
    brace: 0,
    flail: 0,
    tilt: 0,
    twist: 0,
    pitch: 0,
    shake: 0,
    control: hard ? 0 : 0.44,
  };
  p.gap = Math.max(0, p.gap - (hard ? 4.1 + 3 * severity : 2.9 + 2 * severity));
  p.speed = Math.max(4.25, p.speed * (hard ? 0.47 - 0.17 * severity : 0.78 - 0.18 * severity));
  p.slow = hard ? 5.3 : 3.3;
  p.chain = p.combo = 0;
  p.perfect = false;
  p.queued = null;
  p.grabbing = false;
  p.buffer = p.duck = p.spin = p.flip = p.roll = p.trick = p.grab = 0;
  p.onRamp = false;
  p.flying = false;
  p.stunt = null;
  p.grind = null;
  p.grindAngle = 0;
  if (p.air > 0) p.vy = Math.min(p.vy, 1);
  p.hurt = duration + 0.42;
  p.lastHit = o.type;
  p.offsetV = side * (2.08 + 2.24 * severity);
}
export function recover(p, dt, ev) {
  const f = p.impact;
  if (!f) return;
  f.age += dt;
  if (f.soil === null && p.air <= 0.035) f.soil = f.age;
  // During an airborne collision gravity brings the player back to the snow
  // before starting a roll. Arm and shoulder recoil can begin immediately.
  const t = clamp(
    Math.min(f.age / f.duration, 0.075 + (f.soil === null ? 0 : f.age - f.soil) / f.duration)
  );
  p.hurt = Math.max(p.hurt, (1 - t) * f.duration + 0.32);
  const { side, tree, hard, severity } = f;
  const recoil = curve(0, 0.102, t) * (1 - curve(0.133, 0.34, t));
  f.flail = curve(0, 0.083, t) * (1 - curve(0.12, 0.32, t));
  f.shake = severity * Math.exp(-6.8 * f.age);
  f.control = hard ? curve(0.69, 0.97, t) : 0.44 + 0.56 * curve(0.18, 0.74, t);
  if (hard) {
    f.phase = t < 0.135 ? 'stumble' : t < 0.3 ? 'slide' : t < 0.65 ? 'roll' : 'rise';
    f.skid = curve(0.038, 0.228, t) * (1 - curve(0.63, 0.88, t));
    f.curl = curve(0.12, 0.32, t) * (1 - curve(0.61, 0.89, t));
    f.brace = curve(0.56, 0.72, t) * (1 - curve(0.8, 0.978, t));
    const spin =
      1.35 * curve(0.069, 0.255, t) +
      3.61 * curve(0.247, 0.636, t) +
      (2 * PI - 4.96) * curve(0.63, 0.91, t);
    f.tilt = -side * (spin - 0.114 * recoil + 0.054 * sin(t * PI * 14) * f.skid);
    f.pitch = (tree ? 0.17 : -0.54) * recoil - 0.17 * f.curl - 0.09 * f.brace;
    f.twist = side * ((tree ? 0.81 : 0.31) * recoil + (tree ? 0.35 : 0.59) * f.skid);
    if (t > 0.21 && !f.thud) {
      f.thud = f.age;
      ev('tumble');
    }
    if (f.thud) f.shake += 0.55 * Math.exp(-8 * (f.age - f.thud));
    if (t > 0.685 && !f.planted) {
      f.planted = true;
      ev('stand');
    }
    // Drag during a slide prevents the usual downhill acceleration.
    p.speed = Math.max(3.8, p.speed - dt * (1 - f.control) * (10.3 + 0.49 * p.speed));
  } else {
    f.phase = t < 0.51 ? 'stumble' : 'rise';
    const swing = sin(t * PI * 3.27) * sin(PI * Math.pow(t, 0.68));
    f.tilt = -side * 0.4 * swing;
    f.twist = 0.32 * side * swing;
    f.pitch = (tree ? 0.23 : -0.38) * swing;
    f.flail = sin(PI * t);
    f.brace = 0.33 * curve(0.38, 0.63, t) * (1 - curve(0.6, 1, t));
  }
  if (t >= 1) p.impact = null;
}
