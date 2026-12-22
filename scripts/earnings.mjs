// Fixed active-play time. Restart after a catch, excluding menu and opening time.
import { atLip } from '../js/signature.js';
import { advance, newSkier, turbo, jump } from '../js/physics.js';
import { wallet } from '../js/economy.js';
import { launchSpeed } from '../js/opening.js';
function simulate(seed, assist, skill) {
  wallet.equipped.skill = skill;
  function spawn() {
    const p = newSkier(seed++);
    p.speed = launchSpeed;
    p.bend = 0.21;
    return p;
  }
  let p = spawn(),
    done = false,
    count = 0,
    coins = 0,
    first = null,
    drag = null;
  const ev = (e) => {
    if (e === 'end') done = true;
    if (e === 'coin') coins++;
  };
  for (let t = 0; t < 60 * 120; t++) {
    if (t % 42 === 0 && assist) {
      // Sample a direction every 350 ms, aiming for nearby pickups.
      const o = p.items.find(
        (o) =>
          !o.gone &&
          (!o.secret || o.secret.entered) &&
          o.d - p.d >= 6 &&
          o.d - p.d < 21 &&
          ['coin', 'shield', 'magnet', 'rail', 'ramp'].includes(o.type)
      );
      drag = o ? Math.round(o.u) : null;
      if (assist === 2 && p.energy >= 10 && p.boost <= 0) turbo(p, ev);
    }
    const steer = drag === null ? 0 : Math.max(-1, Math.min(1, (drag - p.u) * 0.48));
    if (atLip(p) && !p.air) jump(p, { steer }, ev);
    advance(p, { steer, drag }, 1 / 120, ev);
    if (done) {
      first ??= coins;
      p = spawn();
      done = false;
      drag = null;
      count++;
    }
  }
  return [coins, count, first ?? coins];
}
for (const [assist, skill] of [
  [false, 'none'],
  [true, 'none'],
  [2, 'magnet'],
]) {
  const arr = Array.from({ length: 100 }, (_, i) => simulate(1 + 313 * i, assist, skill));
  const dist = (k) => {
    const nums = arr.map((a) => a[k]).sort((a, b) => a - b);
    return [nums[10], nums[49], nums[89]];
  };
  console.log({ assist, skill, perMinute: dist(0), retries: dist(1), firstRunUpTo60sec: dist(2) });
}
