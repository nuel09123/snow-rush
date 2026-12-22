import { TILES, horizon } from './horizon.js';

import * as T from 'three';
import { center, height, hash, clamp, rng } from './mountain.js';
import { isBridge, zoneAt } from './route.js';
const { sin, cos, PI, abs } = Math;
const snow = 0xf5fbff,
  blue = 0xb4cce3,
  wood = 0x834831,
  bark = 0x462e31,
  rope = 0x42383c;
const at = (d, u, y = 0) => [center(d) + u, height(center(d) + u, -d) + y, -d];
const shift = (p, x, y, z) => [p[0] + x, p[1] + y, p[2] + z];
const tint = new T.Color();
const finish = new T.MeshBasicMaterial({ vertexColors: true, side: T.DoubleSide });
// Ice has thin striations and a reflective blue edge. Shared material across all vault segments.
const frost = finish.clone();
frost.onBeforeCompile = (shader) => {
  shader.vertexShader =
    'varying vec3 localIce;\n' +
    shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nlocalIce=position;');
  shader.fragmentShader =
    'varying vec3 localIce;\n' +
    shader.fragmentShader.replace(
      '#include <opaque_fragment>',
      `
  vec3 N=normalize(cross(dFdx(localIce),dFdy(localIce)));
  float rim=1.-abs(dot(normalize(cameraPosition-localIce),N));
  float z=localIce.z;
  float u=(localIce.y-.71*z+localIce.x*.61)+.23*sin(z*2.+localIce.x*.78);
  float grains=.04*sin(39.*u+sin(7.*u)+sin(z*4.))+.07*sin(5.7*u+sin(z*3.));
  float rime=pow(max(0.,cos(3.1*u+sin(1.7*u)+.56*sin(z*.93))),22.);
  outgoingLight=outgoingLight*(.68+.27*rim+grains)+vec3(.04,.23,.27)*rim*rim+vec3(.071,.125,.15)*rime;
  #include <opaque_fragment>`
    );
};
horizon(finish);
horizon(frost);
function batch() {
  const xyz = [],
    rgb = [];
  function v(p, c, k) {
    xyz.push(...p);
    tint.setHex(c);
    rgb.push(tint.r * k, tint.g * k, tint.b * k);
  }
  function face(a, b, c, d, color, k = 1) {
    v(a, color, k);
    v(b, color, k);
    v(c, color, k);
    if (d) {
      v(a, color, k);
      v(c, color, k);
      v(d, color, k);
    }
  }
  function box(p, w, h, l, c) {
    w /= 2;
    h /= 2;
    l /= 2;
    const a = shift(p, -w, h, l),
      b = shift(p, w, h, l),
      f = shift(p, w, -h, l),
      e = shift(p, -w, -h, l);
    const g = shift(p, -w, h, -l),
      i = shift(p, w, h, -l),
      j = shift(p, w, -h, -l),
      k = shift(p, -w, -h, -l);
    face(a, b, f, e, c, 0.86);
    face(a, b, i, g, c, 1.15);
    face(a, e, k, g, c, 0.7);
    face(b, f, j, i, c, 0.55);
    face(g, i, j, k, c, 0.64);
  }
  function beam(a, b, w, c) {
    const A = new T.Vector3(...a),
      B = new T.Vector3(...b),
      n = B.clone().sub(A).normalize();
    const u = new T.Vector3()
      .crossVectors(n, abs(n.y) < 0.86 ? T.Object3D.DEFAULT_UP : new T.Vector3(1, 0, 0))
      .normalize()
      .multiplyScalar(w * 0.5);
    const v = n.clone().cross(u);
    const layer = (p) =>
      [
        [-1, 1],
        [1, 1],
        [1, -1],
        [-1, -1],
      ].map(([x, y]) => p.clone().addScaledVector(u, x).addScaledVector(v, y).toArray());
    const x = layer(A),
      y = layer(B);
    for (let i = 0; i < 4; i++)
      face(x[i], y[i], y[(i + 1) % 4], x[(i + 1) % 4], c, [1, 0.82, 0.53, 0.69][i]);
  }
  function mesh() {
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute(xyz, 3));
    g.setAttribute('color', new T.Float32BufferAttribute(rgb, 3));
    const o = new T.Mesh(g, finish);
    o.receiveShadow = false;
    return o;
  }
  return { face, box, beam, mesh };
}
function village(B, d, s, R) {
  const p = at(d, s * (16.45 + 1.5 * R())),
    w = 3.64 + 0.66 * R(),
    h = 4.7 + 1.52 * R(),
    l = 3.67;
  // The uphill and downhill facades meet the slope at different storeys.
  const P = (x, y, z) => shift(p, x, y, z),
    box = (x, y, z, a, b, c, col) => B.box(P(x, y, z), a, b, c, col);
  const wall = [0x87412e, 0x733d35, 0x9e5334, 0xe2c19c][Math.floor(R() * 4)];
  box(0, -3.85, 0, w * 2, 6.2, l * 2, 0x657080);
  box(0, (h - 1) / 2, 0, w * 2, h + 1, l * 2, wall);
  for (let z of [-l, l]) B.face(P(-w, h, z), P(0, h + 2.66, z), P(w, h, z), null, wood);
  for (let a of [-1, 1]) {
    const e = a * (w + 0.72);
    for (let y of [-0.12, 0.26]) {
      const col = y < 0 ? bark : snow;
      B.face(
        P(0, h + 2.98 + y, 4.38),
        P(e, h - 0.08 + y, 4.38),
        P(e, h - 0.08 + y, -4.38),
        P(0, h + 2.98 + y, -4.38),
        col,
        a === 1 ? 0.82 : 1
      );
    }
    B.beam(P(0, h + 3.04, 4.38), P(e, h - 0.03, 4.38), 0.43, snow);
    B.beam(P(0, h + 2.62, 4.37), P(e, h - 0.45, 4.37), 0.32, wood);
    box(e, h - 0.045, 0, 0.39, 0.46, 8.84, snow);
    box(e, h - 0.38, 0, 0.26, 0.3, 8.84, bark);
    box(a * (w - 0.12), h / 2 - 0.5, l, 0.27, h + 1, 0.3, bark);
  }
  const light = R() < 0.6 ? 0xffcf69 : 0xffe5a2;
  for (let a of [-1, 0, 1]) {
    for (let level of [h - 1.46, h - 3.97]) {
      const x = a * 2.28,
        z = a * 2.14;
      box(x, level, l + 0.05, 1.52, 1.59, 0.15, bark);
      box(x, level, l + 0.14, 1.16, 1.24, 0.07, light);
      box(x, level, l + 0.2, 0.083, 1.29, 0.04, wood);
      box(x, level, l + 0.2, 1.3, 0.08, 0.04, wood);
      box(x, level - 0.78, l + 0.21, 1.72, 0.145, 0.45, snow);
      box(-s * (w + 0.05), level, z, 0.15, 1.68, 1.39, bark);
      box(-s * (w + 0.16), level, z, 0.07, 1.36, 1.12, light);
      box(-s * (w + 0.2), level, z, 0.035, 1.44, 0.095, bark);
      box(-s * (w + 0.2), level, z, 0.035, 0.08, 1.26, bark);
      box(-s * (w + 0.23), level - 0.86, z, 0.5, 0.12, 1.54, snow);
    }
  }
  for (let level of [h - 2.44, -0.85]) {
    box(0, level, l + 0.15, w * 2 + 0.37, 0.3, 0.38, bark);
    box(-s * (w + 0.5), level, 0, 1.22, 0.25, 7.74, bark);
    box(-s * (w + 1.02), level + 0.84, 0, 0.19, 0.145, 7.7, bark);
    box(-s * (w + 1.02), level + 0.98, 0, 0.24, 0.16, 7.76, snow);
    for (let j = 0; j < 18; j++) box(-s * (w + 1), level + 0.44, j * 0.427 - 3.62, 0.15, 0.82, 0.174, wood);
  }
  box(s * 1.64, h + 2.47, -1.1, 0.83, 3.12, 0.93, 0x854637);
  box(s * 1.64, h + 4.08, -1.1, 1.05, 0.24, 1.15, snow);
  box(0, h + 0.94, l + 0.04, 1.25, 1.25, 0.1, bark);
  box(0, h + 0.94, l + 0.11, 0.94, 0.94, 0.1, light);
  box(0, h + 0.94, l + 0.18, 0.09, 1, 0.1, bark);
}
function lamps(B, d) {
  for (let s of [-1, 1]) {
    B.beam(at(d, 9.7 * s, -0.4), at(d, 9.7 * s, 7.8), 0.15, bark);
    B.box(at(d, 9.7 * s, 7.85), 0.3, 0.2, 0.32, snow);
    B.box(at(d, 9.7 * s, 2.4), 0.39, 0.64, 0.39, 0xffcd62);
    B.box(at(d, 9.7 * s, 2.8), 0.63, 0.2, 0.63, bark);
  }
  let prev;
  for (let i = 0; i <= 24; i++) {
    const u = (i / 12 - 1) * 9.7,
      pt = at(d, u, 7.36 - 1.52 * (1 - (u / 9.7) ** 2));
    if (i) B.beam(prev, pt, 0.034, 0x21314a);
    if (i % 2 === 1) B.box(shift(pt, 0, -0.15, 0), 0.164, 0.26, 0.164, i % 4 === 1 ? 0xffce60 : 0xfff3c7);
    prev = pt;
  }
}
function iceSpire(B, p, r, h, tilt, R) {
  const N = 5,
    base = [],
    ring = [];
  for (let j = 0; j < N; j++) {
    let a = (j * PI * 2) / N,
      x = cos(a) * r,
      z = sin(a) * r;
    base.push(shift(p, x, 0, z));
    ring.push(shift(p, x * 0.72 + tilt * 0.72, h * 0.68, z * 0.72));
  }
  const top = shift(p, tilt, h, 0);
  for (let j = 0; j < N; j++) {
    let next = (j + 1) % N;
    const k = 0.45 + 0.6 * R();
    B.face(base[j], base[next], ring[next], ring[j], j % 2 ? 0x41bcdf : 0x78e7ff, k);
    B.face(ring[next], ring[j], top, null, j % 2 ? 0xe4ffff : 0x95efff, k);
  }
}
function cave(B, d, R) {
  // Shared cross-sections keep the irregular vaulted walls closed at chunk joins.
  const arc = (z, i) => {
    let a = (i * PI) / 16;
    let wave = hash(z * 347 + i * 31);
    let x = center(z) + cos(a) * (11.55 + wave * 1.49);
    return [x, height(center(z), -z) - 2.8 + sin(a) * (17.8 + wave * 2.9), -z];
  };
  for (let i = 0; i < 16; i++) {
    let a = arc(d, i),
      b = arc(d, i + 1),
      c = arc(d + 4, i + 1),
      e = arc(d + 4, i);
    const tone = [0x29669c, 0x2c91c5, 0x184a80, 0x2072ad, 0x367cbd][Math.floor(R() * 5)];
    B.face(a, b, c, null, tone, 0.55 + 0.43 * R());
    B.face(a, c, e, null, tone, 0.82 + 0.42 * R());
    if (R() < 0.27) B.beam(a, c, 0.027 + 0.033 * R(), 0x8deaff);
    if (d === 2000 || d === 2796) {
      const z = d === 2000 ? d : d + 4;
      const high = (u) => [center(z) + u * 1.44, height(center(z), -z) + 25 * cos(u * 0.058) + 7, -z];
      const v = arc(z, i),
        w = arc(z, i + 1);
      B.face(v, w, high(w[0] - center(z)), high(v[0] - center(z)), blue, 0.58 + R() * 0.59);
    }
  }
  for (let s of [-1, 1]) {
    const u = s * (10.87 + R() * 0.56);
    iceSpire(B, at(d + 1, u, -1.5), 0.8 + R() * 0.89, 4.1 + R() * 5.45, -s * R() * 1.75, R);
    for (let j = 0; j < 2; j++)
      iceSpire(B, at(d + 1 + j, 9.85 * s, -0.4), 0.39 + R() * 0.6, 1 + R() * 3, s * (R() - 0.6), R);
    for (let j = 0; j < 4; j++) {
      let k = s * (5.9 + R() * 5);
      iceSpire(
        B,
        at(d + R() * 4, k, 15.9 - abs(k) * 0.51),
        0.32 + R() * 0.87,
        -3.36 - R() * 3.95,
        -s * 0.34,
        R
      );
    }
  }
}
function crossing(B, d) {
  for (let s of [-1, 1]) {
    const u = 9 * s;
    B.beam(at(d, u, -2.35), at(d, u, 1.46), 0.32, wood);
    B.box(at(d, u, 1.51), 0.43, 0.18, 0.45, snow);
    for (const y of [0.35, 1.19]) {
      const m = at(d + 2, u, y - 0.19);
      B.beam(at(d, u, y), m, 0.072, rope);
      B.beam(m, at(d + 4, u, y), 0.072, rope);
    }
    B.beam(at(d, u, 0.08), at(d + 4, u, 0.08), 0.26, wood);
    B.beam(at(d, u, -2.23), at(d + 4, u, 0), 0.24, bark);
    if ((d - 2800) % 24 === 0) {
      B.beam(at(d, u, 0), at(d, u, 4.35), 0.36, bark);
      B.box(at(d, u, 3.06), 0.57, 0.76, 0.57, 0xffbb55);
      B.box(at(d, u, 3.49), 0.72, 0.15, 0.72, snow);
    }
  }
}
function ridge(B, d) {
  for (const s of [-1, 1]) {
    const u = 9.22 * s;
    B.beam(at(d, u, -0.4), at(d, u, 2.25), 0.125, 0x182549);
    B.beam(at(d, u, 1.19), at(d, u, 2.29), 0.168, s > 0 ? 0x68ffe0 : 0xe086ff);
  }
}
function patch(start, a) {
  const B = batch(),
    R = rng(start * 189859 + 512);
  for (let d = start; d < start + 20; d += 4) {
    const z = zoneAt(d);
    if (z === 2) {
      if (d % 20 === 0) village(B, d, 1, R);
      if (d % 20 === 12) village(B, d, -1, R);
      if (d % 40 === 4) lamps(B, d);
    }
    if (z === 3 && !(a?.kind === 'lake' && Math.abs(a.d - d) < 39)) cave(B, d, R);
    if (isBridge(d)) crossing(B, d);
    if (z === 5 && d % 12 === 0) ridge(B, d);
  }
  const mesh = B.mesh();
  if (zoneAt(start) === 3) mesh.material = frost;
  return mesh;
}
function divider(f) {
  const B = batch();
  for (let i = 0; i < 78; i++) {
    const edge = (j) => clamp(Math.min(j / 14, (78 - j) / 12)),
      u = (j) => 1.76 * edge(j);
    const H = (j) => edge(j) * (1.14 + 0.32 * sin(j * 0.51) + 0.21 * cos(j * 0.81));
    for (let s of [-1, 1]) {
      const a = at(f.d + i, s * u(i), 0.009),
        b = at(f.d + i + 1, s * u(i + 1), 0.009);
      const top = at(f.d + i, 0, H(i)),
        next = at(f.d + i + 1, 0, H(i + 1));
      B.face(a, b, next, top, snow, s === 1 ? 0.94 : 0.64);
      const c = s === f.expert ? 0xff581f : 0x00c698;
      const line = (j, v) => at(f.d + j, s * (u(j) + v), 0.041);
      B.face(line(i, 0), line(i, 0.165), line(i + 1, 0.165), line(i + 1, 0), c);
      if (i % 5 === 1) {
        B.beam(a, shift(a, 0, 1.38, 0), 0.093, 0x182c41);
        B.beam(shift(a, 0, 0.46, 0), shift(a, 0, 1.38, 0), 0.112, c);
      }
      if (i % 8 === 0) {
        const p = at(f.d + i, 8.75 * s, 0.04);
        B.box(p, 0.17, 0.95, 0.17, c);
      }
    }
  }
  return B.mesh();
}
export { batch, at, shift };
export function scenery(scene) {
  const tiles = new Map();
  let fork = null,
    split = null;
  function remove(m) {
    scene.remove(m);
    m.geometry.dispose();
  }
  return (p) => {
    const base = Math.floor(p.d / 20);
    for (const [k, m] of tiles)
      if (k < base - 1 || k > base + TILES) {
        remove(m);
        tiles.delete(k);
      }
    for (let k = Math.max(60, base - 1); k <= base + TILES; k++)
      if (!tiles.has(k)) {
        const lake = p.sections?.find((a) => a.kind === 'lake' && abs(a.d - k * 20 - 10) < 50);
        const m = patch(k * 20, lake);
        scene.add(m);
        tiles.set(k, m);
      }
    const next = p.forks?.[0];
    if (next !== fork) {
      if (split) remove(split);
      fork = next;
      split = next ? divider(next) : null;
      if (split) scene.add(split);
    }
  };
}
