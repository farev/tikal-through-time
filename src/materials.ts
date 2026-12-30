import * as T from 'three'
export const uni = {
  year: { value: 2026 },
  clock: { value: 0 },
  cut: { value: 1e4 },
  soil: { value: 0 },
  urban: { value: 0 },
  forest: { value: 0 },
  park: { value: 1 },
}
export function texture(name: string, color = false) {
  let t = new T.TextureLoader().load('./' + name + '.webp')
  t.wrapS = t.wrapT = T.RepeatWrapping
  t.anisotropy = 4
  if (color) t.colorSpace = T.SRGBColorSpace
  return t
}
const stone = texture('stone'),
  normal = texture('stone-n'),
  lime = texture('plaster'),
  grass = texture('grass'),
  gn = texture('grass-n')
const declarations = `
uniform float year,clock,cut,soil,urban,forest,park;
varying vec3 wp;
varying vec4 detail;
varying vec3 tone;
float hash(vec2 p){vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
float field(vec2 p){vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1)),f.x),f.y);}
`
const building = `
float lag=life.w;
float built=smoothstep(life.x-.32,life.x+.12,year);
float ruin=smoothstep(870.+lag*200.,1270.+lag*290.,year);
float repair=smoothstep(1956.+lag*9.,1974.+lag*4.,year);
float breakage=ruin*(1.-repair*life.z);
float vanish=smoothstep(life.y,life.y+1.5,year);
float intact=(1.-vanish)*built*(1.-smoothstep(.25,.79,breakage*props.y));
vec3 transformed=mix(pivot,position,intact);
transformed.y-= (1.-built)*.4+props.y*breakage*.6;
transformed.x+=breakage*props.y*lag*.52;
if(intact<.002)transformed=vec3(pivot.x,-100.,pivot.z);
wp=transformed;
detail=vec4(props.x,breakage,props.z,lag);
tone=color;
`
const groundVertex = `
vec3 transformed=position;
transformed.y+=soil*(.42+1.15*field(position.xz*.065))*(1.-smoothstep(80.,145.,length(position.xz)));
wp=transformed;
`
const surface = `
vec2 tex=vMapUv;
vec2 axis=vec2(wp.x+wp.z,wp.y);
float grit=texture2D(map,tex).r;
float cracks=texture2D(map,tex*.39).r;
float stain=field(axis*vec2(2.,.2))*.35+field(axis*.33)*.45+cracks*.4;
float plaster=texture2D(lime,tex*.6).r;
float aging=smoothstep(798.+detail.w*86.,1025.+detail.w*162.,year);
float finish=smoothstep(detail.z,detail.z+2.,year)*(1.-smoothstep(.07,.46,aging*1.39+.355-stain));
vec3 rock=vec3(.72,.73,.71)*pow(grit*2.38,4.1)*(.15+stain*.93);
float growth=smoothstep(.59,1.04,stain+.15*detail.y+.07*max(0.,vNormal.y));
rock=mix(rock,vec3(.063,.094,.025)*grit*2.,growth*min(.96,.32+detail.y));
vec3 pigment=tone*pow(plaster*1.94,1.65)*(.83+.29*grit);
diffuseColor.rgb=mix(rock,pigment,finish);
if(detail.x>1.5)diffuseColor.rgb=tone*(.43+1.35*grit);
float shade=detail.x>1.5?detail.x-2.:detail.x;
diffuseColor.rgb*=pow(shade,1.45)*(.81+detail.w*.22);
diffuseColor.rgb*=mix(.67,1.,smoothstep(.0,1.2,wp.y));
diffuseColor.rgb*=mix(.75,1.,smoothstep(0.,.18,abs(fract(wp.y*.53)-.5))+.0)*.98+.02;
`
const land = `
vec2 x=wp.xz;
float n=field(x*.09)*.6+field(x*.45)*.25+field(x*.024)*.4;
float p=max(abs(x.x)/86.,abs(x.y)/48.);
float yard=1.-smoothstep(.95,1.12,p+n*.08);
float g=texture2D(map,x*.34).g;
vec3 earth=mix(vec3(.041,.054,.017),vec3(.26,.293,.072),smoothstep(.23,1.,n))*pow(2.52*g,2.);
float path=1.-smoothstep(1.,2.7,abs(x.y+sin(x.x*.09)*1.3)+n);
earth=mix(earth,vec3(.31,.224,.127)*(.5+g),yard*path*park*.75);
earth*=mix(.43,1.25,yard*(1.-forest));
float dust=texture2D(lime,x*.15).r;
vec3 pavement=vec3(.59,.5,.38)*(.7+dust*.68)*(.79+n*.27+g*.17);
diffuseColor.rgb=mix(earth,pavement,urban*yard);
float ao=min(max(abs(abs(x.x)-60.)-19.,abs(x.y)-20.),max(abs(x.y)-3.,abs(abs(x.x)-60.)-28.));
diffuseColor.rgb*=mix(1.,.54+.46*smoothstep(0.,3.5,ao),smoothstep(680.,740.,year));
`
export function masonry(isGround = false) {
  const m = new T.MeshStandardMaterial({
    map: isGround ? grass : stone,
    normalMap: isGround ? gn : normal,
    roughness: 1,
    side: T.DoubleSide,
  })
  const d = new T.MeshDepthMaterial({ depthPacking: T.RGBADepthPacking })
  for (const mat of [m, d]) {
    mat.customProgramCacheKey = () =>
      String(isGround) + (mat === m ? 'rock' : 'depth')
    mat.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, uni, { lime: { value: lime } })
      s.vertexShader =
        declarations +
        (isGround
          ? ''
          : 'attribute vec4 life;attribute vec3 props,pivot,color;\n') +
        s.vertexShader.replace(
          '#include <begin_vertex>',
          isGround ? groundVertex : building,
        )
      s.fragmentShader =
        declarations +
        'uniform sampler2D lime;\n' +
        s.fragmentShader.replace(
          '#include <clipping_planes_fragment>',
          `#include <clipping_planes_fragment>
 ${isGround ? '' : 'if(wp.z>cut)discard;'}`,
        )
      if (mat === m)
        s.fragmentShader = s.fragmentShader
          .replace('#include <map_fragment>', isGround ? land : surface)
          .replace(
            '#include <normal_fragment_maps>',
            `vec3 rawNormal=normal;
 #include <normal_fragment_maps>
 normal=normalize(mix(rawNormal,normal,${isGround ? '0.43-urban*.4' : 'mix(.66,.075,finish)'}));`,
          )
    }
  }
  return { m, d }
}
