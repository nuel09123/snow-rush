// Two world-space ribbons, each built from the cross-section of a cut through powder.
// Here positive yaw points right down the hill (-Z). Dimensions are in metres.
import { trailColor } from './locker.js';
import * as T from 'three';
import { isBridge, zoneAt } from './route.js';
import { sunlightAt } from './outdoors.js';

const clamp = (n, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, n));
const mix = (a, b, t) => a + (b - a) * t;
const wrap = (n, l) => n - Math.floor(n / l) * l;
const DENSITY = 0.113;
const ROWS = 168;

// Lateral coordinate in half-grooves, relief, reflected light, opacity.
// The outside berms are built from displaced snow. The inner wall facing
// the sun is bright, and the opposing wall shadows the compacted base.
const profile = [
  [-2.16, 0.0, 0xa6c3de, 0.0],
  [-1.84, 0.008, 0xb6d3ec, 0.48],
  [-1.45, 0.033, 0xe6f2ff, 0.94],
  [-1.21, 0.047, 0xffffff, 1],
  [-1.04, 0.02, 0xf9fdff, 1],
  [-0.97, 0.001, 0xeef5fe, 1],
  [-0.84, -0.027, 0xabccee, 1],
  [-0.68, -0.039, 0x99bce2, 1],
  [-0.51, -0.043, 0xa8ccea, 1],
  [-0.38, -0.041, 0x789fc8, 1],
  [-0.22, -0.045, 0xb2cce6, 1],
  [0.12, -0.046, 0x86aacc, 1],
  [0.42, -0.045, 0x7497c0, 1],
  [0.61, -0.043, 0x557fae, 1],
  [0.78, -0.037, 0x3f648a, 1],
  [0.91, -0.021, 0x35577c, 1],
  [1.01, 0.007, 0x6289b3, 1],
  [1.23, 0.041, 0xc2daf2, 1],
  [1.39, 0.046, 0xfcfdff, 0.98],
  [1.71, 0.021, 0xf0f7ff, 0.9],
  [1.89, 0.009, 0xadc5e1, 0.61],
  [2.18, 0.0, 0x84aed4, 0.0],
].map(([at, rise, rgb, alpha]) => ({ at, rise, c: new T.Color(rgb), alpha }));

