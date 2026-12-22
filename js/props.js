import { horizon, ease } from './horizon.js';
// Snow Rush — course equipment. One instanced batch per reusable asset.
import * as T from 'three';
import { center } from './mountain.js';
import { createSnow } from './snow.js';
import { snowShadow } from './lighting.js';

const tau = 2 * Math.PI,
  { sin, cos } = Math;
const navy = 0x162d48,
  carbon = 0x102239,
  ice = 0xeaf8ff,
  red = 0xff2b14;
const color = new T.Color();

class Parts {
  positions = [];
  colors = [];
  normals = [];
  add(geo, tint, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
    if (geo.index) geo = geo.toNonIndexed();
    if (rx) geo.rotateX(rx);
    if (ry) geo.rotateY(ry);
    if (rz) geo.rotateZ(rz);
    geo.translate(x, y, z);
    const { position, normal } = geo.attributes;
    this.positions.push(...position.array);
    this.normals.push(...normal.array);
    color.set(tint);
    for (let v = 0; v < position.count; v++) this.colors.push(color.r, color.g, color.b);
    return this;
  }
  box(w, h, d, c, x, y, z, a = 0) {
    return this.add(new T.BoxGeometry(w, h, d), c, x, y, z, 0, 0, a);
  }
  rod(r, h, c, x, y, z, n = 10) {
    return this.add(new T.CylinderGeometry(r, r, h, n), c, x, y, z);
  }
  panel(p, d, c, z, bevel = 0.004) {
    const shape = new T.Shape();
    for (let i = 0; i < p.length; i += 2) shape[i ? 'lineTo' : 'moveTo'](p[i], p[i + 1]);
    shape.closePath();
    return this.add(
      new T.ExtrudeGeometry(shape, {
        depth: d,
        bevelEnabled: !!bevel,
        bevelSize: bevel,
        bevelThickness: bevel,
        bevelSegments: 1,
      }),
      c,
      0,
      0,
      z
    );
  }
  build() {
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute(this.positions, 3));
    g.setAttribute('normal', new T.Float32BufferAttribute(this.normals, 3));
    g.setAttribute('color', new T.Float32BufferAttribute(this.colors, 3));
    return g;
  }
}

