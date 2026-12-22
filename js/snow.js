import { bendGLSL } from './horizon.js';
import * as THREE from 'three';
import { sunlight } from './lighting.js';

// Two slope components, a drift-height mask, and crystal seeds. Computing
// this tile once keeps the fragment shader cheap even on broad open slopes.
function buildPowder() {
  const n = 512,
    mask = n - 1;
  const h = new Float32Array(n * n);
  const pixels = new Uint8ClampedArray(n * n * 4);
  let seed = 0x51a49;
  function random() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  for (let cells = 8, power = 1; cells <= 256; cells *= 2, power *= 0.49) {
    const values = new Float32Array(cells * cells);
    for (let i = 0; i < values.length; i++) values[i] = random() * 2 - 1;
    const pitch = n / cells;
    for (let y = 0; y < n; y++) {
      let py = y / pitch,
        lo = Math.floor(py),
        v = py - lo;
      v *= v * (3 - 2 * v);
      let y0 = lo * cells,
        y1 = ((lo + 1) & (cells - 1)) * cells;
      for (let x = 0; x < n; x++) {
        const px = x / pitch,
          x0 = Math.floor(px),
          x1 = (x0 + 1) & (cells - 1);
        let u = px - x0;
        u *= u * (3 - 2 * u);
        const a = values[y0 + x0] * (1 - u) + values[y0 + x1] * u;
        const b = values[y1 + x0] * (1 - u) + values[y1 + x1] * u;
        h[y * n + x] += power * (a * (1 - v) + b * v);
      }
    }
  }
  // A compressed windward face and rounded ridgeline on each drift.
  for (let i = 0; i < h.length; i++) {
    const e = h[i];
    h[i] = 0.6 * e - 0.52 * Math.sqrt(0.005 + (e - 0.24) * (e - 0.24)) + 0.36;
  }
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++) {
      const i = y * n + x;
      pixels[4 * i] = 128 + 905 * (h[y * n + ((x - 1) & mask)] - h[y * n + ((x + 1) & mask)]);
      pixels[4 * i + 1] = 128 + 905 * (h[((y - 1) & mask) * n + x] - h[((y + 1) & mask) * n + x]);
      pixels[4 * i + 2] = 130 + 95 * h[i];
      pixels[4 * i + 3] = random() * 255;
    }
  const tex = new THREE.DataTexture(new Uint8Array(pixels.buffer), n, n, THREE.RGBAFormat);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.magFilter = THREE.LinearFilter;
  tex.minFilter = THREE.LinearMipMapLinearFilter;
  tex.generateMipmaps = true;
  tex.needsUpdate = true;
  return tex;
}
export function createSnow(sky) {
  const material = new THREE.ShaderMaterial({
    name: 'Windblown snow',
    fog: true,
    uniforms: {
      ...THREE.UniformsUtils.clone(THREE.UniformsLib.fog),
      powder: { value: buildPowder() },
      eventLine: { value: new THREE.Vector3() },
      sunDir: { value: sunlight.clone().normalize() },
      squall: { value: sky },
      day: { value: sky.day },
    },
    vertexShader: `
      #include <fog_pars_vertex>
      attribute float offset;
      varying vec3 vGround;
      varying vec3 vNormalWorld;
      varying float vLateral;
      void main(){
        vGround=(modelMatrix*vec4(position,1.)).xyz;
        vNormalWorld=mat3(modelMatrix)*normal;
        vLateral=offset;
        float ahead=cameraPosition.z-position.z;
        ${bendGLSL}
        vec4 mvPosition=modelViewMatrix*vec4(position.x,position.y-dropY,position.z,1.);
        gl_Position=projectionMatrix*mvPosition;
        #include <fog_vertex>
      }`,
    fragmentShader: `
      #include <fog_pars_fragment>
      uniform vec3 eventLine;
      uniform sampler2D powder;
      uniform vec3 sunDir;
      uniform vec3 squall,day;
      varying vec3 vGround;
      varying vec3 vNormalWorld;
      varying float vLateral;
      void main(){
        vec2 p=vGround.xz;
        vec3 toEye=cameraPosition-vGround;
        float d=length(toEye);
        // Two wind directions break up the repeating texture. A third, much
        // finer layer reveals the individual ice grains near the ski tips.
        mat2 wind=mat2(.914,.406,-.406,.914);
        vec4 swell=texture2D(powder,(wind*p)*vec2(.019,.089));
        vec4 drift=texture2D(powder,p*vec2(.133,.083)+vec2(.016,.018)*swell.b,-.7);
        vec4 crystal=texture2D(powder,(wind*p)*.217,-.58);
        vec4 grain=texture2D(powder,p*vec2(.385,.186),-.8);
        float verge=abs(vLateral)+.74*(swell.b-.5)+.26*(drift.b-.5);
        float unpacked=smoothstep(7.9,10.2,verge);
        float lip=smoothstep(8.25,9.14,verge)-smoothstep(9.14,9.91,verge);
        vec2 slope=(swell.rg-.5)*wind*(.34+.71*unpacked);
        slope+=(drift.rg-.5)*(.235+.186*unpacked);
        slope+=(crystal.rg-.5)*.08;
        vec3 n=normalize(vNormalWorld);
        if(n.y<0.)n=-n;
        n=normalize(n+vec3(slope.x,0.,slope.y));
        float diffuse=dot(n,sunDir);
        // The broad shallow troughs stay blue, while compressed ridges
        // pick up direct sunlight. The long faces follow the crosswind.
        float light=clamp(.604+1.13*(diffuse-.717),0.,1.);
        float ripple=.5+.5*sin(dot(p,vec2(6.2,15.2))+swell.b*8.+drift.b*2.);
        float ridge=ripple*ripple*(drift.g-.5)*(1.-smoothstep(12.,36.,d));
        float folds=.175*(swell.b-.53)+.153*(drift.b-.55)+.147*ridge;
        light+=folds+.062*(crystal.b-.5)-.132*unpacked-.175*lip;
        light+=.16*(grain.a-.5)+.066*(crystal.a-.5);
        // Narrow comb marks from a groomer disappear under the wind drifts.
        // The derivative mask suppresses aliasing as the lines recede.
        float line=vLateral*10.6;
        float grooves=sin(line*6.28318+.76*swell.b+.53*drift.b);
        float mask=(1.-smoothstep(.105,.48,fwidth(line)))*(1.-unpacked);
        light+=.084*grooves*mask*(1.-smoothstep(.31,.8,swell.b));
        vec3 col=mix(vec3(.154,.336,.637),vec3(1.13,1.119,1.074),light);
        vec3 V=toEye/max(.01,d);
        float grazing=clamp(1.-dot(n,V),0.,1.);
        col+=vec3(.03,.032,.039)*grazing;
        float spec=pow(max(0.,dot(normalize(V+sunDir),n)),14.);
        col+=vec3(.083,.074,.053)*spec;
        // Most grains only contribute a fine matte surface. A small subset
        // catch the sun and twinkle with a gentle change in viewing angle.
        float glint=smoothstep(.779,.952,crystal.a);
        glint*=smoothstep(.36,.73,swell.a+.18*V.x);
        col+=vec3(.51,.51,.47)*glint*max(0.,diffuse);
        // Broad cool patches cast by the mountain in the late afternoon sun.
        float ridgeShade=smoothstep(.73,1.31,sin(.052*p.y+.077*p.x)+.43*cos(.207*p.y-.146*p.x)+.28*(swell.b-.5));
        col*=mix(vec3(1.),vec3(.594,.724,.89),ridgeShade);
        // Wind strips powder from the top of the surface. Cloud shadows
        // and narrow white plumes cross the piste at different speeds.
        if(squall.x>.001){
          vec2 gust=vec2(squall.y*11.,squall.z*.65);
          float cloud=texture2D(powder,(p-.57*gust)*vec2(.011,.029)).b;
          float stream=texture2D(powder,(p-gust)*vec2(.021,.27)+.045*swell.rg).b;
          float snowDust=smoothstep(.58,.78,stream)*(.32+.68*smoothstep(.28,.73,cloud));
          vec3 base=col*vec3(.49,.62,.79)*(.80+.31*cloud);
          vec3 blown=mix(base,vec3(.81,.92,1.03),.5*snowDust);
          col=mix(col,blown,squall.x);
        }
        float station=-p.y;
        float grove=smoothstep(384.,416.,station)*(1.-smoothstep(1180.,1210.,station));
        col*=mix(vec3(1.),vec3(.48,.69,.94),grove*(.48+.33*sin(station*.68+p.x*.39+drift.r)));
        float tunnel=smoothstep(1994.,2008.,station)*(1.-smoothstep(2788.,2801.,station));
        vec3 under=vec3(.044,.22,.46)+vec3(.065,.33,.37)*(.54+.43*sin(.46*p.x+.22*station+drift.r*1.45));
        col*=mix(vec3(1.),under,tunnel);
        col+=vec3(.03,.28,.32)*tunnel*pow(abs(2.*fract(drift.r*1.4+.14*p.x)-1.),14.);
        if(station>=2800.&&station<4000.&&mod(station-2800.,240.)<144.){
          float plank=station*2.8;
          float grainWood=.06*cos(p.x*5.+drift.b*8.+plank*39.)+.15*fract(sin(floor(plank)*572.21)*17.);
          vec3 timber=vec3(.28,.128,.064)*(.8+grainWood);
          timber*=mix(.27,1.,smoothstep(0.,.105,fract(plank)));
          float edge=smoothstep(.28,.66,.44-.062*abs(vLateral)+.27*drift.g+.11*swell.r);
          col=mix(timber,col,.11+.88*edge);
          if(abs(vLateral)>9.)col*=.24;
        }
        float along=station-eventLine.y;
        float behind=eventLine.z-station;
        if(eventLine.x==1. && abs(vLateral)<12.){
          if(along>=0.&&along<6.7&&vLateral<6.2)discard;
          if(along>=-14.&&along<0.&&vLateral<6.2){
            float border=max(smoothstep(5.8,6.1,vLateral),1.-smoothstep(0.,.42,along+14.));
            float tint=.18+.12*grain.a+.5*border;
            col=mix(col,vec3(.003,.37,.88),tint);
            if(along>-.43)col=vec3(.02,.52,1.);
          }
          if(vLateral>6.2&&vLateral<6.42&&along>-15.&&along<8.)col=vec3(0.,.96,.71);
        }
        if(eventLine.x==2.&&along>=-26.&&along<26.&&behind>1.78&&abs(vLateral)<9.)discard;
        if(eventLine.x==3.&&abs(vLateral)<14.&&along>-35.&&along<40.){
          float blend=smoothstep(-35.,-29.,along)*(1.-smoothstep(33.,40.,along))*(1.-smoothstep(8.7,12.,abs(vLateral)));
          vec2 P=vec2(vLateral,along)*.34+.04*drift.rg+.009*crystal.rg;
          vec2 cell=floor(P),f=fract(P);
          float A=8.,B=8.;
          for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){
            vec2 n=vec2(float(i),float(j));
            vec2 rnd=fract(sin(vec2(dot(cell+n,vec2(41.9,3.4)),dot(cell+n,vec2(71.3,19.3))))*2152.87);
            float dist=length(n+.12+.76*rnd-f);
            B=min(B,max(A,dist)); A=min(A,dist);
          }
          float pressure=smoothstep(-8.,1.,behind+(swell.b-.5)*6.);
          float split=B-A,crackWidth=.004+.048*pressure;
          vec3 water=mix(vec3(.026,.18,.3),vec3(.24,.74,.88),.53*drift.b+.41*swell.r+.21*crystal.r);
          water+=.16*pow(abs(cos(27.*f.y+.9*swell.g+10.*P.x)),14.)*pow(drift.r,2.);
          water+=.49*pow(1.-abs(dot(n,V)),2.);
          water+=vec3(.41,.71,.92)*(1.-smoothstep(crackWidth,crackWidth+.031,split));
          water=mix(water,vec3(.006,.071,.116),pressure*(1.-smoothstep(.0,.037,split)));
          col=mix(col,water,blend);
        }
        if(eventLine.x==4.)col*=1.-.58*smoothstep(-13.,-9.,along)*(1.-smoothstep(33.,37.,along));
        float dusk=day.x*(1.-tunnel);
        float rimSun=day.y*(1.-tunnel)*(1.-squall.x*.72);
        vec3 late=mix(vec3(1.3,.67,.44),vec3(.54,.53,.97),ridgeShade*.85+.09);
        col*=mix(vec3(1.),late,rimSun);
        col*=mix(vec3(1.),vec3(1.04,.998,.94),day.z*(1.-tunnel));
        col*=mix(vec3(1.),mix(vec3(.107,.2,.46),vec3(.093,.482,.54),.48+.45*sin(p.x*.36+p.y*.074)),dusk);
        gl_FragColor=vec4(col,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        #include <fog_fragment>
      }`,
  });
  material.addEventListener('dispose', () => material.uniforms.powder.value.dispose());
  return material;
}
