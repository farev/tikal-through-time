import * as T from 'three'
import { ground, sites, paths, waters, road, inWater } from './map'
import { masonry } from './materials'
import { rng, mix, smooth } from './time'

const lime = 0xf0ddbd,
  red = 0xb44027,
  ochre = 0xcc843a,
  jade = 0x265749,
  dark = 0x552e20,
  wood = 0x75462a
type Bounds = {
  x: number
  z: number
  c: number
  s: number
  w: number
  d: number
  bottom: number
  top: number
  start: number
  end: number
  damage: number
  repair: number
  seed: number
}
const grid = new Map<string, Bounds[]>()
function index(block: Bounds) {
  const r = Math.hypot(block.w, block.d)
  for (
    let a = Math.floor((block.x - r) / 8);
    a <= Math.floor((block.x + r) / 8);
    a++
  )
    for (
      let b = Math.floor((block.z - r) / 8);
      b <= Math.floor((block.z + r) / 8);
      b++
    ) {
      let key = a + ',' + b
      if (!grid.has(key)) grid.set(key, [])
      grid.get(key)!.push(block)
    }
}
export function floor(x: number, z: number, y: number, feet: number) {
  let h = ground(x, z)
  for (const b of grid.get(Math.floor(x / 8) + ',' + Math.floor(z / 8)) || []) {
    if (y < b.start || y > b.end || b.bottom > feet + 1.84) continue
    const a = x - b.x,
      d = z - b.z
    if (Math.abs(a * b.c - d * b.s) > b.w || Math.abs(a * b.s + d * b.c) > b.d)
      continue
    const damage =
      b.damage *
      smooth(870 + b.seed * 200, 1270 + b.seed * 290, y) *
      (1 - b.repair * smooth(1956 + b.seed * 9, 1974 + b.seed * 4, y))
    if (damage < 0.97)
      h = Math.max(h, b.top - (b.top - b.bottom) * damage * 0.5)
  }
  return h
}
const material = masonry()
const random = rng(71)
class Batch {
  p: number[] = []
  uv: number[] = []
  life: number[] = []
  pivot: number[] = []
  props: number[] = []
  color: number[] = []
  indices: number[] = []
  x = 0
  z = 0
  base = 0
  c = 1
  s = 0
  start = 0
  end = 4000
  paint = 0
  repair = 0.92
  damage = 0
  solid = true
  place(x: number, z: number, angle = 0, base = ground(x, z)) {
    this.x = x
    this.z = z
    this.base = base
    this.c = Math.cos(angle)
    this.s = Math.sin(angle)
  }
  box(
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    color = lime,
    slope = 0,
    solid = this.solid,
    kind = 0,
  ) {
    const X = this.x + this.c * x + this.s * z,
      Z = this.z - this.s * x + this.c * z,
      Y = this.base + y
    const seed = random(),
      birth = this.start + seed * 0.19
    if (solid)
      index({
        x: X,
        z: Z,
        c: this.c,
        s: this.s,
        w: w / 2,
        d: d / 2,
        bottom: Y,
        top: Y + h,
        start: birth,
        end: this.end,
        damage: this.damage,
        repair: this.repair,
        seed,
      })
    const corners: number[][] = []
    for (const a of [0, 1])
      for (const [b, e] of [
        [-1, 1],
        [1, 1],
        [1, -1],
        [-1, -1],
      ]) {
        let u = b * (w / 2 - slope * a),
          v = e * (d / 2 - slope * a)
        corners.push([
          X + u * this.c + v * this.s,
          Y + h * a,
          Z - u * this.s + v * this.c,
        ])
      }
    const col = new T.Color(color)
    for (let k = 0; k < 6; k++) {
      const offset = this.p.length / 3
      for (const i of k < 4
        ? [k, (k + 1) % 4, 4 + ((k + 1) % 4), 4 + k]
        : k === 4
          ? [4, 5, 6, 7]
          : [3, 2, 1, 0]) {
        let [a, b, e] = corners[i]
        this.p.push(a, b, e)
        this.uv.push(
          (k >= 4
            ? a
            : k % 2
              ? a * this.s + e * this.c
              : a * this.c - e * this.s) /
            5.2 +
            seed * 0.18,
          (k >= 4 ? e : b) / 4.3,
        )
        this.life.push(birth, this.end, this.repair, seed)
        this.props.push(
          i < 4 && k < 4
            ? kind > 1
              ? 2.38
              : h < 0.41
                ? 0.49
                : 0.91
            : kind > 1
              ? 3
              : 1,
          this.damage,
          this.paint,
        )
        this.pivot.push(X, Y + h / 2, Z)
        this.color.push(col.r, col.g, col.b)
      }
      this.indices.push(
        offset,
        offset + 1,
        offset + 2,
        offset,
        offset + 2,
        offset + 3,
      )
    }
  }
  beam(
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    color = wood,
  ) {
    this.box(x, y, z, w, h, d, color, 0, false, 2)
  }
  finish(scene: T.Scene, site: number) {
    let geo = new T.BufferGeometry()
    for (const key of ['p', 'uv', 'life', 'pivot', 'props', 'color'] as const)
      geo.setAttribute(
        key === 'p' ? 'position' : key,
        new T.Float32BufferAttribute(
          this[key],
          key === 'uv' ? 2 : key === 'life' ? 4 : 3,
        ),
      )
    geo.setIndex(this.indices)
    geo.computeVertexNormals()
    let mesh = new T.Mesh(geo, material.m)
    mesh.customDepthMaterial = material.d
    mesh.castShadow = mesh.receiveShadow = true
    mesh.userData.site = site
    scene.add(mesh)
    return mesh
  }
}
function steps(
  b: Batch,
  y: number,
  h: number,
  z0: number,
  z1: number,
  width: number,
  start: number,
  span: number,
  n = Math.ceil(h / 0.32),
) {
  for (let i = 0; i < n; i++) {
    const u = i / n,
      run = (z0 - z1) / n
    b.start = start + span * u
    b.damage = random() < 0.12 ? 0.62 : 0.07
    b.box(
      0,
      y + h * u - 0.05,
      z0 - run * (i + 0.5) - 0.35,
      width,
      h / n + 0.055,
      run + 0.7,
      lime,
    )
    if (i > 0)
      b.box(
        0,
        y - 0.065,
        z0 - run * (i + 0.5) - 0.25,
        width - 0.16,
        h * u,
        run + 0.45,
        red,
        0,
        false,
      )
    for (let s of [-1, 1])
      b.box(
        s * (width * 0.5 + 0.24),
        y + h * u - 0.14,
        z0 - run * (i + 0.5) - 0.34,
        0.49,
        h / n + 0.41,
        run + 0.72,
        red,
      )
  }
  b.damage = 0
}
function mask(b: Batch, x: number, y: number, z: number, k: number) {
  const part = (
    a: number,
    c: number,
    d: number,
    w: number,
    h: number,
    col: number,
  ) =>
    b.box(
      x + a * k,
      y + c * k,
      z + d * k,
      w * k,
      h * k,
      0.25 * k,
      col,
      0,
      false,
    )
  part(0, 0, 0, 2.5, 2.25, red)
  for (const s of [-1, 1]) {
    part(s * 1.27, 0.34, 0.08, 0.42, 1.35, ochre)
    part(s * 0.64, 1.18, 0.1, 1, 0.75, lime)
    part(s * 0.55, 1.26, 0.23, 0.55, 0.31, dark)
    part(s * 0.58, 1.68, 0.24, 1.25, 0.26, jade)
    part(s * 1.04, 1.87, 0.17, 0.45, 0.38, ochre)
    part(s * 0.82, 0.57, 0.26, 0.58, 0.34, lime)
  }
  part(0, 0.83, 0.4, 0.42, 0.91, ochre)
  part(0, 0.39, 0.21, 1.16, 0.32, red)
  for (let s of [-1, 1]) part(s * 0.48, 0.27, 0.32, 0.24, 0.45, ochre)
}
function pyramid(
  scene: T.Scene,
  id: number,
  w: number,
  d: number,
  baseH: number,
  tiers: number,
  angle: number,
  start: number,
  end: number,
  top: number,
  stair: number,
  offset = 0,
) {
  const [x, z, H] = sites[id],
    b = new Batch(),
    span = end - start,
    core = id < 3
  b.place(x + offset, z, angle, ground(x, z))
  b.paint = end - 2
  b.start = start
  b.box(0, -0.25, 0, w + 0.9, 0.59, d + 0.9, lime, 0.18)
  const run = (d - top) / 2 + 1.4,
    front = top / 2 - 0.6
  for (let i = 0; i < tiers; i++) {
    const a = i / tiers,
      th = baseH / tiers,
      W = mix(w, top, a),
      D = mix(d, top, a),
      slope = Math.min(0.85, ((w - top) / tiers) * 0.28)
    const y = i * th,
      dt = (span * 0.61) / tiers
    b.start = start + dt * i
    b.damage = 0
    for (let layer = 0; layer < 3; layer++) {
      b.start = start + dt * (i + layer / 3)
      b.box(
        0,
        y + (layer * th) / 3,
        0,
        W - 1 - slope * layer * 0.67,
        th / 3,
        D - 1 - slope * layer * 0.67,
        red,
        slope / 3,
      )
    }
    const courses = core ? Math.ceil(th / 0.48) : 2
    for (let j = 0; j < courses; j++) {
      b.start = start + dt * (i + (j + 0.18) / courses)
      const f = j / courses,
        w0 = W - 2 * f * slope,
        d0 = D - 2 * f * slope,
        lo = y + th * f
      b.damage = 0
      b.box(
        0,
        lo,
        0,
        w0,
        th / courses + 0.007,
        d0,
        i % 2 ? 0xcc5035 : 0xc5482b,
        slope / courses,
      )
      if (core) {
        const count = Math.round(w0 / 1.28)
        for (let block = 0; block < count; block++) {
          let px = ((block + 0.5) * w0) / count - w0 / 2
          if (Math.abs(px) < stair * 0.5 + 3 || Math.abs(px) > w0 / 2 - 2.2)
            continue
          b.damage = random() < 0.09 ? 1 : 0.08
          b.box(
            px,
            lo + 0.007,
            d0 * 0.5 - 0.11,
            w0 / count - 0.013,
            th / courses - 0.011,
            0.24 + random() * 0.13,
            i % 2 ? 0xbf442e : 0xc5482b,
            0.04,
            false,
          )
        }
      }
      for (const s of [-1, 1]) {
        b.damage = random() < 0.16 ? 1 : 0.12
        b.box(
          s * (stair * 0.5 + 2.12),
          lo,
          d0 / 2 + 0.32,
          3.25,
          th / courses + 0.015,
          1.36,
          red,
          (slope / courses) * 0.62,
        )
        if (core)
          for (const t of [-1, 1])
            b.box(
              s * (w0 / 2 - 1.25),
              lo,
              t * (d0 / 2 - 1.8),
              2.92,
              th / courses + 0.01,
              3.95,
              red,
              (slope / courses) * 0.45,
            )
      }
    }
    b.damage = 0.13
    b.box(
      0,
      y + th - 0.27,
      0,
      W - 2 * slope + 1.04,
      0.29,
      D - 2 * slope + 1.04,
      lime,
      0.05,
    )
    b.box(0, y + 0.08, 0, W + 0.24, 0.23, D + 0.24, red, 0.06)
  }
  steps(
    b,
    0,
    baseH,
    front + run + 4,
    front,
    stair,
    start + span * 0.2,
    span * 0.48,
  )
  if (id === 8 || id === 10) {
    for (let r = 1; r < 4; r++) {
      b.place(x + offset, z, (r * Math.PI) / 2)
      steps(
        b,
        0,
        baseH,
        front + run + 3,
        front,
        stair,
        start + span * 0.2,
        span * 0.48,
      )
    }
    return b.finish(scene, id)
  }
  const sw = top - 0.68,
    sd = top * 0.71,
    sy = baseH + 1.1,
    sh = (H - sy) * 0.464,
    ch = H - sy - sh
  b.start = start + 0.66 * span
  b.box(0, baseH, 0, top, 1.1, top, lime, 0.18)
  steps(b, baseH, 1.1, front + 1, front - 1, stair * 0.74, b.start, 0.4, 5)
  const door = core ? 2.35 : 2.65,
    wall = sh * 0.58
  b.start = start + 0.7 * span
  b.beam(0, sy, -sd / 2, sw, wall, 0.91, 0x180f0b)
  for (const s of [-1, 1])
    b.box(s * (sw / 2 - 0.65), sy, 0, 1.3, wall, sd, lime)
  for (let i = 0; i < 3; i++) {
    const z0 = sd / 2 - (i * sd) / 3
    b.start = start + (0.69 + i * 0.02) * span
    for (let s of [-1, 1])
      b.box(
        s * (sw + door) * 0.25,
        sy,
        z0,
        (sw - door) / 2,
        wall,
        0.82,
        i ? red : lime,
      )
    b.beam(0, sy + wall - 0.43, z0, door + 0.25, 0.47, 0.89, dark)
    for (let j = 0; j < 5; j++)
      for (let s of [-1, 1])
        b.box(
          0,
          sy + wall + j * 0.34,
          z0 - sd / 6 + (s * sd) / 6,
          sw,
          0.35,
          0.9 + j * 0.33,
          lime,
        )
  }
  b.start = start + 0.77 * span
  for (let j = 0; j < 5; j++) {
    b.damage = 0.25
    b.box(
      0,
      sy + wall + (sh * 0.42 * j) / 5,
      0,
      sw + (j === 0 || j === 4 ? 0.8 : 0.15),
      (sh * 0.42) / 5 + 0.01,
      sd + (j === 0 || j === 4 ? 1.6 : 1),
      j === 0 ? lime : red,
      0.06,
    )
  }
  b.damage = 0.99
  b.repair = 0.08
  for (let s of [-1, 1])
    mask(b, s * sw * 0.3, sy + wall + 0.25, sd / 2 + 0.58, sh * 0.11)
  b.repair = 0.74
  for (let j = 0; j < 13; j++) {
    const f = j / 13,
      v = sw * (0.95 - 0.28 * f),
      depth = sd * (0.65 - 0.33 * f)
    b.start = start + (0.8 + f * 0.17) * span
    b.damage = 0.11
    b.box(0, sy + sh + ch * f, -0.84, v, ch / 13 + 0.012, depth, red, 0.08)
    for (let i = -3; i <= 3; i++) {
      b.damage = random() > 0.39 ? 0.94 : 0.18
      b.box(
        (i * v) / 7,
        sy + sh + ch * f,
        depth / 2 - 0.75,
        v / 7 - 0.01,
        ch / 13,
        0.74 + random() * 0.42,
        i % 3 ? red : ochre,
        0.04,
      )
    }
  }
  b.damage = 1
  b.repair = 0
  b.start = end - 1.8
  mask(b, 0, sy + sh + 0.55, sd * 0.25 - 0.02, Math.min(sw * 0.19, ch * 0.3))
  for (const s of [-1, 1])
    for (let i = 0; i < 5; i++)
      b.box(
        s * (sw * 0.32 - 0.11 * i),
        sy + sh + i * ch * 0.16,
        sd * 0.24 - 0.18 * i,
        1.12,
        ch * 0.11,
        0.63,
        i % 2 ? jade : ochre,
      )
  if (id === 2)
    for (const s of [-1, 1])
      mask(b, s * 5.72, baseH - 2.2, top / 2 + 1.95, 1.45)
  return b.finish(scene, id)
}
function palace(
  b: Batch,
  x: number,
  z: number,
  y: number,
  w: number,
  n: number,
  start: number,
  angle = 0,
) {
  b.place(x, z, angle, y)
  b.start = start
  b.paint = start + 7
  b.damage = 0
  b.box(0, 0, 0, w + 1, 0.62, 8, lime, 0.15)
  b.box(0, 0.6, -3, w, 3.2, 0.84, red)
  for (let i = 0; i <= n; i++) {
    b.start = start + 1 + i / n
    b.damage = random() > 0.68 ? 1 : 0.05
    b.box((i / n - 0.5) * (w - 1.6), 0.6, 3, 1.67, 3.2, 1.32, lime)
    if (i % 2 === 0)
      b.box((i / n - 0.5) * (w - 1.6), 0.6, 0, 0.76, 3.2, 6, lime)
  }
  for (let i = 0; i < n; i++) {
    let a = ((i + 0.5) * w) / n - w / 2
    b.damage = random() > 0.39 ? 1 : 0.16
    b.repair = 0.13
    b.start = start + 4
    b.box(a, 3.8, 0, w / n, 1.9, 7.8, red, 0.28)
    b.box(a, 3.78, 0, w / n, 0.35, 8.24, lime)
    b.box(a, 5.5, 0, w / n, 0.3, 7.72, ochre)
  }
  b.damage = 0
}
function courts(scene: T.Scene) {
  const n = new Batch()
  n.place(0, -72)
  n.start = -185
  n.paint = 100
  n.box(0, -0.3, 0, 108, 3.4, 82, lime, 0.93)
  steps(n, 0, 3.1, 46, 40, 24, -164, 10)
  n.start = 90
  n.box(0, 3.1, -9, 87, 6.6, 55, red, 1.65)
  steps(n, 3.1, 6.6, 26, 17, 9, 120, 12)
  for (let row = 0; row < 3; row++)
    for (let i = -1; i <= 1; i++) {
      const y = row ? 9.7 : 3.1,
        x = i * 27,
        z = -44 - row * 25,
        h = (row === 0 ? 14 : row === 1 ? 6 : 10) + random() * 3
      n.place(x, z, 0, 0)
      const start = (row === 0 ? 425 : 190) + i * 30
      n.start = start
      n.paint = start + 25
      n.damage = 0
      for (let j = 0; j < 4; j++) {
        n.start = start + 3 * j
        n.box(0, y + j * 1.15, 0, 12 - j, 1.15, 12 - j, lime, 0.23)
      }
      n.end = i === 0 && !row ? 1965 : 4000
      n.repair = 0.04
      for (let j = 0; j < 6; j++) {
        n.start = start + 150 + j
        n.damage = j > 2 ? 0.85 : 0.18
        n.box(
          0,
          y + (j * h) / 6,
          0,
          22 - j * 2,
          h / 6,
          19 - j * 1.77,
          red,
          0.53,
        )
        n.box(
          0,
          y + ((j + 1) * h) / 6 - 0.23,
          0,
          21.6 - j * 2,
          0.23,
          18.57 - j * 1.77,
          lime,
        )
      }
      steps(n, y, h, 16, 4, 4, start + 155, 4)
      palace(n, x, z, y + h, 9, 2, start + 159)
      n.damage = 1
      n.repair = 0
      n.box(0, 5.8, 0, 8, 4, 2, red, 0.62)
      n.end = 4000
    }
  n.place(0, 0)
  n.repair = 0.83
  for (let i = -10; i <= 10; i++) {
    let x = i * 3.65,
      z = -23 + random() * 0.42,
      h = 1.8 + random() * 1.8
    n.start = 344 + random() * 445
    n.paint = n.start + 1
    n.damage = random() > 0.76 ? 0.84 : 0
    n.box(x, 0, z, 1.24, h, 0.54, 0xb15332, 0.07)
    for (let j = 0; j < 7; j++)
      n.box(
        x + Math.sin(j) * 0.16,
        (h * (j + 0.75)) / 8,
        z + 0.26,
        0.42 + random() * 0.46,
        0.2,
        0.087,
        ochre,
      )
    n.box(x, 0, z + 1.85, 1.41, 0.54, 1.25, lime, 0.09)
  }
  n.finish(scene, 3)
  let b = new Batch()
  b.place(0, 69, Math.PI)
  b.start = 210
  b.paint = 507
  for (let i = 0; i < 4; i++)
    b.box(0, i * 1.6, 0, 143 - i * 3, 1.6, 74 - i * 2, lime, 0.47)
  for (let i = -1; i <= 1; i++) {
    b.place(i * 41, 69, Math.PI)
    steps(b, 0, 6.4, 44, 32, 11, 330, 25)
    palace(b, i * 41, 45, 6.4, 36, 7, 445 + i * 45, Math.PI)
    palace(b, i * 41, 45, 12.2, 26, 5, 690 + i * 15, Math.PI)
    palace(b, i * 41 + 18, 67, 6.4, 32, 6, 512, -Math.PI / 2)
    palace(b, i * 41, 88, 6.4, 35, 7, 615)
  }
  b.finish(scene, 4)
}
export const homes: number[][] = []
function context(scene: T.Scene) {
  const b = new Batch()
  for (let i = -3; i <= 3; i++) {
    b.place(-201, 230 + i * 13, -Math.PI / 2)
    b.start = 620 + i * 12
    b.paint = 710
    for (let j = 0; j < 4; j++)
      b.box(0, j * 1.65, 0, 13 - j, 1.65, 17 - j, red, 0.43)
    steps(b, 0, 6.6, 12, 6, 4, 654 + i * 12, 12)
    palace(
      b,
      -201,
      230 + i * 13,
      b.base + 6.6,
      9,
      2,
      690 + i * 12,
      -Math.PI / 2,
    )
  }
  b.finish(scene, 9)
  const streets = new Batch()
  for (const [x, z, X, Z] of paths) {
    const n = Math.ceil(Math.hypot(X - x, Z - z) / 9)
    for (let i = 0; i < n; i++) {
      const a = mix(x, X, (i + 0.5) / n),
        c = mix(z, Z, (i + 0.5) / n)
      if ((Math.abs(a) < 105 && Math.abs(c) < 110) || inWater(a, c)) continue
      streets.place(a, c, Math.atan2(X - x, Z - z))
      streets.start = 410 + (120 * i) / n
      streets.paint = 610
      streets.damage = 0.98
      streets.repair = 0
      streets.box(0, -0.6, 0, 9, 0.98, 9.1, lime)
      streets.box(4.23, 0.36, 0, 0.39, 0.2, 9.1, red)
    }
  }
  for (let [x, z, w, d] of waters) {
    streets.start = -185
    streets.end = 1060
    streets.paint = 100
    streets.damage = 0.2
    for (let i = 0; i < 56; i++) {
      const a = (i * Math.PI) / 28
      streets.place(
        x + Math.cos(a) * w,
        z + Math.sin(a) * d,
        Math.atan2(-Math.cos(a) * d, -Math.sin(a) * w),
      )
      streets.box(0, -1, 0, (Math.PI * w) / 26, 1.56, 1.4, lime)
    }
    let m = new T.Mesh(
      new T.CircleGeometry(1, 64),
      new T.MeshStandardMaterial({
        color: 0x386b61,
        roughness: 0.25,
        metalness: 0.14,
      }),
    )
    m.scale.set(w, d, 1)
    m.rotation.x = -Math.PI / 2
    m.position.set(x, ground(x, z) + 0.19, z)
    m.receiveShadow = true
    m.userData.water = true
    scene.add(m)
  }
  streets.finish(scene, -1)
  const houses = new Batch()
  for (let i = 0; i < 115; i++) {
    const X = random() * 1190 - 760,
      Z = random() * 800 - 400
    for (let j = 0; j < 4; j++) {
      const x = X + (j % 2) * 16,
        z = Z + Math.floor(j / 2) * 19
      if (
        (Math.abs(x) < 114 && Math.abs(z) < 115) ||
        sites.some(([a, b]) => Math.hypot(x - a, z - b) < 56) ||
        road(x, z) ||
        inWater(x, z)
      )
        continue
      homes.push([x, z])
      houses.place(x, z, random() * 0.35)
      houses.start = -450 + random() * 1150
      houses.end = 833 + random() * 210
      houses.box(0, -0.34, 0, 7, 0.67, 5)
      houses.beam(0, 0.3, 0, 6, 2, 4, 0xbd8850)
      houses.beam(0, 0.3, 2, 1.24, 1.88, 0.1, 0x281812)
      houses.box(0, 2.2, 0, 7.35, 2.4, 5.34, 0x98713b, 2.53, false, 2)
      if (j === 0)
        for (let k = 0; k < 7; k++)
          houses.beam(-4 + k, -0.08, 7, 0.78, 0.3, 4, 0x778434)
    }
  }
  houses.finish(scene, -1)
}
function details(scene: T.Scene) {
  let b = new Batch()
  for (let [x, z] of [
    [-13, 17],
    [12, -17],
    [29, 12],
    [-31, -21],
    [4, 26],
    [1, -34],
  ]) {
    b.place(x, z, random())
    b.start = x === 12 || x === 29 ? -814 : -790 + random() * 204
    b.end = -430 + random() * 350
    for (let a of [-1, 1])
      for (let c of [-1, 1]) b.beam(a * 2, 0, c * 1.6, 0.2, 2.7, 0.2)
    b.beam(0, 0.1, 0, 4, 2.1, 3, 0xb48951)
    b.beam(0, 0, 1.56, 1.3, 2, 0.16, dark)
    b.box(0, 2.18, 0, 5.4, 2, 4.6, 0x996931, 2.1, false, 2)
  }
  for (const [a, e] of [
    [712, 746],
    [1956, 1970],
  ]) {
    b.place(60, 0, -Math.PI / 2)
    b.end = e
    for (let j = 0; j < 8; j++)
      for (let i = 0; i < 5; i++) {
        b.start = a + j * (e - a) * 0.051
        b.beam(5 + i * 2.4, j * 3, 21 - j * 1.18, 0.145, 3.6, 0.145)
        b.beam(5 + i * 2.4, j * 3, 19.73 - j * 1.18, 0.145, 3.6, 0.145)
        b.beam(5 + i * 2.4, j * 3 + 2.76, 20.45 - j * 1.18, 2.51, 0.18, 2)
      }
    for (let i = 0; i < 40; i++)
      b.box(8 + random() * 7, 0, 22 + random() * 6, 0.74, 0.43 + random(), 0.63)
  }
  b.place(0, 0)
  b.start = 1848
  b.end = 1968
  for (let x of [12, -17]) {
    for (let i = 0; i < 11; i++)
      for (let side of [-1, 1])
        b.beam(
          x + side * (0.44 - 0.039 * i),
          0.7 + i * 0.12,
          -4,
          0.067,
          0.16,
          0.079,
        )
    b.beam(x, 2, -4, 0.39, 0.3, 0.43, 0x241e1b)
    b.beam(x + 0.24, 2.1, -4, 0.21, 0.14, 0.14, 0x3b342e)
  }
  b.start = 1956
  b.end = 1969
  for (let x of [-13, -9, 10, 14]) {
    for (let i = 0; i <= 8; i++) b.beam(x, 0, -19 + i * 1.42, 0.082, 1.49, 0.08)
    b.beam(x, 1.32, -13, 0.028, 0.028, 12)
    b.box(x, 0, -13, 1.1, 0.72, 11.8, 0x694933, 0.21, false, 2)
  }
  b.end = 4000
  b.start = 1979
  b.place(-59, 0, Math.PI / 2)
  for (let i = 0; i < 68; i++) {
    b.box(-7, 0.29 * i, -27 + i * 0.314, 2.5, 0.3, 0.36, wood, 0, true, 2)
    if (i % 3 === 0)
      for (let s of [-1, 1])
        b.beam(-7 + s * 1.13, 0.29 * i, -27 + i * 0.314, 0.12, 1.37, 0.12)
  }
  b.box(-7, 19.36, -6.2, 2.5, 0.37, 3.22, wood, 0, true, 2)
  b.place(0, 0)
  for (let s of [-1, 1]) {
    for (let j = -4; j < 5; j++) {
      b.beam(s * 30, 0, j * 2, 0.09, 0.93, 0.09)
      b.beam(s * 30, 0.8, j * 2, 0.042, 0.042, 2)
    }
    b.beam(s * 28, 0, 9, 0.17, 1.33, 0.17)
    b.beam(s * 28, 1, 9, 0.14, 0.68, 1.25, 0x32493c)
    for (let i = 0; i < 4; i++)
      b.beam(s * 27.92, 1.13 + i * 0.12, 9, 0.02, 0.04, 0.8, 0xffffff)
  }
  for (let i = 0; i < 480; i++) {
    b.start = 900 + random() * 535
    b.end = 1956 + random() * 13
    b.place(
      (random() > 0.5 ? -1 : 1) * (32 + random() * 8),
      (random() - 0.5) * 43,
      random() * 6,
    )
    b.box(
      0,
      0,
      0,
      0.32 + random(),
      0.24 + random() * 1.45,
      0.49 + random(),
      lime,
      0.13,
      false,
    )
  }
  b.finish(scene, -1)
}
export function architecture(scene: T.Scene) {
  const west = -Math.PI / 2
  pyramid(scene, 1, 39, 40, 28, 9, west, 710, 750, 14, 7.4)
  pyramid(scene, 2, 43, 45, 18, 3, -west, 675, 712, 20, 10)
  courts(scene)
  details(scene)
  pyramid(scene, 5, 49, 53, 36, 7, -west, 797, 813, 16, 8)
  pyramid(scene, 6, 82, 69, 46, 7, -west, 730, 751, 23, 11)
  pyramid(scene, 7, 50, 56, 36, 7, Math.PI, 565, 655, 16, 9)
  pyramid(scene, 8, 70, 70, 31, 10, 0, -420, 295, 18, 9)
  pyramid(scene, 10, 36, 36, 12, 4, 0, 748, 771, 11, 6)
  pyramid(scene, 10, 36, 36, 12, 4, 0, 748, 771, 11, 6, -96)
  context(scene)
}
