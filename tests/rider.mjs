import { readFile } from 'node:fs/promises';
import { createSkier } from '../js/skier.js';
export async function loadSkier() {
  const data = await readFile(new URL('../assets/models/skier.glb', import.meta.url));
  return {
    rider: await createSkier(data.buffer.slice(data.byteOffset, data.byteOffset + data.byteLength)),
  };
}
