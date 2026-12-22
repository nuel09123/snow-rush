import { liteVisibility } from './horizon.js';
import { visibleEvent, slideEdge } from './signature.js';
import { hash, clamp } from './mountain.js';
import { smooth } from './opening.js';
export function liteEvents(p, c, w, h, point, line, oval, poly, mist) {
  const a = visibleEvent(p);
  if (!a) return;
  const d = a.d,
    age = p.d - d,
    side = a.side;
  c.globalAlpha = liteVisibility(-age - 34);
  const face = (u, v, b, e, color) => poly(color, point(u, b), point(v, b), point(v, e), point(u, e));
  if (a.kind === 'cliff') {
    if (age < 0) face(-11, 6.2, Math.max(p.d - 3, d - 14), d, '#199ef270');
    if (age < 9) face(-11, 6.2, Math.max(d, p.d - 3), d + 6.7, '#093054');
    for (let i = -10; i <= 6 && age < 7; i++) {
      const [x, y, s] = point(i, d + 6.7);
      poly('#7bccfe', [x, y], [x + s, y], [x + s * 0.3, y + s * 0.89]);
    }
  }
  if (a.kind === 'tree' && age < 2) {
    const lean = 1.54 * smooth(-36, -5, age),
      [x, y, s] = point(side * 8.65, d);
    const end = point(side * (8.65 - 10 * Math.sin(lean)), d, 10 * Math.cos(lean));
    line(x, y, ...end.slice(0, 2), '#604239', 0.4 * s);
    for (let j = 0; j < 12; j++) {
      const f = 0.21 + j * 0.066,
        at = point(side * (8.65 - 10 * Math.sin(lean) * f), d, 10 * Math.cos(lean) * f);
      oval(at[0], at[1], s * (1.35 - f), s * (1.41 - f), '#16404a');
      oval(at[0], at[1] - s * 0.36, s * (1.32 - f), s * (1.03 - f), '#f2fbff');
    }
  }
  if (a.kind === 'slide' && age > -42 && age < 8) {
    for (let j = 0; j < 36; j++) {
      const t = (p.start * 0.71 + hash(j)) % 1;
      const [x, y, s] = point(
        side * (slideEdge(a, p.d) + 11 * (1 - t)),
        Math.max(p.d - 1, d + hash(j + 14) * 11 - 5),
        0.45 + (1 - t) * 3
      );
      const r = s * (1.82 + hash(j + 77) * 3.41);
      c.drawImage(mist, x - r, y - r, 2 * r, 2 * r);
    }
  }
  if (a.kind === 'pass')
    for (let i = 34; i >= -12; i -= 3) {
      if (d + i < p.d - 1) continue;
      for (let j = 0; j < 22; j++) {
        const pos = (i0) =>
          point(Math.cos((i0 * Math.PI) / 22) * 9.48, d + i, Math.sin((i0 * Math.PI) / 22) * 10);
        const [x, y, s] = pos(j),
          [X, Y] = pos(j + 1);
        line(x, y, X, Y, i % 2 ? '#669ec1' : '#a8d6f0', s * 1.55);
      }
      for (let u of [-8.3, 8.3]) {
        const [x, y, s] = point(u, d + i, 2.35);
        oval(x, y, 0.15 * s, 0.45 * s, u * side > 0 ? '#50ffdd' : '#ffb23e');
      }
    }
  if (a.kind === 'lake' && age < 40) {
    face(-12, 12, Math.max(p.d - 3, d - 32), d + 39, '#079aba95');
    for (let j = -32; j < 36; j += 3) {
      if (j + d < p.d - 3) continue;
      for (let i = -10; i < 10; i += 2) {
        const [x, y, s] = point(i, d + j + hash(j + i)),
          [X, Y] = point(i + 2, d + j + hash(j + i + 2));
        line(x, y, X, Y, '#c6ffff', s * 0.07);
        line(x, y, X, Y, '#073f63', s * (j < age + 6 ? 0.05 : 0.01));
        line(x, y, ...point(i + (hash(i + j) - 0.5) * 1.75, d + j + 3).slice(0, 2), '#ccffff', s * 0.06);
      }
    }
  }
  if (a.kind === 'bridge' && age > -23 && age < 23) face(-9, 9, p.d - 4, p.d - 1.65, '#243554');
}
export function liteRear(p, c, w, h, oval, line, mist) {
  const t = p.start,
    near = 1 - p.gap / 54;
  const color = c.createLinearGradient(0, 0, 0, h);
  color.addColorStop(0, '#64a6d7');
  color.addColorStop(0.52, '#d4ecff');
  color.addColorStop(1, '#f4fdff');
  c.fillStyle = color;
  c.fillRect(0, 0, w, h);
  for (let i = 0; i < 35; i++) {
    const u = hash(i),
      r = h * (0.17 + u * 0.17 + near * 0.14),
      x = hash(42 * i) * w + 0.03 * w * Math.sin(i + t * 3),
      y = h * (0.24 + u * 0.13 + 0.24 * near + 0.056 * Math.cos(i + t * 3));
    c.drawImage(mist, x - r, y - r, 2 * r, 2 * r);
  }
  for (let i = 0; i < 26; i++) {
    let u = (hash(i) + t * 0.7) % 1;
    oval(hash(i * 3) * w, h * (0.39 + near * 0.22 + 0.11 * u), u * 0.043 * h, u * 0.027 * h, '#87aeca');
  }
  for (let i = 0; i < 8; i++) {
    const f = (hash(i) + t * 0.86) % 1,
      side = i % 2 ? 1 : -1,
      x = w * (0.5 + side * (0.55 - f * 0.29)),
      y = h * (0.85 - 0.32 * f),
      s = 0.22 * h,
      tip = side * s * f;
    if (p.zone === 4) {
      line(x, y, x - side * s * 1.11, y + s * 0.37 * f, '#73412a', 0.034 * h);
      continue;
    }
    if (p.zone === 3) continue;
    line(x, y, x + tip, y - (1 - f) * s, '#713c24', s * 0.061);
    for (let j = 0.18; j <= 1; j += 0.16)
      oval(x + j * tip, y - (1 - f) * j * s, 0.22 * s * (1.2 - j), 0.18 * s * (1.24 - j), '#335666');
  }
}