function pickup(kind, segments) {
  const m = new Parts(),
    gold = kind === 'coin',
    blue = kind === 'shield';
  const outer = gold ? 0xffc800 : blue ? 0x00ccff : 0xff4c17,
    dark = gold ? 0xad5507 : blue ? 0x08377b : 0x9a1235,
    bright = gold ? 0xffff9d : blue ? 0x9cffff : 0xffc78e,
    center = gold ? 0xee8c00 : blue ? 0x009be4 : 0xff7941;
  // Bevelled face and side, with a bright, recessed inside edge.
  const rings = [
    [0.31, -0.063, dark],
    [0.345, -0.052, outer],
    [0.36, -0.032, outer],
    [0.36, 0.032, dark],
    [0.345, 0.051, outer],
    [0.321, 0.066, bright],
    [0.281, 0.066, outer],
    [0.27, 0.057, bright],
    [0.258, 0.031, dark],
  ];
  for (let n = 1; n < rings.length; n++) {
    const [r1, z1] = rings[n - 1],
      [r2, z2, c] = rings[n];
    // A zero-height cylinder has undefined side normals at the rim.
    const ring =
      z1 === z2
        ? new T.RingGeometry(r2, r1, segments)
        : new T.CylinderGeometry(r2, r1, z2 - z1, segments, 1, true).rotateX(Math.PI / 2);
    m.add(ring, c, 0, 0, (z1 + z2) / 2);
  }
  m.add(new T.CylinderGeometry(0.259, 0.32, 0.094, segments), center, 0, 0, -0.016, Math.PI / 2);
  if (gold) {
    const s = [];
    for (let j = 0; j < 10; j++) {
      const a = (j * tau) / 10,
        r = j % 2 ? 0.115 : 0.222;
      s.push(sin(a) * r, cos(a) * r - 0.013);
    }
    m.panel(
      s.map((x, i) => (i % 2 ? x - 0.013 : x)),
      0.014,
      0xc56600,
      0.033,
      0
    )
      .panel(s, 0.037, 0xffd21c, 0.05, 0)
      .panel(
        s.map((x) => x * 0.97),
        0.001,
        0xffed75,
        0.094,
        0
      );
  } else if (blue) {
    const outline = [
      0, 0.205, 0.187, 0.14, 0.171, -0.043, 0.109, -0.155, 0, -0.223, -0.109, -0.155, -0.171, -0.043,
      -0.187, 0.14,
    ];
    m.panel(outline, 0.028, 0x08377b, 0.036, 0.014)
      .panel(outline, 0.014, 0xf2ffff, 0.073, 0.005)
      .panel(
        outline.map((x) => x * 0.79),
        0.008,
        0x00ceff,
        0.096
      )
      .panel(
        [-0.115, -0.003, -0.073, 0.033, -0.022, -0.018, 0.082, 0.09, 0.119, 0.055, -0.022, -0.094],
        0.012,
        0xffffff,
        0.113
      );
  } else {
    m.add(new T.TorusGeometry(0.146, 0.06, 8, 18, Math.PI), 0xe11220, 0, -0.018, 0.084, 0, 0, Math.PI);
    for (const x of [-0.146, 0.146]) {
      m.rod(0.06, 0.107, 0xeb151f, x, 0.032, 0.084);
      m.rod(0.061, 0.061, 0xfffcef, x, 0.113, 0.084);
      m.rod(0.062, 0.025, navy, x, 0.156, 0.084);
    }
  }
  return m.build();
}

function painted(width, height, paint) {
  const el = document.createElement('canvas');
  el.width = width;
  el.height = height;
  const c = el.getContext('2d');
  paint(c);
  const tex = new T.CanvasTexture(el);
  tex.colorSpace = T.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function pole() {
  const m = new Parts();
  m.rod(0.037, 3.84, navy, 0, 1.68, 0)
    .rod(0.05, 0.77, red, 0, 0.225, 0)
    .rod(0.053, 0.198, carbon, 0, 0.109, 0)
    .rod(0.042, 0.146, 0xdeeaf9, 0, 0.683, 0)
    .rod(0.049, 0.13, carbon, 0, 3.55, 0);
  for (const y of [0.87, 1.05, 2.32, 3.43]) m.rod(0.048, 0.038, 0x7592ae, 0, y, 0);
  return m.build();
}

function flagCloth() {
  const texture = painted(256, 768, (c) => {
    const gradient = c.createLinearGradient(0, 0, 256, 760);
    gradient.addColorStop(0, '#ff4527');
    gradient.addColorStop(0.54, '#f92418');
    gradient.addColorStop(1, '#cd1022');
    c.fillStyle = gradient;
    c.fillRect(0, 0, 256, 768);
    const poly = (fill, ...p) => {
      c.fillStyle = fill;
      c.beginPath();
      for (let i = 0; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]);
      c.closePath();
      c.fill();
    };
    for (const n of [0, 1]) {
      const x = 33 + n * 100;
      poly('#fffef7', x, 242, x + 84, 343, x, 444, x, 366, x + 22, 343, x, 320);
    }
    c.fillStyle = '#fff1d4';
    c.fillRect(0, 688, 256, 7);
    c.fillStyle = '#ffad22';
    c.fillRect(0, 708, 256, 31);
    c.fillStyle = '#91112a';
    c.fillRect(0, 758, 256, 10);
    c.fillStyle = '#fc9171';
    c.fillRect(0, 9, 256, 5);
    c.fillStyle = '#ab1821';
    c.fillRect(2, 0, 9, 768);
    poly(
      '#fffaf5',
      52,
      124,
      95,
      75,
      112,
      94,
      149,
      49,
      210,
      124,
      177,
      124,
      150,
      94,
      125,
      124,
      104,
      124,
      94,
      112,
      84,
      124
    );
  });
  const mat = new T.MeshLambertMaterial({
    map: texture,
    side: T.DoubleSide,
    emissive: 0x9d8585,
    emissiveMap: texture,
  });
  const nx = 17,
    ny = 15,
    geo = new T.PlaneGeometry(1, 1, nx, ny);
  const pos = geo.attributes.position;
  pos.setUsage(T.DynamicDrawUsage);
  const wave = (t) => {
    for (let j = 0, v = 0; j <= ny; j++)
      for (let i = 0; i <= nx; i++, v++) {
        const u = i / nx,
          y = j / ny;
        const top = 3.59 - 0.39 * u ** 4,
          low = 0.82 + 0.16 * u;
        const w = sin(7 * u - 3.8 * t + 2 * y);
        pos.setXYZ(
          v,
          0.016 + 0.84 * u + 0.013 * u * w,
          top + (low - top) * y + 0.023 * u * w,
          u *
            (0.101 * sin(7 * u + 3 * y - 3 * t) +
              0.086 * sin(4 * t + 2 * y) +
              0.043 * sin(15 * u + 4 * y - 5 * t)) -
            0.035 * u
        );
      }
    pos.needsUpdate = true;
    geo.computeVertexNormals();
  };
  wave(0);
  return { geo, mat, wave };
}

