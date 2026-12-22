import { CLEAR_HAZE } from './horizon.js';
import * as T from 'three';
// A low winter sun from the right lights the crystalline edge of each turn.
// Both the procedural powder and the physical meshes use this same direction.
export const sunlight = new T.Vector3(58, 57, -27);
export function snowShadow(snow) {
  snow.lights = true;
  Object.assign(snow.uniforms, T.UniformsUtils.clone(T.UniformsLib.lights));
  snow.vertexShader =
    '#include <common>\n#include <shadowmap_pars_vertex>\n' +
    snow.vertexShader.replace(
      '#include <fog_vertex>',
      `
 vec3 transformedNormal=normalMatrix*normal;
 vec4 worldPosition=modelMatrix*vec4(position,1.);
 #include <shadowmap_vertex>
 #include <fog_vertex>`
    );
  snow.fragmentShader =
    `
 #include <common>
 #include <packing>
 uniform bool receiveShadow;
 #include <shadowmap_pars_fragment>
 #include <shadowmask_pars_fragment>
 ` +
    snow.fragmentShader.replace(
      '#include <tonemapping_fragment>',
      `
 float cover=(1.-getShadowMask())*(1.-smoothstep(22.,36.,length(cameraPosition-vGround)));
 gl_FragColor.rgb*=mix(vec3(1.),vec3(.39,.584,.846),cover*(1.-.79*squall.x));
 #include <tonemapping_fragment>`
    );
  return snow;
}
export function makeLighting(scene, renderer, low) {
  const light = new T.DirectionalLight(0xfff1d7, 2.44);
  const hemi = new T.HemisphereLight(0xdaeaff, 0x93abc9, 1.95);
  scene.add(light, light.target, hemi);
  let shadow = light.shadow,
    r = 24;
  light.castShadow = true;
  shadow.mapSize.setScalar(low ? 1024 : 1536);
  shadow.camera.left = -r;
  shadow.camera.right = r;
  shadow.camera.top = r;
  shadow.camera.bottom = -r;
  shadow.camera.near = 42;
  shadow.camera.far = 123;
  shadow.camera.updateProjectionMatrix();
  shadow.bias = -0.00027;
  shadow.normalBias = 0.036;
  shadow.radius = 1;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFSoftShadowMap;
  const right = new T.Vector3().crossVectors(light.up, sunlight).normalize();
  const up = new T.Vector3().crossVectors(sunlight, right).normalize();
  const pitch = (2 * r) / shadow.mapSize.x;
  const clear = new T.Color(0xd6e8f9),
    squall = new T.Color(0x9db6d0);
  const ice = new T.Color(0x4eabd6),
    night = new T.Color(0x253659);
  const peach = new T.Color(0xffb48d),
    gold = new T.Color(0xffb066),
    sun = new T.Color(0xfff1d7);
  const lunar = new T.Color(0xbddfff),
    sky = new T.Color(0xdaeaff),
    blue = new T.Color(0x91bcf0);
  return (p, day) => {
    const overcast = p.zone === 3 ? 0 : p.weather?.blizzard || 0;
    scene.fog.density = CLEAR_HAZE + (0.0338 - CLEAR_HAZE) * overcast;
    scene.fog.color.copy(clear).lerp(squall, overcast);
    const cave = T.MathUtils.smoothstep(p.d, 1993, 2010) * (1 - T.MathUtils.smoothstep(p.d, 2783, 2800));
    const dusk = day.night * (1 - cave),
      warm = day.evening * (1 - overcast) * (1 - cave);
    scene.fog.color.lerp(peach, warm);
    light.color.copy(sun).lerp(gold, warm).lerp(lunar, dusk);
    hemi.color.copy(sky).lerp(blue, dusk);
    scene.fog.color.lerp(ice, cave).lerp(night, dusk);
    scene.fog.density += cave * 0.011;
    light.intensity = (2.44 - 1.79 * overcast) * (1 - 0.58 * cave - 0.57 * dusk);
    hemi.intensity = 1.95 + 0.44 * overcast - 0.34 * dusk;
    // Snap the moving light in its own image plane to prevent shadow crawl.
    const pos = light.target.position.set(p.x, p.y - p.air - 4, p.z - 10);
    for (const axis of [right, up]) {
      const x = pos.dot(axis);
      pos.addScaledVector(axis, Math.round(x / pitch) * pitch - x);
    }
    light.position.copy(pos).add(sunlight);
  };
}
