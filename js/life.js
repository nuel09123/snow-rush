import { horizon } from './horizon.js';
import * as T from 'three';
import { center, height, hash } from './mountain.js';
import { liftLines, birds, stag } from './outdoors.js';
const { sin, cos, PI, abs } = Math;
const cocoa = 0x754022,
  chestnut = 0xa35e34,
  russet = 0x9b5029,
  belly = 0xf2dcbc,
  black = 0x191e27;
const red = 0xd62b19,
  cream = 0xfff6dd,
  glass = 0x15384e,
  steel = 0x526b7a,
  iron = 0x243644;
export function createLife(scene) {
  const root = new T.Group();
  root.name = 'Alpine wildlife and lifts';
  scene.add(root);
  const mat = new T.MeshPhongMaterial({ shininess: 11, specular: 0x121a20 });
  horizon(mat);
  const pool = [];
  function batch(geo, n, name, material = mat) {
    const b = new T.InstancedMesh(geo, material, n);
    b.frustumCulled = false;
    b.count = 0;
    b.name = name;
    b.instanceMatrix.setUsage(T.DynamicDrawUsage);
    pool.push(b);
    root.add(b);
    return b;
  }
  const ball = batch(new T.SphereGeometry(1, 12, 9), 180, 'Stag, birds and rounded cabin details');
  const lamps = batch(new T.SphereGeometry(1, 6, 4), 40, 'Cabin lights');
  const box = batch(new T.BoxGeometry(1, 1, 1), 460, 'Gondolas');
  const rod = batch(new T.CylinderGeometry(1, 1, 1, 8), 340, 'Cables and struts');
  const shadow = batch(
    new T.CircleGeometry(1, 16),
    3,
    'Wildlife shadows',
    new T.MeshBasicMaterial({ transparent: true, opacity: 0.32, depthWrite: false, color: 0x234a74 })
  );
  const tint = new T.Color(),
    obj = new T.Object3D(),
    v = new T.Vector3(),
    up = new T.Vector3(0, 1, 0);
  function put(b, color) {
    obj.updateMatrix();
    b.setMatrixAt(b.count, obj.matrix);
    b.setColorAt(b.count++, tint.setHex(color));
  }
  function shape(b, col, x, y, z, w, h, d, angle = 0, ry = 0, rx = 0) {
    obj.position.set(x, y, z);
    obj.scale.set(w, h, d);
    obj.rotation.set(rx, ry, angle, 'YXZ');
    put(b, col);
  }
  function line(col, x, y, z, X, Y, Z, r) {
    obj.position.set((x + X) / 2, (y + Y) / 2, (z + Z) / 2);
    v.set(X - x, Y - y, Z - z);
    obj.scale.set(r, v.length(), r);
    obj.quaternion.setFromUnitVectors(up, v.normalize());
    put(rod, col);
  }
  function cabin(x, y, z, angle) {
    const b = (c, X, Y, Z, w, h, d) => shape(box, c, x + X, y + Y, z + Z, w, h, d, angle);
    b(black, 0, -0.38, 0, 0.14, 0.76, 0.16);
    b(steel, 0, -0.08, 0, 0.48, 0.18, 0.23);
    b(iron, 0, -0.8, 0, 1.23, 0.17, 1.26);
    b(cream, 0, -0.96, 0, 2.39, 0.16, 1.94);
    b(red, 0, -1.08, 0, 2.37, 0.16, 1.92);
    b(glass, 0, -1.76, 0, 2.25, 1.3, 1.83);
    b(red, 0, -2.57, 0, 2.33, 0.62, 1.94);
    b(cream, 0, -2.37, 0, 2.35, 0.095, 1.97);
    b(iron, 0, -2.94, 0, 1.99, 0.17, 1.68);
    for (const a of [-1, 1]) {
      b(black, a * 1.09, -1.71, 0, 0.115, 1.2, 1.9);
      b(iron, a * 0.53, -1.67, 0.93, 0.066, 1.22, 0.067);
      b(steel, a * 0.81, -1.27, 0.93, 0.41, 0.113, 0.025);
      b(black, a * 0.47, -2.01, 0.98, 0.068, 0.14, 0.08);
      shape(lamps, 0xffcc5b, x + a * 0.92, y - 2.64, z + 0.98, 0.08, 0.071, 0.045);
    }
    b(0x41677c, 0, -1.24, 0.923, 0.93, 0.09, 0.042);
    b(iron, 0, -1.87, 0.934, 0.048, 1.98, 0.05);
    b(cream, 0, -2.63, 0.99, 0.71, 0.055, 0.035);
  }
  function lift(p, d, sign, j) {
    const cx = center(d),
      y = height(cx, -d) + 13.55;
    const Y = (x) => y + 0.0045 * x * x - 0.107 * sign * x;
    const Z = (x) => -d - 0.154 * sign * x;
    for (const s of [-1, 1]) {
      const X = 16 * s,
        bottom = height(cx + X, Z(X)) - 0.8;
      line(steel, cx + X, bottom, Z(X), cx + X, Y(X) + 0.43, Z(X), 0.21);
      shape(box, iron, cx + X, Y(X) + 0.32, Z(X), 0.42, 0.35, 4.56);
      for (const r of [-1, 1]) {
        line(steel, cx + X, Y(X) - 1.83, Z(X), cx + X, Y(X) + 0.28, Z(X) + r * 1.81, 0.093);
        shape(box, black, cx + X, Y(X) + 0.13, Z(X) + r * 1.66, 1.21, 0.29, 0.35);
      }
    }
    for (const lane of [-1, 1]) {
      for (let x = -64; x < 64; x += 4) {
        const at = (X) => (X < -16 ? Y(-16) + (-X - 16) * 0.038 : X > 16 ? Y(16) + (X - 16) * 0.038 : Y(X));
        line(iron, cx + x, at(x), Z(x) + 1.66 * lane, cx + x + 4, at(x + 4), Z(x + 4) + 1.66 * lane, 0.043);
      }
      const t = p.start * 4.69 + j * 11.65 + (lane > 0 ? 9 : 3);
      for (let i = -2; i <= 2; i++) {
        const x = lane * ((t % 33) - 16.5 + 33 * i);
        if (abs(x) > 61) continue;
        cabin(
          cx + x,
          abs(x) > 16 ? Y(Math.sign(x) * 16) + (abs(x) - 16) * 0.038 : Y(x),
          Z(x) + lane * 1.66,
          0.028 * sin(t * 0.89)
        );
      }
    }
  }
  function animal(a) {
    const { x, y, d, beat, dir, hop } = a;
    const z = -d,
      H = y + 0.96 + 0.28 * hop + 0.034 * cos(beat * 2);
    const coat = (c, X, Y, Z, w, h, l, r = 0) =>
      shape(ball, c, x + dir * X, H + Y, z + Z, w, h, l, r * dir);
    const bone = (c, A, B, r) =>
      line(c, x + dir * A[0], H + A[1], z + A[2], x + dir * B[0], H + B[1], z + B[2], r);
    coat(chestnut, -0.02, 0, 0, 0.78, 0.316, 0.248, 0.045);
    coat(belly, -0.04, -0.145, 0, 0.62, 0.17, 0.223);
    coat(russet, -0.5, 0.02, 0, 0.37, 0.35, 0.256);
    coat(belly, -0.79, 0.078, 0, 0.135, 0.226, 0.212, 0.28);
    coat(cream, -0.904, 0.211, 0, 0.17, 0.093, 0.075, -0.56);
    coat(chestnut, 0.61, 0.253, 0, 0.255, 0.52, 0.192, -0.63 + 0.09 * hop);
    coat(belly, 0.722, 0.196, 0, 0.166, 0.39, 0.181, -0.6);
    coat(cocoa, 0.96, 0.635, 0, 0.29, 0.174, 0.156, -0.22);
    coat(chestnut, 1.14, 0.556, 0, 0.238, 0.112, 0.133, -0.29);
    coat(black, 1.327, 0.515, 0, 0.081, 0.081, 0.115);
    for (let i of [-1, 1]) {
      coat(black, 1.036, 0.68, 0.149 * i, 0.037, 0.038, 0.022);
      coat(chestnut, 0.77, 0.812, 0.174 * i, 0.182, 0.069, 0.082, -0.65);
      const tip = [0.51, 1.36, 0.39 * i],
        mid = [0.655, 1.144, 0.33 * i];
      bone(0x5c3821, [0.91, 0.739, 0.074 * i], mid, 0.036);
      bone(0x634326, mid, tip, 0.025);
      bone(0x634326, mid, [0.807, 1.361, 0.346 * i], 0.024);
      bone(0x634326, [0.78, 0.974, 0.204 * i], [0.979, 1.19, 0.23 * i], 0.023);
      for (const fore of [-1, 1]) {
        const step = beat + fore * 1.21 + i * 0.45;
        const U = fore * 0.48,
          off = 0.156 * i;
        const knee = U + 0.29 * sin(step) - fore * 0.116;
        const foot = U + 0.49 * sin(step - 0.57);
        const h = Math.max(y - H + 0.04, -0.92 + 0.31 * Math.max(0, cos(step)) + 0.115 * hop);
        const dark = i > 0 ? cocoa : 0x5f3321;
        coat(
          i > 0 ? chestnut : cocoa,
          (knee + U) / 2,
          -0.156,
          off,
          fore < 0 ? 0.183 : 0.126,
          0.33,
          0.106,
          (knee - U) * 1.77
        );
        bone(dark, [U, -0.073, off], [knee, -0.47, off], 0.073);
        bone(dark, [knee, -0.47, off], [foot, h, off], 0.044);
        coat(black, foot + 0.033, h, off, 0.088, 0.055, 0.062);
      }
    }
    shape(shadow, 0xffffff, x, y + 0.038, z, 1.03, 0.33, 1, 0, 0, -1.02);
  }
  function bird(i, x, y, d, flap) {
    const dir = i % 2 ? 1 : -1;
    shape(ball, black, x, y, -d, 0.09, 0.085, 0.24, 0, 0.55 * dir);
    shape(ball, 0x192635, x - 0.088 * dir, y + 0.04, -d - 0.16, 0.083, 0.085, 0.105);
    for (let s of [-1, 1]) {
      const wrist = 0.22 * cos(flap),
        h = 0.22 * sin(flap);
      shape(ball, 0x263343, x + wrist * s, y + h, -d, 0.296, 0.056, 0.166, flap * s, 0, 0.12);
      const f = flap - 0.36;
      shape(
        ball,
        0x172738,
        x + s * (wrist * 2 + 0.182 * cos(f)),
        y + h * 2 + 0.182 * sin(f),
        -d + 0.067,
        0.245,
        0.035,
        0.106,
        s * f,
        0.21 * s
      );
    }
  }
  const powder = branchSnow(root);
  function update(p, trees, day) {
    root.visible = !!p.outdoors && p.zone !== 3;
    if (!root.visible) return;
    for (const b of pool) b.count = 0;
    liftLines(p, (d, s, j) => lift(p, d, s, j));
    const a = stag(p);
    if (a) animal(a);
    birds(p, bird);
    for (const b of pool) {
      b.visible = b.count > 0;
      if (!b.visible) continue;
      b.instanceMatrix.needsUpdate = true;
      b.instanceColor.needsUpdate = true;
    }
    powder.update(p, trees, day);
  }
  return { update, reset: powder.reset };
}

