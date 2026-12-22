// Lightweight renderer for WebGL-disabled browsers. Project the same posed,
// colored Blender meshes once per view. The cached sprites are then just blits.
import * as T from 'three';
import { createSkier } from './skier.js';
export async function portraits() {
  const hero = await createSkier();
  const cache = new Map(),
    xf = new T.Matrix4(),
    normal = new T.Matrix3(),
    vp = new T.Matrix4();
  const light = new T.Vector3(-0.47, 0.57, 0.78).normalize(),
    point = new T.Vector3(),
    rgb = new T.Color();
  let signature = '';
  return (gear, row, phase = 0) => {
    const look = gear.look || {};
    const id = gear.outfit + '|' + gear.ski + JSON.stringify(look);
    if (signature !== id) {
      cache.clear();
      signature = id;
      hero.setGear(gear.outfit, gear.ski, look);
    }
    const key = row * 10 + phase + (gear.focus ? 100 : 0);
    if (cache.has(key)) return cache.get(key);
    const canvas = document.createElement('canvas'),
      S = row < 4 ? 368 : 216;
    canvas.width = canvas.height = S;
    const ctx = canvas.getContext('2d'),
      img = ctx.createImageData(S, S),
      pixels = img.data;
    const z = new Float32Array(S * S);
    z.fill(Infinity);
    const pose =
      row < 4
        ? { showcase: true }
        : { speed: 23, bend: 0.31, grind: row === 5, grindAngle: row === 5 ? 1.5 : 0 };
    if (phase) {
      pose.podium = phase / 3;
      pose.grind = false;
      pose.grindAngle = 0;
    }
    hero.display(gear.focus && row < 4 ? 'full' : 'body');
    hero.update(pose, phase * 0.12, 0.5);
    hero.root.updateMatrixWorld(true);
    const span = row < 4 ? 1.24 : 1.23,
      aim = row < 4 ? 0.934 : 0.748;
    const cam = new T.OrthographicCamera(-span, span, span, -span, 0.1, 15);
    const az = row === 2 ? 0.25 : row === 3 ? Math.PI - 0.27 : Math.PI,
      tilt = row < 4 ? 0.124 : 0.343;
    cam.position.set(
      5 * Math.sin(az) * Math.cos(tilt),
      aim + 5 * Math.sin(tilt),
      -5 * Math.cos(az) * Math.cos(tilt)
    );
    cam.lookAt(0, aim, 0);
    cam.updateMatrixWorld();
    vp.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse);
    hero.root.traverseVisible((o) => {
      if (!o.isMesh || !o.material.visible) return;
      xf.multiplyMatrices(vp, o.matrixWorld);
      normal.getNormalMatrix(new T.Matrix4().multiplyMatrices(cam.matrixWorldInverse, o.matrixWorld));
      const { position: a, color: b, normal: n } = o.geometry.attributes,
        indices = o.geometry.index?.array;
      const arr = new Float32Array(a.count * 6);
      for (let i = 0; i < a.count; i++) {
        point.fromBufferAttribute(a, i).applyMatrix4(xf);
        const j = i * 6;
        arr[j] = (1 + point.x) * S * 0.5;
        arr[j + 1] = (1 - point.y) * S * 0.5;
        arr[j + 2] = point.z;
        const f =
          0.57 +
          0.88 * Math.max(0, point.fromBufferAttribute(n, i).applyMatrix3(normal).normalize().dot(light));
        rgb.fromBufferAttribute(b, i).multiplyScalar(f).convertLinearToSRGB();
        arr[j + 3] = rgb.r * 255;
        arr[j + 4] = rgb.g * 255;
        arr[j + 5] = rgb.b * 255;
      }
      const count = indices?.length || a.count;
      for (let i = 0; i < count; i += 3) {
        const A = 6 * (indices ? indices[i] : i),
          B = 6 * (indices ? indices[i + 1] : i + 1),
          C = 6 * (indices ? indices[i + 2] : i + 2);
        const ax = arr[A],
          ay = arr[A + 1],
          bx = arr[B],
          by = arr[B + 1],
          cx = arr[C],
          cy = arr[C + 1];
        const det = (by - cy) * (ax - cx) + (cx - bx) * (ay - cy);
        if (Math.abs(det) < 0.0001) continue;
        const x0 = Math.max(0, Math.ceil(Math.min(ax, bx, cx))),
          x1 = Math.min(S - 1, Math.max(ax, bx, cx));
        const y0 = Math.max(0, Math.ceil(Math.min(ay, by, cy))),
          y1 = Math.min(S - 1, Math.max(ay, by, cy));
        for (let y = y0; y <= y1; y++)
          for (let x = x0; x <= x1; x++) {
            const u = ((by - cy) * (x - cx) + (cx - bx) * (y - cy)) / det;
            const v = ((cy - ay) * (x - cx) + (ax - cx) * (y - cy)) / det,
              w = 1 - u - v;
            if (u < 0 || v < 0 || w < 0) continue;
            const k = y * S + x,
              d = u * arr[A + 2] + v * arr[B + 2] + w * arr[C + 2];
            if (d >= z[k]) continue;
            z[k] = d;
            for (let m = 0; m < 3; m++)
              pixels[k * 4 + m] = u * arr[A + m + 3] + v * arr[B + m + 3] + w * arr[C + m + 3];
            pixels[k * 4 + 3] = 255;
          }
      }
    });
    ctx.putImageData(img, 0, 0);
    cache.set(key, canvas);
    return canvas;
  };
}
