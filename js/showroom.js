import { trailColor } from './locker.js';
import * as T from 'three';
const ridge = './assets/textures/snow-bowl.webp';

// Reuse the run model. Garments and topsheets use the same shader and palette
// on both sides of the menu. Move the root back before the next run.
export function showroom(renderer, hero, axis) {
  const studio = new T.Scene(),
    camera = new T.PerspectiveCamera(32, 1, 0.05, 30);
  const key = new T.DirectionalLight(0xfff7eb, 2.25),
    rim = new T.DirectionalLight(0xc6e7ff, 2.4);
  key.position.set(-4, 5, -3);
  rim.position.set(3, 2, 2);
  studio.add(key, rim, new T.HemisphereLight(0xe6f4ff, 0xc7dcf4, 1.63));
  const canvas = renderer.domElement;
  const shade = new T.Mesh(
    new T.PlaneGeometry(2.5, 3.5),
    new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      vertexShader:
        'varying vec2 v;void main(){v=(uv-.5)*2.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader:
        'varying vec2 v;void main(){float k=dot(v,v);float str=(.42*exp(-4.6*k)+.41*exp(-44.*v.x*v.x-4.*v.y*v.y))*(1.-smoothstep(.42,1.,k));gl_FragColor=vec4(.04,.18,.31,str);}',
    })
  );
  shade.rotation.x = -Math.PI / 2;
  studio.add(shade);
  const streaks = new T.Group();
  studio.add(streaks);
  for (const sign of [-1, 1]) {
    const pts = Array.from(
      { length: 28 },
      (_, j) =>
        new T.Vector3(
          sign * 0.198 + 0.14 * Math.sin(j * 0.19),
          0.008 + 0.009 * Math.sin(j * 0.5),
          0.7 + j * 0.085
        )
    );
    const mesh = new T.Mesh(
      new T.TubeGeometry(new T.CatmullRomCurve3(pts), 40, 0.05, 6, false),
      new T.MeshBasicMaterial({ vertexColors: true })
    );
    const n = mesh.geometry.attributes.position.count;
    mesh.geometry.setAttribute('color', new T.BufferAttribute(new Float32Array(n * 3), 3));
    streaks.add(mesh);
  }
  const tone = new T.Color();
  let entering = true;
  function preview({ outfit, ski, look, focus }, angle, zoom, t) {
    if (entering) {
      const image = document.getElementById('ridge');
      if (!image.src) image.src = ridge;
      studio.add(hero.root);
      hero.root.position.set(0, 0, 0);
      renderer.setClearColor(0x000000, 0);
      entering = false;
    }
    const w = canvas.clientWidth,
      h = canvas.clientHeight;
    if (!w || !h) return;
    const ratio = Math.min(devicePixelRatio || 1, 2, Math.sqrt(1540000 / w / h));
    if (canvas.width !== Math.floor(w * ratio) || canvas.height !== Math.floor(h * ratio)) {
      renderer.setPixelRatio(ratio);
      renderer.setSize(w, h, false);
    }
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    hero.setGear(outfit, ski, look);
    hero.display(zoom ? 'boards' : 'full');
    const podium = focus === 'cheer' ? Math.max(0, Math.min(1, 1.18 - 1.33 * Math.cos(t * 3.6))) : 0;
    hero.update({ showcase: true, podium }, t, 1);
    streaks.visible = focus === 'trail';
    if (streaks.visible)
      for (const [i, ribbon] of streaks.children.entries()) {
        const col = ribbon.geometry.attributes.color;
        for (let k = 0; k < col.count; k++) {
          const d = Math.floor(k / 7) * 0.16 + t * 3;
          tone
            .set(trailColor(look.trail, d, i ? 1 : -1) || '#9bbad2')
            .multiplyScalar(0.82 + 0.35 * Math.sin(d * 4));
          col.setXYZ(k, tone.r, tone.g, tone.b);
        }
        col.needsUpdate = true;
      }
    if (streaks.visible) {
      const d = 5.3 * Math.max(1, 0.82 / camera.aspect);
      camera.position.set(d * Math.sin(angle) * 0.73, 1.1 + d * 0.66, 0.61 - d * Math.cos(angle) * 0.73);
      camera.lookAt(0, 0.72, 0.61);
    } else if (zoom) {
      // The separate binding and boot meshes let the pair rotate on its own.
      // Start almost overhead so the complete sidecut is visible.
      const turn = angle - 0.98;
      const pitch = 1.245 - 0.66 * (1 - Math.cos(turn)) * 0.5;
      const d = 4.48 * Math.max(1, 1 / camera.aspect);
      const a = turn - 2.77;
      camera.position.set(
        d * Math.sin(a) * Math.cos(pitch),
        0.055 + d * Math.sin(pitch),
        -0.05 - d * Math.cos(a) * Math.cos(pitch)
      );
      camera.lookAt(0, 0.055, -0.05);
    } else {
      const hat = { santa: 0.24, tux: 0.23, alien: 0.42, pirate: 0.26, panda: 0.27 }[outfit] || 0;
      const close = focus === 'helmet' || focus === 'lens',
        upper = focus === 'pack' || focus === 'dye',
        hand = focus === 'glove';
      const dist =
        (hand ? 1.4 : close ? 1.65 : upper ? 2.57 : focus === 'cheer' ? 4.62 : 4.2 + hat) *
        Math.max(1, 0.91 / camera.aspect);
      const pitch = 0.119,
        aim = hand ? 1.02 : close ? 1.582 : upper ? 1.245 : focus === 'cheer' ? 1.01 : 0.84 + hat * 0.25;
      const x = hand ? 0.38 : 0,
        z = hand ? -0.15 : 0;
      camera.position.set(
        x + dist * Math.sin(angle) * Math.cos(pitch),
        aim + dist * Math.sin(pitch),
        z - dist * Math.cos(angle) * Math.cos(pitch)
      );
      camera.lookAt(x, aim, z);
    }
    renderer.render(studio, camera);
  }
  function restore() {
    if (entering) return;
    hero.display();
    axis.add(hero.root);
    renderer.setClearColor(0, 1);
    entering = true;
  }
  return { preview, restore };
}
