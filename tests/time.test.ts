import test from 'node:test'
import assert from 'node:assert/strict'
import { state, progress, yearAt, era, date, anchors, rng } from '../src/time'
import { ground, sites } from '../src/map'
test('mapping is monotone and reversible at every integer year', () => {
  let prev = -1
  for (let year = -800; year <= 2026; year++) {
    const p = progress(year)
    assert.ok(p > prev)
    assert.ok(Math.abs(yearAt(p) - year) < 1e-8)
    prev = p
  }
  assert.equal(progress(2026), 1)
  assert.equal(progress(-800), 0)
})
test('timeline rebuilds state from the date after arbitrary seeks', () => {
  const forward = anchors.map(state)
  const random = rng(154)
  for (let i = 0; i < 100; i++) state(yearAt(random()))
  assert.deepEqual(anchors.slice().reverse().map(state).reverse(), forward)
  for (let y = -800; y <= 2026; y++) {
    const { y: year, ...weights } = state(y)
    assert.equal(y, year)
    for (const v of Object.values(weights)) assert.ok(v >= 0 && v <= 1)
  }
})
test('occupation, abandonment, fieldwork and present day', () => {
  assert.equal(state(750).urban, 1)
  assert.equal(state(750).people, 1)
  assert.equal(state(1470).forest, 1)
  assert.equal(state(1470).people, 0)
  assert.equal(state(1964).workers, 1)
  assert.equal(state(2026).soil, 0)
  assert.equal(state(2026).park, 1)
  assert.equal(era(750, true), 'El apogeo de Tikal')
  assert.equal(date(-800), '800 BC')
  assert.equal(date(0), '1 AD')
})
test('opposing temples and the two acropolises share a level central datum', () => {
  assert.ok(sites[1][0] > 0 && sites[2][0] < 0)
  assert.ok(sites[3][1] < 0 && sites[4][1] > 0)
  for (const [x, z] of sites.slice(0, 5)) assert.equal(Math.abs(ground(x, z)), 0)
  for (const [x, z] of sites) assert.ok(Number.isFinite(ground(x, z)))
})
