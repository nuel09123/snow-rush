import { DRAW, CLEAR_HAZE } from './horizon.js';
import { raceGate } from './finish.js';
import { createIncidents } from './incidents.js';
import { visibleEvent } from './signature.js';
import { cameraMotion } from './cinema.js';
import { sunlightAt } from './outdoors.js';
import { createLife } from './life.js';
import { scenery } from './scenery.js';
import { frameIntro } from './opening.js';
import { snowSlide } from './slide.js';
import { showroom } from './showroom.js';
import * as T from 'three';
import { createSkier } from './skier.js';
import { createAlpine } from './alpine.js';
import { createProps } from './props.js';
import { createForest } from './forest.js';
import { createTrails } from './trails.js';
import { contacts } from './detail.js';
import { makeLighting } from './lighting.js';
import { clamp, mix, damp, terrain, grade, cross, height, direction, center } from './mountain.js';
const { cos, sin, atan, abs } = Math;
export async function world(canvas, gl) {
  const scene = new T.Scene(),
    renderer = new T.WebGLRenderer({
      canvas,
      context: gl,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
  const camera = new T.PerspectiveCamera(56, innerWidth / innerHeight, 0.12, 310);
  const debug = gl.getExtension('WEBGL_debug_renderer_info');
  const slow =
    debug && /swiftshader|llvmpipe|software/i.test(gl.getParameter(debug.UNMASKED_RENDERER_WEBGL));
  const small = matchMedia('(pointer:coarse)').matches;
  const sun = makeLighting(scene, renderer, small || slow);
  scene.fog = new T.FogExp2(0xd6e8f9, CLEAR_HAZE);
  scene.background = new T.Color(0xc9e4f7);
  const sky = new T.Vector3();
  sky.day = new T.Vector3();
  const [hero, alpine, trees, props] = await Promise.all([
    createSkier(),
    createAlpine(sky),
    createForest(scene, slow),
    createProps(scene, height, sky, slow),
  ]);
  scene.traverse((o) => {
    if (o.isMesh && !o.material.transparent && (!o.name || /rail|poles|flag|ramp/.test(o.name))) {
      o.castShadow = true;
    }
  });
  const landscape = scenery(scene),
    life = createLife(scene),
    incident = createIncidents(scene);
  const touchShadow = contacts(scene);
  const mountain = terrain(scene, slow, sky),
    trails = createTrails(scene, height);
  const foundation = new T.Group(),
    axis = new T.Group(),
    turn = new T.Group(),
    up = new T.Vector3(0, 1, 0),
    normal = new T.Vector3();
  foundation.add(turn);
  turn.add(axis);
  axis.add(hero.root);
  scene.add(foundation, alpine.root);
  const bubble = new T.Mesh(
    new T.SphereGeometry(1.16, 24, 18),
    new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: T.NormalBlending,
      vertexShader:
        'varying float edge;void main(){vec4 cam=modelViewMatrix*vec4(position,1.);edge=max(0.,dot(normalMatrix*normal,-normalize(cam.xyz)));gl_Position=projectionMatrix*cam;}',
      fragmentShader:
        'varying float edge;void main(){gl_FragColor=vec4(.12,.87,1.,.038+.68*pow(1.-edge,3.));}',
    })
  );
  scene.add(bubble);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)'),
    inverse = new T.Quaternion();
  let trackYaw = 0,
    camGrade = 0.2,
    camBias = 0,
    aspect = 1,
    quality = 1,
    first = true;
  function resize() {
    aspect = innerWidth / innerHeight;
    let ratio =
      Math.min(
        devicePixelRatio || 1,
        2,
        Math.sqrt((small ? 1610000 : 2630000) / innerWidth / innerHeight)
      ) * quality;
    renderer.setPixelRatio(ratio);
    renderer.setSize(innerWidth, innerHeight, false);
    camera.aspect = aspect;
    camera.updateProjectionMatrix();
  }
  resize();

  const savedEye = new T.Vector3(),
    savedRotation = new T.Quaternion();
  let slide = null;
  function follow(p, t, dt, day) {
    // The skier tips over the summit lip. The chase camera follows the slope
    // normal averaged across several metres, instead of every snow ripple.
    let f = clamp(p.start / 2.05),
      run = f * f * (3 - 2 * f),
      narrow = clamp((1.03 - aspect) * 1.65);
    let follow = atan(direction(p.d + 3));
    let wanted = follow * 0.84 + p.yaw * 0.16;
    // Measure the slope under the skier and over the next crest.
    // Orbit along the fall line instead of clamping the height of the camera.
    const fall = (d) => height(center(d) + p.u, -d);
    const ground = height(p.x, p.z);
    const local = (fall(p.d - 3) - fall(p.d + 9)) / 12;
    const ahead = (ground - fall(p.d + 32)) / 32;
    const slope = clamp(mix(local, ahead, 0.37), 0.38, 1.04);
    const b = clamp(p.boostRatio);
    const cine = p.sceneTime == null && (p.cinematic ?? !reduce.matches);
    const shot = cameraMotion(p, cine);
    const yaw = shot.yaw * (1 - 0.14 * narrow);

    trackYaw = first ? 0 : damp(trackYaw, wanted, 5.4, dt);
    camGrade = first ? slope : damp(camGrade, slope, 4.8, dt);
    camBias = first
      ? 0
      : damp(camBias, clamp(p.offsetV * 0.077, -0.69, 0.69) * (1 - 0.57 * narrow), 7.4, dt);
    const distance =
      0.68 * (p.impact?.skid || 0) + mix(7.38, 8.12, run) + 0.45 * narrow + 0.49 * b + shot.distance;
    const orbit = trackYaw + yaw;
    const bias = camBias * (1 - shot.focus * 0.84);
    const theta = atan(camGrade) + mix(0.528, 0.476, run) + narrow * 0.027 + shot.pitch;
    const back = cos(theta) * distance;
    const high = sin(theta) * distance;
    const flight = clamp(p.air, 0, 5.3);
    const roll = shot.rolling * run;
    const jitter = !cine || reduce.matches ? 0 : (p.impact?.shake || 0) * 0.112;
    const heightAbove =
      high + flight * (0.61 + 0.155 * shot.focus) + 0.17 * shot.lead - 0.155 * shot.spring;
    camera.position.set(
      p.x - back * sin(orbit) - bias + jitter * sin(t * 55),
      ground + heightAbove + jitter * sin(t * 76),
      p.z + back * cos(orbit)
    );
    const down = theta - mix(0.232, 0.249, run) - flight * 0.009 - 0.024 * shot.lead;
    // During an arc the skier's hips remain framed, regardless of slope or aspect.
    const pitch = mix(down, Math.atan2(heightAbove - flight - 0.87, back) - 0.052, shot.focus);
    camera.rotation.set(-pitch, -orbit - bias * 0.084, roll + jitter * 0.111 * sin(t * 38), 'YXZ');
    const fov =
      mix(54 + 5 * narrow, 56 + 5 * narrow, run) + b * (cine ? 6 : 1.4) + flight * 0.63 + shot.lens;
    if (camera.fov !== fov) {
      camera.fov = fov;
      camera.updateProjectionMatrix();
    }
    if (p.sceneTime != null) frameIntro(camera, p, savedEye, savedRotation);
    if (p.rear > 0 || (p.ending > 0 && cine && !p.missed)) {
      // Cut to a low forward-mounted lens looking uphill at the live rider.
      const high = p.ending > 0 ? 0.3 : 1;
      const step = 5.68 + narrow * 1.12;
      const x = center(p.d + step) + p.u * 0.87 + 1.36 * Math.cos(p.start * 0.75);
      camera.position.set(x, p.y - 1.18 + 0.56 * high, p.z - step);
      camera.lookAt(p.x, p.y + 1.76 + 0.49 * high, p.z);
      camera.fov = 54 + narrow * 8;
      camera.updateProjectionMatrix();
    }

    camera.updateMatrixWorld();
    alpine.update(camera, t, p.d, day);
    first = p.sceneTime != null;
  }
  function pose(p, t, dt) {
    let a = grade(p.x, p.z),
      c = cross(p.x, p.z);
    if (p.onRamp) a -= 0.640625 * Math.sqrt(p.air / 2.05);
    if (p.grind && p.air < 0.819) a -= 0.41;
    if (p.air > 0 && !p.onRamp && !p.grind) a -= clamp(p.vy * 0.044, -0.16, 0.4);
    normal.set(-c, 1, -a).normalize();
    foundation.position.set(p.x, p.y + 0.02 - (p.missed ? p.ending * 8 : 0), p.z);
    foundation.quaternion.setFromUnitVectors(up, normal);
    turn.rotation.y = -p.yaw - (p.grindAngle || 0);
    axis.position.y = 0.85;
    axis.rotation.set(p.flip, -p.spin, p.roll, 'YXZ');
    hero.root.position.y = -0.85;
    hero.update(p, t, dt);
    const fall = p.impact;
    if (fall) {
      axis.rotation.set(fall.pitch, fall.twist, fall.tilt, 'YXZ');
      hero.root.position.y = 0;
      axis.position.y = hero.support(inverse.copy(axis.quaternion).invert());
    }
    p.skiSpan = 0.215 + 0.042 * abs(p.lean) - 0.019 * p.bend;
    bubble.visible = p.shield;
    bubble.position.set(p.x, p.y + 0.8, p.z - 0.21);
  }
  let gate;
  let warmed = 0,
    avg = 0.017,
    lightMode = false;
  function draw(p, t, dt, playing) {
    const movie = p.sceneTime != null;
    const cheap = slow && (playing || movie || p.start > 0);
    if (cheap !== lightMode) {
      lightMode = cheap;
      quality = cheap
        ? Math.min(0.85, Math.sqrt(287000 / (innerWidth * innerHeight)) / Math.min(2, devicePixelRatio))
        : 1;
      renderer.shadowMap.enabled = !cheap;
      resize();
    }
    if (playing && dt > 0) {
      avg = 0.91 * avg + 0.09 * dt;
      if (++warmed > 18 && avg > (slow ? 0.049 : 0.033) && !slow && quality > 0.68) {
        quality = Math.max(slow ? 0.56 : 0.66, quality * 0.825);
        warmed = 0;
        resize();
      }
    }
    const w = p.weather,
      day = sunlightAt(p);
    sky.day.set(day.night, day.evening, day.dawn);
    sky.set(p.zone === 3 ? 0 : w?.blizzard || 0, w?.drift || 0, w?.time || 0);
    const approaching = p.discipline === 'trial' && p.d >= 800 - DRAW - 30;
    if (approaching && !gate) gate = raceGate(scene);
    if (gate) gate.visible = approaching && p.progress < 997;
    landscape(p);
    follow(p, t, dt, day);
    pose(p, t, dt);
    sun(p, day);
    if ((movie || p.rear || p.ending) && !slide) slide = snowSlide(scene);
    if (slide) slide(movie ? p.sceneTime : null, p);
    let objects = mountain.update(p.d, aspect, visibleEvent(p));
    let f = objects.forest.filter((o) => -o.z - p.d < DRAW),
      propsHere = objects.flags;
    // Cull passed objects in the sight line from the chase cam to the skier.
    for (let o of p.items) {
      let dz = o.d - p.d;
      if (o.gone || (o.secret && !o.secret.entered) || dz > DRAW || dz < (o.type === 'rail' ? -28 : -7))
        continue;
      if (o.type === 'rock' || o.type === 'tree') {
        if (dz < -0.67 && o.type === 'tree' && abs(o.x - p.x) < 1.94) continue;
        f.push(o);
      } else if (!(o.type === 'ramp' && dz < -5.4)) propsHere.push(o);
    }
    if (p.rear || (p.ending && !p.missed)) {
      // Only rear shots need the forest on the uphill tiles. Uproot
      // individual firs as the moving powder front reaches their trunks.
      const front = p.d - p.gap * 0.76;
      f = f.map((o) => {
        if (o.type !== 'tree' || -o.z > front + 2) return o;
        const age = clamp((front + 2 + o.z) / 7);
        return { ...o, tip: age * 1.36 * Math.sign(o.x - center(-o.z)), z: o.z - age * 2 };
      });
      if (p.zone !== 3 && p.zone !== 4)
        for (let i = 0; i < 10; i++) {
          const d = Math.floor(front / 4) * 4 + Math.floor(i / 2) * 4 - 8,
            side = i % 2 ? 1 : -1;
          const u = side * (7.35 + 1.62 * sin(d)),
            x = center(d) + u,
            k = clamp((front + 3 - d) / 6);
          if (d < p.d - 3)
            f.push({
              type: 'tree',
              x,
              y: height(x, -d),
              z: -d - k * 1.4,
              h: 5.57 + 0.95 * Math.cos(d),
              id: d + side,
              tip: k * 1.53 * side,
            });
        }
    }
    if (visibleEvent(p)?.kind === 'pass')
      propsHere = propsHere.filter((o) => o.type !== 'flag' || abs(-o.z - visibleEvent(p).d) > 42);
    life.update(p, f, day);
    incident(p, f);
    touchShadow(p, f, propsHere, cheap);
    props.update(propsHere, t, camera);
    trees.update(f, camera, cheap);
    trails.update(p, t, dt);
    renderer.render(scene, camera);
  }
  const shop = showroom(renderer, hero, axis);
  function reset(equipped) {
    shop.restore();
    hero.setGear(equipped.outfit, equipped.ski, equipped.look);
    resize();
    tracksReset();
    first = true;
    if (quality !== 1 && !slow) {
      quality = 1;
      resize();
    }
    warmed = 0;
    avg = 0.017;
  }
  function tracksReset() {
    trails.reset();
    life.reset();
  }
  return { preview: shop.preview, draw, reset, resize, renderer, camera, scene, alpine, slow };
}