function stream(attribute) {
  return attribute.setUsage(T.DynamicDrawUsage);
}
function tracks(scene, height, random) {
  const across = profile.length,
    stride = 2 * across;
  const geo = new T.BufferGeometry();
  const pos = stream(new T.BufferAttribute(new Float32Array(ROWS * stride * 3), 3));
  const rgba = stream(new T.BufferAttribute(new Float32Array(ROWS * stride * 4), 4));
  const created = stream(new T.BufferAttribute(new Float32Array(ROWS * stride), 1));
  geo.setAttribute('position', pos);
  geo.setAttribute('surface', rgba);
  geo.setAttribute('stamp', created);
  const depth = stream(new T.BufferAttribute(new Float32Array(ROWS * stride), 1));
  geo.setAttribute('compressed', depth);

  // A repeated index buffer lets a single draw wrap around the sample ring.
  const chunk = 12 * (across - 1),
    index = new Uint16Array(2 * chunk * ROWS);
  for (let i = 0; i < 2 * ROWS; i++) {
    let j = i * chunk;
    for (let f = 0; f < 2; f++)
      for (let n = 0; n < across - 1; n++) {
        const a = (i % ROWS) * stride + f * across + n,
          b = ((i + 1) % ROWS) * stride + f * across + n;
        index[j++] = a;
        index[j++] = a + 1;
        index[j++] = b;
        index[j++] = b;
        index[j++] = a + 1;
        index[j++] = b + 1;
      }
  }
  geo.setIndex(new T.BufferAttribute(index, 1));
  geo.setDrawRange(0, 0);
  const mat = new T.ShaderMaterial({
    uniforms: { clock: { value: 0 }, ambient: { value: new T.Vector3(1, 1, 1) } },
    transparent: true,
    depthWrite: false,
    side: T.DoubleSide,
    forceSinglePass: true,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1,
    vertexShader: `
      #include <common>
      #include <logdepthbuf_pars_vertex>
      uniform float clock;
      attribute vec4 surface;
      attribute float stamp,compressed;
      uniform vec3 ambient;
      varying vec4 light;
      void main(){
        vec4 eye=modelViewMatrix*vec4(position,1.);
        gl_Position=projectionMatrix*eye;
        // Keep the perspective silhouette of the depressed floor. Resolve
        // its depth against the uncut top of the underlying terrain tile.
        vec4 cover=projectionMatrix*modelViewMatrix*vec4(position+vec3(0.,compressed,0.),1.);
        gl_Position.z=min(gl_Position.z,gl_Position.w*cover.z/cover.w);
        light=vec4(surface.rgb*ambient,surface.a);
        light.a *= (1.-smoothstep(4.,12., clock-stamp)) * (1.-smoothstep(22.,38.,-eye.z));
        #include <logdepthbuf_vertex>
      }`,
    fragmentShader: `
      #include <common>
      #include <logdepthbuf_pars_fragment>
      varying vec4 light;
      void main(){
        #include <logdepthbuf_fragment>
        gl_FragColor=light;
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  const mesh = new T.Mesh(geo, mat);
  mesh.name = 'Carved ski grooves';
  mesh.frustumCulled = false;
  mesh.renderOrder = 3;
  scene.add(mesh);
  let next = 0,
    len = 0,
    mileage = 0,
    dirty = false,
    mode = 0;
  const pigment = new T.Color();
  function row(x, z, yaw, lean, span, time, fade = 1, slide = 0) {
    const c = Math.cos(yaw),
      s = Math.sin(yaw);
    // Place the cut just aft of the boot plate to avoid marking untouched snow.
    const xc = x - 0.17 * s,
      zc = z + 0.17 * c;
    const hard = isBridge(-z) || zoneAt(-z) === 3;
    const wobble = 0.041 * Math.sin(mileage * 22) + 0.025 * Math.sin(mileage * 11);
    for (let side = 0; side < 2; side++) {
      const sign = side ? 1 : -1;
      if (mode) pigment.set(trailColor(mode, mileage, sign));
      const pressure = clamp(-sign * lean);
      const width =
        (0.078 + slide * 0.164) *
        (1 + wobble + 0.21 * pressure + 0.105 * Math.abs(lean)) *
        (hard ? 0.83 : 1);
      const a = xc + sign * span * c,
        b = zc + sign * span * s;
      const h0 = height(a, b);
      const slope = (height(a + 0.12 * c, b + 0.12 * s) - height(a - 0.12 * c, b - 0.12 * s)) / 0.24;
      const j = next * stride + side * across;
      const grain = 0.89 + 0.16 * random();
      const l = 0.73 + random() * 0.6,
        r = 0.73 + random() * 0.6;
      for (let k = 0; k < across; k++) {
        const { at, rise, c: color, alpha } = profile[k];
        const edge = Math.max(Math.abs(at) - 0.96, 0);
        const volume =
          (rise < 0 ? 1 : at > 0 ? r : l) * (1 + pressure * 0.55) * (hard ? 0.075 : 1) * (1 + 0.32 * slide);
        // Preserve the strip of snow between the two grooves. During a
        // skid most of the displaced powder builds up at the outer edge.
        const inner = at * sign < 0;
        const cut = inner ? Math.min(width, span * 0.48) : width;
        const dx = cut * at + Math.sign(at) * edge * (volume - 1) * (inner ? 0.009 : 0.036);
        const lightness = rise > 0.009 ? 1 : grain;
        depth.setX(j + k, Math.max(0, -rise * volume) + 0.009);
        pos.setXYZ(j + k, a + c * dx, h0 + slope * dx + 0.006 + rise * volume, b + s * dx);
        if (mode && Math.abs(at) < 1.21) {
          const shine =
            mode === 4
              ? Math.pow(0.5 + 0.5 * Math.sin(mileage * 4), 10) * 2
              : mode === 2
                ? 0.38 * Math.max(0, Math.sin(mileage * 11))
                : 0;
          const strength = (0.62 + 0.62 * grain) * Math.max(0.28, 1.12 - Math.abs(at) * 0.7) + shine;
          const glint = Math.abs(at) < 0.23 ? 0.34 + 0.25 * Math.sin(mileage * 3) : 0;
          rgba.setXYZW(
            j + k,
            pigment.r * strength + glint,
            pigment.g * strength + glint,
            pigment.b * strength + glint,
            alpha * fade
          );
        } else
          rgba.setXYZW(
            j + k,
            color.r * lightness,
            color.g * lightness,
            color.b * lightness,
            alpha * fade * (hard ? 0.16 : 1)
          );
        created.setX(j + k, time);
      }
    }
    next = (next + 1) % ROWS;
    len = Math.min(len + 1, ROWS);
    dirty = true;
  }
  function commit(t, night) {
    if (mode) night *= 0.14;
    mat.uniforms.ambient.value.set(1 - night * 0.82, 1 - night * 0.65, 1 - night * 0.38);
    mat.uniforms.clock.value = t;
    if (!dirty) return;
    dirty = false;
    geo.setDrawRange(((next - len + ROWS) % ROWS) * chunk, Math.max(0, len - 1) * chunk);
    pos.needsUpdate = rgba.needsUpdate = created.needsUpdate = depth.needsUpdate = true;
  }
  function reset() {
    next = len = mileage = 0;
    geo.setDrawRange(0, 0);
  }
  function mark(q, t, fade = 1) {
    row(q.x, q.z, q.yaw, q.lean, q.span, t, fade, q.slide || 0);
  }
  function advance(d) {
    mileage += d;
  }
  return { mark, commit, reset, advance, style: (n) => (mode = n) };
}

// The same pass carries fluffy puffs, angular ejected ice and a few airborne flakes.
// Each sprite keeps its own world position and size. They drift away from the ski
// rather than translating with the player.
function snow(scene, random) {
  const airborne = 1580,
    N = airborne + 456;
  const g = new T.InstancedBufferGeometry(),
    quad = new T.PlaneGeometry(1, 1);
  g.setIndex(quad.index);
  g.setAttribute('position', quad.attributes.position);
  const p = stream(new T.InstancedBufferAttribute(new Float32Array(N * 3), 3));
  const shape = stream(new T.InstancedBufferAttribute(new Float32Array(N * 4), 4));
  const tone = stream(new T.InstancedBufferAttribute(new Float32Array(N * 2), 2));
  g.setAttribute('anchor', p);
  g.setAttribute('shape', shape);
  g.setAttribute('tone', tone);
  g.instanceCount = 0;
  const material = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    vertexShader: `
      #include <common>
      #include <logdepthbuf_pars_vertex>
      attribute vec3 anchor;
      attribute vec4 shape;
      attribute vec2 tone;
      varying vec2 uvLocal;
      varying vec3 face;
      void main(){
        vec4 eye=modelViewMatrix*vec4(anchor,1.);
        float r=shape.z;
        vec2 d=position.xy*shape.xy;
        eye.xy+=mat2(cos(r),sin(r),-sin(r),cos(r))*d;
        uvLocal=position.xy*2.;
        face=vec3(tone.x*smoothstep(.62,2.1,-eye.z),tone.y,shape.w);
        gl_Position=projectionMatrix*eye;
        #include <logdepthbuf_vertex>
      }`,
    fragmentShader: `
      #include <common>
      #include <logdepthbuf_pars_fragment>
      varying vec2 uvLocal;
      varying vec3 face;
      void main(){
        #include <logdepthbuf_fragment>
        float r=dot(uvLocal,uvLocal);
        float soft=max(0.,1.-r);
        float ice=1.-smoothstep(.49,.86,r);
        float falloff=mix(ice,soft*soft,face.z);
        vec3 color=mix(vec3(.50,.67,.87),vec3(1.),clamp(face.y+.16*uvLocal.y,0.,1.));
        gl_FragColor=vec4(color,falloff*face.x);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  const obj = new T.Mesh(g, material);
  obj.frustumCulled = false;
  obj.name = 'Snow dust, flecks and ski spray';
  obj.renderOrder = 5;
  scene.add(obj);
  const field = Array.from({ length: airborne }, () => ({
    x: random() * 21,
    z: random() * 24,
    y: random() * 17,
    r: random(),
    phase: random() * 6.28,
  }));
  let live = 0,
    count = 0;
  const pool = Array.from({ length: N - airborne }, () => ({}));
  function emit(x, y, z, vx, vy, vz, strength, fluffy, boost) {
    if (live >= pool.length) return;
    const v = pool[live++];
    v.x = x;
    v.y = y;
    v.z = z;
    v.vx = vx;
    v.vy = vy;
    v.vz = vz;
    v.fluffy = fluffy;
    v.size = (fluffy ? 0.13 + random() * 0.14 : 0.012 + random() * 0.051) * (1 + 0.32 * strength);
    v.theta = random() * 6.28;
    v.spin = (random() - 0.5) * 12;
    v.shade = boost ? 0.98 : 0.45 + random() * 0.65;
    v.lifetime = fluffy ? 0.34 + random() * 0.26 : 0.21 + random() * 0.24;
    v.age = 0;
  }
  function sprite(x, y, z, width, h, rot, soft, alpha, light) {
    p.setXYZ(count, x, y, z);
    shape.setXYZW(count, width, h, rot, soft);
    tone.setXY(count, alpha, light);
    count++;
  }
  function update(player, t, dt) {
    count = 0;
    // Stable positions in a box that repeats beyond the player's view.
    const sky = player.weather;
    const power = sky?.blizzard || 0,
      wind = sky?.gust || 0;
    const time = sky?.time ?? t,
      fall = sky?.fall ?? t,
      drift = sky ? sky.drift * 13 : t * 0.75;
    const density = player.zone === 3 ? 0 : (sky ? 390 : 210) + 1190 * power;
    for (let k = 0; k < density; k++) {
      const star = field[k];
      const dx =
        wrap(star.x - player.x + drift * (0.74 + 0.45 * star.r) + 0.35 * Math.cos(star.phase + time), 21) -
        10.5;
      const dz = wrap(star.z - player.z + 0.19 * time, 24) - 18;
      const dy = wrap(star.y - player.y - (0.94 + star.r * 0.83) * fall, 17) - 9;
      const canSee =
        clamp((10.5 - Math.abs(dx)) * 0.5) *
        clamp((8.5 - Math.abs(dy + 0.5)) * 0.55) *
        clamp((12 - Math.abs(dz + 6)) * 0.5);
      const w = 0.027 + 0.064 * star.r * star.r;
      const angle = power > 0.01 ? wind * 0.88 + 0.12 * Math.cos(star.phase + time) : star.phase;
      sprite(
        player.x + dx,
        player.y + dy,
        player.z + dz,
        w,
        w * (1.17 + power * 0.92),
        angle,
        0.12 + star.r * 0.44,
        canSee * 0.93 * clamp((density - k) * 0.014),
        1.18
      );
    }
    for (let i = live - 1; i >= 0; i--) {
      const v = pool[i];
      v.age += dt;
      if (v.age > v.lifetime) {
        pool[i] = pool[--live];
        pool[live] = v;
        continue;
      }
      const u = v.age / v.lifetime,
        loose = v.fluffy;
      v.x += v.vx * dt;
      v.y += v.vy * dt;
      v.z += v.vz * dt;
      v.vy -= dt * (loose ? 5.2 : 10.4);
      const w = v.size * (loose ? 1 + u * 1.94 : 1 - u * 0.45);
      const a = (1 - u * u) * (loose ? 0.5 : 0.99);
      sprite(
        v.x,
        v.y,
        v.z,
        w,
        w * (loose ? 0.94 : 0.76),
        v.theta + v.age * v.spin,
        loose ? 1 : 0.1,
        a,
        v.shade
      );
    }
    g.instanceCount = count;
    p.needsUpdate = shape.needsUpdate = tone.needsUpdate = true;
  }
  return {
    emit,
    update,
    reset() {
      live = g.instanceCount = 0;
    },
  };
}

export function createTrails(scene, height) {
  let seed = 72951;
  const random = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  const track = tracks(scene, height, random),
    flakes = snow(scene, random);
  let prev = null,
    last = null,
    initial = true,
    stampTime = 0,
    peak = 0,
    firstStep = 0;
  function reset() {
    track.reset();
    flakes.reset();
    prev = last = null;
    initial = true;
    stampTime = peak = firstStep = 0;
    seed = 72951;
  }
  function spray(q, p, burst) {
    const c = Math.cos(q.yaw),
      s = Math.sin(q.yaw);
    for (let d = -1; d <= 1; d += 2) {
      const edge = clamp(-d * q.lean);
      const impulse = clamp((burst || 0) + edge * 1.4 + 0.12 * Math.abs(q.lean), 0, 1.7);
      const speed = clamp(p.speed / 17, 0.3, 1.4);
      const n = burst ? Math.ceil(22 + burst * 17) : Math.floor(random() + speed * (1.23 + impulse * 2.9));
      if (!n) continue;
      for (let k = 0; k < n; k++) {
        const aft = 0.44 + random() * 0.46;
        const cross = d * (q.span + 0.046 + random() * 0.07);
        const x = q.x + c * cross - s * aft,
          z = q.z + s * cross + c * aft;
        const y = height(x, z) + 0.05;
        const side = d * (0.28 + random() * (0.59 + impulse * 2.38)) * speed;
        const along = (0.3 + random() * 1.82) * speed;
        const lift = 0.25 + random() * (0.8 + impulse * 2.35);
        const mist = random() < 0.35;
        flakes.emit(
          x,
          y,
          z,
          c * side - s * along,
          lift * 0.83,
          s * side + c * along,
          impulse,
          mist,
          p.boost > 0
        );
      }
    }
  }
  function update(p, t, dt) {
    track.style(p.look?.trail || 0);
    stampTime += Math.max(dt, 0);
    const slide = p.impact?.skid || 0;
    const here = { x: p.x, z: p.z, yaw: p.yaw || 0, lean: p.lean || 0, span: p.skiSpan ?? 0.215, slide };
    const contact = !(p.grind || p.onRamp || p.air > 0.035);
    // Home view: tracks lead into the starting pose, already showing both edges.
    if (initial) {
      if (contact) {
        for (let i = 82; i >= 0; i--) {
          const d = i * DENSITY;
          track.advance(DENSITY);
          track.mark(
            { ...here, x: p.x - d * Math.sin(here.yaw), z: p.z + d * Math.cos(here.yaw) },
            stampTime
          );
        }
        last = here;
      }
      initial = false;
    }
    if (!contact) {
      if (last) track.mark(last, stampTime, 0);
      peak = Math.max(peak, p.air || 0);
      last = null;
    } else if (!last || Math.hypot(last.x - p.x, last.z - p.z) > 6) {
      track.mark(here, stampTime, 0);
      track.mark(here, stampTime);
      if (peak > 0.15) spray(here, p, clamp(0.65 + peak * 0.28, 0, 1.62));
      peak = 0;
      last = here;
    } else {
      const d = Math.hypot(last.x - p.x, last.z - p.z);
      if (d >= DENSITY) {
        const n = Math.ceil(d / DENSITY);
        for (let i = 1; i <= n; i++) {
          const k = i / n;
          const q = {
            x: mix(last.x, p.x, k),
            z: mix(last.z, p.z, k),
            yaw: mix(last.yaw, here.yaw, k),
            lean: mix(last.lean, here.lean, k),
            span: mix(last.span, here.span, k),
            slide: mix(last.slide, here.slide, k),
          };
          track.advance(d / n);
          track.mark(q, stampTime);
          firstStep += d / n;
          if (firstStep >= 0.21 && p.speed > 1) {
            firstStep -= 0.21;
            if (!isBridge(p.d)) spray(q, p, 0);
          }
        }
        last = here;
      }
    }
    if (p.hurt > 0 && !(prev?.hurt > 0) && contact) spray(here, p, 1.48);
    if (slide > 0.1 && contact && dt > 0) {
      const n = Math.ceil(130 * slide * dt);
      for (let i = 0; i < n; i++) {
        const off = (random() - 0.5) * 1.03;
        flakes.emit(
          p.x + off,
          p.y + 0.05,
          p.z + 0.28,
          off * 5,
          random() * 2,
          0.4 + random() * 2,
          1.2,
          random() < 0.76,
          false
        );
      }
    }
    prev = { hurt: p.hurt };
    track.commit(p.speed > 0 ? stampTime : 0, sunlightAt(p).night);
    flakes.update(p, t, Math.min(0.1, dt));
  }
  return { update, reset };
}
