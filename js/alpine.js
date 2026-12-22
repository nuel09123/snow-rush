import * as THREE from 'three';
const image = './assets/textures/snow-bowl.webp';

// The bowl lies far below the playable snowfield. Map the view rays into
// the snow-filled valley and keep the fall line anchored while carving.
export async function createAlpine(sky) {
  const map = await new THREE.TextureLoader().loadAsync(image);
  map.colorSpace = THREE.SRGBColorSpace;
  map.minFilter = THREE.LinearMipmapLinearFilter;
  const basis = new THREE.Matrix3(),
    focal = new THREE.Vector2();
  const material = new THREE.ShaderMaterial({
    uniforms: {
      day: { value: new THREE.Vector2() },
      inside: { value: 0 },
      dusk: { value: 0 },
      squall: { value: sky },
      pano: { value: map },
      basis: { value: basis },
      focal: { value: focal },
    },
    depthWrite: false,
    depthTest: true,
    toneMapped: false,
    fog: false,
    vertexShader: `
      uniform mat3 basis;
      uniform vec2 focal;
      varying vec3 ray;
      void main() {
        ray = basis * vec3(position.xy*focal,-1.);
        gl_Position = vec4(position.xy,1.,1.);
      }`,
    fragmentShader: `
      varying vec3 ray;
      uniform sampler2D pano;
      uniform vec3 squall;
      uniform float dusk,inside; uniform vec2 day;
      void main(){
        vec3 v=normalize(ray);
        vec2 angles=degrees(vec2(atan(v.x,-v.z),asin(clamp(v.y,-1.,1.))));
        vec2 uv=vec2(.5+angles.x/153.,(angles.y+57.)/60.);
        vec3 slope=texture2D(pano,uv).rgb;
        float above=smoothstep(.0,.53,v.y);
        vec3 sky=mix(vec3(.78,.9,1.),vec3(.12,.375,.705),above);
        float rim=pow(max(0.,dot(v,normalize(vec3(-.67,.52,.39)))),7.);
        sky+=vec3(.76,.64,.49)*rim;
        float uphill=smoothstep(-.85,-.1,v.z)+smoothstep(-.16,.045,v.y);
        vec3 viewColor=mix(slope,sky,min(1.,uphill));
        // When the weather closes in, only a hint of the far bowl remains.
        vec3 cloud=mix(vec3(.18,.29,.43),vec3(.39,.52,.67),smoothstep(.04,.56,-v.y));
        float warmth=day.x*(1.-.85*squall.x);
        float glow=exp(-.014*length((angles-vec2(14.,-21.))*vec2(2.4,4.2)));
        float air=smoothstep(-37.,-9.,angles.y);
        viewColor*=mix(vec3(1.),vec3(1.08,1.02,.95),day.y);
        vec3 alpenglow=mix(viewColor*vec3(1.37,.57,.45),vec3(.37,.17,.34),.27);
        alpenglow+=vec3(1.,.39,.076)*glow*(.33+air*.86);
        alpenglow+=vec3(.28,.033,.016)*air;
        viewColor=mix(viewColor,alpenglow,warmth);
        if(dusk>0.){
          float a=angles.x*.049,t=squall.z*.46;
          float y=angles.y*.06+.09*sin(.4*t+a);
          vec3 polar=viewColor*vec3(.09,.15,.34)+vec3(.008,.013,.067);
          float skyBand=smoothstep(-2.45,-1.35,y+.16*sin(a*6.)+.07*sin(a*15.));
          polar=mix(polar,vec3(.015,.021,.112)+slope*vec3(.027,.08,.17),.94*skyBand);
          vec2 pix=floor(angles*1.51);
          float spark=1.-smoothstep(.03,.28,length(fract(angles*1.51)-.5));
          float stars=fract(sin(dot(pix,vec2(31.487,12.21)))*3274.23);
          polar+=vec3(.84,.94,1.)*smoothstep(.975,1.,stars)*skyBand*spark;
          for(int i=0;i<3;i++){
            float fi=float(i),wave=a+fi+t*.23;
            float h=y+1.97-.34*fi+.34*sin(wave*1.8)+.11*sin(4.*wave+t*.2)+.037*sin(13.*wave);
            float curtain=smoothstep(-.08,.135,h)*exp(-max(0.,h)*3.18);
            float folds=.87+.067*sin(wave*53.+h*.8)+.087*sin(wave*115.-t);
            vec3 hue=mix(vec3(.025,1.27,.73),vec3(.54,.1,1.04),smoothstep(.03,.78,h+.18*fi));
            polar+=curtain*hue*folds*(.74+.25*sin(a*3.+fi+t));
          }
          viewColor=mix(viewColor,polar,dusk);
          cloud*=mix(1.,.23,dusk);
        }
        gl_FragColor=vec4(mix(mix(viewColor,cloud,.93*squall.x),vec3(.076,.407,.68),inside),1.);
        #include <colorspace_fragment>
      }`,
  });
  const root = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
  root.frustumCulled = false;
  root.renderOrder = 9500;
  const e = new THREE.Euler(0, 0, 0, 'YXZ'),
    mat = new THREE.Matrix4();
  return {
    root,
    update(camera, t, d, light) {
      material.uniforms.inside.value =
        THREE.MathUtils.smoothstep(d, 1992, 2001) * (1 - THREE.MathUtils.smoothstep(d, 2720, 2760));
      material.uniforms.dusk.value = light.night;
      material.uniforms.day.value.set(light.evening, light.dawn);
      e.setFromQuaternion(camera.quaternion, 'YXZ');
      e.y *= 0.86;
      basis.setFromMatrix4(mat.makeRotationFromEuler(e));
      focal.set(1 / camera.projectionMatrix.elements[0], 1 / camera.projectionMatrix.elements[5]);
    },
  };
}
