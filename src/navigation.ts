import * as T from 'three'
import { camera } from './world'
import { sites, ground } from './map'
import { floor } from './architecture'
import { clamp, smooth, mix, progress, yearAt, state } from './time'
export type Mode = 'walk' | 'fly' | 'orbit' | 'film'
export const nav = {
  mode: 'fly' as Mode,
  site: 0,
  year: 2026,
  hour: 6.9,
  speed: 1,
  play: 0,
  scene: 'intro',
  time: 0,
  radius: 84,
  azimuth: 0,
  elevation: 0.12,
  moveX: 0,
  moveY: 0,
  alt: 0,
  flySpeed: 15,
  moving: false,
}
export const keys = new Set<string>()
const v = new T.Vector3(),
  target = new T.Vector3(),
  speed = new T.Vector3()
camera.rotation.order = 'YXZ'
const pos = camera.position
function frame(
  x: number,
  h: number,
  z: number,
  X: number,
  H: number,
  Z: number,
) {
  pos.set(x, h, z)
  camera.lookAt(X, H, Z)
}
export function plaza() {
  nav.mode = 'fly'
  nav.site = 0
  frame(-17, 6.8, 19, 60, 16, 0)
}
export function visit(id: number) {
  nav.site = id
  nav.scene = ''
  nav.mode = 'fly'
  let [x, z, h] = sites[id],
    y = ground(x, z)
  if (!id) plaza()
  else if (id === 6 && nav.year >= 750) frame(x + 12, y + 49, z, 0, 25, 0)
  else {
    const a =
      id === 1
        ? -0.5 * Math.PI
        : id === 2 || id === 5
          ? 0.5 * Math.PI
          : id === 3
            ? 0
            : Math.PI
    frame(
      x + Math.sin(a + 0.23) * (h + 33),
      y + h * 0.32 + 3,
      z + Math.cos(a + 0.23) * (h + 33),
      x,
      y + h * 0.4,
      z,
    )
  }
}
export function setMode(m: Mode) {
  nav.scene = ''
  nav.mode = m
  speed.setScalar(0)
  if (m === 'orbit') {
    if (!nav.site) nav.site = 1
    const [x, z, h] = sites[nav.site]
    v.set(pos.x - x, pos.y - ground(x, z) - h * 0.41, pos.z - z)
    nav.radius = clamp(v.length(), 21, 136)
    nav.azimuth = Math.atan2(v.x, v.z)
    nav.elevation = clamp(Math.asin(v.y / (v.length() || 1)), -0.15, 1.42)
  }
  if (m === 'walk') {
    const f = floor(pos.x, pos.z, nav.year, pos.y)
    if (f > ground(pos.x, pos.z) + 3 || nav.site === 6) {
      pos.set(-13, 1.68, 15)
      camera.lookAt(60, 16, 0)
      nav.site = 0
    } else pos.y = f + 1.68
  }
  if (m === 'film') {
    nav.time = 0
    nav.scene = 'film'
    nav.play = 0
  }
}
export function interrupt() {
  if (nav.scene === 'film') nav.mode = 'fly'
  nav.scene = ''
  nav.play = 0
}
export function look(dx: number, dy: number) {
  if (nav.mode === 'orbit') {
    nav.azimuth -= dx * 0.006
    nav.elevation = clamp(nav.elevation + dy * 0.006, -0.25, 1.53)
  } else {
    camera.rotation.y -= dx * 0.004
    camera.rotation.x = clamp(camera.rotation.x - dy * 0.004, -1.52, 1.52)
  }
}
export function zoom(n: number) {
  if (nav.mode === 'orbit')
    nav.radius = clamp(nav.radius * Math.exp(n * 0.001), 4, 270)
  else if (nav.mode === 'fly')
    pos.addScaledVector(camera.getWorldDirection(v), -n * 0.048)
}
const shots = [
  [0, -800, -13, 34, 61, 22, 7, 0],
  [5, -120, -25, 37, 34, 4, 10, -40],
  [10, 500, -20, 41, 12, 20, 14, -28],
  [14, 712, -15, 22, 19, 56, 9, 0],
  [19, 750, -13, 8, 17, 60, 16, 0],
  [23, 803, -4, 2, 10, 60, 19, 0],
  [27, 1260, -8, 6, -7, 60, 18, 0],
  [31, 1848, -17, 39, -13, 60, 21, 0],
  [35, 1964, -12, 28, 18, 60, 20, 0],
  [40, 2026, -23, 9, 17, 60, 16, 0],
]
export function animate(dt: number) {
  const t = (nav.time += dt)
  if (nav.scene === 'intro') {
    let a = smooth(0, 8.2, t),
      b = smooth(8.4, 14.2, t)
    frame(
      mix(-34, -17, a),
      mix(77, 6.8, a),
      mix(28, 19, a),
      60,
      mix(39, 16, a),
      0,
    )
    nav.year = yearAt(mix(1, progress(750), b))
    if (t >= 14.2) {
      nav.scene = ''
      nav.year = 750
    }
  } else if (nav.scene === 'film') {
    let i = 1
    while (i < shots.length - 1 && shots[i][0] < t) i++
    let a = shots[i - 1],
      b = shots[i],
      f = smooth(a[0], b[0], t)
    const at = (j: number) => mix(a[j], b[j], f)
    nav.year = yearAt(mix(progress(a[1]), progress(b[1]), f))
    nav.hour = 6.8 + Math.sin((Math.PI * t) / 40) * 2.6
    frame(at(2), at(3), at(4), at(5), at(6), at(7))
    if (t >= 40) {
      interrupt()
      nav.year = 2026
    }
  } else if (nav.scene === 'build') {
    nav.year = mix(709, 751, clamp(t / 24))
    if (t >= 24) interrupt()
  } else if (nav.play) {
    let p = clamp(progress(nav.year) + (nav.play * dt * nav.speed) / 64)
    nav.year = yearAt(p)
    if (!p || p === 1) nav.play = 0
  }
}
function pressed(k: string) {
  return Number(keys.has(k))
}
export function move(dt: number) {
  nav.moving = false
  if (nav.scene) return
  let x = pressed('d') - pressed('a') + nav.moveX,
    z = pressed('w') - pressed('s') + nav.moveY,
    dy = pressed('e') - pressed('q') + nav.alt
  if (nav.mode === 'orbit') {
    nav.azimuth += dt * x
    nav.radius = clamp(nav.radius - z * dt * 22, 4, 270)
    let [a, b, h] = sites[nav.site]
    target.set(a, ground(a, b) + h * 0.41, b)
    pos
      .setFromSphericalCoords(
        nav.radius,
        Math.PI / 2 - nav.elevation,
        nav.azimuth,
      )
      .add(target)
    pos.y = Math.max(ground(pos.x, pos.z) + 1.7, pos.y)
    camera.lookAt(target)
    return
  }
  const walk = nav.mode === 'walk',
    yaw = camera.rotation.y
  camera.getWorldDirection(v)
  if (walk) v.set(-Math.sin(yaw), 0, -Math.cos(yaw))
  v.multiplyScalar(z)
  v.x += Math.cos(yaw) * x
  v.z -= Math.sin(yaw) * x
  if (!walk) v.y += dy
  speed.lerp(
    v
      .clampLength(0, 1)
      .multiplyScalar(
        (walk ? 2.85 : nav.flySpeed) * (pressed('shift') ? 2.55 : 1),
      ),
    1 - Math.exp(-dt * 11),
  )
  if (walk) {
    const y = nav.year,
      soil = state(y).soil
    for (let axis of ['x', 'z'] as const) {
      const old = pos[axis]
      pos[axis] += speed[axis] * dt
      const level = floor(pos.x, pos.z, y, pos.y - 1.68)
      if (
        level > pos.y - 1.04 ||
        (y > 1975 &&
          pos.x > 30 &&
          pos.x < 82 &&
          Math.abs(pos.z) < 20 &&
          ((axis === 'x' && old <= 30) ||
            (axis === 'z' && Math.abs(old) >= 20)))
      )
        pos[axis] = old
    }
    const h =
      Math.max(
        ground(pos.x, pos.z) + soil * 1.11,
        floor(pos.x, pos.z, y, pos.y - 1.68),
      ) + 1.68
    pos.y = mix(pos.y, h, 1 - Math.exp(-dt * 21))
    nav.moving = speed.length() > 0.55
  } else pos.addScaledVector(speed, dt)
  pos.x = clamp(pos.x, -1100, 830)
  pos.z = clamp(pos.z, -900, 900)
  pos.y = clamp(pos.y, ground(pos.x, pos.z) + 0.9, 440)
}
