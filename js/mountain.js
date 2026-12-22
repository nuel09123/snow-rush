import { DRAW, PLAN, TILES } from './horizon.js';
import { zoneAt, isBridge } from './route.js';
import { snowShadow } from './lighting.js';
import * as T from 'three';
import { createSnow } from './snow.js';
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)),
  mix = (a, b, t) => a + (b - a) * t;
const { sin, cos, tanh, abs } = Math;
export const damp = (a, b, k, dt) => mix(a, b, 1 - Math.exp(-k * dt));
export const hash = (n) => {
  let x = sin(n * 10.392 + 67.58) * 49821.883;
  return x - Math.floor(x);
};
export const rng = (s) => () => (s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296;
// Horizontal course distance d is measured toward world -Z. The vertical profile
// is the integral of a varying grade, so gravity and sightlines share one surface.
export function center(d) {
  return 7 * (1 - cos(d * 0.026)) + 3 * sin(d * 0.041) - 4.1 * sin(d * 0.03) + 5 * (1 - cos(d * 0.013));
}
export function direction(d) {
  return 0.182 * sin(0.026 * d) + 0.123 * cos(0.041 * d) - 0.123 * cos(0.03 * d) + 0.065 * sin(0.013 * d);
}
export function elevation(d) {
  // A rounded summit rolls into a steep headwall. Long waves and
  // short rollers change the fall line while maintaining downhill speed.
  return (
    -0.722 * d +
    3.08 * tanh(d / 6.6) -
    10.1 * tanh(d / 52) +
    2.55 * sin(0.048 * d) +
    0.65 * (cos(0.12 * d) - 1) -
    1.6 * sin(0.025 * d) +
    0.116 * sin(0.213 * d)
  );
}
// Snow-covered spurs come close to the piste on alternating sides.
// The edge mask leaves the entire skiable width and its physics untouched.
function spur(d, side) {
  return clamp(0.04 + side * 0.89 * sin(0.024 * d - 0.34) + 0.29 * cos(0.063 * d + side * 0.58));
}
export function height(x, z) {
  const d = -z,
    u = x - center(d),
    edge = Math.max(0, abs(u) - 8.1);
  const bank = clamp(u, -13, 13);
  let hill = 0;
  if (edge > 0.45) {
    const ridge = spur(d, Math.sign(u)),
      s = Math.min(24, edge - 0.45);
    hill =
      ((s * s) / (6 + s)) *
      (ridge * (0.7 + 0.22 * sin(0.127 * d + 0.14 * u)) - 0.12 + 0.075 * sin(d * 0.32 - u * 0.22));
  }
  return (
    elevation(d) +
    hill +
    0.0013 * bank * bank +
    bank * (0.031 * sin(0.044 * d) + 0.015 * sin(0.109 * d)) +
    0.045 * sin(0.45 * x + 0.26 * d) * sin(0.35 * x) +
    Math.min(18, (edge * edge) / (edge + 7)) *
      (0.099 + 0.18 * sin(d * 0.079 + u * 0.127) + 0.085 * cos(d * 0.12 - u * 0.184)) -
    Math.max(0, edge - 9) * (0.46 + 0.19 * cos(0.055 * d + u * 0.037))
  );
}
export const grade = (x, z) => (height(x, z + 0.25) - height(x, z - 0.25)) * 2;
export const cross = (x, z) => (height(x + 0.25, z) - height(x - 0.25, z)) * 2;
export function groundVector(x, z, vec) {
  return vec.set(-cross(x, z), 1, -grade(x, z)).normalize();
}
export function terrain(scene, low = false, sky) {
  const snow = snowShadow(createSnow(sky)),
    chunks = new Map(),
    widths = [11, 12, 14, 16, 19, 23, 28, 35, 46, 62, 90];
  const sides = widths
    .slice()
    .reverse()
    .map((x) => -x);
  let prev = -Infinity;
  function chunk(idx) {
    let strips = sides;
    let offsets = [...strips],
      step = 1;
    for (let x = -10; x <= 10; x += low ? 1 : 0.5) offsets.push(x);
    offsets.push(
      ...strips
        .slice()
        .reverse()
        .map((q) => -q)
    );
    let a = offsets.length,
      b = 20 / step + 1,
      geo = new T.BufferGeometry(),
      position = [],
      offset = [],
      ind = [],
      norm = [],
      normal = new T.Vector3();
    for (let row = 0; row < b; row++) {
      let d = idx * 20 + row * step,
        mid = center(d);
      for (let j = 0; j < a; j++) {
        let u = offsets[j],
          x = mid + u,
          y = height(x, -d);
        if (isBridge(d) && abs(u) > 9) {
          y -=
            Math.min(70, (abs(u) - 9) * 21) *
            clamp(Math.min((d - 2800) % 240, 144 - ((d - 2800) % 240)) / 3);
        }
        position.push(x, y, -d);
        offset.push(u);
        groundVector(x, -d, normal);
        norm.push(normal.x, normal.y, normal.z);
        if (j && row) {
          let k = row * a + j;
          ind.push(k - a - 1, k - a, k, k - a - 1, k, k - 1);
        }
      }
    }
    geo.setAttribute('position', new T.Float32BufferAttribute(position, 3));
    geo.setAttribute('offset', new T.Float32BufferAttribute(offset, 1));
    geo.setAttribute('normal', new T.Float32BufferAttribute(norm, 3));
    geo.setIndex(ind);
    let mesh = new T.Mesh(geo, snow);
    mesh.receiveShadow = true;
    scene.add(mesh);
    chunks.set(idx, mesh);
  }
  let forest = [],
    flags = [];
  function refresh(i) {
    prev = i;
    forest = [];
    flags = [];
    let lo = i < 0 ? -5 : i - 3,
      hi = i + TILES + 1;
    for (let [id, m] of chunks) {
      if (id < lo || id > hi) {
        scene.remove(m);
        m.geometry.dispose();
        chunks.delete(id);
      }
    }
    for (let j = lo; j <= hi; j++) if (!chunks.has(j)) chunk(j);
    // Distinct bands of forest flank a broad run. Openings look down to the valley.
    for (let r = 0; r < 4; r++)
      for (let sign of [-1, 1]) {
        let step = [5.8, 4.65, 5.5, 7.8][r];
        for (let j = Math.floor((i * 20 - 66) / step); j <= Math.ceil((i * 20 + PLAN) / step); j++) {
          let id = sign * 2071 + r * 7123 + j * 113,
            rand = rng(id * 349);
          let d = j * step + (rand() - 0.5) * step * 0.7,
            u = sign * ([10.7, 15.7, 22, 31][r] + rand() * [2.7, 6, 9, 21][r]);
          const zone = zoneAt(d);
          if (zone === 3 || isBridge(d) || (zone === 2 && r < 2) || (zone === 5 && r > 0)) continue;
          if (d < 15 || (!r && d < 20) || ((rand() < 0.11 || sin(d * 0.103 + sign * 2) > 0.79) && r > 1))
            continue;
          let x = center(d) + u,
            h = 4.7 + rand() * 5.8 + r * 0.55;
          if (zone === 1) {
            h *= 1.48;
            if (r < 2) {
              const z = d + step * 0.5,
                x2 = center(z) + sign * (10.5 + r * 3 + rand() * 2.3);
              forest.push({
                type: 'tree',
                x: x2,
                y: height(x2, -z) - 0.32,
                z: -z,
                h: h * 0.85,
                id: id + 573,
              });
            }
          } else if (zone === 5) h *= 0.71;
          forest.push({ type: 'tree', x, y: height(x, -d) - 0.17, z: -d, h, id });
          if (r < 2 && rand() < 0.58) {
            x += sign * (rand() * 1.75 - 1.65);
            d += 2.85;
            forest.push({
              type: 'rock',
              x,
              y: height(x, -d) - 0.14,
              z: -d,
              h: 0.75 + rand() ** 2 * 2.5,
              id: id + 2711,
            });
          }
        }
      }
    for (let sign of [-1, 1]) {
      for (let j = i * 4 - 2; j < i * 4 + PLAN / 5; j++) {
        const d = j * 5;
        if (!isBridge(d)) continue;
        const x = center(d) + sign * (29 + hash(j) * 13),
          h = 9 + hash(j + 86) * 4;
        forest.push({
          type: 'rock',
          x,
          y: height(x, -d) - h * (0.93 + hash(j * 75) * 0.75),
          z: -d,
          h,
          id: j * 467 + sign,
          cliff: true,
        });
      }
      if (i < 0) {
        // The skier starts on a narrow shelf under a crown of wind-packed snow.
        for (let j = 0; j < 27; j++) {
          const rand = rng(27846 + j * 259 + sign * 33271);
          const d = -j * 2.84 - rand() * 1.68;
          const u = sign * (7.8 + rand() * 5.1 + 2.4 * Math.sin(j * 0.7));
          for (const type of ['tree', 'rock', 'tree']) {
            const r = type === 'rock',
              h = r ? 0.7 + rand() ** 2 * 3 : 4.7 + rand() * 5;
            const x = center(d) + u + (r ? -0.8 : rand() * 7) * sign;
            forest.push({ type, x, z: -d, y: height(x, -d) - 0.14, h, id: j * 113 + sign * 7123 + h });
          }
        }
      }
      // Clusters of exposed rock establish scale and break the forest line.
      for (let j = Math.floor((i * 20 - 11) / 6); j <= Math.ceil((i * 20 + PLAN) / 6); j++) {
        const rand = rng(11756 * j + 3847 * sign),
          d = j * 6 + rand() * 3;
        const steep = spur(d, sign);
        if (isBridge(d) || zoneAt(d) === 3 || zoneAt(d) === 2) continue;
        if (d < 31 || steep < 0.18 || rand() > 0.77) continue;
        const h = (3.3 + rand() * 5.7) * steep;
        // Keep even the broadest face outside the playable carve radius.
        const x = center(d) + sign * (15.8 + rand() * 3.5 + h * 0.72);
        forest.push({
          type: 'rock',
          x,
          y: height(x, -d) - h * 0.39,
          z: -d,
          h,
          id: j * 27043 + sign,
          cliff: true,
        });
      }
      // Summit markers, spruce and rocks frame the drop at the start.
      if (i < 2) {
        for (let [u, d, h, type] of [
          [8.7, 4.6, 5.3, 'tree'],
          [8.5, 1.2, 1.5, 'rock'],
          [7.1, 5.3, 1.21, 'rock'],
          [11.4, 8.8, 6.5, 'tree'],
          [12.9, 14.1, 4.1, 'tree'],
        ]) {
          let x = center(d) + sign * u;
          forest.push({ type, x, y: height(x, -d) - 0.11, z: -d, h, id: Math.round(u * sign * 100) });
        }
      }
      for (let j = 0; j <= Math.ceil(DRAW / 60); j++) {
        let d = 60 * (Math.floor(i / 3) + j);
        if (d === 0 || isBridge(d) || zoneAt(d) >= 3) continue;
        let x = center(d) + sign * 9.2;
        flags.push({ x, z: -d, type: 'flag', h: 0, id: d + sign });
      }
    }
  }
  return {
    update(d, aspect, a) {
      snow.uniforms.eventLine.value.set(
        { cliff: 1, bridge: 2, lake: 3, pass: 4 }[a?.kind] || 0,
        a?.d || 0,
        d
      );
      let i = Math.floor(d / 20);
      if (prev !== i) refresh(i);
      let side = Math.min(4.8, Math.max(1.98, 3.85 * aspect));
      let start = d < 9 ? [-1, 1].map((s) => ({ type: 'flag', x: s * side, z: -1.58, h: 0, id: s })) : [];
      return { forest, flags: [...start, ...flags.filter((o) => -o.z - d > -3.8 && -o.z - d < DRAW)] };
    },
  };
}
