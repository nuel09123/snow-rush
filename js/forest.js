import { horizon, curve, treeWeights } from './horizon.js';
import * as THREE from 'three';
const pines = './assets/textures/pines.webp';
const boughAtlas = './assets/textures/forest.webp';

const tau = Math.PI * 2;
function randomSeed(n) {
  return () => (n = (Math.imul(n, 1664525) + 1013904223) >>> 0) / 4294967296;
}

// Shared indexed geometry builder, with rings for the spruce stem and boulders.
function surface() {
  const coords = [],
    tints = [],
    uvs = [],
    idx = [],
    c = new THREE.Color();
  const vertex = (x, y, z, color = 0xffffff, amp = 1, u = 0.25, v = 0.75) => {
    coords.push(x, y, z);
    uvs.push(u, v);
    c.setHex(color);
    tints.push(c.r * amp, c.g * amp, c.b * amp);
    return coords.length / 3 - 1;
  };
  function ring(count, sample, previous) {
    const k = coords.length / 3;
    for (let j = 0; j < count; j++) sample(j, (tau * j) / count);
    if (previous != null) {
      for (let j = 0; j < count; j++) {
        const next = (j + 1) % count;
        idx.push(previous + j, k + j, k + next, previous + j, k + next, previous + next);
      }
    }
    return k;
  }
  function done(flat = false) {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(coords, 3));
    geo.setAttribute('color', new THREE.Float32BufferAttribute(tints, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(idx);
    let shape = flat ? geo.toNonIndexed() : geo;
    shape.computeVertexNormals();
    return shape;
  }
  return { vertex, ring, idx, done };
}

function spruce(seed, lod) {
  const R = randomSeed(seed);
  const { vertex, idx, ring, done } = surface();
  const leanX = R() * 0.04 - 0.02,
    leanZ = R() * 0.04 - 0.02;
  let last = null;
  for (let y of [-0.08, 0.025, 0.18, 0.38, 0.7, 0.992]) {
    const r = (1 - y) * 0.021 * (y < 0.04 ? 1.48 : 1);
    last = ring(
      lod === 2 ? 5 : 8,
      (j, a) => {
        let rad = r * (1 + 0.16 * (j % 2));
        vertex(
          Math.cos(a) * rad + leanX * y,
          y,
          Math.sin(a) * rad + leanZ * y,
          j % 3 === 0 ? 0x674334 : 0x462d26,
          y < 0.12 ? 0.83 : 0.6
        );
      },
      last
    );
  }
  const girth = 0.289 + R() * 0.034;
  const turn = R() * tau;
  for (let i = 0; i < 16; i++) {
    const y = 0.254 + (0.742 * i) / 15;
    const count = i < 4 ? 10 : i < 10 ? 8 : i < 14 ? 7 : 5;
    const shift = turn + tau * 0.618 * i;
    for (let j = 0; j < count; j++) {
      const a = shift + (tau * (j + 0.36 * (R() - 0.5))) / count;
      const cs = Math.cos(a),
        sn = Math.sin(a);
      const radial = (0.016 + girth * Math.pow(1 - y, 0.72)) * (0.86 + 0.25 * R());
      const radius = i === 15 ? 0.027 : radial;
      const dy = (0.05 + 0.293 * radius) * (0.73 + 0.44 * R());
      const sweep = (R() - 0.5) * radius * 0.31;
      const atlas = i > 12 ? 3 : Math.floor(R() * 4);
      const y0 = i === 15 ? 0.999 : y + 0.021 * (R() - 0.5);
      // Keep primary branches in the same world positions across detail changes.
      if (lod === 2 && i % 2 === 0) continue;
      if (lod > 0 && j % 3 === 0) continue;
      const len = lod === 0 ? 3 : lod === 1 ? 2 : 1;
      const spread = (lod > 0 ? 0.58 : 0.44) * radius;
      let prev;
      for (let k = 0; k <= len; k++) {
        let t = k / len;
        let current;
        for (let side = -1; side <= 1; side++) {
          const extent = side * spread * (0.47 + 0.66 * Math.sin(2.45 * t));
          const lateral = extent + sweep * (t * t);
          const r = t * radius - 0.004;
          const h = y0 - dy * t - 0.075 * radius * Math.sin(Math.PI * t) - Math.abs(extent) * 0.41;
          const lum = (0.312 + 0.884 * t) * (side === 0 ? 1 : 0.84) * (0.92 + 0.15 * Math.cos(a));
          const atX = (atlas % 2) * 0.5 + 0.25 + side * 0.249;
          const atY = 1 - Math.floor(atlas / 2) * 0.5 - 0.003 - 0.495 * t;
          const m = vertex(
            leanX * y + cs * r - sn * lateral,
            h,
            leanZ * y + sn * r + cs * lateral,
            0xffffff,
            lum,
            atX,
            atY
          );
          if (side === -1) current = m;
        }
        if (k > 0)
          for (let side = 0; side < 2; side++) {
            idx.push(
              prev + side,
              prev + side + 1,
              current + side,
              current + side,
              prev + side + 1,
              current + side + 1
            );
          }
        prev = current;
      }
    }
  }
  return done();
}
// A shared, mipmapped slab texture. Build fissures, veins and grains at load
// time, then let the GPU filter them as the skier moves down the slope.
function slate() {
  const R = randomSeed(7328),
    n = 256;
  const values = new Float32Array(n * n),
    pix = new Uint8ClampedArray(n * n * 4);
  for (let size = 4; size <= n; size *= 2) {
    const mask = size - 1,
      pitch = n / size,
      grid = Float32Array.from({ length: size * size }, () => 2 * R() - 1);
    const amp = Math.pow(size / 4, -0.57);
    for (let y = 0; y < n; y++) {
      let j = Math.floor(y / pitch),
        v = y / pitch - j,
        a = j * size,
        b = ((j + 1) & mask) * size;
      for (let x = 0; x < n; x++) {
        let i = Math.floor(x / pitch),
          u = x / pitch - i,
          k = (i + 1) & mask;
        values[y * n + x] +=
          amp *
          ((grid[a + i] * (1 - u) + grid[a + k] * u) * (1 - v) +
            (grid[b + i] * (1 - u) + grid[b + k] * u) * v);
      }
    }
  }
  for (let j = 0; j < n; j++)
    for (let i = 0; i < n; i++) {
      let k = j * n + i,
        v = values[k],
        vein = values[((i + 13) & 255) * 256 + ((j + 87) & 255)];
      let a = 148 + v * 39 + (R() - 0.5) * 66 + (v - values[j * n + ((i + 2) & 255)]) * 221;
      a += Math.abs(v + 0.14) < 0.082 ? 65 : 0;
      a -= Math.abs(vein + 0.3) < 0.084 ? 101 : 0;
      pix.set([a + vein * 13, a + vein * 5, a - vein * 9, 255], k * 4);
    }
  const tex = new THREE.DataTexture(new Uint8Array(pix.buffer), n, n, THREE.RGBAFormat);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.generateMipmaps = true;
  tex.needsUpdate = true;
  return tex;
}
function stone(seed, count) {
  const R = randomSeed(seed),
    { vertex, ring, done } = surface();
  const radial = [],
    rim = [],
    angles = [],
    snowline = [];
  let last = null;
  const tilt = (R() - 0.5) * 0.57;
  for (let j = 0; j < count; j++) {
    angles.push(((j + R() * 0.48) * tau) / count);
    const a = angles[j];
    radial.push(0.9 + 0.19 * R() + 0.065 * Math.sin(3 * a) + 0.042 * Math.sin(5 * a));
    rim.push((R() - 0.5) * 0.21 + Math.cos(a) * tilt);
    snowline.push(0.047 + R() ** 2 * 0.22);
  }
  // Fractured strata under a rounded, irregular blanket of wind-packed snow.
  const cap = 0.726 + (R() - 0.5) * 0.21;
  for (let [h, radius, color] of [
    [-0.57, 0.78, 0x313e52],
    [0.04, 0.86, 0x666e7e],
    [0.22, 0.82, 0x909198],
    [0.34, 0.84, 0x85828b],
    [0.48, 0.76, 0x9b9997],
    [0.56, 0.79, 0x716e71],
    [cap, 0.645, 0x6f7278],
  ]) {
    last = ring(
      count,
      (j) => {
        const a = angles[j],
          r = radius * radial[j] * (0.927 + 0.146 * R());
        const x = r * Math.cos(a) + h * 0.115,
          y = h + rim[j] + (R() - 0.5) * 0.096,
          z = r * Math.sin(a) * 0.83;
        vertex(x, y, z, color, 0.62 + R() * 0.67, x + 0.58 * z, 0.23 * x + 1.6 * y - 0.35 * z);
      },
      last
    );
  }
  const exposed = count * 7;
  for (let [h, radius, drip, color] of [
    [cap - 0.021, 0.633, 1, 0x485572],
    [cap, 0.733, 0.83, 0xb6cee5],
    [cap + 0.08, 0.72, 0.39, 0xe9f5ff],
    [0.908, 0.511, 0.06, 0xf2f8ff],
    [0.978, 0.236, 0, 0xfcfcff],
    [1, 0.001, 0, 0xffffff],
  ]) {
    last = ring(
      count,
      (j) => {
        const a = angles[j],
          r = radius * radial[j];
        const y = h + rim[j] * radius * 0.93 - drip * snowline[j] + 0.024 * Math.sin(a * 3.7) * radius;
        const x = r * Math.cos(a) + 0.075,
          z = r * Math.sin(a) * 0.83;
        vertex(
          x,
          y,
          z,
          color,
          0.986 + 0.038 * Math.sin(a * 5.4),
          x + 0.58 * z,
          0.23 * x + 1.6 * y - 0.35 * z
        );
      },
      last
    );
  }
  const base = done(),
    geo = base.toNonIndexed();
  const n = geo.attributes.normal,
    smoothed = new THREE.Vector3(),
    face = new THREE.Vector3();
  const snow = new Float32Array(n.count);
  geo.computeVertexNormals();
  for (let i = 0; i < n.count; i++) {
    const q = base.index.getX(i);
    const isSnow = q >= exposed;
    snow[i] = isSnow ? 1 : 0;
    smoothed.fromBufferAttribute(base.attributes.normal, q);
    face
      .fromBufferAttribute(n, i)
      .lerp(smoothed, isSnow ? 0.94 : 0.21)
      .normalize();
    n.setXYZ(i, face.x, face.y, face.z);
  }
  geo.setAttribute('ice', new THREE.BufferAttribute(snow, 1));
  return geo;
}

function batch(scene, geometry, material, capacity) {
  let mesh = new THREE.InstancedMesh(geometry, material, capacity);
  mesh.frustumCulled = false;
  mesh.count = 0;
  mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  scene.add(mesh);
  return mesh;
}
export async function createForest(scene, low = false) {
  const atlas = await new THREE.TextureLoader().loadAsync(boughAtlas);
  atlas.colorSpace = THREE.SRGBColorSpace;
  const spruceMaterial = new THREE.MeshLambertMaterial({
    map: atlas,
    vertexColors: true,
    side: THREE.DoubleSide,
    alphaTest: 0.39,
  });
  const rockMaterial = new THREE.MeshLambertMaterial({
    vertexColors: true,
    side: THREE.DoubleSide,
    map: slate(),
  });
  rockMaterial.onBeforeCompile = (shader) => {
    shader.vertexShader =
      'attribute float ice;varying float cap;\n' +
      shader.vertexShader.replace('#include <uv_vertex>', '#include <uv_vertex>\ncap=ice;');
    shader.fragmentShader =
      'varying float cap;\n' +
      shader.fragmentShader.replace(
        '#include <map_fragment>',
        `
      vec3 strata=texture2D(map,vMapUv).rgb;
      vec3 snowcap=vec3(.938, .961, .984)+.065*(strata-vec3(.5));
      diffuseColor.rgb*=mix(strata,snowcap,smoothstep(.09,.45,cap+strata.r*.17-.09));
    `
      );
  };
  const trees = Array.from({ length: 2 }, (_, i) =>
    [117, 6553, 125766].map((n) => batch(scene, spruce(n, i), spruceMaterial, 450))
  );
  const rocks = [917, 3412, 67896].map((n) => batch(scene, stone(n, low ? 12 : 21), rockMaterial, 110));
  const crag = stone(2801, low ? 12 : 21);
  const p = crag.attributes.position,
    uv = crag.attributes.uv,
    colors = crag.attributes.color;
  // Tilted, broken strata with a thinner cap than the small boulders.
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i),
      y = p.getY(i),
      z = p.getZ(i);
    const fluted = Math.sin(x * 11 + z * 7.1 + 0.43 * y);
    const radial = 1 + fluted * 0.087;
    const ice = crag.attributes.ice.getX(i);
    p.setXYZ(i, x * radial + 0.14 * y, y * (1 + 0.14 * x - 0.13 * z) + 0.047 * fluted, z * radial);
    uv.setXY(i, uv.getX(i) * 5, uv.getY(i) * 5);
    if (!ice) {
      const lum = 0.81 + 0.21 * fluted;
      colors.setXYZ(i, lum * colors.getX(i), lum * colors.getY(i), lum * colors.getZ(i));
    }
  }
  const originalNormals = crag.attributes.normal.clone();
  crag.computeVertexNormals();
  const crown = new THREE.Vector3(),
    face = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    if (!crag.attributes.ice.getX(i)) continue;
    crown.fromBufferAttribute(originalNormals, i);
    face.fromBufferAttribute(crag.attributes.normal, i).lerp(crown, 0.88).normalize();
    crag.attributes.normal.setXYZ(i, face.x, face.y, face.z);
  }
  const cliff = batch(scene, crag, rockMaterial, 96);
  const atlasFar = await new THREE.TextureLoader().loadAsync(pines);
  atlasFar.colorSpace = THREE.SRGBColorSpace;
  const farMat = new THREE.MeshBasicMaterial({ map: atlasFar, alphaTest: 0.42, side: THREE.DoubleSide });
  const far = [0, 1, 2].map((i) => {
    let card = new THREE.PlaneGeometry(0.718, 1.074);
    card.translate(0, 0.477, 0);
    let uv = card.attributes.uv;
    for (let k = 0; k < uv.count; k++) uv.setX(k, (i + uv.getX(k)) / 3);
    let b = batch(scene, card, farMat, 400);
    b.name = 'Fir line';
    return b;
  });
  horizon(rockMaterial);
  horizon(spruceMaterial, true);
  horizon(farMat, true);
  // Far foliage draws first, with depth writes so the snow, rocks and
  // branches still occlude one another during a transition.
  for (const bucket of [...trees.flat(), ...far]) {
    bucket.renderOrder = far.includes(bucket) ? -3 : trees[1].includes(bucket) ? -2 : -1;
    bucket.castShadow = !far.includes(bucket);
    const bands = new THREE.InstancedBufferAttribute(new Float32Array(bucket.instanceMatrix.count * 2), 2);
    bucket.geometry.setAttribute('lodBand', bands.setUsage(THREE.DynamicDrawUsage));
  }
  const all = [...trees.flat(), ...rocks, cliff, ...far];
  const matrix = new THREE.Matrix4();
  const frustum = new THREE.Frustum(),
    sphere = new THREE.Sphere();
  const defaultCamera = { x: 0, y: 0, z: 0 };
  function write(bucket, lo, hi) {
    if (bucket.count >= bucket.instanceMatrix.count) return;
    bucket.geometry.attributes.lodBand.setXY(bucket.count, lo, hi);
    bucket.setMatrixAt(bucket.count++, matrix);
  }
  function update(instances, camera, cheap = false) {
    const eye = camera?.position || camera || defaultCamera;
    if (camera?.isCamera) {
      camera.updateMatrixWorld();
      frustum.setFromProjectionMatrix(
        matrix.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse)
      );
    }
    for (const bucket of all) bucket.count = 0;
    for (const item of instances) {
      const { x, z, h, type, id = 0 } = item;
      const y = item.y,
        drop = curve(eye.z - z);
      const tree = type === 'tree';
      if (camera?.isCamera && !item.tip) {
        sphere.center.set(x, y - drop + h * 0.49, z);
        sphere.radius = h * (tree ? 0.76 : item.cliff ? 2.1 : 1.55);
        // A nearby object just off screen can still cast a visible shadow.
        if (!frustum.intersectsSphere(sphere)) {
          if (cheap || x < eye.x || eye.z - z > 38) continue;
          sphere.center.x -= h * 0.54;
          sphere.center.y -= h * 0.45;
          sphere.center.z += h * 0.25;
          sphere.radius += h * 0.57;
          if (!frustum.intersectsSphere(sphere)) continue;
        }
      }
      const distance2 = (x - eye.x) ** 2 + (y - eye.y) ** 2 + (z - eye.z) ** 2;
      const index = Math.abs(Math.floor(id)) % 3;
      const [full, solid] = tree
        ? treeWeights(Math.sqrt(distance2), cheap, item.moving || item.tip)
        : [0, 1];
      const a = solid > 0 ? id * 2.39996323 : Math.atan2(eye.x - x, eye.z - z);
      const s = Math.sin(a) * h,
        c = Math.cos(a) * h;
      const width = tree
        ? 1 + 0.106 * Math.sin(id)
        : item.cliff
          ? 1.17 + 0.19 * Math.sin(id)
          : 0.98 + 0.173 * Math.cos(id * 0.137);
      const depth = tree ? 1 : item.cliff ? 1.21 : 0.92 + 0.14 * Math.sin(id * 2);
      const shear = tree || !item.cliff ? 0 : 0.16 * h * Math.cos(id);
      matrix.set(c * width, shear, s * depth, x, 0, h, 0, y, -s * width, 0, c * depth, z, 0, 0, 0, 1);
      if (item.tip) {
        const a = Math.sin(item.tip),
          b = Math.cos(item.tip);
        matrix.set(
          c * width * b,
          -a * h,
          s * depth * b,
          x,
          c * width * a,
          h * b,
          s * depth * a,
          y,
          -s * width,
          0,
          c * depth,
          z,
          0,
          0,
          0,
          1
        );
      }
      if (!tree) {
        const bucket = item.cliff ? cliff : rocks[index];
        if (bucket.count < bucket.instanceMatrix.count) bucket.setMatrixAt(bucket.count++, matrix);
        continue;
      }
      if (full > 0) write(trees[0][index], 0, full);
      if (solid > full) write(trees[1][index], full, solid);
      if (solid < 1) {
        if (solid > 0) {
          const a = Math.atan2(eye.x - x, eye.z - z),
            s = Math.sin(a) * h,
            c = Math.cos(a) * h;
          matrix.set(c * width, 0, s, x, 0, h, 0, y, -s * width, 0, c, z, 0, 0, 0, 1);
        }
        write(far[index], solid, 1);
      }
    }
    for (const bucket of all) {
      bucket.visible = bucket.count > 0;
      if (bucket.visible) {
        const bands = bucket.geometry.attributes.lodBand;
        if (bands) {
          bands.clearUpdateRanges();
          bands.addUpdateRange(0, bucket.count * 2);
          bands.needsUpdate = true;
        }
        bucket.instanceMatrix.clearUpdateRanges();
        bucket.instanceMatrix.addUpdateRange(0, 16 * bucket.count);
        bucket.instanceMatrix.needsUpdate = true;
      }
    }
  }
  return { update };
}
