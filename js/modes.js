// Only scored full runs write records. Time is measured in simulation seconds.
// Keep the two competitive timed formats at normal speed, even during tricks.
export const distanceGoal = 1000,
  parkTime = 90;
export const disciplines = [
  ['endless', 'Endless', 'Stay ahead of the avalanche. Go as far as you can.', 'Distance'],
  [
    'trial',
    'Time Trial',
    'Race the same 1,000 m course. A missed cliff jump adds 3 seconds.',
    'Fastest time',
  ],
  ['style', 'Freestyle', 'Score as many trick points as you can in a 90-second terrain park.', 'Top score'],
  [
    'free',
    'Free Ride',
    'Explore without a chase. Pause and select End ride whenever you like.',
    'Longest ride',
  ],
  ['hard', 'Hardcore', 'One crash ends your run. No shields or Turbo protection.', 'Distance'],
];
export const discipline = (id) => disciplines.find((x) => x[0] === id) || disciplines[0];
export function formatTime(seconds) {
  const n = Math.round(seconds * 100);
  return (
    Math.floor(n / 6000) +
    ':' +
    String(Math.floor(n / 100) % 60).padStart(2, '0') +
    '.' +
    String(n % 100).padStart(2, '0')
  );
}
export const unit = (id, value) =>
  id === 'trial' ? formatTime(value) : value.toLocaleString('en-US') + (id === 'style' ? ' pts' : ' m');
const recordKey = (id) => (id === 'endless' ? 'snowRush3DDistance' : 'snowRush.record.' + id);
let memory = {};
export function bestFor(id) {
  try {
    return Number(localStorage.getItem(recordKey(id))) || memory[id] || 0;
  } catch {
    return memory[id] || 0;
  }
}
export function rank(p) {
  const id = p.discipline,
    prior = bestFor(id);
  const value =
    id === 'trial'
      ? Math.round((p.start + p.penalty) * 100) / 100
      : id === 'style'
        ? p.score
        : Math.floor(p.progress);
  const valid =
    p.practice < 0 && (id !== 'trial' || p.result === 'finish') && (id !== 'style' || p.result === 'time');
  const record = valid && value > 0 && (!prior || (id === 'trial' ? value < prior : value > prior));
  if (record) {
    memory[id] = value;
    try {
      localStorage.setItem(recordKey(id), String(value));
    } catch {}
  }
  return { value, prior, record, best: record ? value : prior };
}
export function runRules(p, ev) {
  if (p.discipline === 'hard' && (p.impact || p.missed)) p.result = 'crash';
  else if (p.discipline === 'trial' && p.progress >= distanceGoal) {
    p.progress = distanceGoal;
    p.result = 'finish';
  } else if (p.discipline === 'style' && p.start >= parkTime - 1e-7) {
    p.start = parkTime;
    p.result = 'time';
  }
  if (p.result) {
    p.rear = 0;
    ev('complete', p.result);
    return;
  }
  if (p.chase && p.gap <= 0) ev('end');
}
