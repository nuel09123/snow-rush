import { DRAW, liteVisibility } from './horizon.js';
import { portraits } from './portrait.js';
import { trailColor } from './locker.js';
import { liteEvents, liteRear } from './liteincident.js';
import { celebration } from './tricks.js';
// Canvas path for machines where the browser has disabled WebGL 2.
// The input, physics, shop and saved profile all stay in the same game.
import { cameraMotion } from './cinema.js';
import { smooth } from './opening.js';
import { stag, birds, liftLines, sunlightAt } from './outdoors.js';
const rescue = './assets/images/recovery.webp';
const areas = './assets/images/routes.webp';
import { zoneAt, isBridge } from './route.js';
const bowl = './assets/textures/snow-bowl.webp';
const pines = './assets/textures/pines.webp';
import { catalogue } from './economy.js';
import { clamp, center, hash, height } from './mountain.js';
export async function liteView(canvas, sheet, mist) {
  const c = canvas.getContext('2d', { alpha: true });
  const [gear, bg, firs, atlas, poses] = await Promise.all(
    [sheet, bowl, pines, areas, rescue].map(async (src) => {
      const img = new Image();
      img.src = src;
      await img.decode();
      return img;
    })
  );
  const slot = (id) => catalogue.findIndex((e) => e.id === id) % 12;
  const quiet = matchMedia('(prefers-reduced-motion: reduce)');
  let w,
    h,
    kit,
    history = [];
  function resize() {
    w = canvas.clientWidth || innerWidth;
    h = canvas.clientHeight || innerHeight;
    const r = Math.min(devicePixelRatio, 1.6, Math.sqrt(1200000 / (w * h)));
    if (canvas.width !== Math.round(w * r) || canvas.height !== Math.round(h * r)) {
      canvas.width = Math.round(w * r);
      canvas.height = Math.round(h * r);
      c.setTransform(r, 0, 0, r, 0, 0);
    }
  }
  function reset(equipped) {
    kit = { ...equipped };
    history = [];
    resize();
  }
  const tile = (col, row, x, y, s) =>
    c.drawImage(gear, 256 * col, 256 * row, 256, 256, x - s / 2, y - s / 2, s, s);
  const renderKit = await portraits().catch(() => null);
  function rider(gear, row, x, y, s, phase = 0) {
    if (renderKit) c.drawImage(renderKit(gear, row, phase), x - s / 2, y - s / 2, s, s);
    else tile(slot(gear.outfit), row, x, y, s);
  }
  function preview(data, angle, zoom, t) {
    const ridge = document.getElementById('ridge');
    if (!ridge.src) ridge.src = bowl;
    resize();
    c.clearRect(0, 0, w, h);
    let r = Math.min(w, h);
    if (zoom) {
      c.save();
      c.translate(w * 0.5, h * 0.5);
      c.rotate(angle - 0.98);
      tile(slot(data.ski), 1, 0, 0, r * 1.03);
      c.restore();
    } else {
      const close = data.focus === 'lens' || data.focus === 'helmet';
      const sz = r * (close ? 2.1 : data.focus === 'pack' ? 1.42 : 1.09);
      if (data.focus === 'trail') {
        for (let j = 0; j < 15; j++)
          for (const side of [-1, 1]) {
            line(
              w * 0.5 + side * r * 0.09 + r * 0.06 * Math.sin(j * 0.27),
              h * 0.89 + j * r * 0.009,
              w * 0.5 + side * r * 0.09 + r * 0.06 * Math.sin((j + 1) * 0.27),
              h * 0.89 + (j + 1) * r * 0.009,
              trailColor(data.look.trail, t + j * 0.31, side) || '#ade8ff',
              r * 0.032
            );
          }
      }
      rider(
        data,
        Math.cos(angle) > 0 ? 2 : 3,
        w * 0.5,
        h * (close ? 1.03 : 0.5),
        sz,
        data.focus === 'cheer' ? Math.round(1.5 - 1.5 * Math.cos(t * 3)) : 0
      );
    }
  }
  function line(x, y, X, Y, col, size) {
    c.lineCap = 'round';
    c.lineWidth = size;
    c.strokeStyle = col;
    c.beginPath();
    c.moveTo(x, y);
    c.lineTo(X, Y);
    c.stroke();
  }
  function oval(x, y, a, b, col) {
    c.fillStyle = col;
    c.beginPath();
    c.ellipse(x, y, a, b, 0, 0, Math.PI * 2);
    c.fill();
  }
  // Cut from a front tracking shot to the regular downhill view through
  // a burst of snow. Positions follow the same opening clock as WebGL.
  function frontShot(p) {
    const t = p.sceneTime,
      reveal = smooth(0.24, 2.14, t),
      roll = smooth(0.57, 3.52, t);
    const m = w * (0.5 + 0.08 * p.lean),
      base = h * (1.24 - 0.47 * reveal);
    const size = Math.min(h * (1.13 - 0.51 * reveal), w * (2.13 - 1.05 * reveal));
    const crop = Math.min(bg.width, (bg.height * w) / h);
    c.drawImage(bg, (bg.width - crop) / 2, 0, crop, bg.height, 0, 0, w, h);
    const slope = c.createLinearGradient(0, 0.17 * h, 0, h);
    slope.addColorStop(0, '#e5f5ff00');
    slope.addColorStop(0.35, '#e0edf9');
    slope.addColorStop(1, '#fff');
    c.fillStyle = slope;
    c.fillRect(0, 0.17 * h, w, h);
    for (let k = 0; k < 10; k++) {
      let f = (k / 10 + (19.6 + p.d) * 0.046) % 1;
      let a = h * (0.075 + f * f * 0.55);
      for (let s of [-1, 1]) {
        const x = w * 0.5 + s * (0.15 + 0.35 * f) * w;
        c.drawImage(
          firs,
          (k % 3) * 400,
          0,
          400,
          600,
          x - a * 0.333,
          h * (0.34 + f * f * 0.46) - a,
          a * 0.666,
          a
        );
      }
    }
    const wall = h * (0.31 + 0.275 * roll);
    for (let j = 0; j < 3; j++)
      for (let k = -2; k <= 14; k++) {
        const wave = t * (1.5 + hash(k + 10 * j)) + k * 1.94;
        const r = (0.19 + roll * 0.22) * h * (0.81 + hash(k + 16 * j) * 0.57) * (1 - j * 0.2);
        const x = (k * w) / 12 + Math.sin(wave) * w * 0.044,
          y = wall + h * (0.06 * j + 0.067 * Math.cos(wave) - 0.14);
        c.globalAlpha = smooth(0.56, 1.48, t) * 0.93;
        c.drawImage(mist, x - r, y - r, r * 2, r * 2);
      }
    c.globalAlpha = smooth(0.84, 1.91, t);
    for (let j = 0; j < 80; j++) {
      const f = (hash(j) + t * 0.62) % 1;
      const x = w * hash(27 + j) + (hash(j) - 0.5) * w * 0.28 * f;
      const y = wall + h * (0.17 * f - 0.14 * Math.sin(f * Math.PI));
      const r = h * (0.002 + 0.012 * hash(j + 4)) * Math.sin(f * Math.PI);
      oval(x, y, r * 1.2, r, '#93aecb');
      oval(x - 0.23 * r, y - 0.31 * r, 0.86 * r, 0.58 * r, '#f2f9ff');
    }
    c.globalAlpha = 1;
    oval(m, base, 0.26 * size, 0.036 * size, '#355b883d');
    c.save();
    c.translate(m, base - 0.012 * size);
    c.scale(1, 0.29);
    c.rotate(-0.37);
    tile(slot(kit.ski), 1, 0, 0, size * 1.03);
    c.restore();
    c.save();
    c.translate(m, base - 0.38 * size);
    c.rotate(-p.lean * 0.21);
    rider(kit, 2, 0, 0, size);
    c.restore();
  }
  function draw(p) {
    const t = p.sceneTime;
    if (t != null && t < 4.04) {
      resize();
      frontShot(p);
      c.fillStyle = 'rgba(237,248,255,' + smooth(3.74, 4.04, t) + ')';
      c.fillRect(0, 0, w, h);
      return;
    }
    resize();
    const zone = p.zone || 0;
    const fall = p.impact,
      day = sunlightAt(p);
    c.save();
    const cine = t == null && (p.cinematic ?? !quiet.matches);
    const shot = cameraMotion(p, cine);
    if (cine) {
      // Allow enough crop on both axes that banking never exposes a corner.
      const bank = -shot.rolling * 0.54;
      const zoom =
        1 + Math.abs(bank) * Math.max(h / w, w / h) * 1.6 + 0.17 * shot.focus + 0.043 * shot.jump;
      c.translate(w * 0.5, h * 0.58);
      c.rotate(bank);
      c.scale(zoom, zoom);
      c.translate(-w * 0.5, -h * 0.58);
    }
    if (fall && cine && !quiet.matches)
      c.translate(
        fall.shake * Math.sin(p.start * 56) * w * 0.009,
        fall.shake * Math.cos(p.start * 71) * h * 0.008
      );
    if (zone) c.drawImage(atlas, (zone % 2) * 480, Math.floor(zone / 2) * 294, 480, 94, 0, 0, w, h * 0.38);
    else c.drawImage(bg, 0, 0, w, h * 0.49);
    const floor = c.createLinearGradient(0, 0.16 * h, 0, h);
    floor.addColorStop(0, '#cce2f600');
    floor.addColorStop(0.17, zone === 3 ? '#5297c4' : zone === 5 ? '#5486ac' : '#d5e8f9');
    floor.addColorStop(1, zone === 3 ? '#a5e6fa' : zone === 5 ? '#8cbfda' : '#ffffff');
    c.fillStyle = floor;
    c.fillRect(0, 0, w, h);
    const base = h * (0.75 + 0.046 * shot.jump + 0.012 * shot.spring),
      scale = Math.min(h * 0.099, w * 0.125),
      mid = w * (0.5 - 0.045 * shot.bank);
    function point(u, d, lift = 0) {
      const z = d - p.d,
        k = 9.5 / (9.5 + z),
        s = scale * k;
      return [
        mid + (u - p.u + (center(d) - center(p.d)) * 0.54 + shot.arc * Math.min(3, z * 0.22)) * s,
        base + 0.525 * h * (k - 1) - s * lift,
        s,
      ];
    }
    function poly(color, ...xy) {
      c.fillStyle = color;
      c.beginPath();
      for (const [x, y] of xy) c.lineTo(x, y);
      c.closePath();
      c.fill();
    }
    if (p.d >= 2800 - DRAW && p.d < 4004)
      for (let d = Math.floor(p.d + DRAW); d >= p.d - 3; d--) {
        if (!isBridge(d)) continue;
        c.globalAlpha = liteVisibility(d - p.d);
        const a = point(-9, d),
          b = point(9, d),
          u = point(-9, d + 1),
          v = point(9, d + 1);
        poly(d % 2 ? '#927567' : '#a98978', a, b, v, u);
        line(...a.slice(0, 2), ...b.slice(0, 2), '#664535', 0.04 * a[2]);
        for (const [l, r] of [
          [a, u],
          [b, v],
        ]) {
          line(l[0], l[1] - l[2], r[0], r[1] - r[2], '#653d2d', 0.13 * l[2]);
          if (d % 5 === 0) {
            line(l[0], l[1], l[0], l[1] - 1.45 * l[2], '#402b24', 0.34 * l[2]);
            oval(l[0], l[1] - 1.45 * l[2], l[2] * 0.18, l[2] * 0.21, '#ffd566');
          }
        }
      }
    c.globalAlpha = 1;
    liteEvents(p, c, w, h, point, line, oval, poly, mist);
    for (const f of p.forks)
      for (let d = Math.min(f.d + 78, p.d + DRAW); d >= Math.max(f.d, p.d - 3); d--) {
        c.globalAlpha = liteVisibility(d - p.d);
        const t = clamp(Math.min((d - f.d) / 12, (f.d + 78 - d) / 9));
        const [x, y, k] = point(0, d),
          [X, Y] = point(0, d + 1);
        line(x, y, X, Y, '#b4d1eb', k * 2.48 * t + 0.5);
        line(x, y - k * 0.21, X, Y - k * 0.21, '#edfaff', k * 2.08 * t + 0.25);
        for (const side of [-1, 1]) {
          const col = side === f.expert ? '#f9671e' : '#00ae86',
            u = side * (0.57 + t);
          const [a, b] = point(u, d),
            [aa, bb] = point(u, d + 1);
          line(a, b, aa, bb, col, k * 0.15);
          if (Math.floor(d - f.d) % 7 === 0) line(a, b, a, b - k * 1.23, col, 0.15 * k);
        }
      }
    c.globalAlpha = 1;
    for (let i = -45; i <= 45; i++) {
      let x = i * 0.53;
      const a = point(x, p.d - 3.3),
        b = point(x, p.d + 42);
      line(a[0], a[1], b[0], b[1], '#91b9dd21', 2);
    }
    if (p.air < 0.06 && !p.onRamp) {
      if (!history.length || p.d - history[history.length - 1].d > 0.16) history.push({ d: p.d, u: p.u });
    }
    while (history.length && history[0].d < p.d - 4.3) history.shift();
    for (let j = 1; j < history.length; j++) {
      const a = history[j - 1],
        b = history[j];
      if (b.d - a.d > 1.8) continue;
      for (const dx of [-0.21, 0.21]) {
        const A = point(a.u + dx, a.d),
          B = point(b.u + dx, b.d);
        if (!isBridge(a.d)) {
          line(A[0], A[1], B[0], B[1], '#ffffff', A[2] * 0.235);
          line(A[0], A[1], B[0], B[1], '#5c7a9b', A[2] * 0.167);
          const ink = trailColor(kit.look?.trail || 0, a.d, dx);
          line(
            A[0] - 0.018 * A[2],
            A[1],
            B[0] - 0.018 * B[2],
            B[1],
            ink || '#b1c7df',
            A[2] * (ink ? 0.15 : 0.094)
          );
        }
      }
    }
    const list = p.items.filter(
      (o) =>
        (!o.secret || o.secret.entered) &&
        !o.gone &&
        o.d <= p.d + DRAW &&
        o.d + (o.type === 'rail' ? 21 : 0) > p.d - 3
    );
    for (let j = Math.floor(p.d / 4); j < (p.d + DRAW) / 4; j++) {
      const d = j * 4 + 0.4,
        z = zoneAt(d);
      if (isBridge(d)) continue;
      for (let x of [-1, 1]) {
        const house = z === 2 && j % 4 === 0;
        list.push({
          type: z === 3 ? 'ice' : house ? 'cabin' : 'tree',
          d,
          u: x * (house ? 13 : 9.8 + hash(j) * 4),
          h: 5.2 + hash(52 + j) * 4,
        });
        if (z === 1 || z === 3)
          list.push({
            type: z === 3 ? 'ice' : 'tree',
            d: d + 1.6,
            u: x * (13 + hash(j + 1) * 6),
            h: 8.5 + hash(42 + j) * 6,
          });
      }
    }
    list.sort((a, b) => b.d - a.d);
    // Draw the long foreground structures underneath pickups.
    for (const o of list) {
      c.globalAlpha = liteVisibility(o.d - p.d);
      if (o.type === 'rail') {
        let end = point(o.u, o.d + 21, 0.82);
        for (let z = 20; z >= 0; z--) {
          if (o.d + z < p.d - 3) break;
          const a = point(o.u, o.d + z, Math.min(z * 0.41, 0.82)),
            s = a[2];
          if (z % 3 === 0) line(a[0], a[1], a[0], a[1] + s * 0.82, '#ce351f', 0.2 * s);
          for (let [tint, f] of [
            ['#132c4a', 0.39],
            ['#9cb8cb', 0.23],
            ['#2f4e67', 0.14],
          ])
            line(a[0], a[1], end[0], end[1], tint, f * s);
          end = a;
        }
      }
      if (o.type === 'ramp') {
        for (let j = 0; j < 32; j++) {
          const d = o.d - j * 0.2;
          if (d < p.d - 3) break;
          const [x, y, s] = point(o.u, d, 2.05 * (1 - j / 32) ** 2);
          line(x - 2 * s, y, x + 2 * s, y, '#9bbcdf', s * 0.39);
          line(x - 1.78 * s, y, x + 1.78 * s, y, '#f4fbff', s * 0.4);
          if (!j) for (let dx of [-2, 2]) line(x + s * dx, y, x + s * dx, y - s, '#de3921', s * 0.12);
        }
      }
    }
    for (let o of list) {
      c.globalAlpha = liteVisibility(o.d - p.d);
      if (o.type === 'rail' || o.type === 'ramp' || o.d < p.d - 2.9) continue;
      if (o.type === 'tree' && o.d < p.d - 0.65 && Math.abs(p.u - o.u) < 2) continue;
      const [x, y, s] = point(o.u, o.d);
      if (x < -4 * s || x > w + 4 * s) continue;
      const a = o.h * s;
      if (o.type === 'ice') {
        const r = 1.83 * s,
          peak = [x + 0.57 * r, y - 1.72 * a];
        poly('#82e4fd', [x - r, y], [x, y + 0.19 * s], peak, [x - r * 1.1, y - a]);
        poly('#2aa1cb', [x, y + 0.19 * s], [x + r, y], [x + r * 1.22, y - 0.87 * a], peak);
        poly('#c6f6ff', [x - r * 1.1, y - a], [x, y - a * 1.16], peak);
      } else if (o.type === 'cabin') {
        const r = s * 4;
        c.fillStyle = '#66392b';
        c.fillRect(x - r, y - 1.28 * r, 2 * r, r * 1.28);
        poly('#985741', [x - r, y - r], [x + r, y - r], [x, y - 1.9 * r]);
        line(x - 1.16 * r, y - r, x, y - 1.9 * r, 'white', s * 0.72);
        line(x + 1.16 * r, y - r, x, y - 1.9 * r, 'white', s * 0.72);
        c.fillStyle = '#ffe7a8';
        for (let i = -1; i <= 1; i++)
          for (let j = 1; j <= 2; j++)
            c.fillRect(x + (0.61 * i - 0.13) * r, y - j * 0.49 * r, r * 0.26, r * 0.32);
      } else if (o.type === 'tree') {
        oval(x, y, a * 0.23, a * 0.047, '#6d94bc42');
        c.drawImage(firs, (Math.floor(o.d) % 3) * 400, 0, 400, 600, x - a / 3, y - a, (a * 2) / 3, a);
        if (o.d > p.d + 2 && o.d < p.d + 24 && hash(o.d) > 0.38) {
          for (let i = 0; i < 19; i++) {
            const f = (24 - o.d + p.d) / 22 - hash(i) * 0.23;
            if (f > 0)
              oval(
                x + (hash(i * 3) - 0.5) * s * 1.8 - Math.sign(o.u) * a * 0.114,
                y - a * (0.53 - 0.61 * f * f),
                s * 0.105,
                s * 0.12,
                '#f5fcffce'
              );
          }
        }
      } else if (o.type === 'rock') {
        oval(x, y - 0.45 * a, 1.15 * a, 0.59 * a, '#596680');
        oval(x, y - 0.84 * a, 1.05 * a, 0.33 * a, '#eceffc');
      } else {
        const cy = y - a,
          coin = o.type === 'coin';
        oval(x, cy, 0.39 * s, 0.4 * s, coin ? '#c97606' : '#224974');
        oval(
          x,
          cy - 0.04 * s,
          0.33 * s,
          0.33 * s,
          coin ? '#ffbc22' : o.type === 'shield' ? '#1299ca' : '#dc3642'
        );
        c.font = 'bold ' + s * 0.49 + 'px sans-serif';
        c.fillStyle = coin ? '#fff4a7' : 'white';
        c.textAlign = 'center';
        c.textBaseline = 'middle';
        c.fillText(coin ? '★' : o.type === 'shield' ? 'S' : 'M', x, cy);
      }
    }
    c.globalAlpha = 1;
    if (zone !== 3) {
      const dusk = day.evening,
        night = day.night;
      c.fillStyle = 'rgba(252,119,47,' + dusk * 0.27 + ')';
      c.fillRect(0, 0, w, h);
      c.fillStyle = 'rgba(6,29,82,' + night * 0.61 + ')';
      c.fillRect(0, 0, w, h);
      if (night > 0) {
        c.save();
        c.globalCompositeOperation = 'screen';
        const t = p.start;
        for (let x = 0; x < w; x += 3) {
          const y = h * (0.173 + 0.024 * Math.sin(x * 0.018 + t) + 0.026 * Math.cos(x * 0.011 - 1.2 * t));
          const g = c.createLinearGradient(0, 0, 0, y);
          g.addColorStop(0, '#501c9420');
          g.addColorStop(0.68, '#32b69aab');
          g.addColorStop(0.9, '#5af2ce');
          g.addColorStop(1, '#23caa000');
          c.globalAlpha = (0.45 + 0.55 * hash(x)) * night;
          c.fillStyle = g;
          c.fillRect(x, 0, 3, y);
        }
        for (let i = 0; i < 60; i++) oval(hash(i) * w, hash(i + 1) * h * 0.12, 0.9, 0.9, 'white');
        c.restore();
      }
      liftLines(p, (d, sign, j) => {
        if (d - p.d < 7) return;
        c.globalAlpha = liteVisibility(d - p.d) * smooth(7, 12, d - p.d);
        const [x, y, s] = point(0, d, 7);
        for (let dir of [-1, 1]) {
          const Y = y + dir * s * 0.51;
          line(x - w, Y - sign * w * 0.064, x + w, Y + sign * w * 0.064, '#32415a', Math.max(1, 0.08 * s));
          const X = x + s * dir * (((p.start * 4.69 + j * 11.65 + (dir > 0 ? 9 : 3)) % 33) - 16.5);
          const gy = Y + sign * (X - x) * 0.064;
          line(X, gy, X, gy + s, '#2d3951', 0.17 * s);
          c.fillStyle = '#cc3020';
          c.fillRect(X - 1.4 * s, gy + 0.66 * s, 2.8 * s, 2.32 * s);
          c.fillStyle = '#183c54';
          c.fillRect(X - 1.27 * s, gy + s, 2.54 * s, 1.2 * s);
          line(X - s * 1.4, gy + s * 0.76, X + s * 1.4, gy + s * 0.76, '#ffffff', 0.22 * s);
          line(X, gy + 0.95 * s, X, gy + 2.84 * s, '#0c2030', 0.092 * s);
        }
      });
      c.globalAlpha = 1;
      birds(p, (i, x, y, d, flap) => {
        if (d - p.d < 0) return;
        const [X, Y, S] = point(x - center(d), d, y - height(x, -d));
        for (const k of [-1, 1]) line(X, Y, X + k * S * 0.71, Y - S * flap * 0.53, '#172333', S * 0.115);
        oval(X, Y, 0.114 * S, 0.19 * S, '#12263d');
      });
      const a = stag(p);
      if (a && a.d > p.d) {
        const [x, y, s] = point(a.u, a.d, 0.24 * a.hop);
        c.save();
        c.translate(x, y);
        c.scale(s * a.dir, s);
        oval(0, -0.91, 0.74, 0.32, '#9d4e20');
        for (const k of [-1, 1])
          for (const r of [-1, 1]) {
            const xx = k * 0.44;
            line(xx, -0.92, xx + 0.44 * Math.cos(a.beat + k + r * 0.77), -0.02, '#613120', 0.11);
          }
        line(0.5, -0.92, 0.85, -1.54, '#8d441e', 0.34);
        oval(1, -1.61, 0.33, 0.154, '#70381b');
        for (const k of [-1, 1]) {
          line(0.85, -1.69, 0.67 + k * 0.24, -2.23, '#633012', 0.052);
          line(0.82, -1.93, 0.84 + k * 0.25, -2.15, '#582819', 0.05);
        }
        c.restore();
      }
    }
    if (p.discipline === 'trial' && p.d > 800 - DRAW && p.d < 798) {
      c.globalAlpha = liteVisibility(800 - p.d);
      const A = point(-9, 800),
        B = point(9, 800),
        top = A[1] - 6 * A[2];
      for (const [x, y, s] of [A, B]) line(x, y, x, top, '#122d4b', s * 0.48);
      c.fillStyle = '#ff471e';
      c.fillRect(A[0], top - A[2] * 1.05, B[0] - A[0], A[2] * 2.1);
      c.fillStyle = 'white';
      c.font = 'italic 900 ' + Math.round(1.97 * A[2]) + 'px Race';
      c.textAlign = 'center';
      c.fillText('FINISH', (A[0] + B[0]) * 0.5, top + 0.7 * A[2]);
      for (let j = 0; j < 28; j++) {
        c.fillStyle = j % 2 ? '#111a30' : 'white';
        c.fillRect(A[0] + ((B[0] - A[0]) * j) / 28, A[1], (B[0] - A[0]) / 28 + 1, 0.46 * A[2]);
      }
    }
    c.globalAlpha = 1;
    if (p.rear) liteRear(p, c, w, h, oval, line, mist);
    const air = Math.min(h * 0.295, p.air * scale * 0.86);
    oval(mid, base, scale * 0.73, scale * 0.19, '#2d53884f');
    c.save();
    c.translate(mid, base - air - 0.74 * scale);
    c.rotate(p.flip + p.roll + p.lean * 0.14 - (fall?.tilt || 0));
    const rail = Math.abs(p.grindAngle) > 1,
      turn = p.spin + p.grindAngle;
    // The board sprite is viewed from above the front of the skier.
    // Turn it downhill and compress the stance as the pair goes side-on.
    const profile = Math.abs(Math.sin(turn));
    c.save();
    c.translate(0, (0.73 - 0.091 * profile - 0.21 * p.grab - (fall?.curl || 0) * 0.32) * scale);
    c.rotate(turn + 0.27 * p.lean - 0.42 * p.grab);
    c.scale(0.92 - 0.57 * profile, 0.69 + 0.31 * profile);
    c.rotate(Math.PI - 0.37);
    tile(slot(kit.ski), 1, 0, 0, scale * 2.31);
    c.restore();
    c.scale((profile > 0.72 ? Math.sin(turn) : Math.cos(turn)) < 0 ? -1 : 1, 1);
    if (fall && (fall.flail > 0.24 || fall.curl > 0.25 || fall.brace > 0.23)) {
      c.scale(fall.side, 1);
      const r = scale * 2.32;
      c.drawImage(
        poses,
        slot(kit.outfit) * 256,
        (fall.curl > 0.25 ? 1 : fall.brace > 0.23 ? 2 : 0) * 256,
        256,
        256,
        -r / 2,
        -r / 2,
        r,
        r
      );
    } else
      rider(
        kit,
        p.rear ? 2 : rail || profile > 0.72 || p.grab > 0.52 ? 5 : Math.cos(turn) < -0.5 ? 2 : 4,
        0,
        0,
        2.24 * scale,
        Math.round(3 * celebration(p))
      );
    if (p.shield) oval(0, 0, scale * 1.22, scale * 1.22, '#1cd5ff47');
    c.restore();
    c.restore();
    if (t != null && t < 4.34) {
      c.fillStyle = 'rgba(237,248,255,' + smooth(4.34, 4.04, t) + ')';
      c.fillRect(0, 0, w, h);
    }
  }
  return { draw, reset, preview, resize, lite: true, slow: true };
}