// Trigger a branch once as it approaches. Keep released powder in world
// space even after the source fir is culled from the chase camera.
function branchSnow(scene) {
  const g = new T.BufferGeometry(),
    n = 600;
  const loc = new T.BufferAttribute(new Float32Array(3 * n), 3),
    size = new T.BufferAttribute(new Float32Array(n), 1);
  g.setAttribute('position', loc);
  g.setAttribute('radius', size);
  const m = new T.ShaderMaterial({
    uniforms: { night: { value: 0 } },
    transparent: true,
    depthWrite: false,
    vertexShader: `attribute float radius;varying float flake;
  void main(){vec4 v=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*v;
  gl_PointSize=clamp(radius*790./max(.1,-v.z),1.5,64.);flake=radius;}`,
    fragmentShader: `varying float flake;uniform float night;
  void main(){float r=length(gl_PointCoord-.5)*2.;
  float a=(1.-smoothstep(flake<.15?.49:.05,1.,r))*(flake<.15?.96:.37);
  gl_FragColor=vec4(mix(vec3(.96,.987,1.),vec3(.55,.78,1.),night),a);}`,
  });
  const points = new T.Points(g, m);
  points.frustumCulled = false;
  points.renderOrder = 4;
  scene.add(points);
  const seen = new Set(),
    clouds = [];
  function update(p, trees, day) {
    const t = p.start;
    for (const o of trees) {
      if (o.type !== 'tree' || seen.has(o) || -o.z - p.d > 23 || -o.z - p.d < 12 || abs(o.x - p.x) > 14.6)
        continue;
      if (o.h < 4 || (hash(o.id) < 0.52 && abs(o.x - p.x) > 7)) continue;
      if (clouds.some((b) => abs(b.o.z - o.z) < 3 && Math.sign(b.o.x - p.x) === Math.sign(o.x - p.x)))
        continue;
      seen.add(o);
      clouds.push({ o, t, sign: Math.sign(p.x - o.x) });
    }
    for (const o of seen) if (-o.z < p.d - 1) seen.delete(o);
    let k = 0;
    for (let b = clouds.length - 1; b >= 0; b--) {
      const { o, t: birth, sign } = clouds[b],
        age = t - birth;
      if (age > 1.86) {
        clouds.splice(b, 1);
        continue;
      }
      for (let i = 0; i < 51 && k < n; i++) {
        const a = age - 0.24 * hash(i + o.id),
          r = hash(i * 8 + o.id);
        if (a <= 0) continue;
        const y = o.h * (0.53 + 0.137 * r) - a * a * (3.4 + 2.65 * r);
        if (y <= 0) continue;
        const x =
          o.x + sign * (o.h * 0.112 + a * (0.27 + hash(i) * 0.97)) + (hash(i + 8) - 0.5) * (0.62 + a);
        loc.setXYZ(k, x, o.y + y, o.z + (hash(i + 31) - 0.5) * (0.57 + a));
        size.setX(k++, (i % 4 === 0 ? 0.33 + a * 0.37 : 0.048 + 0.094 * r) * Math.min(1, a * 11, y * 2));
      }
    }
    g.setDrawRange(0, k);
    loc.needsUpdate = size.needsUpdate = true;
    m.uniforms.night.value = day.night;
  }
  return {
    update,
    reset() {
      clouds.length = 0;
      seen.clear();
      g.setDrawRange(0, 0);
    },
  };
}
