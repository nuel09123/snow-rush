import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('../', import.meta.url));
const read = (path) => readFileSync(resolve(root, path), 'utf8');
const html = read('index.html');

test('Pages loads relative styles and scripts from the project root', () => {
  assert.ok(html.length < 100000);
  for (const file of ['css/style.css', 'css/summit.css', 'dist/game.js', 'js/offline.js']) {
    assert.ok(html.includes('"./' + file + '"'));
    assert.ok(read(file).length > 0);
  }
  assert.doesNotMatch(html, /(?:href|src)="\//);
});
test('Game and offline export reference real files under the Pages subpath', () => {
  const seen = new Set();
  for (const file of ['index.html', 'css/style.css', 'css/summit.css', 'dist/game.js', 'js/offline.js']) {
    for (const [path] of read(file).matchAll(/\.\.?\/(?:assets|licenses)\/[\w.\/-]+/g)) {
      const base = file.endsWith('.css') ? dirname(file) : '.';
      const full = resolve(root, base, path);
      assert.ok(statSync(full).size > 0, path);
      seen.add(full);
    }
  }
  for (const asset of [
    'models/skier.glb',
    'audio/score.bin',
    'images/collection.webp',
    'images/summit.webp',
    'textures/forest.webp',
  ]) {
    assert.ok(seen.has(resolve(root, 'assets', asset)), asset);
  }
});