// Template coordinates measure offsets from the piste centre and the snow
// level. Bend both structures along the actual run once when they enter view.
function snowForm(entry) {
  const vertices = [],
    indices = [],
    tints = [];
  const run = entry ? 2 : 6.4,
    rise = entry ? 0.82 : 2.05,
    lip = entry ? 2 : 0;
  // Round the windward shoulder. The churned-up outside edge blends back
  // into the powder rather than ending in a vertical wall.
  const half = [
    [0, 1, 1],
    [0.6, 1, 1],
    [1.2, 1, 1],
    [1.45, 1, 0.99],
    [1.6, 1, 0.96],
    [1.71, 1.004, 0.93],
    [1.74, 1.01, 0.83],
    [1.78, 1.012, 0.84],
    [1.82, 1.02, 0.97],
    [1.93, 1.036, 1.07],
    [2.03, 1.028, 1.02],
    [2.13, 0.985, 0.92],
    [2.22, 0.904, 0.82],
    [2.33, 0.73, 0.83],
    [2.54, 0.39, 0.84],
    [2.72, 0.15, 0.88],
    [2.9, 0.048, 0.95],
    [3.18, -0.052, 1],
  ];
  const span = half
    .slice(1)
    .reverse()
    .map(([x, h, c]) => [-x, h, c])
    .concat(half);
  // A shallow ice-blue shadow catches the edge of the compacted lip.
  const rows = [];
  for (let i = 0; i < 24; i++) {
    const s = i / 24;
    rows.push([s, s * (entry ? 1 : s), 1]);
  }
  rows.push(
    [0.974, entry ? 0.974 : 0.949, 0.94],
    [0.986, entry ? 0.986 : 0.972, 0.73],
    [0.995, entry ? 0.995 : 0.99, 0.84],
    [1, 1, 1.07],
    [1.007, 0.994, 0.95],
    [1.02, 0.954, 0.76],
    [1.06, 0.69, 0.7],
    [1.12, 0.14, 0.78],
    [1.18, -0.08, 0.92]
  );
  for (const [s, h, edge] of rows) {
    for (const [x, amount, shade] of span) {
      const side = Math.max(0, Math.abs(x) - 1.76);
      const u = x * (entry ? 0.46 : 1) + side * (0.034 * sin(s * 12 + x * 4) + 0.04 * cos(s * 6 - 3 * x));
      const irregular = 0.035 * side * (sin(17 * s + x) + 0.63 * cos(22 * s - 2 * x));
      const y = h * rise * amount + irregular - Math.max(0, 1 - s * 10) * 0.025 - side * 0.024;
      const light = 1 + (shade * edge - 1) * Math.min(1, s * 3);
      const n = vertices.length / 3,
        k = span.length;
      vertices.push(u, y, run * (1 - s) - lip);
      tints.push(light, 0.39 + 0.61 * light, 0.82 + 0.18 * light);
      if (n >= k && n % k) indices.push(n - k - 1, n - k, n, n - k - 1, n, n - 1);
    }
  }
  const geo = new T.BufferGeometry();
  geo.setAttribute('position', new T.Float32BufferAttribute(vertices, 3));
  geo.setAttribute('finish', new T.Float32BufferAttribute(tints, 3));
  geo.setAttribute('offset', new T.Float32BufferAttribute(new Float32Array(vertices.length / 3), 1));
  geo.setIndex(indices);
  return geo;
}

