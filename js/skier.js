import { color } from './locker.js';
import { celebration } from './tricks.js';
// Snow Rush athlete. Mesh segments are modeled at garment seams in Blender.
// Solve each joint on a preferred bend plane so boots stay planted on snow.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
const model = './assets/models/skier.glb';
const V = THREE.Vector3,
  down = new V(0, -1, 0);
const { sin, cos, abs, PI, min, max, sqrt } = Math;
const sat = (x) => max(0, min(1, x));
const unit = (x) => max(-1, min(1, x));

// Store independent topsheet and garment dyes, preserving every fabric
// wrinkle, seam, cuff and reflective insert across repeated purchases.
import { catalogue } from './economy.js';
const ids = (type) => catalogue.filter((item) => item.type === type).map((item) => item.id);
const wardrobe = ids('outfit'),
  boards = ids('ski');
const backpacks = ['RescuePack', 'FlannelPack', 'RacerArmor', 'AlienPack', 'CosmicOrbit'];
const fitted = { TwinBraids: 28, SentryVisor: 29, ApexFins: 30, RescuePack: 31 };
const extras = {
  Frost: 26,
  Onyx: 27,
  Santa: 3,
  Street: 4,
  Flannel: 5,
  Racer: 6,
  Cosmic: 7,
  Tux: 8,
  Alien: 9,
  Pirate: 10,
  Panda: 11,
};
function gearPalettes(mesh) {
  const pants = /^(Thigh|Shin)/.test(mesh.name);
  const attr = mesh.geometry.getAttribute('color'),
    base = attr.array,
    pos = mesh.geometry.attributes.position;
  const palettes = wardrobe.map(() => base.slice());
  const pigment = new THREE.Color();
  for (let i = 0; i < base.length; i += attr.itemSize) {
    const j = i / attr.itemSize,
      r = attr.getX(j),
      g = attr.getY(j),
      b = attr.getZ(j);
    const x = pos.getX(j),
      y = pos.getY(j),
      z = pos.getZ(j);
    function paint(slot, hex, k = 1) {
      pigment.setHex(hex).multiplyScalar(k).toArray(palettes[slot], i);
    }
    if (pants) {
      const k = Math.max(0.04, Math.min(b * 32, 1.3));
      paint(3, y < -0.36 && mesh.name.startsWith('Shin') ? 0x14141d : 0xa80e21, k);
      paint(4, 0x53749a, k * (0.91 + sin(x * 174 + y * 391 + z * 36) * 0.083));
      paint(5, 0x25344b, k);
      paint(6, abs(x) > 0.099 && abs(z) < 0.031 ? 0xb3fa0f : 0x192131, k);
      paint(7, 0x322455, k);
      paint(8, abs(x) > 0.083 && abs(z) < 0.02 ? 0x434960 : 0x171d2b, k);
      paint(9, abs(x) > 0.085 && abs(z) < 0.04 ? 0x29e1de : 0x443380, k);
      paint(10, mesh.name.startsWith('Shin') ? 0x492c24 : 0x241d38, k);
      paint(11, mesh.name.startsWith('Shin') ? 0x392227 : 0x653129, k);
    } else if (r > g * 2.7 && r > b * 3 && r > 0.095) {
      const accent = g > r * 0.11 || g < r * 0.044;
      paint(1, accent ? 0x18c4ed : 0xe9f2ff, r);
      paint(2, accent ? 0xffbb38 : 0x1f262f, r);
      paint(3, accent ? 0xfe2836 : 0xe10c2a, r);
      paint(4, accent ? 0x7e8692 : 0xbec6d0, r * (0.91 + 0.11 * sin((x + y + z) * 1178)));
      const u = Math.cos((x + z) * 45) > 0.05,
        v = Math.cos(y * 49) > 0.05;
      paint(5, u && v ? 0x1e1724 : u || v ? 0x701226 : 0xf2392d, r);
      paint(6, accent || (y < 0.16 && mesh.name === 'Core') ? 0x202c3a : 0xc0fc0b, r);
      const f = sin(y * 10 + x * 14 + sin(z * 17));
      paint(7, accent ? 0x58f0ef : f < -0.58 ? 0x28225e : f > 0.66 ? 0xb340cf : 0x6627bd, r);
      paint(8, accent ? 0x2c3343 : 0x171c2a, r);
      paint(9, accent ? 0x0ad8d8 : 0x6755c2, r);
      paint(10, accent ? 0xf3ae2e : 0xb41c37, r);
      paint(11, mesh.name.startsWith('Elbow') ? 0x553233 : 0xd95719, r);
    }
  }
  const dyeMask = [];
  if (!pants)
    for (let i = 0; i < attr.count; i++) {
      const r = attr.getX(i),
        g = attr.getY(i),
        b = attr.getZ(i);
      if (r > g * 2.7 && r > b * 3 && r > 0.095) dyeMask.push(i, r);
    }
  return (outfit, custom) => {
    const slot = wardrobe.indexOf(outfit);
    base.set(palettes[Math.max(0, slot)]);
    if (custom.dye && dyeMask.length) {
      const tone = new THREE.Color(color('dye', custom.dye));
      for (let i = 0; i < dyeMask.length; i += 2) {
        const j = dyeMask[i],
          k = dyeMask[i + 1] * (0.86 + 0.36 * attr.getX(j));
        attr.setXYZ(j, tone.r * k, tone.g * k, tone.b * k);
      }
    }
    attr.needsUpdate = true;
  };
}
export async function createSkier(modelBytes) {
  const loader = new GLTFLoader();
  const gltf = modelBytes
    ? await loader.parseAsync(modelBytes, '')
    : model.startsWith('data:')
      ? await loader.parseAsync(
          Uint8Array.from(atob(model.slice(model.indexOf(',') + 1)), (s) => s.charCodeAt(0)).buffer,
          ''
        )
      : await loader.loadAsync(model);
  const root = gltf.scene;
  root.name = 'Summit';
  const part = {},
    dye = [],
    accessories = [],
    decks = [];
  root.traverse((o) => {
    if (!o.isMesh) return;
    part[o.name] = o;
    o.castShadow = true;
    o.receiveShadow = false;
    o.material.side = THREE.FrontSide;
    if (fitted[o.name]) {
      o.userData.slot = fitted[o.name];
      o.visible = false;
      return;
    }
    const key = Object.keys(extras).find((k) => o.name.startsWith(k));
    if (key) {
      o.userData.slot = extras[key];
      accessories.push(o);
    } else if (o.name.startsWith('Deck')) {
      o.userData.slot = 12 + Number(o.name.slice(4, 6));
      decks.push(o);
    } else {
      if (/^(Core|Arm|Elbow|Thigh|Shin)/.test(o.name)) dye.push(gearPalettes(o));
      // Keep the transform driving an alternate garment even while its original
      // shell or helmet is hidden. Materials can be shared in a glTF.
      if (['Core', 'Crown', 'Lens'].includes(o.name)) {
        o.material = o.material.clone();
        o.userData.slot = o.name === 'Core' ? 24 : 25;
      }
    }
  });
  const details = [];
  // Preserve the original stamped leather, lens highlights and helmet vents.
  for (const name of [
    'Crown',
    'Lens',
    'GloveL',
    'GloveR',
    'TuxJacket',
    'PirateCoat',
    'PandaCoat',
    'AlienSuit',
    'SantaCoat',
  ]) {
    const mesh = part[name],
      geom = mesh.geometry,
      c = geom.attributes.color,
      q = geom.attributes.position;
    const key =
      name === 'Crown' ? 'helmet' : name === 'Lens' ? 'lens' : name.startsWith('Glove') ? 'glove' : 'dye';
    const original = c.array.slice();
    details.push((custom) => {
      c.array.set(original);
      if (custom[key]) {
        const tone = new THREE.Color(color(key, custom[key]));
        for (let i = 0; i < c.count; i++) {
          const r = c.getX(i),
            g = c.getY(i),
            b = c.getZ(i),
            y = q.getY(i);
          let shade = 0,
            glint = 0;
          if (key === 'helmet' && y > -0.031 && b > 0.012 && r < 0.18) shade = Math.min(1.1, b * 20);
          if (key === 'lens' && r > 0.13 && r > b * 2) {
            shade = 0.27 + r * 0.73;
            glint = g ** 1.3 * 0.82;
          }
          if (key === 'glove' && r < 0.08) shade = 0.24 + Math.min(0.84, 22 * b);
          if (
            key === 'dye' &&
            y > 0.02 &&
            y < 0.51 &&
            Math.abs(q.getX(i)) > 0.016 &&
            ((r > g * 1.55 && r > b * 1.6) || (b > r * 1.2 && b > g * 1.3))
          )
            shade = 0.43 + 0.49 * Math.max(r, b);
          if (shade && custom[key] >= 4 && key === 'helmet') {
            const stripe = Math.abs(q.getX(i) + 0.31 * q.getZ(i));
            if (stripe > 0.025 && stripe < 0.052) shade *= 0.065;
          }
          if (shade && custom[key] >= 4 && key === 'glove' && y > 0.02) shade *= 0.065;
          if (shade) c.setXYZ(i, tone.r * shade + glint, tone.g * shade + glint, tone.b * shade + glint);
        }
      }
      c.needsUpdate = true;
    });
  }
  // Refinish the existing jet, race and planet shells. Keep all the black
  // seals and seams, and restore the source colors when swapping back.
  for (const [name, edition] of [
    ['AlienPack', 7],
    ['RacerArmor', 8],
    ['CosmicOrbit', 9],
  ]) {
    const c = part[name].geometry.attributes.color,
      base = c.array.slice();
    const tone = new THREE.Color(color('pack', edition));
    details.push((custom) => {
      c.array.set(base);
      if (custom.pack === edition)
        for (let i = 0; i < c.count; i++) {
          const r = c.getX(i),
            g = c.getY(i),
            b = c.getZ(i),
            m = max(r, g, b);
          if (m > 0.04 && min(r, g, b) < m * 0.65) {
            const f = 0.32 + 0.78 * m;
            c.setXYZ(i, f * tone.r, f * tone.g, f * tone.b);
          }
        }
      c.needsUpdate = true;
    });
  }
  let outfitID,
    skiID,
    signature,
    look = {},
    woman = false;
  function setGear(outfit = 'bara', ski = 'glacier', custom = {}) {
    const key = JSON.stringify(custom);
    if (signature !== key) outfitID = undefined;
    signature = key;
    look = custom;
    woman = look.athlete === 1;
    if (outfit === outfitID && ski === skiID) return;
    outfitID = outfit;
    skiID = ski;
    for (const apply of dye) apply(outfit, look);
    for (const apply of details) apply(look);
    for (const o of accessories)
      o.visible = wardrobe[o.userData.slot >= 26 ? o.userData.slot - 25 : o.userData.slot] === outfit;
    // A selected helmet or set of goggles replaces an opaque costume mask.
    const mask = ['panda', 'alien'].includes(outfit) && !look.helmet && !look.lens;
    for (const o of accessories) {
      if (o.parent === part.Crown && (look.helmet || (look.lens && /Mask/.test(o.name)))) o.visible = false;
    }
    if (look.pack)
      for (const [i, name] of backpacks.entries())
        part[name].visible = [0, 1, 2, 3, 4, 5, 6, 5, 4, 6][look.pack] === i + 2;
    part.TwinBraids.visible = woman && !mask;
    part.SentryVisor.visible = look.helmet === 2 || look.helmet === 5;
    part.ApexFins.visible = look.helmet === 3 || look.helmet === 6;
    for (const n of ['Core', 'ArmL', 'ArmR', 'ElbowL', 'ElbowR', 'ShinL', 'ShinR', 'ThighL', 'ThighR']) {
      const limb = part[n];
      limb.scale.x = woman ? (n === 'Core' ? 0.883 : 0.92) : 1;
      limb.scale.z = woman ? 0.934 : 1;
    }
    part.Core.scale.y = woman ? 0.937 : 1;
    for (const o of decks) o.visible = boards[o.userData.slot - 12] === ski;
    part.Core.material.visible = wardrobe.indexOf(outfit) < 8;
    part.Crown.material.visible = part.Lens.material.visible = !mask;
  }
  // Isolate the selected pair for a close inspection of its shape and bindings.
  let boardsOnly = false;
  function display(mode = 'full') {
    boardsOnly = mode === 'boards';
    for (const child of root.children) {
      const ski = child.name.startsWith('Ski');
      child.visible = mode === 'full' || (mode === 'boards') === ski;
    }
    part.BootL.visible = part.BootR.visible = mode !== 'boards';
  }
  setGear();
  const hips = part.Core,
    head = part.Crown,
    lens = part.Lens;
  const limbs = ['L', 'R'].map((side, i) => ({
    sign: i * 2 - 1,
    ski: part['Ski' + side],
    thigh: part['Thigh' + side],
    shin: part['Shin' + side],
    arm: part['Arm' + side],
    elbow: part['Elbow' + side],
    glove: part['Glove' + side],
    pole: part['Pole' + side],
  }));
  const delta = new V(),
    a = new V(),
    b = new V(),
    j = new V(),
    axis = new V(),
    pole = new V();
  function join(mesh, from, to, size) {
    mesh.position.copy(from);
    delta.subVectors(to, from);
    mesh.scale.y = delta.length() / size;
    mesh.quaternion.setFromUnitVectors(down, delta.normalize());
  }
  function solve(from, to, x, y, z, lenA, lenB) {
    axis.subVectors(to, from);
    const d = axis.length();
    axis.divideScalar(d);
    pole.set(x, y, z);
    pole.addScaledVector(axis, -axis.dot(pole)).normalize();
    const l = (lenA * lenA - lenB * lenB + d * d) / (2 * d);
    return j
      .copy(from)
      .addScaledVector(axis, l)
      .addScaledVector(pole, sqrt(max(0.001, lenA * lenA - l * l)));
  }
  function local(v, x, y, z) {
    return v.set(x, y, z).applyQuaternion(hips.quaternion).add(hips.position);
  }
  let kick = 0,
    lastHeight = 0;
  function update(p = {}, t = 0, dt = 1 / 60) {
    const glance = p.glance || 0,
      push = p.push || 0;
    const idle = !!p.showcase,
      grind = p.grind ? sat(abs(p.grindAngle ?? 1.52) / 1.48) : 0;
    const lean = idle ? 0 : unit(p.lean || 0),
      side = abs(lean),
      tuck = idle ? 0 : sat(p.bend || 0);
    const speed = idle ? 0 : sat((p.speed || 0) / 18),
      h = idle || p.onRamp || p.grind ? 0 : max(0, p.air || 0),
      up = sat(h * 0.93);
    const fall = p.impact,
      coil = fall?.curl || 0,
      plant = fall?.brace || 0,
      arms = fall?.flail || 0;
    const impact = idle || fall ? 0 : sat(p.hurt || 0),
      spin = idle ? 0 : sin(PI * sat(p.trick || 0));
    if (h === 0 && lastHeight > 0.001 && speed > 0.1) kick = min(1, kick + 0.85);
    if (idle) kick = 0;
    lastHeight = h;
    kick *= Math.exp(-dt * 8);
    const bounce = (0.004 + 0.006 * speed) * sin(t * (2.58 + speed * 4.3));
    const grab = p.grab || 0,
      cheer = celebration(p);
    const crouch = min(
      1,
      tuck + coil * 0.83 + plant * 0.86 + grab * 0.19 + 0.18 * grind + 0.32 * kick + 0.31 * impact
    );
    const hipsY =
      (idle ? 0.995 : 0.953) -
      (woman ? 0.046 : 0) -
      0.258 * crouch -
      0.075 * side -
      0.046 * speed -
      0.09 * up +
      bounce;
    const sway = sin(t * 1.93) * 0.011 * (1 - speed);
    hips.position.set(
      0.282 * lean + sway + 0.059 * impact * sin(t * 31),
      hipsY,
      (idle ? 0.049 : 0.089) + 0.14 * crouch + 0.044 * speed + 0.027 * side
    );
    hips.rotation.set(
      (idle ? -0.056 : -0.209) +
        0.27 * grind -
        0.684 * crouch -
        0.158 * speed -
        0.059 * side -
        0.16 * up +
        bounce,
      (p.grindAngle || 0) * 0.36 + 0.226 * lean + 0.26 * spin + (idle ? 0.074 : 0.0),
      -0.221 * lean - 1.26 * sway + 0.17 * impact * sin(27 * t),
      'ZXY'
    );
    if (fall) {
      hips.position.y -= 0.1 * coil + 0.105 * plant;
      hips.position.x += fall.side * (0.143 * arms - 0.121 * plant);
      hips.rotation.y += fall.side * (0.49 * arms + 0.31 * plant);
      hips.rotation.z += fall.side * (0.44 * arms - 0.21 * plant);
      hips.rotation.x += 0.18 * coil - 0.21 * plant;
    }
    hips.rotation.x += 0.3 * cheer;
    hips.rotation.y -= 0.21 * cheer;
    if (glance) {
      hips.rotation.y -= 0.69 * glance;
      hips.rotation.x += 0.14 * glance;
    }
    local(head.position, 0.004 * lean, woman ? 0.655 : 0.695, -0.026 - 0.035 * crouch);
    head.rotation.set(
      0.008 - 0.16 * crouch - 0.094 * up + 0.013 * cos(t * 2.6),
      (p.grindAngle || 0) * 0.72 - 0.276 * lean - 0.246 * spin + 0.075 * sin(t * 1.35) * (1 - speed),
      -0.13 * lean - 0.035 * sin(t * 2.1) - 0.12 * impact,
      'ZXY'
    );
    if (glance) {
      head.rotation.y -= 1.93 * glance;
      head.rotation.x += 0.23 * glance;
    }
    part.TwinBraids.rotation.x = 0.12 * lean - 0.21 * speed + 0.048 * sin(t * 6);
    part.TwinBraids.rotation.z = 0.21 * lean + 0.06 * sin(t * 5.1);
    lens.position.copy(head.position);
    lens.quaternion.copy(head.quaternion);
    for (const { sign: s, ski, thigh, shin, arm, elbow, glove, pole: stick } of limbs) {
      const inner = lean * s;
      // Stagger skis around the apex of a turn. Draw the inside ski under
      // the body at takeoff, then cross the tips during a spin.
      ski.position.set(
        s * ((idle ? 0.188 : 0.215) + 0.042 * side - 0.019 * crouch + 0.058 * up - 0.117 * spin),
        0.015 * side + up * (0.043 + 0.04 * s) + spin * (s > 0 ? 0.092 : 0.24),
        idle ? -0.047 * s : -0.159 * inner + up * s * 0.091
      );
      ski.rotation.set(
        0.144 * up + s * 0.061 * up + s * 0.186 * spin,
        (idle ? -0.073 : -0.017) * s - 0.02 * inner - 0.134 * s * up + 0.52 * s * spin,
        -0.296 * lean + s * 0.069 * spin,
        'YXZ'
      );
      if (fall) {
        const outside = s * fall.side;
        ski.position.x += s * (0.09 * arms - 0.054 * coil + 0.071 * plant);
        ski.position.z += outside * (0.197 * arms + 0.16 * coil - 0.23 * plant);
        ski.position.y += coil * (0.12 + 0.092 * outside) + Math.max(0, outside) * 0.152 * arms;
        ski.rotation.y += s * (0.29 * arms - 0.116 * coil + 0.13 * plant);
        ski.rotation.x += coil * (0.11 + 0.11 * outside) - (fall.tree ? 0.04 : 0.26) * arms;
        ski.rotation.z += s * coil * 0.3;
      }
      if (s === 1 && grab) {
        ski.position.x += 0.211 * grab;
        ski.position.y += 0.237 * grab;
        ski.position.z -= 0.109 * grab;
        ski.rotation.x += 0.508 * grab;
        ski.rotation.y -= 0.534 * grab;
        ski.rotation.z += 0.24 * grab;
      }
      if (boardsOnly) {
        ski.position.x = s * 0.24;
        ski.rotation.y = 0;
      }
      local(a, s * 0.104, 0.003, 0.009);
      b.set(0, 0.161, 0).applyQuaternion(ski.quaternion).add(ski.position);
      solve(a, b, 0.055 * s + 0.543 * lean, -0.116, -1, 0.438, 0.414);
      join(thigh, a, j, 0.436);
      join(shin, j, b, 0.414);
      // Elbows are free to swing as each hand plants, drags or lifts its pole.
      local(a, s * (woman ? 0.195 : 0.219), woman ? 0.412 : 0.439, 0.011);
      if (idle) {
        b.set(
          hips.position.x + s * 0.374,
          hipsY - 0.074 + s * 0.026 + bounce,
          -0.112 - 0.071 * s + 0.012 * sin(t * 1.5 + s)
        );
      } else {
        b.set(
          hips.position.x + s * (0.441 + 0.108 * side + 0.231 * up - 0.153 * crouch) + 0.064 * lean,
          hipsY +
            0.025 +
            0.097 * speed -
            0.136 * inner +
            0.334 * up +
            0.099 * s * spin +
            0.028 * cos(t * 4 + s),
          -0.19 - 0.152 * speed - 0.186 * crouch - 0.078 * inner + 0.043 * sin(t * 2.5 + s) * speed
        );
      }
      if (grab) {
        if (s === 1)
          b.lerp(delta.set(0.074, 0.039, -0.313).applyQuaternion(ski.quaternion).add(ski.position), grab);
        else {
          b.x -= grab * 0.094;
          b.y += grab * 0.162;
        }
      }
      if (cheer) {
        const style = p.celebrate ?? look.cheer;
        if (style === 1) {
          if (s === 1) b.lerp(delta.set(a.x + 0.19, a.y + 0.38 + 0.16 * sin(15 * t), a.z - 0.22), cheer);
        } else if (style === 2) {
          b.lerp(delta.set(a.x + s * 0.608, a.y + 0.085 * sin(t * 5 + s), a.z - 0.11), cheer);
        } else if (style === 3) {
          if (s === 1)
            b.lerp(
              delta.set(head.position.x + 0.134, head.position.y + 0.032, head.position.z - 0.112),
              cheer
            );
          else b.lerp(delta.set(a.x - 0.43, a.y - 0.14, a.z - 0.19), cheer);
        } else
          b.lerp(
            delta.set(a.x + s * (s === 1 ? 0.29 : 0.48), a.y + (s === 1 ? 0.52 : 0.26), a.z - 0.26),
            cheer
          );
      }
      if (glance || push) {
        b.z += 0.36 * glance * s + 0.58 * push;
        b.y += 0.09 * glance * s - 0.13 * push;
        b.x += 0.06 * glance;
      }
      if (grind) {
        b.lerp(
          delta.set(
            a.x + s * 0.48,
            a.y - 0.08 + 0.085 * sin(t * 4 + s),
            a.z + 0.19 * s * (p.grindAngle || 0)
          ),
          grind
        );
      }
      if (fall) {
        const outside = s * fall.side;
        b.x += s * 0.18 * arms;
        b.y += arms * (0.23 - 0.265 * outside);
        b.z += arms * outside * 0.32;
        b.lerp(delta.set(hips.position.x + 0.205 * s, hipsY + 0.18 - 0.09 * outside, -0.342), coil);
        b.lerp(delta.set(hips.position.x + 0.316 * s, 0.079 + 0.11 * (1 - outside), -0.51), plant);
        delta.subVectors(b, a);
        if (delta.length() > 0.649) b.copy(a).addScaledVector(delta.normalize(), 0.649);
      }
      solve(a, b, s * 0.544, -0.28, 1, 0.323, 0.317);
      join(arm, a, j, 0.32);
      join(elbow, j, b, 0.317);
      glove.position.copy(b);
      glove.rotation.set(idle ? -0.31 : -0.471 - 0.162 * speed, 0.16 * s, -0.195 * s);
      // Constrain pole tips close to the ground; avoid sliding through it.
      const low = min(1.137, b.y - 0.016) * (1 - 0.284 * up - 0.27 * grind),
        lateral = s * (0.157 + up * 0.179) - 0.141 * lean;
      axis.set(lateral, -low, sqrt(max(0.085, 1.204 ** 2 - low * low - lateral * lateral)));
      if (fall) axis.lerp(delta.set(s * 0.27, 0.062, 0.99), Math.min(1, coil + plant));
      stick.position.copy(b);
      stick.quaternion.setFromUnitVectors(down, axis.normalize());
    }
  }
  update({}, 0);
  // Support the rolling character on the nearest ski, shoulder, glove or
  // helmet as the contact patch moves around the tucked body.
  const localUp = new V();
  function support(rotation) {
    localUp.set(0, 1, 0).applyQuaternion(rotation).normalize();
    let h = 100;
    const point = (pt, r) => {
      h = min(h, pt.dot(localUp) - r);
    };
    point(hips.position, 0.145);
    point(head.position, 0.144);
    for (const { ski, arm, elbow, glove, shin } of limbs) {
      point(arm.position, 0.092);
      point(elbow.position, 0.078);
      point(glove.position, 0.06);
      point(shin.position, 0.078);
      for (const z of [-0.74, 0, 0.7])
        point(delta.set(0, 0.023, z).applyQuaternion(ski.quaternion).add(ski.position), 0.024);
    }
    return -h;
  }
  return { root, update, setGear, display, support };
}
