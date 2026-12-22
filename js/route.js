// Course markers are measured along the descent, at 1.25 m per horizontal
// metre for the mountain's average grade. Carving sideways never skips a gate.
export const regions = [
  ['Aruna Peak', 0],
  ['Pine Hollow', 500],
  ['Alpine Village', 1500],
  ['Crystal Caves', 2500],
  ['Timber Gorge', 3500],
  ['Aurora Ridge', 5000],
];
export const zoneAt = (d) => (d < 400 ? 0 : d < 1200 ? 1 : d < 2000 ? 2 : d < 2800 ? 3 : d < 4000 ? 4 : 5);
export const trailhead = (i) => regions[i][1] / 1.25;
export const isBridge = (d) => d >= 2800 && d < 4000 && (d - 2800) % 240 < 144;
export const forkLength = 78;
export function forkRoute(p, move, dt) {
  const f = p.forks[0];
  if (!f) return;
  const age = p.d - f.d;
  if (age < 0) return;
  if (age > forkLength + 10) {
    p.forks.shift();
    return;
  }
  if (!f.side) {
    // The green line is the default when the two ski tips straddle the divider.
    f.side = Math.abs(p.u) > 0.6 ? Math.sign(p.u) : Math.abs(move) > 0.35 ? Math.sign(move) : -f.expert;
    p.runs[f.side === f.expert ? 1 : 0]++;
  }
  if (age >= forkLength) return;
  const enter = Math.min(1, age / 12, (forkLength - age) / 9);
  const edge = enter * enter * (3 - 2 * enter) * 2.34;
  if (p.u * f.side < edge) {
    p.u = f.side * edge;
    if (p.offsetV * f.side < 0) p.offsetV = 0;
  }
  if (age < 14 && p.u * f.side < 4.48 && Math.abs(move) < 0.18)
    p.u += f.side * (4.48 - p.u * f.side) * (1 - Math.exp(-dt * 3.7));
}
