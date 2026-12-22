import { horizon } from './horizon.js';
import * as T from 'three';
import { center, height } from './mountain.js';
import { distanceGoal } from './modes.js';
// Pin the banner and finish line to the same terrain samples as the race clock.
export function raceGate(scene) {
  const root = new T.Group();
  root.name = 'Aruna 1000 • Finish';
  const d = distanceGoal / 1.25,
    x = center(d),
    y = height(x, -d);
  root.position.set(x, y, -d);
  scene.add(root);
  const box = new T.BoxGeometry(1, 1, 1);
  const ink = new T.MeshBasicMaterial({ color: 0x112844 }),
    hot = new T.MeshBasicMaterial({ color: 0xff491e }),
    snow = new T.MeshBasicMaterial({ color: 0xf3fcff });
  const bar = (a, b, c, w, h, z, m) => {
    const mesh = new T.Mesh(box, m);
    mesh.scale.set(w, h, z);
    mesh.position.set(a, b, c);
    root.add(mesh);
    return mesh;
  };
  for (const sign of [-1, 1]) {
    const a = sign * 9.2;
    bar(a, 2.15, 0, 0.39, 9.7, 0.47, ink);
    for (const s of [-1, 0, 1, 2]) bar(a, 1.55 * s + 0.7, 0, 0.54, 0.85, 0.55, hot);
    for (let i = 1; i <= 6; i++) {
      const h = height(center(d - 5 * i) + a, 5 * i - d) - y;
      const xx = center(d - 5 * i) - x + a;
      bar(xx, h + 1.2, i * 5, 0.12, 2.4, 0.12, ink);
      bar(xx, h + 1.8, i * 5, 0.49, 1.1, 0.18, i % 2 ? hot : snow);
    }
  }
  const cloth = document.createElement('canvas');
  cloth.width = 2048;
  cloth.height = 224;
  const g = cloth.getContext('2d');
  g.fillStyle = '#ff491e';
  g.fillRect(0, 0, 2048, 224);
  for (let i = 0; i < 36; i++)
    for (let j = 0; j < 4; j++) {
      if (i >= 11 && i < 25) continue;
      g.fillStyle = (i + j) % 2 ? '#0e243c' : '#fff';
      g.fillRect(16 + 56 * i, 56 * j, 56, 56);
    }
  g.fillStyle = '#fff';
  g.font = 'italic 900 183px Race, sans-serif';
  g.textAlign = 'center';
  g.fillText('FINISH', 1024, 175, 710);
  const map = new T.CanvasTexture(cloth);
  map.colorSpace = T.SRGBColorSpace;
  bar(0, 6, 0, 18.9, 2.05, 0.29, new T.MeshBasicMaterial({ map }));
  for (let i = 0; i < 32; i++)
    for (let j = 0; j < 2; j++) {
      const a = (i - 15.5) * 0.57,
        z = (j - 0.5) * 0.51;
      const strip = bar(
        a,
        height(x + a, z - d) - y + 0.055,
        z,
        0.58,
        0.048,
        0.53,
        (i + j) % 2 ? snow : ink
      );
      strip.rotation.x = -Math.atan((height(x + a, z - d + 0.25) - height(x + a, z - d - 0.25)) / 0.5);
      strip.rotation.z = Math.atan((height(x + a + 0.25, z - d) - height(x + a - 0.25, z - d)) / 0.5);
    }
  for (const material of new Set(root.children.map((o) => o.material))) horizon(material);
  return root;
}
