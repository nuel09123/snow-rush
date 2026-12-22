// Distances before the summit are outside the scored course. Sample the
// approach by elapsed time so the cuts and takeoff survive low frame rates.
import { center, clamp, grade, height, direction, mix } from './mountain.js';
export const duration = 5.65;
export const smooth = (a, b, t) => {
  const s = clamp((t - a) / (b - a));
  return s * s * (3 - 2 * s);
};
export const launchSpeed = 10.5;
export function prologue(t) {
  const drive = clamp((t - 1.7) / (duration - 1.7));
  const d = 19.6 * (drive * drive - 1);
  const launch = smooth(1.24, 1.81, t),
    push = smooth(1.65, 2.15, t) - smooth(2.15, 2.82, t);
  const glance = smooth(0.46, 1.1, t) - smooth(1.24, 1.73, t);
  const carve = smooth(2.14, 3.3, t) - smooth(3.3, 4.71, t);
  const u = 0.91 * carve;
  const x = center(d) + u,
    z = -d;
  const flight = clamp((t - 4.32) / 0.92);
  const air = 5.7 * flight * (1 - flight);
  const leap = Math.sin(flight * Math.PI);
  const lean =
    -0.55 * (smooth(2.2, 2.92, t) - smooth(2.92, 3.68, t)) +
    0.44 * (smooth(3.21, 3.85, t) - smooth(3.85, 4.38, t));
  const bend =
    0.04 +
    0.17 * launch +
    0.46 * (smooth(1.26, 1.75, t) - smooth(1.75, 2.45, t)) +
    0.49 * (smooth(3.94, 4.22, t) - smooth(4.22, 4.46, t)) +
    0.28 * leap +
    0.33 * (smooth(5.06, 5.28, t) - smooth(5.28, duration, t));
  return {
    d,
    u,
    x,
    z,
    y: height(x, z) + air,
    speed: launchSpeed * drive,
    yaw: Math.atan(direction(d)) - 0.29 * (1 - launch) - 0.36 * lean,
    lean,
    bend,
    air,
    vy: air > 0 ? ((1 - 2 * flight) * 5.7) / 0.92 : 0,
    roll: -leap * 0.23,
    spin: -0.42 * leap,
    trick: flight * 0.86 * (1 - smooth(0.63, 1, flight)),
    glance,
    push,
    sceneTime: t,
    gap: 54,
    boostRatio: 0,
    offsetV: 0,
    hurt: 0,
    flip: 0,
    start: 0,
    shield: false,
    ending: 0,
  };
}

// Camera moves in the skier's local slope plane, then blends into the
// actual gameplay lens & transform computed by the chase camera.
export function frameIntro(camera, p, vec, rot) {
  const t = p.sceneTime,
    narrow = clamp((1.05 - camera.aspect) * 1.5);
  const wide = smooth(0.24, 2.12, t),
    dash = smooth(1.8, 3.74, t);
  const arc = smooth(3.31, 5.33, t),
    lock = smooth(4.58, duration, t);
  const slope = Math.atan(grade(p.x, p.z));
  const turn = 0.32 - 0.47 * smooth(0, 2.18, t) + 0.29 * dash + 3.03 * arc;
  const range = 1.51 + 0.32 * narrow + 3.02 * wide + 0.52 * dash + 1.35 * arc;
  const aim = mix(1.39, 1.04, wide) - 0.22 * dash + 0.23 * arc;
  const lift = 1.58 - 0.27 * wide - 0.44 * dash + 2.83 * arc * arc;
  const shake =
    0.018 * (smooth(0.45, 0.61, t) - smooth(0.62, 1.13, t)) +
    0.022 * (smooth(1, 2.95, t) - smooth(3.1, 4.37, t)) +
    0.051 * (smooth(5.16, 5.24, t) - smooth(5.24, 5.51, t));
  const cs = Math.cos(slope),
    sn = Math.sin(slope);
  const f = -Math.cos(turn) * range;
  vec.copy(camera.position);
  rot.copy(camera.quaternion);
  camera.position.set(
    p.x + Math.sin(turn) * range + shake * Math.sin(t * 59),
    p.y + cs * lift + sn * f - p.air * 0.26 + shake * Math.cos(t * 47),
    p.z - sn * lift + cs * f
  );
  camera.lookAt(p.x - 0.12 * (1 - wide), p.y + cs * aim, p.z - sn * aim);
  camera.rotateZ(0.065 * Math.sin(arc * Math.PI) - 0.038 * p.lean + shake * 0.23 * Math.sin(t * 62));
  camera.position.lerp(vec, lock);
  camera.quaternion.slerp(rot, lock);
  camera.fov = mix(37 + wide * 7 + dash * 4 + arc * 7 + narrow * 9, camera.fov, lock);
  camera.updateProjectionMatrix();
  camera.updateMatrixWorld();
}
