import * as T from 'three'
import { rng } from './time'
import { ground, sites, road, inWater } from './map'
import { texture, uni } from './materials'
const rand = rng(225)
const circle = Math.PI * 2
type Plant = [
  number,
  number,
  number,
  number,
  number,
  number,
  number,
  number,
  number,
  number,
  number,
]
export function forest(scene: T.Scene) {
  const parts: Plant[][] = [[], [], [], [], [], []]
  const add = (
    k: number,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    angle: number,
    tilt: number,
    zone: number,
    seed: number,
    col: number,
    foot: number,
  ) => parts[k].push([x, y, z, w, h, angle, tilt, zone, seed, col, foot])
  function tree(
    x: number,
    z: number,
    h: number,
    zone: number,
    foot = ground(x, z),
  ) {
    const nearby = Math.hypot(x, z) < 180,
      seed = rand(),
      palmy = nearby && rand() < 0.14,
      hue = rand()
    const color = new T.Color().setHSL(
      0.17 + hue * 0.118,
      0.29 + rand() * 0.28,
      0.14 + rand() * 0.105,
    )
    if (nearby || h > 23)
      add(
        4,
        x,
        foot + h * 0.375 - 0.5,
        z,
        h * 0.019,
        h * 0.76 + 1,
        rand() * 6,
        0,
        zone,
        seed,
        0xa3947a,
        foot,
      )
    if (palmy) {
      for (let i = 0; i < 14; i++) {
        const a = i * 2.4,
          r = h * 0.13
        add(
          2,
          x + Math.cos(a) * r,
          foot + h * (0.74 + rand() * 0.08),
          z - Math.sin(a) * r,
          h * 0.36,
          h * 0.25,
          a,
          -0.25 + rand(),
          zone,
          seed,
          color.getHex(),
          foot,
        )
      }
      return
    }
    const count = nearby ? 9 : 2
    for (let j = 0; j < count; j++) {
      const a = j * 2.4 + seed * 6,
        r = nearby ? h * (j === 0 ? 0 : 0.07 + rand() * 0.18) : 0,
        y = foot + h * (nearby ? 0.67 + rand() * 0.26 : 0.72),
        X = x + Math.cos(a) * r,
        Z = z - Math.sin(a) * r
      if (nearby && j % 2 === 0)
        add(
          5,
          (x + X) / 2,
          (foot + h * 0.46 + y) / 2,
          (z + Z) / 2,
          h * 0.012,
          Math.hypot(r, y - foot - h * 0.46),
          a,
          Math.atan2(-r, y - foot - h * 0.46),
          zone,
          seed,
          0x92816b,
          foot,
        )
      let w = h * (nearby ? 0.42 + rand() * 0.3 : 1.48)
      add(
        j % 2,
        X,
        y,
        Z,
        w,
        w * (0.55 + rand() * 0.36),
        a,
        rand() * 0.88,
        zone,
        seed,
        color
          .clone()
          .multiplyScalar(0.65 + rand() * 0.65)
          .getHex(),
        foot,
      )
      if (nearby)
        add(
          j % 2,
          X,
          y,
          Z,
          w,
          w * 0.75,
          a + 1.57,
          1.15,
          zone,
          seed,
          color.getHex(),
          foot,
        )
    }
  }
  for (let i = 0; i < 8100; i++) {
    let a = rand() * circle,
      r = i < 1600 ? 70 + rand() * 285 : Math.sqrt(rand()) * 1260,
      x = Math.cos(a) * r - (i < 1600 ? 0 : 210),
      z = Math.sin(a) * r
    if ((Math.abs(x) < 87 && Math.abs(z) < 109) || inWater(x, z)) continue
    let protectedArea = sites
      .slice(5)
      .some(([X, Z]) => Math.hypot(x - X, z - Z) < (X < -680 ? 47 : 34))
    if (protectedArea && rand() > 0.17) continue
    tree(
      x,
      z,
      14 + rand() * 19 + Math.sin(x * 0.08) * 4,
      protectedArea ? 2 : road(x, z) ? 3 : rand() < 0.28 ? 0 : 4,
    )
  }
  // Fill the western panorama with overlapping low and middle canopy.
  for (let j = 0; j < 2350; j++) {
    const x = -727 + rand() * 565,
      z = -275 + rand() * 422
    if (sites.some(([a, b]) => Math.hypot(a - x, b - z) < 38) || inWater(x, z))
      continue
    let y = ground(x, z),
      seed = rand(),
      w = 18 + rand() * 18
    const col = new T.Color()
      .setHSL(0.18 + rand() * 0.09, 0.32 + rand() * 0.24, 0.14 + rand() * 0.11)
      .getHex()
    for (let k = 0; k < 2; k++)
      add(
        j % 2,
        x,
        y + w * 0.61,
        z,
        w * 1.36,
        w,
        seed * 6 + k * 1.6,
        k * 0.92,
        road(x, z) ? 3 : 4,
        seed,
        col,
        y,
      )
  }
  for (let i = 0; i < 255; i++) {
    const x = rand() * 183 - 91,
      z = rand() * 222 - 111
    if (Math.abs(x) < 73 && Math.abs(z) < 28) {
      if (Math.abs(x) > 36 && Math.abs(z) < 21) continue
      if (x > -26 && x < 36 && Math.abs(z - (14 - 0.36 * x)) < 8) continue
      tree(x, z, 10 + rand() * 18, 1)
    } else if (Math.abs(x) > 72 || Math.abs(z) > 102)
      tree(x, z, 17 + rand() * 17, 0)
    else if (Math.abs(z) > 37)
      tree(x, z, 12 + rand() * 15, 2, Math.abs(z) > 60 ? 7 : 3)
  }
  for (let i = 0; i < 75; i++) {
    const s = i % 2 ? 1 : -1,
      t = Math.floor(rand() * (s === 1 ? 9 : 3)),
      f = t / (s === 1 ? 9 : 3)
    const h = s === 1 ? (t * 28) / 9 : t * 6
    tree(
      s * (60 + (rand() - 0.5) * (29 - 19 * f)),
      (rand() > 0.5 ? -1 : 1) * ((s === 1 ? 19 : 21) - 12 * f),
      5 + rand() * 13,
      2,
      h,
    )
  }
  for (const [x, z, h] of [
    [34, -25, 29],
    [41, 25, 26],
    [65, 26, 34],
    [-37, 26, 23],
    [-43, -27, 28],
    [-76, -21, 20],
    [26, 29, 22],
    [52, -26, 21],
    [73, -24, 32],
  ])
    tree(x, z, h, 5)
  for (let i = 0; i < 380; i++) {
    let x = rand() * 138 - 20,
      z = (rand() > 0.5 ? 1 : -1) * (24 + rand() * 7)
    if (x < 40) x += 87
    if (x > 80) z = rand() * 133 - 65
    tree(x, z, 2 + rand() * 9, 0)
  }
  for (let i = 0; i < 125; i++) {
    const x = rand() * 70 - 33,
      z = (rand() > 0.5 ? 1 : -1) * (19 + rand() * 8)
    const seed = rand()
    for (let k = 0; k < 6; k++) {
      const angle = k * 1.05 + seed * 4
      add(
        2,
        x + 0.65 * Math.cos(angle),
        0.77,
        z - 0.65 * Math.sin(angle),
        2.11,
        1.4,
        angle,
        seed,
        1,
        seed,
        0x56882c,
        0,
      )
    }
  }
  for (let i = 0; i < 3800; i++) {
    let a = rand() * circle,
      r = rand() * 155,
      x = Math.cos(a) * r,
      z = Math.sin(a) * r,
      zone = Math.abs(x) < 79 && Math.abs(z) < 100 ? 1 : 0
    const h = 0.24 + rand() ** 2 * 1.7,
      seed = rand(),
      y = ground(x, z)
    for (let j = 0; j < 2; j++)
      add(
        3,
        x,
        y + h * 0.41,
        z,
        h * 1.47,
        h,
        a + 1.57 * j,
        0,
        zone,
        seed,
        rand() > 0.5 ? 0x728336 : 0x40542a,
        y,
      )
  }
  parts.forEach((items, k) => {
    const trunks = k >= 4
    const geo = trunks
      ? new T.CylinderGeometry(0.48, 1, 1, 6)
      : new T.PlaneGeometry(1, 1, 1, 2)
    const mat = new T.MeshLambertMaterial({
      map: trunks ? texture('stone') : texture('leaf' + k),
      alphaTest: 0.32,
      side: T.DoubleSide,
    })
    const depth = new T.MeshDepthMaterial({
      map: mat.map,
      alphaTest: 0.32,
      depthPacking: T.RGBADepthPacking,
    })
    for (const m of [mat, depth])
      m.onBeforeCompile = (s) => {
        Object.assign(s.uniforms, uni)
        s.vertexShader =
          'uniform float year,forest,urban,park,clock,soil; attribute vec3 ecology;\n' +
          s.vertexShader
            .replace(
              '#include <project_vertex>',
              `
 vec4 pos=instanceMatrix*vec4(transformed,1.);
 float zone=ecology.x,seed=ecology.y;
 float grown=1.;
 if(zone>.5&&zone<2.5){
 float earlier=zone<1.5?1.-smoothstep(-820.+seed*280.,-590.+seed*350.,year):0.;
 float regrow=smoothstep(904.+seed*389.,1120.+seed*425.,year);
 grown=max(earlier,regrow)*(1.-smoothstep(1847.+min(seed*180.,111.),1959.+seed*12.,year));
 }else if(zone>2.5&&zone<3.5)grown=forest;
 else if(zone>3.5&&zone<4.5)grown=1.-urban;
 else if(zone>4.5)grown=1.-urban;
 vec3 pivot=vec3(instanceMatrix[3].x,ecology.z,instanceMatrix[3].z);
 pos.xyz=mix(pivot,pos.xyz,grown); if(zone>0.5&&zone<1.5)pos.y+=soil*.76;
 if(zone==1.&&seed<.35)pos.y-=.1;
 pos.x+=.012*(pos.y-pivot.y)*sin(clock*1.2+pos.z*.21+seed*6.);
 vec4 mvPosition=modelViewMatrix*pos;
 gl_Position=projectionMatrix*mvPosition;
 `,
            )
            .replace(
              '#include <worldpos_vertex>',
              'vec4 worldPosition=modelMatrix*pos;',
            )
        if (!trunks)
          s.vertexShader = s.vertexShader.replace(
            '#include <defaultnormal_vertex>',
            `vec3 transformedNormal=normalMatrix*normalize(vec3(sin(instanceMatrix[3].x)*.6,.84+position.y,cos(instanceMatrix[3].z)*.55));`,
          )
        if (m === mat && !trunks)
          s.fragmentShader = s.fragmentShader.replace(
            '#include <normal_fragment_begin>',
            '#include <normal_fragment_begin>\nnormal*=faceDirection;',
          )
      }
    const mesh = new T.InstancedMesh(geo, mat, items.length),
      o = new T.Object3D(),
      attrs: number[] = []
    items.forEach(([x, y, z, w, h, a, t, zone, seed, col, foot], i) => {
      o.position.set(x, y, z)
      o.scale.set(w, h, w)
      o.rotation.set(trunks ? 0 : t, a, trunks ? t : 0, 'YXZ')
      o.updateMatrix()
      mesh.setMatrixAt(i, o.matrix)
      mesh.setColorAt(i, new T.Color(col))
      attrs.push(zone, seed, foot)
    })
    geo.setAttribute(
      'ecology',
      new T.InstancedBufferAttribute(new Float32Array(attrs), 3),
    )
    mesh.customDepthMaterial = depth
    mesh.receiveShadow = true
    mesh.castShadow = k !== 3
    scene.add(mesh)
  })
}
