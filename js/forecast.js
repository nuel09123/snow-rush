// The forecast has its own random stream and advances only with the run.
// A storm changes visibility and the soundscape, never the skier's input.
import { clamp, rng } from './mountain.js';
const smooth = (t) => {
  t = clamp(t);
  return t * t * (3 - 2 * t);
};
function schedule(w, first) {
  const R = w.random;
  w.begin = (first ? 8 : w.end + 16) + R() * (first ? 4 : 9);
  w.end = w.begin + 5 + 3 * R();
  w.side = R() < 0.5 ? -1 : 1;
  w.phase = R() * Math.PI * 2;
}
export function forecast(seed) {
  const weather = {
    random: rng(Math.imul(seed, 104729) ^ 0x29d5a011),
    time: 0,
    drift: 0,
    fall: 0,
    blizzard: 0,
    gust: 0,
    begin: 0,
    end: 0,
    side: 0,
    phase: 0,
  };
  schedule(weather, true);
  return weather;
}
export function advanceWeather(w, dt) {
  w.time += dt;
  while (w.time >= w.end) schedule(w, false);
  const age = w.time - w.begin;
  // A fast leading edge, a few gusts, then a slower clearing.
  const cover = smooth(age / 0.98) * smooth((w.end - w.time) / 1.74);
  const pulse = 0.84 + 0.11 * Math.sin(age * 3.72 + w.phase) + 0.05 * Math.sin(age * 7.23);
  w.blizzard = cover;
  w.gust = w.side * cover * pulse;
  w.drift += dt * (0.046 + 0.025 * Math.sin(0.89 * w.time) + w.gust * 0.92);
  w.fall += dt * (1 + 0.47 * cover);
}
