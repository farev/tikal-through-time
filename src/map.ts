import elevation from './elevation.json'
import { clamp, mix, smooth } from './time'
export function ground(x: number, z: number) {
  const a = clamp(44 + x / 36.5, 0, 87.999),
    b = clamp(44 + z / 36.5, 0, 87.999),
    i = Math.floor(a),
    j = Math.floor(b)
  const row = (r: number) => mix(elevation[r][i], elevation[r][i + 1], a - i)
  return (
    smooth(125, 270, Math.hypot(x, z)) *
    (mix(row(j), row(j + 1), b - j) * 0.48 - 4)
  )
}
export const sites = [
  [
    0,
    0,
    0,
    'Great Plaza',
    'Gran Plaza',
    'The ceremonial heart of Tikal. Stelae line its northern edge. Maya communities maintain living connections with this sacred landscape.',
    'Centro ceremonial de Tikal. Las estelas bordean el norte de la plaza. Las comunidades mayas mantienen vínculos vivos con este paisaje sagrado.',
  ],
  [
    60,
    0,
    47,
    'Temple I',
    'Templo I',
    'Great Jaguar · Late Classic · ≈47 m. Nine terraces lead to three chambers. The tomb of Jasaw Chan K’awiil I lay beneath the pyramid.',
    'Gran Jaguar · Clásico tardío · ≈47 m. Nueve cuerpos llevan a tres cámaras. Bajo la pirámide estaba la tumba de Jasaw Chan K’awiil I.',
  ],
  [
    -59,
    0,
    38,
    'Temple II',
    'Templo II',
    'Temple of the Masks · c. 700 · ≈38 m. The broad west pyramid faces the Great Jaguar. Two large masks frame the upper stair.',
    'Templo de las Máscaras · ca. 700 · ≈38 m. Dos mascarones enmarcan la escalinata superior de esta pirámide frente al Gran Jaguar.',
  ],
  [
    0,
    -65,
    27,
    'North Acropolis',
    'Acrópolis del Norte',
    'A royal burial complex rebuilt over centuries. Successive temples enclosed older structures. The section is a schematic interpretation.',
    'Conjunto funerario real reconstruido durante siglos. Los templos envolvían edificios anteriores. El corte es esquemático.',
  ],
  [
    0,
    63,
    17,
    'Central Acropolis',
    'Acrópolis Central',
    'Palace courts along the southern edge of the plaza. Their many rooms point to residential and administrative uses.',
    'Patios palaciegos al sur de la plaza. Las numerosas habitaciones sugieren usos residenciales y administrativos.',
  ],
  [
    -246,
    24,
    60,
    'Temple III',
    'Templo III',
    'High Priest · c. 810 · ≈60 m. A late addition west of the Great Plaza with a carved wooden lintel.',
    'Gran Sacerdote · ca. 810 · ≈60 m. Al oeste de la Gran Plaza, conserva un dintel de madera tallada.',
  ],
  [
    -735,
    -115,
    65,
    'Temple IV',
    'Templo IV',
    'Two-Headed Serpent · eighth century · ≈65 m. Look east over the canopy toward the Great Plaza.',
    'Serpiente Bicéfala · siglo VIII · ≈65 m. Mira hacia el este sobre la selva hasta la Gran Plaza.',
  ],
  [
    9,
    243,
    57,
    'Temple V',
    'Templo V',
    'South of the Central Acropolis · ≈57 m. A steep north stair rises to a small sanctuary. Its dating remains debated.',
    'Al sur de la Acrópolis Central · ≈57 m. Una escalera empinada lleva a un pequeño santuario. Su fecha aún se debate.',
  ],
  [
    -320,
    227,
    31,
    'Mundo Perdido',
    'Mundo Perdido',
    'A ceremonial complex with Preclassic beginnings. The Great Pyramid has stairways on four sides.',
    'Conjunto ceremonial con orígenes preclásicos. La Gran Pirámide tiene escalinatas en sus cuatro lados.',
  ],
  [
    -222,
    230,
    16,
    'Seven Temples',
    'Siete Templos',
    'Seven adjoining sanctuaries define the east side of this plaza beside Mundo Perdido.',
    'Siete santuarios contiguos definen el lado oriental de esta plaza junto al Mundo Perdido.',
  ],
  [
    180,
    -302,
    12,
    'Twin pyramids',
    'Pirámides gemelas',
    'A schematic pair of flat-topped pyramids. Complexes of this type marked twenty-year k’atun endings.',
    'Par esquemático de pirámides sin templo superior. Estos conjuntos conmemoraban finales de k’atun, ciclos de veinte años.',
  ],
] as const
export const waters = [
  [0, 141, 71, 21],
  [-160, 104, 47, 20],
] as const
export const paths = [
  [0, 0, -740, -115],
  [96, 0, 180, -302],
  [-305, 200, -736, -115],
  [92, 0, 670, 480],
  [-115, 0, -310, 220],
]
export function inWater(x: number, z: number) {
  return waters.some(
    ([a, b, w, d]) => ((x - a) / w) ** 2 + ((z - b) / d) ** 2 < 1,
  )
}
export function road(x: number, z: number) {
  return paths.some(([a, b, c, d]) => {
    const t = clamp(
      ((x - a) * (c - a) + (z - b) * (d - b)) / ((c - a) ** 2 + (d - b) ** 2),
    )
    return Math.hypot(a + (c - a) * t - x, b + (d - b) * t - z) < 7
  })
}
