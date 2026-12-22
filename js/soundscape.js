import { smooth } from './opening.js';
import { clamp } from './mountain.js';
import { isBridge } from './route.js';
// Packed tracks give way to soft drift snow at the tree line. A snow
// kicker takes priority over its substrate, a steel rail over either.
export function contact(p) {
  if (p.grind) return { rail: 1 };
  if (!p.onRamp && p.air > 0.015) return {};
  if (!p.onRamp && isBridge(p.d)) return { timber: 1 };
  if (!p.onRamp && (p.zone === 3 || p.onIce)) return { ice: 1 };
  const powder = p.onRamp ? 0 : smooth(5.35, 8.16, Math.abs(p.u));
  return { pack: Math.sqrt(1 - powder), powder: Math.sqrt(powder) };
}
export function levels(p, music = true) {
  const surface = contact(p),
    v = clamp(p.speed / 32),
    rush = clamp((p.speed - 4) / 28);
  const pressure = clamp(Math.abs(p.lean) * 0.68 + Math.abs(p.offsetV) * 0.042);
  const fall = p.impact?.skid || 0,
    focus = p.focus || 0;
  const gust = p.zone === 3 ? 0 : Math.abs(p.weather?.gust || 0);
  const chase = 1 - smooth(15, 46, p.gap),
    panic = 1 - smooth(6, 28, p.gap);
  const l = music ? 1 - 0.37 * focus : 0;
  const skid = (0.18 + 0.23 * v + 0.18 * pressure + 0.48 * fall) * clamp(p.speed / 5);
  const m = (p.zone === 3 ? 0.37 : 1) * (1 - 0.58 * focus);
  const grounded = surface.pack || surface.powder || surface.timber || surface.ice;
  return {
    theme: l * (0.62 - 0.14 * chase - 0.15 * panic),
    chase: l * 0.74 * chase,
    panic: l * 0.84 * panic,
    wind: (0.042 * v + 0.68 * rush ** 1.65 + 0.32 * gust) * m,
    pack: (surface.pack || 0) * skid,
    powder: (surface.powder || 0) * skid * 1.26,
    ice: (surface.ice || 0) * skid * 0.86,
    timber: (surface.timber || 0) * skid * 1.22,
    rail: (surface.rail || 0) * (0.29 + 0.36 * v),
    edge: grounded ? (0.53 * pressure ** 1.54 + 0.18 * fall) * clamp(p.speed / 10) : 0,
    windRate: (0.55 + 0.88 * v + 0.16 * gust) * (1 - 0.38 * focus),
    skiRate: 0.61 + 0.61 * v + 0.092 * pressure,
    pan: clamp(-0.42 * p.lean + 0.11 * (p.weather?.gust || 0), -0.64, 0.64),
  };
}
const steps = [
  7, 8, 9, 10, 11, 12, 13, 14, 16, 17, 19, 21, 23, 25, 28, 31, 34, 37, 41, 45, 50, 55, 60, 66, 73, 80, 88,
  97, 107, 118, 130, 143, 157, 173, 190, 209, 230, 253, 279, 307, 337, 371, 408, 449, 494, 544, 598, 658,
  724, 796, 876, 963, 1060, 1166, 1282, 1411, 1552, 1707, 1878, 2066, 2272, 2499, 2749, 3024, 3327, 3660,
  4026, 4428, 4871, 5358, 5894, 6484, 7132, 7845, 8630, 9493, 10442, 11487, 12635, 13899, 15289, 16818,
  18500, 20350, 22385, 24623, 27086, 29794, 32767,
];
const jump = [-1, -1, -1, -1, 2, 4, 6, 8];
// IMA ADPCM, high nibble first. Inline data keeps file:// playback offline.
export function decodeBank(bytes) {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const read = (i) => view.getUint32(i, true);
  const rate = read(4),
    count = read(8),
    tracks = {};
  if (read(0) !== 0x31415253 || rate !== 24000 || count !== 12) throw Error('Invalid audio bank');
  let pos = 12;
  for (let j = 0; j < count; j++) {
    const name = String.fromCharCode(...bytes.subarray(pos, pos + 8)).replace(/\0/g, '');
    const frames = read(pos + 8),
      ch = read(pos + 12);
    pos += 16;
    if (frames % 2 || !frames || ch < 1 || ch > 2 || ((frames + 96) * ch) / 2 > bytes.length - pos)
      throw Error('Invalid audio length');
    const channels = (tracks[name] = []);
    for (let k = 0; k < ch; k++) {
      const pcm = new Float32Array(frames);
      channels.push(pcm);
      let sample = 0,
        index = 0;
      for (let i = 0; i < frames + 96; i++) {
        const b = bytes[pos + (i >> 1)],
          code = i & 1 ? b & 15 : b >> 4;
        const s = steps[index],
          d = (s >> 3) + (code & 4 ? s : 0) + (code & 2 ? s >> 1 : 0) + (code & 1 ? s >> 2 : 0);
        sample = clamp(sample + (code & 8 ? -d : d), -32768, 32767);
        index = clamp(index + jump[code & 7], 0, 88);
        if (i >= 96) pcm[i - 96] = sample / 32768;
      }
      pos += (frames + 96) / 2;
    }
  }
  if (pos !== bytes.length) throw Error('Invalid audio data');
  return { tracks, rate };
}
export function makeSoundscape(audio, output, bytes, accents = () => output) {
  const { tracks, rate } = decodeBank(bytes),
    loops = {},
    effects = {};
  const edgePan = audio.createStereoPanner?.();
  if (edgePan) edgePan.connect(output);
  for (const [name, channels] of Object.entries(tracks)) {
    const b = audio.createBuffer(channels.length, channels[0].length, rate);
    channels.forEach((data, i) => b.getChannelData(i).set(data));
    if (name === 'land' || name === 'sweep') {
      effects[name] = b;
      continue;
    }
    const src = audio.createBufferSource(),
      amp = audio.createGain();
    src.buffer = b;
    src.loop = true;
    amp.gain.value = 0;
    src.connect(amp);
    amp.connect(
      edgePan && ['pack', 'ice', 'edge', 'powder', 'rail', 'timber'].includes(name) ? edgePan : output
    );
    loops[name] = { src, amp, music: ['theme', 'chase', 'panic'].includes(name) };
  }
  // All stems share the same sample boundary. They stay in phase even
  // when the distance to the avalanche changes mid-bar.
  const start = audio.currentTime + 0.008;
  for (const { src } of Object.values(loops)) src.start(start);
  function play(name, gain = 1, rate = 1) {
    const src = audio.createBufferSource(),
      amp = audio.createGain();
    src.buffer = effects[name];
    amp.gain.value = gain;
    src.playbackRate.value = rate;
    src.connect(amp);
    amp.connect(accents());
    src.start(audio.currentTime);
  }
  let last = null;
  function update(p, music = true) {
    const z = p ? levels(p, music) : null,
      now = audio.currentTime;
    for (const [name, o] of Object.entries(loops)) {
      const g = z ? z[name] : 0;
      const lag = !z ? 0.019 : o.music ? (music ? 0.195 : 0.025) : name === 'wind' ? 0.069 : 0.021;
      o.amp.gain.setTargetAtTime(g, now, lag);
      if (!z || o.music) continue;
      o.src.playbackRate.setTargetAtTime(
        name === 'wind' ? z.windRate : name === 'timber' ? 0.41 + p.speed * 0.036 : z.skiRate,
        now,
        0.082
      );
    }
    if (edgePan) edgePan.pan.setTargetAtTime(z?.pan || 0, now, 0.068);
    if (p?.stunt && (p.focus || 0) > 0.12 && last !== p.stunt) {
      last = p.stunt;
      play('sweep', 0.78);
    }
  }
  return { play, update };
}
