// Near-camera crystals complement the world-space snow in trails.js. Draw
// a small atlas of soft edges, depths and motion blur once, including the
// cool rim that lets a flake read against a white patch of sunlit snow.
import { clamp, rng } from './mountain.js';
const { PI, sin, cos, abs, round, min, max } = Math;
const wrap = (x) => x - Math.floor(x);
function atlas() {
  const tex = document.createElement('canvas'),
    side = 80;
  tex.width = side * 13;
  tex.height = side * 3;
  const ctx = tex.getContext('2d');
  for (let depth = 0; depth < 3; depth++)
    for (let i = -6; i <= 6; i++) {
      const v = i / 6,
        k = abs(v),
        scale = 1 + 1.95 * k;
      ctx.save();
      ctx.translate((6.5 + i) * side, (depth + 0.5) * side);
      ctx.rotate(-Math.atan(2.65 * v));
      ctx.scale(0.96 - 0.29 * k, scale);
      const r = 32 / scale;
      const g = ctx.createRadialGradient(0, 0, 0, 0, 0, r);
      const focus = [0.46, 0.35, 0.22][depth];
      g.addColorStop(0, '#ffffff');
      g.addColorStop(focus, '#fcfefffa');
      g.addColorStop(focus + 0.16, '#e7f6ffab');
      g.addColorStop(focus + 0.31, depth === 2 ? '#d9eeff44' : '#4264973b');
      g.addColorStop(1, '#4569a000');
      ctx.fillStyle = g;
      ctx.fillRect(-r, -r, 2 * r, 2 * r);
      ctx.restore();
    }
  return tex;
}
export function fallingSnow(g, mist) {
  const R = rng(17441),
    tex = atlas();
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const field = Array.from({ length: 1260 }, () => {
    const z = R(),
      big = z ** 5;
    return {
      x: R(),
      y: R(),
      z,
      angle: 2 * PI * R(),
      rate: 0.092 + 0.073 * R() + 0.255 * z * z,
      size: (0.0036 + 0.006 * z + 0.015 * big) * (0.77 + 0.53 * R()),
      speed: 0.38 + 0.19 * R() + z * 0.83,
      glow: 0.61 + R() * 0.38,
      depth: z < 0.63 ? 0 : z < 0.88 ? 1 : 2,
      trail: 0.5 + 0.49 * R(),
    };
  });
  const banks = Array.from({ length: 18 }, () => ({
    phase: R(),
    freq: 0.37 + 0.52 * R(),
    y: R(),
    size: 0.49 + 0.51 * R(),
  }));
  let top, shade;
  function resize(w, h) {
    top = g.createLinearGradient(0, 0, 0, h);
    top.addColorStop(0, '#536e91a1');
    top.addColorStop(0.35, '#768fb21c');
    top.addColorStop(0.67, '#a8bfd500');
    top.addColorStop(1, '#82a2c637');
    shade = g.createLinearGradient(0, 0, 0, h);
    shade.addColorStop(0, '#90a9c8f8');
    shade.addColorStop(0.33, '#9fb8d3bf');
    shade.addColorStop(0.64, '#5b749239');
    shade.addColorStop(1, '#6586a945');
  }
  function draw(p, w, h, lite) {
    const weather = p.weather;
    const motion = reduced ? 0.46 : 1;
    const t = (weather?.time ?? p.sceneTime ?? 0) * motion;
    const fall = (weather?.fall ?? t / motion) * motion;
    const wind = (weather?.drift ?? (0.043 * t) / motion) * motion;
    const power = weather?.blizzard || 0;
    const gust = (weather?.gust || 0) * motion;
    const breeze = (p.lean || 0) * 0.033;
    const extent = clamp(w / h, 0.44, 2.22);
    if (power > 0.001) {
      g.globalAlpha = power;
      g.fillStyle = lite ? shade : top;
      g.fillRect(0, 0, w, h);
      // Thin bands of airborne powder cross the hillside, leaving a gap
      // over the near approach so the rail entry and landing stay visible.
      for (let i = 0; i < banks.length; i++) {
        const b = banks[i],
          u = wrap(b.phase + (wind * b.freq) / (extent + 1.6));
        const y = i < 12 ? 0.022 + b.y * 0.377 : 0.75 + b.y * 0.27;
        const r = (i < 12 ? 0.98 : 0.68) * b.size;
        const thick = (i < 12 ? 0.215 : 0.062) * b.size;
        const x = (w + 2 * r * h) * u - r * h;
        g.globalAlpha = power * (i < 12 ? 0.17 : 0.1) * (0.79 + 0.2 * sin(i + 4 * t));
        g.drawImage(
          mist,
          x - r * h,
          (y + 0.022 * cos(t * 2 + b.phase * 7) - thick) * h,
          2 * r * h,
          2 * thick * h
        );
      }
    }
    const normal = round((86 + 127 * extent) * (weather ? 1 : 0.55));
    const amount = min(1260, (normal + power * (224 + 319 * extent)) * (reduced ? 0.52 : 1));
    const sizeScale = clamp(1 / Math.sqrt(extent), 0.75, 1.11);
    for (let i = 0; i < amount; i++) {
      const f = field[i];
      const phase = f.angle + t * (0.73 + f.z);
      const sx = wrap(f.x + (wind * f.speed + 0.032 * sin(phase) - breeze * f.z) / extent);
      const sy = wrap(f.y + fall * f.rate + 0.013 * cos(phase * 1.3));
      let opacity = f.glow * (0.78 + 0.19 * sin(phase * 1.81)) * (1 - 0.31 * power);
      opacity *= clamp(min(sx, 1 - sx, sy, 1 - sy) * 33) * clamp((amount - i) * 0.046);
      const focus = clamp((abs(sx - 0.5) * extent + 0.69 * abs(sy - 0.62) - 0.045) * 6);
      opacity *= 0.4 + 0.6 * focus;
      if (opacity < 0.018) continue;
      const k = round(6 * gust * f.trail + 0.59 * cos(phase));
      const frame = clamp(k, -6, 6);
      const size = max(3, h * sizeScale * f.size) * (1 + abs(frame) * 0.33) * (1 - 0.15 * power);
      g.globalAlpha = opacity;
      g.drawImage(
        tex,
        (frame + 6) * 80,
        f.depth * 80,
        80,
        80,
        sx * w - size * 0.5,
        sy * h - size * 0.5,
        size,
        size
      );
    }
    g.globalAlpha = 1;
  }
  return { resize, draw };
}
