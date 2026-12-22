// Horizontal metres down the course (world -Z). Schedule content before its
// leading edge can enter the view, even on a fast descent or in free flight.
export const DRAW = 164,
  PLAN = DRAW + 36,
  TILES = Math.ceil((DRAW + 12) / 20);
export const CLEAR_HAZE = 0.0093;
// The last part of the slope rolls away behind the visible crest before
// a tile is recycled. Keep the approach almost straight for a long sightline.
const bend = [
  [82, 0.003],
  [104, 0.015],
];
export const curve = (d) => bend.reduce((sum, [start, k]) => sum + k * Math.max(0, d - start) ** 2, 0);
export const bendGLSL = bend
  .map(
    ([start, k], i) =>
      `float bend${i}=max(0.,ahead-${start}.);` + `${i ? 'dropY+=' : 'float dropY='}${k}*bend${i}*bend${i};`
  )
  .join('\n');
export function ease(a, b, x) {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
}
export const liteVisibility = (d) => 1 - ease(68, DRAW - 10, d);

// Blend the three representations across two overlapping distance ranges.
// The near, middle and far shares are full, solid-full and 1-solid.
export function treeWeights(d, cheap, moving) {
  const full = cheap ? 0 : 1 - ease(14, 27, d);
  const solid = moving ? 1 : 1 - ease(cheap ? 13 : 30, cheap ? 26 : 49, d);
  return [full, solid];
}

// All standard course meshes share the snow's curvature. Derive distance
// after instancing, so bridges, cables and long rails follow it per vertex.
// Keep texture cutouts crisp and blend the surviving pixels by tree weight.
export function horizon(material, trees = false) {
  if (trees) {
    material.transparent = true;
    material.forceSinglePass = true;
  }
  const compile = material.onBeforeCompile,
    key = material.customProgramCacheKey();
  material.customProgramCacheKey = () => key + ' downhill ' + trees;
  material.onBeforeCompile = function (shader, renderer) {
    compile.call(this, shader, renderer);
    const vary = trees ? 'varying vec2 treeBand;\n' : '';
    shader.vertexShader =
      vary +
      (trees ? 'attribute vec2 lodBand;\n' : '') +
      shader.vertexShader.replace(
        '#include <project_vertex>',
        `
   #include <project_vertex>
   float ahead=-dot(viewMatrix[2].xyz,mvPosition.xyz);
   ${bendGLSL}
   mvPosition.xyz-=viewMatrix[1].xyz*dropY;
   gl_Position=projectionMatrix*mvPosition;
   ${trees ? 'treeBand=lodBand;' : ''}`
      );
    if (trees)
      shader.fragmentShader =
        vary +
        shader.fragmentShader.replace(
          '#include <opaque_fragment>',
          `
   #include <opaque_fragment>
   gl_FragColor.a=treeBand.y-treeBand.x;`
        );
  };
  return material;
}
