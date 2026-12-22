import { fallingSnow } from './flurries.js';
import { clamp, hash, rng } from './mountain.js';
// Snow plumes over the rear edge of the camera, built from translucent clusters.
export function createWeather(canvas) {
  let g = canvas.getContext('2d'),
    w = 0,
    h = 0;
  const R = rng(22105),
    mist = document.createElement('canvas');
  mist.width = mist.height = 320;
  // A single tile of turbulent powder, generated once. The softened front
  // is defined by fractal noise with a warm, sunlit rim and blue-grey hollows.
  const m = mist.getContext('2d'),
    n = mist.width;
  const img = m.createImageData(n, n),
    noise = new Float32Array(n * n);
  for (let cells = 5, amplitude = 1; cells <= n; cells *= 2, amplitude *= 0.57) {
    const pitch = n / cells,
      dim = cells + 1;
    const grid = Float32Array.from({ length: dim * dim }, () => R() * 2 - 1);
    for (let y = 0; y < n; y++) {
      const j = Math.floor(y / pitch),
        k = j * dim;
      let v = y / pitch - j;
      v *= v * (3 - 2 * v);
      for (let x = 0; x < n; x++) {
        const i = Math.floor(x / pitch),
          a = k + i,
          b = a + dim;
        let u = x / pitch - i;
        u *= u * (3 - 2 * u);
        noise[y * n + x] +=
          amplitude *
          ((grid[a] * (1 - u) + grid[a + 1] * u) * (1 - v) + (grid[b] * (1 - u) + grid[b + 1] * u) * v);
      }
    }
  }
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++) {
      const i = y * n + x,
        u = (x * 2) / n - 1,
        v = (y * 2) / n - 1;
      const r = Math.sqrt(u * u + v * v),
        turbulence = noise[i];
      const shape = 0.72 - r + 0.166 * turbulence;
      const a = clamp(0.16 + shape * 2.95) * clamp((1 - r) * 4);
      const brightness = clamp(0.47 + 0.28 * turbulence - 0.32 * v + 0.16 * u + 0.24 * (R() - 0.5));
      img.data[4 * i] = 123 + 137 * brightness;
      img.data[4 * i + 1] = 166 + 94 * brightness;
      img.data[4 * i + 2] = 207 + 54 * brightness;
      img.data[4 * i + 3] = 253 * a * a * (3 - 2 * a);
    }
  m.putImageData(img, 0, 0);
  const snowfall = fallingSnow(g, mist);
  function resize() {
    const scale = Math.min(devicePixelRatio || 1, 1.55, Math.sqrt(1450000 / (innerWidth * innerHeight)));
    w = canvas.width = Math.round(innerWidth * scale);
    h = canvas.height = Math.round(innerHeight * scale);
    snowfall.resize(w, h);
  }
  resize();
  function draw(p, t, lite = false) {
    let e = p.ending,
      level = p.rear > 0 || p.missed ? 0 : clamp(1 - p.gap / 53);
    if (p.missed && e > 0) {
      g.clearRect(0, 0, w, h);
      g.fillStyle = 'rgba(7,22,46,' + clamp(e * 1.23) + ')';
      g.fillRect(0, 0, w, h);
      return;
    }
    let intro = p.start && p.chase !== false ? clamp(p.start * 3) * clamp(1 - p.start * 0.34) : 0;
    g.clearRect(0, 0, w, h);
    if (p.zone !== 3) snowfall.draw(p, w, h, lite);
    if (level > 0.02 || intro > 0 || e) {
      const force = level * 0.81 + intro;
      let edge = (1.14 - level * 0.285 - intro * 0.13 - 1.14 * clamp(e * 1.31) ** 2) * h;
      let base = g.createLinearGradient(0, edge - 0.18 * h, 0, edge + 0.09 * h);
      base.addColorStop(0, '#a0c9eb00');
      base.addColorStop(1, '#cee6f8');
      g.globalAlpha = clamp((level + intro) * 4);
      g.fillStyle = base;
      g.fillRect(0, edge - 0.18 * h, w, 2 * h);
      for (let j = 0; j < 3; j++) {
        let step = h * (j === 2 ? 0.126 : 0.164);
        for (let k = -2; k < w / step + 2; k++) {
          const n = k + j * 87,
            phase = t * (1.8 + hash(n + 5) * 2.9) + n * 4;
          const x = step * k + Math.sin(phase) * 0.042 * h;
          const y = edge + h * (0.077 * j + 0.046 * Math.cos(phase) - 0.197 * Math.abs(x / w - 0.5));
          g.globalAlpha = clamp((level + intro + e) * 4) * (j ? 0.89 : 0.64);
          let r = h * (0.19 + hash(n) * 0.09 + 0.023 * Math.sin(phase * 1.7));
          g.drawImage(mist, x - r, y - r, 2 * r, 2 * r);
        }
      }
      for (let k = 0; k < 86; k++) {
        let x = hash(k) * w + Math.sin(t * 3 + k) * w * 0.045,
          u = (hash(30 * k + 3) + t * (0.88 + hash(k))) % 1,
          y = edge - u * h * (0.19 + hash(64 + k) * 0.2),
          s = h * (0.00088 + 0.0047 * hash(26 * k + 8));
        g.globalAlpha = (1 - u) * clamp(force * 1.5);
        g.fillStyle = 'white';
        g.beginPath();
        g.arc(x, y, s, 0, 6.29);
        g.fill();
      }
      if (level > 0.54 || e) {
        for (let k = 0; k < 33; k++) {
          const age = (hash(k + 11) + t * (0.71 + hash(k)) * 0.84) % 1;
          const s = (0.006 + 0.039 * hash(k + 283) ** 2) * h * clamp((level - 0.54) * 2.25 + e);
          const dx = (k % 2 === 0 ? 1 : -1) * (0.52 - 0.34 * age + 0.15 * hash(k * 19));
          const y = edge + h * (0.16 - 0.21 * age - 0.18 * hash(k - 7) * Math.sin(Math.PI * age));
          g.save();
          g.globalAlpha = 0.91 * Math.sin(Math.PI * age);
          g.translate((0.5 + dx) * w, y);
          g.rotate(k * 2.1 + t * (4 + hash(k) * 3));
          g.scale(s, s);
          g.beginPath();
          g.moveTo(-1, 0.01);
          g.lineTo(-0.48, -0.73);
          g.lineTo(0.65, -0.86);
          g.lineTo(1, 0.33);
          g.lineTo(0.12, 0.8);
          g.lineTo(-0.83, 0.63);
          g.closePath();
          g.fillStyle = '#82a8c9';
          g.fill();
          g.beginPath();
          g.moveTo(-1, 0.01);
          g.lineTo(-0.48, -0.73);
          g.lineTo(0.65, -0.86);
          g.lineTo(0.19, 0.09);
          g.closePath();
          g.fillStyle = '#e1fcff';
          g.fill();
          g.beginPath();
          g.moveTo(0.19, 0.09);
          g.lineTo(0.65, -0.86);
          g.lineTo(1, 0.33);
          g.lineTo(0.12, 0.8);
          g.closePath();
          g.fillStyle = '#b2d7ef';
          g.fill();
          g.restore();
        }
      }
      if (e > 0) {
        g.globalAlpha = clamp((e - 0.13) * 1.47);
        g.fillStyle = '#e5f5ff';
        g.fillRect(0, 0, w, h);
      }
    }
    if (!e && p.boostRatio > 0.02) {
      g.strokeStyle = 'white';
      g.lineCap = 'round';
      for (let i = 0; i < 45; i++) {
        let f = (hash(i) + t * 2.15) % 1,
          a = i * 2.4,
          u = 0.25 + 0.34 * f,
          c = w * Math.cos(a),
          d = h * Math.sin(a);
        g.globalAlpha = p.boostRatio * f * 0.8;
        g.lineWidth = 0.8 + f * 2;
        g.beginPath();
        g.moveTo(w * 0.5 + c * u, h * 0.48 + d * u);
        g.lineTo(w * 0.5 + c * (u + 0.072), h * 0.48 + d * (u + 0.072));
        g.stroke();
      }
    }
    if (!e && p.hurt > 0.45) {
      g.globalAlpha = clamp((p.hurt - 0.45) * 2);
      const v = g.createRadialGradient(w / 2, h * 0.55, h * 0.21, w / 2, h * 0.55, Math.max(w, h) * 0.59);
      v.addColorStop(0, '#ff341200');
      v.addColorStop(1, '#ff3c1955');
      g.fillStyle = v;
      g.fillRect(0, 0, w, h);
    }
    g.globalAlpha = 1;
  }
  return { draw, resize, mist };
}
