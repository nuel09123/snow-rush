import * as T from 'three';
import { height, center, rng, clamp, mix } from './mountain.js';
import { smooth } from './opening.js';

// Bake a turbulent cloud edge and a noisy relief map once. The bank is
// assembled from separate rolling, lit lobes and windblown powder in depth.
export function spindrift() {
  const N = 256,
    field = new Float32Array(N * N),
    R = rng(949118);
  const data = new Uint8Array(N * N * 4);
  for (let cells = 4, a = 1; cells < 260; cells *= 2, a *= 0.61) {
    const w = cells + 1,
      grid = Float32Array.from({ length: w * w }, () => R() * 2 - 1);
    for (let y = 0; y < N; y++) {
      const v = (y * cells) / N,
        j = v | 0,
        h = smooth(0, 1, v - j);
      for (let x = 0; x < N; x++) {
        const u = (x * cells) / N,
          i = u | 0,
          f = smooth(0, 1, u - i),
          k = i + j * w;
        const n = mix(mix(grid[k], grid[k + 1], f), mix(grid[k + w], grid[k + w + 1], f), h);
        field[y * N + x] += a * n;
      }
    }
  }
  for (let y = 0; y < N; y++)
    for (let x = 0; x < N; x++) {
      const i = y * N + x,
        u = (x * 2) / N - 1,
        v = (y * 2) / N - 1,
        r = Math.sqrt(u * u + v * v);
      const turbulence = field[i] * 0.112 + Math.sin(u * 13 + v * 4) * Math.sin(v * 21 + u * 4) * 0.019;
      const shell = 0.775 - r + turbulence;
      const lit = (field[i + N + 2] - field[i - N - 2]) * 0.23;
      const tone = clamp(
        0.61 +
          1.16 * turbulence +
          0.32 * v +
          0.08 * u +
          lit +
          0.09 * (R() - 0.5) +
          0.22 * Math.max(0, r - 0.31)
      );
      data[i * 4] = 98 + 157 * tone;
      data[i * 4 + 1] = 141 + 114 * tone;
      data[i * 4 + 2] = 181 + 74 * tone;
      data[i * 4 + 3] = 255 * smooth(-0.155, 0.14, shell) * smooth(1, 0.86, r);
    }
  const tex = new T.DataTexture(data, N, N);
  tex.colorSpace = T.SRGBColorSpace;
  tex.minFilter = T.LinearMipmapLinearFilter;
  tex.generateMipmaps = true;
  tex.magFilter = T.LinearFilter;
  tex.needsUpdate = true;
  return tex;
}
export function snowSlide(scene) {
  const group = new T.Group();
  group.name = 'Crown fracture and avalanche';
  scene.add(group);
  const R = rng(884413),
    powder = spindrift(),
    lobes = [];
  for (let row = 0; row < 4; row++) {
    const n = [12, 16, 21, 34][row],
      spread = [19, 16, 14, 11][row];
    for (let i = 0; i < n; i++) {
      const material = new T.SpriteMaterial({ map: powder, depthWrite: false, fog: true });
      const cloud = new T.Sprite(material);
      cloud.renderOrder = 10 + row;
      group.add(cloud);
      lobes.push({
        cloud,
        row,
        u: spread * ((2 * (i + R() * 0.82)) / n - 1),
        phase: R() * 6.28,
        drift: R() * 3,
        rate: 0.6 + R() * 0.65,
        size: [11, 8.5, 5.9, 3.8][row] * (0.77 + 0.47 * R()),
      });
    }
  }
  const count = 174,
    blocks = new T.InstancedMesh(
      new T.IcosahedronGeometry(1, 1),
      new T.MeshLambertMaterial({ color: 0xcee6fc, flatShading: true }),
      count
    );
  blocks.frustumCulled = false;
  group.add(blocks);
  const tmp = new T.Object3D();
  const debris = Array.from({ length: count }, (_, j) => ({
    x: (R() - 0.5) * 21,
    dir: R() * 2 - 1,
    a: R() * 3,
    speed: 1.2 + R(),
    start: R(),
    size: j < 36 ? 0.06 + R() ** 2 * 0.34 : 0.014 + R() ** 2 * 0.068,
  }));
  // A dark, irregular fracture races across the snowpack before it slides.
  const path = [];
  for (let i = 0; i <= 115; i++) {
    const x = -10 + i * 0.228,
      z = 29.2 + Math.cos(0.62 * x) * 0.53 + R() * 0.27;
    for (let dz of [0, 0.07 + R() * 0.27]) path.push(x, height(x, z + dz) + 0.066, z + dz);
  }
  const seam = new T.BufferGeometry(),
    indices = [];
  seam.setAttribute('position', new T.Float32BufferAttribute(path, 3));
  for (let i = 0; i < 230; i += 2) indices.push(i, i + 1, i + 2, i + 1, i + 3, i + 2);
  seam.setIndex(indices);
  const fracture = new T.Mesh(seam, new T.MeshBasicMaterial({ color: 0x48607e, side: T.DoubleSide }));
  group.add(fracture);
  // The same mass moves down the run during a rear shot. Three rows
  // recede uphill from the distance indicated by the avalanche meter.
  function chase(p) {
    const t = p.start + p.ending,
      front = p.d - p.gap * 0.76;
    group.visible = true;
    fracture.visible = false;
    for (const { cloud, u, row, phase: q, rate, drift, size } of lobes) {
      const wave = t * rate * 2.3 + q;
      const d = front - (3 - row) * 2.54 - drift + 0.87 * sinus(wave) - 0.014 * u * u;
      const x = center(d) + u + 0.92 * Math.cos(wave * 0.57);
      const k = size * (1.43 + 0.15 * sinus(wave));
      cloud.position.set(x, height(x, -d) + k * (0.32 + 0.12 * sinus(q + wave)) + 0.52 * (3 - row), -d);
      cloud.scale.set(k * 1.21, k, 1);
      cloud.material.rotation = 0.76 * sinus(q + t * 1.51) + 0.54 * t * sinus(q);
      cloud.material.opacity = row === 3 ? 0.65 : 0.99;
      cloud.material.color.setScalar([1.24, 0.92, 0.72, 0.94][row]);
    }
    let i = 0;
    for (const a of debris) {
      const phase = (a.start + t * a.speed * 0.44) % 1;
      const d = front - 0.52 + phase * Math.min(9, p.gap * 0.61 + 2);
      const x = center(d) + a.x + a.dir * phase * 1.92;
      const k = a.size * 2.65 * Math.min(1, sinus(phase * Math.PI) * 4);
      tmp.position.set(x, height(x, -d) + k * 0.67 + sinus(phase * Math.PI) * (0.76 + a.a * 0.73), -d);
      tmp.rotation.set(a.a + t * 5, 7 * phase, t * 8 + a.x);
      tmp.scale.set(k * 1.62, k * 0.78, k);
      tmp.updateMatrix();
      blocks.setMatrixAt(i++, tmp.matrix);
    }
    blocks.instanceMatrix.needsUpdate = true;
  }
  const sinus = Math.sin;
  return (t, p) => {
    if (p?.rear > 0 || (p?.ending > 0 && !p.missed && p.cinematic)) {
      chase(p);
      return;
    }
    group.visible = t != null && t > 0.37 && t < 4.72;
    if (!group.visible) return;
    const phase = smooth(0.43, 1.08, t),
      force = smooth(0.57, 1.97, t);
    fracture.visible = t < 2.4;
    const spread = Math.floor(115 * phase),
      first = 57 - Math.floor(spread * 0.5);
    seam.setDrawRange(first * 6, spread * 6);
    const age = Math.max(0, t - 0.59),
      front = Math.min(
        -42 + 3.2 * age + 0.86 * age * age,
        19.6 * (clamp((t - 1.7) / 3.95) ** 2 - 1) - 10.65
      );
    for (const { cloud, u, row, phase: q, rate, drift, size } of lobes) {
      const life = smooth(0.51 + Math.abs(u) * 0.033 + row * 0.068, 2.04 + row * 0.064, t);
      const speed = (t - 0.62) * rate;
      const wave = Math.sin(q + speed * 2.4);
      const d = front + row * 1.37 + drift + wave * 0.93 - 0.014 * u * u;
      const x = center(d) + u + 0.66 * Math.cos(q + speed * 1.52);
      const k = size * (0.18 + 0.87 * life) * (0.99 + 0.107 * wave);
      const rise = k * (0.25 + 0.11 * Math.sin(q + speed * 2.24)) + 0.59 * (3 - row) * life;
      cloud.position.set(x, height(x, -d) + rise, -d);
      cloud.scale.set(k * 1.21, k, 1);
      cloud.material.rotation = 0.6 * Math.sin(q + speed * 1.37) + 0.32 * speed * Math.sin(q);
      cloud.material.opacity = life * (row === 3 ? 0.62 : 0.98) * smooth(4.72, 4.1, t);
      cloud.material.color.setScalar(row === 0 ? 1.28 : row === 1 ? 1.03 : row === 2 ? 0.67 : 1.13);
    }
    let index = 0;
    for (const a of debris) {
      const time = (a.start + age * a.speed * 0.55) % 1;
      const d = front + 5 + time * 4.63 - 0.018 * a.x * a.x;
      const x = center(d) + a.x + a.dir * time;
      const y = height(x, -d) + a.size * 0.65 + Math.sin(time * Math.PI) * (a.a + 0.46) * force;
      tmp.position.set(x, y, -d);
      tmp.rotation.set(a.a + t * a.speed, 7 * time, a.x + time * 4);
      const s = a.size * force * smooth(4.4, 3.87, t) * Math.min(1, Math.sin(time * Math.PI) * 3);
      tmp.scale.set(1.86 * s, 0.81 * s, s);
      tmp.updateMatrix();
      blocks.setMatrixAt(index++, tmp.matrix);
    }
    blocks.instanceMatrix.needsUpdate = true;
  };
}