function lipMarkers() {
  const m = new Parts();
  for (const x of [-1.94, 1.94]) {
    m.rod(0.038, 1.1, carbon, x, 2.45, 0.13)
      .rod(0.047, 0.69, red, x, 2.84, 0.13)
      .rod(0.049, 0.145, 0xf1faff, x, 2.93, 0.13)
      .rod(0.05, 0.065, 0x172838, x, 3.18, 0.13);
  }
  return m.build();
}

function slideRail() {
  const m = new Parts();
  // The flat, worn crown has a rounded chamfer on both sides. Thin steel
  // highlights and replaceable end caps make the entry readable at speed.
  const section = [
    [-0.18, 0.64, 0x112945],
    [-0.185, 0.726, 0xf44320],
    [-0.185, 0.772, 0x0d2139],
    [-0.17, 0.805, 0x55738f],
    [-0.151, 0.82, 0xe8f5fc],
    [-0.122, 0.82, 0x526e86],
    [-0.097, 0.82, 0x1b354a],
    [0.078, 0.82, 0x233f56],
    [0.111, 0.82, 0x69859b],
    [0.151, 0.82, 0xe9f6fd],
    [0.17, 0.805, 0x5a748a],
    [0.185, 0.772, 0x14253a],
    [0.185, 0.726, 0xff4925],
    [0.18, 0.64, 0x112945],
  ];
  const cuts = [1.83, 1.91, 2, 2.19, 2.26, 2.37, 2.47];
  for (let d = 2.7; d < 20.55; d += 0.36) cuts.push(d);
  cuts.push(20.61, 20.73, 20.8, 21, 21.06);
  const p = [];
  function pt(i, d) {
    const [x, y] = section[i];
    const bevel = Math.max(0, 2 - d, d - 21);
    p.push(x, y - bevel, -d);
  }
  for (let k = 1; k < cuts.length; k++) {
    const d0 = cuts[k - 1],
      d1 = cuts[k];
    const end = d0 < 2.19 || d0 >= 20.8;
    const band = d0 === 2.26 || d0 === 20.61;
    for (let j = 0; j < section.length; j++) {
      const i = (j + 1) % section.length,
        c = end ? red : band ? ice : section[j][2];
      pt(j, d0);
      pt(i, d0);
      pt(i, d1);
      pt(j, d0);
      pt(i, d1);
      pt(j, d1);
      color.setHex(c);
      for (let k = 0; k < 6; k++) m.colors.push(color.r, color.g, color.b);
    }
  }
  m.positions.push(...p);
  m.box(0.34, 0.14, 0.02, navy, 0, 0.681, -21.06);
  // Supports, snow shoes, neon collars, and saddles under the top rail.
  for (let d = 2.46; d < 21; d += 3.01) {
    m.box(0.21, 0.84, 0.145, navy, 0, 0.263, -d)
      .box(0.22, 0.28, 0.154, 0xe73618, 0, 0.313, -d)
      .box(0.24, 0.042, 0.159, ice, 0, 0.44, -d)
      .box(0.38, 0.135, 0.343, carbon, 0, 0.031, -d)
      .box(0.335, 0.103, 0.33, 0x314961, 0, 0.6, -d);
  }
  const g = m.build();
  g.deleteAttribute('normal');
  g.computeVertexNormals();
  return g;
}

