import * as T from 'three';
import { center, height, hash, clamp } from './mountain.js';
import { at, batch, shift } from './scenery.js';
import { smooth } from './opening.js';
import { visibleEvent, slideEdge } from './signature.js';
import { spindrift } from './slide.js';
const { sin, cos, abs, PI } = Math;
const dark = 0x18385a,
  orange = 0xf34b17,
  white = 0xf9ffff,
  cyan = 0x47ffea;
function marker(B, d, u, c) {
  const pos = at(d, u);
  B.beam(pos, shift(pos, 0, 2.37, 0), 0.083, dark);
  for (let i = 0; i < 5; i++) B.box(shift(pos, 0, 0.89 + i * 0.31, 0), 0.12, 0.31, 0.12, i % 2 ? white : c);
  const end = u > 0 ? -0.65 : 0.65;
  B.face(shift(pos, 0, 2.3, 0), shift(pos, end, 2.14, 0.21), shift(pos, 0, 1.94, 0), null, c);
  B.face(shift(pos, 0, 1.94, 0), shift(pos, end, 2.14, 0.21), shift(pos, 0, 2.3, 0), null, c);
}
function pass(B, a) {
  const row = (d, i) => {
    const t = (i * PI) / 22,
      u = cos(t) * (9.55 + hash(d + i) * 0.33);
    return at(d, u, -0.78 + sin(t) * (11.9 + hash(d * i) * 0.68));
  };
  for (let j = 0; j < 18; j++) {
    const d = a.d - 12 + j * 2.66;
    for (let i = 0; i < 22; i++) {
      const x = row(d, i),
        y = row(d, i + 1),
        z = row(d + 2.66, i + 1),
        w = row(d + 2.66, i);
      const m = 0.55 + 0.33 * hash(i + j * 19);
      B.face(x, y, z, null, 0xb2deff, m);
      B.face(z, w, x, null, 0x81b6df, m);
      if (j === 0 || j === 17) {
        const v = j === 0 ? x : w,
          n = j === 0 ? y : z;
        const rim = (x) => shift(x, (x[0] - center(d)) * 0.75, 3.4 + hash(x[0]) * 1.5, 0);
        B.face(v, n, rim(n), rim(v), white, 0.94 - 0.08 * sin(i * 0.52));
        B.beam(v, n, 0.31, 0xd4ecff);
        if (i > 3 && i < 18)
          B.face(v, shift(v, 0.18, 0.05, 0.01), shift(v, 0.05, -hash(i) * 1.51, 0), null, 0xaedfff);
      }
      if (j % 4 === 0) B.beam(x, y, 0.29, 0x354c64);
    }
    const u = a.side;
    for (const sign of [-1, 1]) {
      const color = sign === u ? cyan : 0xffb555;
      for (const x of [sign * 8.61, sign * 1.62]) {
        B.beam(at(d, x, 0.125), at(d + 2.66, x, 0.125), 0.082, color);
        if (j % 2 === 0) B.box(at(d, x, 0.29), 0.17, 0.58, 0.17, color);
      }
      if (j % 4 === 0) {
        B.beam(at(d, sign * 8.65, -0.5), at(d, sign * 8.65, 4.4), 0.37, 0x673e35);
        B.beam(at(d, sign * 8.33, 1.8), at(d, sign * 8.33, 3.1), 0.2, color);
      }
    }
  }
  for (const s of [-1, 1]) {
    const d = a.d - 12,
      u = s * 4.7,
      c = s === a.side ? cyan : 0xffb555;
    B.beam(at(d, u - 3.96, 5.56), at(d, u + 3.96, 5.56), 0.28, dark);
    for (let i = -3; i < 4; i++) B.box(at(d, u + i, 5.44), 0.32, 0.47, 0.35, c);
  }
}
function cliff(B, a) {
  const d = a.d;
  const rock = (t, u, y) => at(d + t, u, y);
  for (const s of [0, 6.7]) {
    for (let i = -13; i < 6; i++) {
      const p = rock(s, i, 0),
        q = rock(s, i + 1, 0);
      const bottom = (x) => shift(x, 0.3, -22, s === 0 ? -1 : 1);
      B.face(p, q, bottom(q), bottom(p), 0x214266, 0.57 + 0.55 * hash(i));
      B.face(p, q, shift(q, 0, -0.7, 0.04), shift(p, 0, -0.46, 0), 0x8ab7df);
      if (s > 0) B.face(p, q, shift(p, 0.3, -2.5 * hash(i), 0.12), null, 0x82c6df);
    }
  }
  B.face(rock(0, -15, -17), rock(0, 8, -17), rock(7, 8, -17), rock(7, -15, -17), 0x092139);
  B.face(rock(0, 6.2, 0), rock(6.7, 6.2, 0), rock(6.7, 6.2, -18), rock(0, 6.2, -18), dark);
  for (let u of [-8.6, 6.1, 8.77])
    for (let t of [-13, -7, 0, 7]) {
      marker(B, d + t, u, u > 7 ? cyan : t === 0 ? orange : 0x009bec);
    }
}
function lake(B, a) {
  for (let i = -8; i < 9; i++)
    for (const s of [-1, 1]) {
      const u = s * (9.5 + hash(i) * 3),
        d = a.d + i * 4.7;
      const n = at(d, u, -0.7),
        r = 2.5 + hash(i + 31) * 3.5;
      const peak = shift(n, s * (r - 0.22), r * 1.53, 1);
      for (let k = 0; k < 6; k++) {
        const base = (j) => shift(n, cos((j * PI) / 3) * 1.72, 0, sin((j * PI) / 3) * r);
        B.face(base(k), base(k + 1), peak, null, [0x327ea3, 0x8adefc, 0xcdffff][k % 3]);
      }
    }
}
function build(a) {
  const B = batch();
  if (a.kind === 'pass') pass(B, a);
  else if (a.kind === 'cliff') cliff(B, a);
  else if (a.kind === 'lake') lake(B, a);
  else if (a.kind === 'bridge') {
    const start = a.d - 26;
    for (let i = 0; i < 52; i += 2) {
      const d = start + i;
      const floor = (u, t, h) => at(d + t, u, h);
      B.face(floor(-9.1, 0, -21), floor(9.1, 0, -21), floor(9.1, 2, -21), floor(-9.1, 2, -21), 0x102943);
      for (const sign of [-1, 1]) {
        const u = sign * 9.01;
        B.face(
          floor(u, 0, -0.8),
          floor(u, 2, -0.8),
          floor(u, 2, -24),
          floor(u, 0, -24),
          0x3a6480,
          0.64 + 0.26 * hash(i + 8)
        );
        B.beam(floor(u, 0, -0.12), floor(u, 2, -3.84), 0.22, 0x522f29);
      }
    }
    for (const k of [0, 52])
      B.face(
        at(start + k, -9.2, 0),
        at(start + k, 9.2, 0),
        at(start + k, 9.2, -24),
        at(start + k, -9.2, -24),
        0x224468
      );
  } else if (a.kind === 'tree' || a.kind === 'slide') {
    for (let j = -3; j < 3; j++) {
      const d = a.d + j * 4;
      marker(B, d, a.side * 8.72, orange);
      marker(B, d, -a.side * 8.72, cyan);
    }
  }
  return B.mesh();
}
export function createIncidents(scene) {
  let active, structure;
  const temp = new T.Object3D(),
    mat = new T.MeshLambertMaterial({ flatShading: true });
  const ice = new T.InstancedMesh(new T.DodecahedronGeometry(1), mat, 136);
  const planks = new T.InstancedMesh(new T.BoxGeometry(1, 1, 1), mat, 128);
  const tint = new T.Color();
  for (const item of [ice, planks]) {
    item.frustumCulled = false;
    item.visible = false;
    scene.add(item);
    for (let i = 0; i < item.instanceMatrix.count; i++)
      item.setColorAt(
        i,
        tint.setHex(
          item === ice ? [0x87bfdf, 0xe1f6ff, 0xc5e8f7][i % 3] : [0x905536, 0x713a21, 0xb87344][i % 3]
        )
      );
  }
  const mist = new T.Group();
  scene.add(mist);
  mist.visible = false;
  let tex = null;
  function puff(i) {
    if (!tex) tex = spindrift();
    if (!mist.children[i]) {
      const cloud = new T.Sprite(new T.SpriteMaterial({ map: tex, depthWrite: false }));
      cloud.renderOrder = 7;
      mist.add(cloud);
    }
    return mist.children[i];
  }
  function block(obj, d, u, h, x, y, z, p, q, r) {
    const X = center(d) + u;
    temp.position.set(X, height(X, -d) + h, -d);
    temp.scale.set(x, y, z);
    temp.rotation.set(p, q, r);
    temp.updateMatrix();
    obj.setMatrixAt(obj.count++, temp.matrix);
  }
  return (p, f) => {
    const a = visibleEvent(p);
    if (active !== a) {
      if (structure) {
        scene.remove(structure);
        structure.geometry.dispose();
      }
      active = a;
      structure = a ? build(a) : null;
      if (structure) scene.add(structure);
    }
    ice.count = planks.count = 0;
    ice.visible = planks.visible = mist.visible = false;
    if (!a) return;
    const d = a.d,
      age = p.d - d,
      t = p.start,
      side = a.side;
    if (a.kind === 'tree') {
      const tilt = smooth(-36, -5, age);
      const x = center(d) + side * 8.68;
      const angle = tilt * 1.553 + Math.sin(clamp((age + 6) / 5) * 2 * PI) * 0.043;
      f.push({
        x,
        z: -d,
        y: height(x, -d) + 0.35,
        type: 'tree',
        h: 10.05,
        id: 387,
        moving: true,
        tip: angle * side,
      });
      for (let i = 0; i < 42 && tilt > 0.16 && age < 4; i++) {
        const along = hash(i) * 8 + 2;
        const u = side * (8.68 - along * sin(angle));
        const h = (along * cos(angle) + 0.42) * hash(i * 31);
        block(ice, d + hash(i) * 2.42 - 1.21, u, h, 0.11, 0.067, 0.14, i, t + i, 0);
      }
    }
    if (a.kind === 'slide' && age > -48 && age < 12) {
      const edge = slideEdge(a, p.d),
        rise = smooth(-48, -22, age);
      mist.visible = true;
      for (let i = 0; i < 34; i++) {
        const cloud = puff(i),
          h = hash(i * 5),
          drift = (t * 0.72 + h) % 1,
          u = side * (edge + drift * 10 + sin(i + t) * 0.37);
        const D = d + (hash(i + 250) - 0.5) * 13,
          X = center(D) + u;
        cloud.position.set(X, height(X, -D) + 0.5 + drift * 2.94 + 0.37 * cos(i + t * 6), -D);
        const size = (3.89 + drift * 5) * rise;
        cloud.scale.set(size * 1.33, size, 1);
        cloud.material.rotation = t * side * 1.25 + i;
        cloud.material.opacity = 0.95 * rise * (1 - smooth(0.76, 1, drift));
        cloud.material.color.setScalar(0.72 + drift * 0.47);
      }
      for (let i = 0; i < 108; i++) {
        const z = (hash(i + 6) + t * 0.61) % 1,
          u = side * (edge + 11 * (1 - z));
        const s = rise * (0.085 + 0.73 * hash(i * 77) ** 3) * sin(z * PI) ** 0.38;
        block(
          ice,
          d + hash(i * 9) * 11 - 5.5,
          u,
          s + 0.28 + abs(sin(t * 6 + i)) * 0.94,
          s * 1.2,
          s,
          s * 0.76,
          t * 3 + i,
          i,
          side * t * 8
        );
      }
    }
    if (a.kind === 'bridge' || a.kind === 'lake') {
      const wood = a.kind === 'bridge';
      const lo = wood ? -26 : -32,
        hi = wood ? 26 : 37;
      if (age > lo && age < hi + 36) {
        for (let j = Math.floor(age) - 30; j <= age; j++) {
          if (j < lo || j >= hi) continue;
          for (let i = 0; i < 4; i++) {
            const h = hash(j * 43 + i),
              drop = age - j - 1.64 - h * 0.77;
            if (drop < 0) continue;
            const u = (i - 1.5) * 4.46;
            const r = drop * (h - 0.47) * 0.57;
            if (wood) {
              block(
                planks,
                d + j + 0.48,
                u,
                -0.052 * drop * drop,
                4.47,
                0.24,
                0.98,
                -0.68 + drop * (h - 0.5) * 0.39,
                r * 0.44,
                r
              );
            } else if (drop < 10) {
              const k = (0.25 + 0.42 * h) * (1 - drop / 10);
              block(
                ice,
                d + j,
                u,
                1.8 * abs(sin(drop * 0.63)) * (1 - drop / 10),
                1.5 * k,
                0.3 * k,
                0.72 * k,
                r,
                i,
                r * 2
              );
            }
          }
        }
      }
    }
    for (const o of [ice, planks]) {
      o.visible = o.count > 0;
      if (o.visible) o.instanceMatrix.needsUpdate = true;
    }
  };
}
