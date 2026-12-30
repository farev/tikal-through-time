import * as T from 'three'
import { masonry, texture, uni } from './materials'
import { architecture } from './architecture'
import { forest } from './forest'
import { ground } from './map'
import { mix, rng, smooth, state } from './time'

export const scene = new T.Scene(),
  camera = new T.PerspectiveCamera(56, 1, 0.09, 2900)
const fog = (scene.fog = new T.FogExp2(0xffedc6, 0.0038))
const sun = new T.DirectionalLight(),
  hemi = new T.HemisphereLight()
const key = new T.DirectionalLight(0xffe7c5, 1.25)
key.position.set(-35, 69, -54)
scene.add(sun, hemi, key, sun.target)
sun.castShadow = true
sun.shadow.mapSize.set(2048, 2048)
Object.assign(sun.shadow.camera, {
  left: -104,
  right: 104,
  top: 104,
  bottom: -104,
  near: 1,
  far: 450,
})
sun.shadow.normalBias = 0.055
sun.shadow.bias = -0.00022
sun.shadow.radius = 2
const sky = new T.Mesh(
  new T.SphereGeometry(2000, 36, 24),
  new T.ShaderMaterial({
    side: T.BackSide,
    depthWrite: false,
    uniforms: {
      clouds: { value: texture('clouds') },
      sunDir: { value: new T.Vector3() },
      day: { value: 1 },
      high: { value: 0 },
    },
    vertexShader: `varying vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader: `varying vec3 ray;uniform sampler2D clouds;uniform vec3 sunDir;uniform float day,high;
 void main(){
 vec3 d=normalize(ray);
 float h=max(0.,d.y);
 vec2 uv=vec2(atan(d.z,d.x)*.15915+.5,asin(d.y)*.31831+.5);
 vec3 t=texture2D(clouds,uv).rgb;
 float c=smoothstep(.66,1.08,t.r);
 float dist=length(d-sunDir);
 vec3 zenith=mix(vec3(.086,.248,.41),vec3(.065,.275,.6),high);
 vec3 horizon=mix(vec3(1.,.67,.365),vec3(.7,.88,.97),high);
 vec3 col=mix(horizon,zenith,1.-exp(-h*5.5));
 col=mix(col,mix(vec3(1.14,.86,.69),vec3(1.1),high)*t.r*1.48,c*.89);
 col+=vec3(1.,.56,.24)*(pow(max(0.,1.-dist*.82),6.)*2.+.035/(.026+dist*dist*6.));
 col+=vec3(4.,3.6,2.9)*(1.-smoothstep(.019,.023,dist));
 float star=step(.9984,fract(sin(dot(floor(uv*1700.),vec2(23.13,78.3)))*4827.829));
 col=mix(vec3(.006,.015,.044)+star*.62+vec3(.026,.02,.025)*c,col,day);
 gl_FragColor=vec4(col,1.);
 #include <colorspace_fragment>
 }`,
  }),
)
scene.add(sky)
const g = new T.PlaneGeometry(3200, 3200, 400, 400)
g.rotateX(-Math.PI / 2)
let p = g.attributes.position
for (let i = 0; i < p.count; i++) p.setY(i, ground(p.getX(i), p.getZ(i)))
g.computeVertexNormals()
let mat = masonry(true),
  terrain = new T.Mesh(g, mat.m)
terrain.receiveShadow = true
scene.add(terrain)
architecture(scene)
forest(scene)
const rand = rng(87)
const veils = new T.Group()
const canvas = document.createElement('canvas')
canvas.width = canvas.height = 128
const ctx = canvas.getContext('2d')!,
  gradient = ctx.createRadialGradient(64, 64, 0, 64, 64, 64)
gradient.addColorStop(0, 'white')
gradient.addColorStop(0.48, '#ffffff70')
gradient.addColorStop(1, '#ffffff00')
ctx.fillStyle = gradient
ctx.fillRect(0, 0, 128, 128)
export const soft = new T.CanvasTexture(canvas)
let mist = new T.SpriteMaterial({
  map: soft,
  transparent: true,
  opacity: 0.16,
  depthWrite: false,
})
for (let i = 0; i < 85; i++) {
  const sprite = new T.Sprite(mist),
    a = rand() * 6.28,
    r = 83 + rand() * 470
  sprite.position.set(Math.sin(a) * r, rand() * 28 + 4, Math.cos(a) * r)
  sprite.scale.set(100 + rand() * 240, 12 + rand() * 30, 1)
  veils.add(sprite)
}
scene.add(veils)
export function lighting(hour: number, t: number) {
  const day = smooth(4.6, 6.1, hour) * (1 - smooth(18.3, 19.75, hour)),
    angle = ((hour - 6) / 12) * Math.PI,
    high = Math.max(0, Math.sin(angle))
  const dir = sky.material.uniforms.sunDir.value as T.Vector3
  dir
    .set(
      Math.cos(angle),
      Math.max(0.09, high),
      mix(-0.61, -0.13, smooth(200, 680, -camera.position.x)),
    )
    .normalize()
  sky.material.uniforms.day.value = day
  sky.material.uniforms.high.value = high
  sky.position.copy(camera.position)
  sky.rotation.y = 0
  hemi.color
    .set(0xfff1df)
    .lerp(new T.Color(0xcde6ff), high)
    .lerp(new T.Color(0x98beff), 1 - day)
  hemi.groundColor.set(0xc89770)
  hemi.intensity = mix(0.61, 1.12, day)
  key.intensity = 0.19 + day * 0.46
  sun.intensity = day * (3.85 + high * 0.46)
  sun.color.set(0xffc083).lerp(new T.Color(0xfff8ea), high)
  let X = Math.round(camera.position.x / 36) * 36,
    Z = Math.round(camera.position.z / 36) * 36
  sun.target.position.set(X, 3, Z)
  sun.position
    .set(-0.53, high + 0.21, -0.82)
    .normalize()
    .multiplyScalar(210)
    .add(sun.target.position)
  sun.position.y += 44
  fog.color
    .set(0xffdda6)
    .lerp(new T.Color(0xdaf3ff), high)
    .lerp(new T.Color(0x172340), 1 - day)
  fog.density =
    (0.00375 - high * 0.00265) *
    (1 - 0.72 * smooth(50, 550, Math.abs(camera.position.x)))
  mist.color.copy(fog.color)
  mist.opacity = 0.08 + day * (1 - high) * 0.18
  veils.position.x = Math.sin(t * 0.08) * 18
  uni.clock.value = t
}
export function timeline(y: number) {
  const s = state(y)
  uni.year.value = y
  for (const mesh of scene.children)
    if (mesh.userData.water) {
      mesh.scale.y =
        (mesh.position.x === 0 ? 21 : 20) *
        (0.15 + 0.85 * smooth(-345, 30, y)) *
        (1 - 0.5 * s.ruin)
    }
  for (let k of ['urban', 'park', 'forest', 'soil'] as const)
    uni[k].value = s[k]
  return s
}