function parkBuilder(scene, height, sky) {
  const snow = snowShadow(createSnow(sky));
  // Use the same powder texture, comb marks, mountain shadows, and lighting
  // as the terrain. Vertex tints add blue occlusion in the compacted edges.
  snow.vertexShader =
    'attribute vec3 finish; varying vec3 vFinish;\n' +
    snow.vertexShader.replace('void main(){', 'void main(){vFinish=finish;');
  snow.fragmentShader =
    'varying vec3 vFinish;\n' +
    snow.fragmentShader.replace(
      '#include <tonemapping_fragment>',
      'gl_FragColor.rgb*=vFinish;\n#include <tonemapping_fragment>'
    );
  const metal = new T.MeshPhongMaterial({
    vertexColors: true,
    shininess: 32,
    specular: 0x6f7f91,
    side: T.DoubleSide,
  });
  horizon(metal);
  const forms = {
    rail: [snowForm(true), slideRail()],
    ramp: [snowForm(false), lipMarkers()],
  };
  const active = new Map();
  function position(item) {
    const { d, u, type } = item;
    const meshes = forms[type].map((proto, i) => {
      const g = proto.clone(),
        pos = g.attributes.position;
      // Geometry is world-space, so groomer marks and the distant curvature
      // line up exactly with the snow beneath the entry and the steelwork.
      const cache = new Map();
      for (let n = 0; n < pos.count; n++) {
        const offset = u + pos.getX(n),
          z = pos.getZ(n) - d;
        const x = center(-z) + offset;
        const key = offset * 1e3 + z;
        if (!cache.has(key)) cache.set(key, height(x, z));
        pos.setXYZ(n, x, cache.get(key) + pos.getY(n), z);
        if (!i) g.attributes.offset.setX(n, offset);
      }
      g.computeVertexNormals();
      const mesh = new T.Mesh(g, i ? metal : snow);
      mesh.name = type + (i ? ' hardware' : ' groomed snow');
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      scene.add(mesh);
      return mesh;
    });
    active.set(item, meshes);
  }
  return (list) => {
    for (const [item, meshes] of active) {
      if (list.includes(item)) continue;
      for (const m of meshes) {
        scene.remove(m);
        m.geometry.dispose();
      }
      active.delete(item);
    }
    for (const item of list) {
      if ((item.type === 'ramp' || item.type === 'rail') && !active.has(item)) position(item);
    }
  };
}

function shine(glint) {
  const tex = painted(128, 128, (c) => {
    const grad = c.createRadialGradient(64, 64, 1, 64, 64, 64);
    grad.addColorStop(0, '#fff');
    grad.addColorStop(0.38, glint ? '#ffffff62' : '#ffffffbf');
    grad.addColorStop(0.62, '#ffffff28');
    grad.addColorStop(1, '#ffffff00');
    c.fillStyle = grad;
    c.fillRect(0, 0, 128, 128);
    if (glint) {
      c.fillStyle = '#ffffff';
      c.beginPath();
      c.moveTo(64, 1);
      c.quadraticCurveTo(68, 60, 120, 64);
      c.quadraticCurveTo(68, 68, 64, 127);
      c.quadraticCurveTo(60, 68, 8, 64);
      c.quadraticCurveTo(60, 60, 64, 1);
      c.fill();
    }
  });
  return new T.MeshBasicMaterial({
    map: tex,
    depthWrite: false,
    transparent: true,
    opacity: glint ? 1 : 0.36,
  });
}

