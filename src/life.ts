import * as T from 'three'
import { rng, state, clamp } from './time'
import { scene, soft, camera } from './world'
import { ground } from './map'
import { homes } from './architecture'
const r = rng(550),
  root = new T.Object3D(),
  part = new T.Object3D(),
  tint = new T.Color()
const shapes = [
  new T.SphereGeometry(0.5, 7, 5),
  new T.CylinderGeometry(0.44, 0.54, 1, 7),
  new T.BoxGeometry(),
  new T.ConeGeometry(0.5, 1, 6),
]
const meshes = shapes.map((g) => {
  const mesh = new T.InstancedMesh(g, new T.MeshLambertMaterial(), 5000)
  mesh.castShadow = true
  mesh.frustumCulled = false
  scene.add(mesh)
  return mesh
})
const palette = [
  0x9b3120, 0xe9d7ad, 0x236762, 0xc98030, 0xeee1bd, 0x315d74, 0x712736,
]
const actors = Array.from({ length: 300 }, (_, i) => ({
  x: ((i % 22) - 10.5) * 2.39 + r() * 0.58,
  z: (Math.floor(i / 22) - 6.25) * 2.48 + r() * 0.77,
  speed: 0.8 + r() * 0.54,
  offset: r() * 6.28,
  rank: r(),
  skin: [0x85442b, 0x995331, 0xb66c45, 0x753c26][i % 4],
  dress: palette[Math.floor(r() * 7)],
  height: i % 12 === 0 ? 0.76 : 0.91 + r() * 0.17,
}))
function piece(
  id: number,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  d: number,
  color: number,
  pitch = 0,
  roll = 0,
) {
  part.position.set(x, y, z)
  part.scale.set(w, h, d)
  part.rotation.set(pitch, 0, roll)
  part.updateMatrix()
  part.matrix.premultiply(root.matrix)
  const m = meshes[id]
  m.setMatrixAt(m.count, part.matrix)
  m.setColorAt(m.count++, tint.set(color))
}
const smoke = Array.from({ length: 28 }, () => {
  let m = new T.Sprite(
    new T.SpriteMaterial({
      map: soft,
      transparent: true,
      depthWrite: false,
      color: 0xffebcc,
    }),
  )
  scene.add(m)
  return m
})
export function life(s: ReturnType<typeof state>, t: number) {
  for (const m of meshes) m.count = 0
  const occupied = new Set<string>()
  const modern = s.y > 1847,
    field = s.survey + s.workers > 0.05,
    density = modern
      ? s.park * 0.146 + s.workers * 0.085 + s.survey * 0.025
      : s.people * 0.91
  const pilgrimage = s.y > 690 && s.y < 840
  for (let i = 0; i < actors.length; i++) {
    const a = actors[i],
      scale = clamp((density - a.rank) * 46)
    if (!scale) continue
    const u = t * a.speed + a.offset,
      procession = pilgrimage && i % 22 < 16 && i >= 132 && i < 176
    let x = a.x,
      z = a.z,
      dir = a.offset,
      walking = i % 3 === 0,
      task = field || (s.building > 0.44 && i % 4 === 1),
      action = i % 6 === 2
    if (procession) {
      x = ((a.x + 6 + ((t * 0.86) % 40) + 60) % 40) - 20
      dir = Math.PI * 0.5
      walking = true
    } else if (walking) {
      x = 25 * Math.sin(u * 0.037 + a.offset)
      dir = Math.cos(u * 0.037 + a.offset) > 0 ? Math.PI / 2 : -Math.PI / 2
    } else if (Math.abs(x) < 12) dir = Math.PI / 2
    if (task && !walking) {
      x = 22 + a.x * 0.28
      z = -11 + a.z * 0.34
      dir = Math.PI / 2
    }
    if (i > 259 && !modern && s.y > 0) {
      const home = homes[i % homes.length]
      x = home[0]
      z = home[1] + 4
      walking = false
    }
    if (Math.hypot(x - camera.position.x, z - camera.position.z) > 190) continue
    const spot = Math.round(x * 1.1) + ',' + Math.round(z * 1.1)
    if (occupied.has(spot)) z += 0.78
    occupied.add(spot)
    const stride = walking ? Math.sin(u * 5) * 0.51 : 0,
      raised = modern && action && !walking,
      carry = task && walking
    const skin = modern && i % 2 === 0 ? 0xcc8b64 : a.skin,
      cloth = field ? 0xd6c396 : a.dress,
      hair = 0x251918
    root.position.set(
      x,
      ground(x, z) + s.soil * 0.86 + Math.abs(stride) * 0.07,
      z,
    )
    root.rotation.set(0, dir, 0)
    root.scale.setScalar(a.height * scale)
    root.updateMatrix()
    piece(0, 0, 1.53, 0, 0.24, 0.31, 0.26, skin)
    piece(0, 0, 1.627, -0.025, 0.26, 0.185, 0.27, hair)
    piece(1, 0, 1.12, 0, 0.42, 0.58, 0.26, modern || i % 3 ? cloth : skin)
    piece(
      1,
      0,
      0.732,
      0,
      0.423,
      0.35,
      0.305,
      modern ? 0x364657 : i % 3 ? 0xede2be : cloth,
    )
    if (Math.hypot(x - camera.position.x, z - camera.position.z) < 86) {
      piece(1, 0, 0.91, 0, 0.442, 0.084, 0.311, modern ? hair : 0x962b19)
      if (!modern) {
        piece(0, 0, 1.732, -0.04, 0.145, 0.157, 0.155, hair)
        piece(1, 0, 1.62, 0, 0.28, 0.048, 0.29, cloth)
        piece(2, 0, 0.715, 0.161, 0.163, 0.43, 0.029, cloth)
        piece(1, 0, 1.361, 0, 0.31, 0.064, 0.255, i % 3 ? 0xc79a47 : 0x268a81)
        if (procession && i % 2 === 0)
          for (let j = -2; j <= 2; j++)
            piece(
              0,
              j * 0.09,
              1.87,
              -0.09,
              0.081,
              0.49,
              0.043,
              0x267267,
              -0.32,
              -j * 0.28,
            )
      } else {
        if (field || i % 2) {
          piece(1, 0, 1.667, 0, 0.45, 0.039, 0.45, 0xd6b882)
          piece(1, 0, 1.717, 0, 0.29, 0.115, 0.28, 0xcbab79)
        }
        piece(2, 0, 1.17, -0.165, 0.33, 0.426, 0.215, 0x453731)
        if (raised) piece(2, 0, 1.494, 0.226, 0.224, 0.135, 0.13, hair)
      }
      if (carry) piece(2, 0, 1.18, 0.32, 0.58, 0.33, 0.34, 0xc7b995)
    }
    for (let j of [-1, 1]) {
      const leg = stride * j,
        arm = raised
          ? -2
          : carry
            ? -1.37
            : task
              ? -0.8 + 0.65 * Math.sin(u * 4)
              : action
                ? -0.56 + 0.26 * Math.sin(u * 2)
                : -leg
      piece(
        1,
        j * 0.097,
        0.414,
        -Math.sin(leg) * 0.31,
        0.147,
        0.73,
        0.148,
        field ? 0x60503e : skin,
        leg,
      )
      piece(
        0,
        j * 0.097,
        0.074,
        -Math.sin(leg) * 0.61 + 0.044,
        0.142,
        0.129,
        0.26,
        0x503121,
      )
      piece(
        1,
        j * 0.234,
        1.33 - 0.3 * Math.cos(arm),
        -0.3 * Math.sin(arm),
        0.105,
        0.607,
        0.115,
        skin,
        arm,
        j * 0.085,
      )
    }
  }
  for (let i = 0; i < smoke.length; i++) {
    const m = smoke[i],
      f = (t * 0.16 + i * 0.231) % 1
    m.visible = pilgrimage
    m.position.set(
      25 + f * 2,
      0.44 + f * 4.8,
      (i % 2 ? 1 : -1) * 7 + Math.sin(f * 5) * 0.35,
    )
    m.scale.setScalar(0.39 + f * 3)
    m.material.opacity = (1 - f) * 0.22
    if (i < 2 && pilgrimage) {
      root.position.set(25, 0, i ? 7 : -7)
      root.scale.setScalar(1)
      root.updateMatrix()
      piece(1, 0, 0.27, 0, 0.89, 0.54, 0.88, 0x83513c)
    }
  }
  wildlife(t)
  for (const m of meshes) {
    m.instanceMatrix.needsUpdate = true
    if (m.instanceColor) m.instanceColor.needsUpdate = true
  }
}
function wildlife(t: number) {
  for (let i = 0; i < 36; i++) {
    const bird = i < 24,
      a = t * (bird ? 0.14 : 0.36) + i * 2.4
    root.position.set(
      31 + Math.sin(a) * 31,
      bird ? 23 + (i % 7) * 3 + Math.cos(a * 2) * 3 : 1.06 + Math.sin(a) * 0.6,
      Math.cos(a) * 53,
    )
    root.rotation.set(0, a + 1.57, 0)
    root.scale.setScalar(bird ? 1 : 0.21)
    root.updateMatrix()
    const c = bird ? 0x192527 : 0x45a8ef
    piece(0, 0, 0, 0, 0.148, 0.146, 0.54, c)
    if (i % 4 === 2) piece(0, 0, 0.026, 0.27, 0.115, 0.142, 0.27, 0xec9636)
    for (let j of [-1, 1]) {
      let f = Math.sin(t * (bird ? 6 : 17) + i) * 0.76
      piece(
        0,
        j * 0.297 * Math.cos(f),
        0.29 * Math.sin(f),
        0,
        0.69,
        0.058,
        0.25,
        c,
        0,
        f * j,
      )
    }
  }
  for (let i = 0; i < 8; i++) {
    const a = t * 0.17 + i,
      monkey = i < 4,
      turkey = i > 5
    root.position.set(
      36 + Math.sin(a) * 2,
      monkey ? 10 + Math.sin(a) * 2 : 0.33,
      i % 2 ? -25 : 25,
    )
    root.rotation.set(0, a, 0)
    root.scale.setScalar(1)
    root.updateMatrix()
    let color = monkey ? 0x302319 : turkey ? 0x295d55 : 0x805234
    piece(0, 0, 0, 0, 0.29, 0.32, 0.61, color)
    piece(
      0,
      0,
      turkey ? 0.35 : 0.15,
      0.29,
      0.22,
      0.22,
      0.24,
      turkey ? 0x508eb6 : color,
    )
    for (let j of [-1, 1])
      piece(
        1,
        j * 0.117,
        -0.18,
        0,
        0.065,
        0.32,
        0.069,
        color,
        Math.sin(t * 3) * j * 0.4,
      )
    for (let j = 0; j < 7; j++)
      piece(
        0,
        0,
        0.06 * j,
        -0.3 - j * 0.067,
        turkey ? 0.31 : 0.088,
        0.12,
        0.143,
        j % 2 && !monkey ? 0xb98e53 : color,
      )
  }
}
