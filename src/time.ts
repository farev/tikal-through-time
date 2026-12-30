export const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x))
export const mix = (a: number, b: number, t: number) => a + (b - a) * t
export function smooth(a: number, b: number, x: number) {
  let t = clamp((x - a) / (b - a))
  return t * t * (3 - 2 * t)
}
export const rng = (seed: number) => () =>
  (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296
export const anchors = [
  -800, -300, 250, 600, 720, 750, 800, 1000, 1500, 1848, 1956, 1970, 2026,
]
const points = [
  0, 0.09, 0.18, 0.26, 0.345, 0.43, 0.49, 0.57, 0.65, 0.74, 0.835, 0.91, 1,
]
function interp(x: number, a: number[], b: number[]) {
  let i = 1
  while (i < a.length - 1 && a[i] < x) i++
  return mix(b[i - 1], b[i], clamp((x - a[i - 1]) / (a[i] - a[i - 1])))
}
export const yearAt = (t: number) => interp(t, points, anchors)
export const progress = (y: number) => interp(y, anchors, points)
export function state(y: number) {
  const rise = smooth(-650, 740, y),
    loss = smooth(810, 1010, y),
    dig = smooth(1956, 1972, y)
  const urban = smooth(-400, 150, y) * (1 - loss)
  const forest = clamp(
    1 -
      smooth(-760, -70, y) +
      smooth(900, 1430, y) -
      0.18 * smooth(1848, 1956, y) -
      0.82 * dig,
  )
  return {
    y,
    urban,
    forest,
    dig,
    soil: clamp(smooth(890, 1480, y) - dig),
    ruin: smooth(835, 1350, y),
    park: smooth(1970, 1995, y),
    people: (0.024 + 0.976 * rise) * (1 - loss),
    workers: smooth(1955, 1959, y) * (1 - smooth(1968, 1975, y)),
    survey: smooth(1847, 1850, y) * (1 - smooth(1955, 1958, y)),
    building: smooth(680, 713, y) * (1 - smooth(741, 754, y)),
  }
}
export const eras = [
  [-800, 'First settlements', 'Primeros asentamientos'],
  [-300, 'The rising city', 'La ciudad en expansión'],
  [250, 'Early Classic', 'Clásico temprano'],
  [600, 'The great builders', 'Los grandes constructores'],
  [750, 'The height of Tikal', 'El apogeo de Tikal'],
  [800, 'A changing city', 'Una ciudad en transición'],
  [1000, 'Return of the rainforest', 'El regreso de la selva'],
  [1848, 'Early documentation', 'Primeros registros'],
  [1956, 'Excavation & restoration', 'Excavación y restauración'],
  [1975, 'Tikal National Park', 'Parque Nacional Tikal'],
] as const
export function era(y: number, es = false) {
  return eras.filter((a) => a[0] <= Math.round(y)).at(-1)![es ? 2 : 1]
}
export function date(y: number, es = false) {
  const n = Math.round(y) || 1
  return (
    Math.abs(n) + ' ' + (es ? (n < 0 ? 'a. C.' : 'd. C.') : n < 0 ? 'BC' : 'AD')
  )
}