export async function createProps(scene, height, sky, low = false) {
  const batches = [],
    park = parkBuilder(scene, height, sky);
  function batch(name, g, mat, capacity) {
    const mesh = new T.InstancedMesh(g, mat, capacity);
    mesh.name = 'course ' + name;
    mesh.count = 0;
    mesh.frustumCulled = false;
    mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
    scene.add(mesh);
    batches.push(mesh);
    return mesh;
  }
  const solid = new T.MeshLambertMaterial({ vertexColors: true });
  const metal = new T.MeshPhongMaterial({
    vertexColors: true,
    shininess: 34,
    specular: 0xffdfac,
    emissive: 0x6a3800,
    side: T.DoubleSide,
  });
  const emblem = new T.MeshPhongMaterial({ vertexColors: true, shininess: 19, specular: 0x5a5661 });
  const fabric = flagCloth();
  const flags = batch('flag', fabric.geo, fabric.mat, 32);
  const posts = batch('poles', pole(), solid, 32);
  const pickups = {};
  for (const type of ['coin', 'magnet', 'shield'])
    pickups[type] = batch(
      type,
      pickup(type, low ? 16 : 32),
      type === 'coin' ? metal : emblem,
      type === 'coin' ? 192 : 16
    );
  const plane = new T.PlaneGeometry(1, 1);
  const glow = batch('halo', plane, shine(false), 224);
  const glint = batch('sparkles', plane, shine(true), 224);
  glint.renderOrder = 3;
  for (const mat of new Set(batches.map((o) => o.material))) horizon(mat);
  const matrix = new T.Matrix4(),
    euler = new T.Euler(),
    scale = new T.Vector3();
  function place(mesh, x, y, z, pitch = 0, yaw = 0, roll = 0, size = 1, tint = null) {
    if (mesh.count >= mesh.instanceMatrix.count) return;
    matrix.makeRotationFromEuler(euler.set(pitch, yaw, roll, 'XYZ'));
    if (size !== 1) matrix.scale(scale.setScalar(size));
    matrix.setPosition(x, y, z);
    if (tint !== null) mesh.setColorAt(mesh.count, color.set(tint));
    mesh.setMatrixAt(mesh.count++, matrix);
  }
  function update(list, t = 0, camera = null) {
    park(list);
    for (const b of batches) b.count = 0;
    for (const item of list) {
      const { x, z, type } = item;
      const y = height(x, z);
      if (type === 'flag') {
        const other = list.find((v) => v.type === 'flag' && v.z === z && v.x !== x);
        const left = other ? x < other.x : x < 0;
        place(posts, x, y, z);
        place(flags, x, y, z, 0, left ? -0.08 : Math.PI + 0.08);
      } else if (pickups[type]) {
        const coin = type === 'coin',
          phase = x * 0.44 - z * 0.29,
          idle = t * 2.9 + phase,
          cy = y + (item.h ?? 0.96) + 0.043 * sin(idle);
        const yaw = coin ? 0.44 * sin(t * 3 + phase) : 0.24 * sin(idle);
        place(pickups[type], x, cy, z, -0.65, yaw, coin ? 0.038 * sin(t * 2.6 + phase) : 0.08 * sin(idle));
        const halo = 1 - ease(32, 78, (camera?.position.z ?? z) - z);
        if (!halo) continue;
        place(
          glow,
          x,
          cy - 0.025,
          z - 0.093,
          -0.52,
          0,
          0,
          (1.41 + 0.1 * sin(idle)) * halo,
          coin ? 0xffbf00 : type === 'magnet' ? 0xff4b1d : 0x00e4ff
        );
        const gleam = Math.max(0, cos(2 * idle));
        if (gleam > 0.03) {
          place(glint, x + 0.187, cy + 0.286, z + 0.089, -0.52, 0, 0.235 * sin(idle), 0.283 * gleam * halo);
        }
      }
    }
    if (flags.count) fabric.wave(t);
    for (const b of batches) {
      b.visible = b.count > 0;
      b.instanceMatrix.needsUpdate = true;
      if (b.instanceColor) b.instanceColor.needsUpdate = true;
    }
  }
  return { update };
}
