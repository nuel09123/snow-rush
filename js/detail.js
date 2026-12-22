import * as T from 'three';
import { height, grade, cross, clamp, center } from './mountain.js';
// Low-opacity contact shadows anchor objects in the powder, also in software mode.
export function contacts(scene) {
  let geo = new T.BufferGeometry(),
    max = 260,
    positions = new Float32Array(max * 12),
    uv = new Float32Array(max * 8),
    alpha = new Float32Array(max * 4),
    indices = [];
  for (let i = 0; i < max; i++) {
    uv.set([-1, -1, 1, -1, 1, 1, -1, 1], i * 8);
    let v = i * 4;
    indices.push(v, v + 1, v + 2, v, v + 2, v + 3);
  }
  let point = new T.BufferAttribute(positions, 3).setUsage(T.DynamicDrawUsage),
    weight = new T.BufferAttribute(alpha, 1).setUsage(T.DynamicDrawUsage);
  geo.setAttribute('position', point);
  geo.setAttribute('weight', weight);
  geo.setAttribute('uv', new T.BufferAttribute(uv, 2));
  geo.setIndex(indices);
  let shadow = new T.Mesh(
    geo,
    new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: T.DoubleSide,
      forceSinglePass: true,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
      vertexShader:
        'varying vec2 v; varying float a; attribute float weight; void main(){v=uv;a=weight;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader:
        'varying vec2 v; varying float a;void main(){float edge=1.-smoothstep(.05,1.,dot(v,v));gl_FragColor=vec4(.16,.38,.63,edge*edge*a);}',
    })
  );
  shadow.frustumCulled = false;
  shadow.renderOrder = 1;
  scene.add(shadow);
  let count = 0;
  function place(x, z, rx, rz, yaw, power) {
    if (count >= max) return;
    let n = count * 4,
      cs = Math.cos(yaw),
      sn = Math.sin(yaw);
    let h = height(x, z) + 0.022,
      ax = cross(x, z),
      az = grade(x, z);
    for (let j = 0; j < 4; j++) {
      let u = rx * uv[2 * j],
        v = rz * uv[2 * j + 1],
        dx = cs * u - sn * v,
        dz = sn * u + cs * v;
      point.setXYZ(n + j, x + dx, h + ax * dx + az * dz, z + dz);
      weight.setX(n + j, power);
    }
    count++;
  }
  return (p, trees, props, cheap) => {
    count = 0;
    for (let o of trees) {
      let d = -o.z - p.d;
      if (o.cliff || d < -7 || d > 45 || Math.abs(o.x - p.x) > 26) continue;
      let r = o.type === 'rock' ? o.h * 1.52 : o.h * 0.32,
        amt = clamp((44 - d) * 0.048);
      place(o.x, o.z, r, r * 0.8, 0, 0.34 * amt);
      if (cheap && d < 37) {
        place(
          o.x - o.h * 0.28,
          o.z + o.h * 0.088,
          r * 0.93,
          r * 0.85,
          0.08,
          0.24 * amt * clamp((37 - d) * 0.079)
        );
      }
    }
    for (let o of props) {
      let d = -o.z - p.d;
      if (d > 30 || d < (o.type === 'rail' ? -25 : -4)) continue;
      const fade = clamp((30 - d) * 0.1);
      if (o.type === 'ramp') place(o.x, o.z, 3.3, 1.34, 0, 0.31 * fade);
      else if (o.type === 'rail') {
        for (let k = 2.46; k < 21; k += 3.01)
          place(center(o.d + k) + o.u, o.z - k, 0.55, 0.41, 0, 0.36 * fade);
      } else place(o.x, o.z, 0.57, 0.37, 0, (0.24 * fade) / (1 + o.h * 0.36));
    }
    place(p.x, p.z, 0.77, 0.84, p.yaw, 0.34 / (1 + p.air * 3));
    if (cheap)
      place(
        p.x - 0.35 - p.air * 0.18,
        p.z + 0.22,
        0.97 + 0.12 * p.air,
        0.52,
        -0.2,
        0.31 / (1 + 0.5 * p.air)
      );
    if (p.air < 0.03) {
      for (let s of [-1, 1])
        place(
          p.x + Math.cos(p.yaw) * 0.215 * s,
          p.z + Math.sin(p.yaw) * 0.215 * s,
          0.144,
          1.31,
          p.yaw,
          0.4
        );
    }
    geo.setDrawRange(0, count * 6);
    weight.needsUpdate = point.needsUpdate = true;
  };
}
