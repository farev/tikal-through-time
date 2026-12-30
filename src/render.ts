import * as T from 'three'
import { scene, camera } from './world'
const canvas = document.querySelector('canvas')!
export const renderer = new T.WebGLRenderer({
  canvas,
  antialias: false,
  powerPreference: 'high-performance',
})
renderer.shadowMap.enabled = true
renderer.shadowMap.type = T.PCFShadowMap
const target = () =>
  new T.WebGLRenderTarget(1, 1, {
    type: renderer.extensions.has('EXT_color_buffer_float')
      ? T.HalfFloatType
      : T.UnsignedByteType,
    depthTexture: new T.DepthTexture(1, 1),
  })
const a = target(),
  b = target(),
  screen = new T.Scene(),
  flat = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1)
const uniforms = {
  base: { value: a.texture },
  other: { value: b.texture },
  z1: { value: a.depthTexture },
  z2: { value: b.depthTexture },
  size: { value: new T.Vector2() },
  pointer: { value: new T.Vector2(0.5, 0.5) },
  comparison: { value: 0 },
  quality: { value: 1 },
}
screen.add(
  new T.Mesh(
    new T.PlaneGeometry(2, 2),
    new T.ShaderMaterial({
      uniforms,
      vertexShader: `
varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`,
      fragmentShader: `
varying vec2 v;
uniform sampler2D base,other,z1,z2;
uniform vec2 size,pointer;
uniform float comparison,quality;
float depth(vec2 p,bool second){
 float z=second?texture2D(z2,p).x:texture2D(z1,p).x;
 return .09/(1.-z*(1.-.09/2900.));
}
void main(){
 float lens=distance(v*size,pointer*size)-min(size.x,size.y)*.224;
 bool second=comparison==1.?v.x>pointer.x:comparison==2.&&lens<0.;
 vec3 color=second?texture2D(other,v).rgb:texture2D(base,v).rgb;
 float z=depth(v,second),occ=0.;
 if(z<160.&&quality>0.){
 float radius=clamp(size.y*.89/z,3.,38.);
 float spin=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))))*6.28;
 vec2 dir=vec2(cos(spin),sin(spin));
 for(int i=0;i<10;i++){
 dir=mat2(-.737,.676,-.676,-.737)*dir;
 vec2 dv=dir*radius*(float(i)+.6)*.1/size;
 float l=z-depth(v+dv,second),r=z-depth(v-dv,second);
 float dist=length(dv)*z;
 occ+=smoothstep(.012+dist*.2,.054+dist*.64,max(l,r))*(1.-smoothstep(.32,2.7,max(l,r)))*(1.-smoothstep(.05,.9,-min(l,r)));
 }
 }
 color*=1.-.058*occ;
 color=max(vec3(0.),color-.013);
 color=pow(color,vec3(1.085,1.067,1.046));
 color*=vec3(1.045,1.035,1.);
 color+=vec3(.003,.008,.011);
 color=color*(1.+color*.17)/(1.+color*.52);
 color*=1.-.38*dot(v-.5,v-.5);
 if(comparison==2.&&abs(lens)<1.8)color=vec3(1.,.75,.33);
 gl_FragColor=vec4(color,1.);
 #include <colorspace_fragment>
}`,
    }),
  ),
)
export function resize(scale: number, low: boolean) {
  const w = Math.floor(innerWidth * scale),
    h = Math.floor(innerHeight * scale)
  renderer.setSize(w, h, false)
  a.setSize(w, h)
  if (b.width > 1) b.setSize(w, h)
  uniforms.size.value.set(w, h)
  uniforms.quality.value = low ? 0 : 1
  camera.aspect = w / h
  camera.fov = w / h < 0.8 ? 69 : 54
  camera.updateProjectionMatrix()
  renderer.shadowMap.enabled = !low
}
export function draw(
  mode: number,
  x: number,
  y: number,
  first: () => void,
  second: () => void,
) {
  first()
  renderer.setRenderTarget(a)
  renderer.render(scene, camera)
  if (mode) {
    b.setSize(a.width, a.height)
    second()
    renderer.setRenderTarget(b)
    renderer.render(scene, camera)
  }
  uniforms.comparison.value = mode
  uniforms.pointer.value.set(x, 1 - y)
  renderer.setRenderTarget(null)
  renderer.render(screen, flat)
}
