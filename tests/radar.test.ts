import assert from 'node:assert/strict'
import test from 'node:test'
import { radarPoint, radarPolygon, statScale } from '../src/components/radar.ts'

test('radarPoint mulai dari atas dan berputar searah jarum jam', () => {
  const top = radarPoint(0, 10)
  const right = radarPoint(1, 10)
  const bottom = radarPoint(3, 10)
  assert.ok(Math.abs(top.x) < 1e-9 && top.y === -10)
  assert.ok(right.x > 0 && right.y < 0)
  assert.ok(Math.abs(bottom.x) < 1e-9 && bottom.y === 10)
})

test('radarPolygon menghasilkan enam titik', () => {
  assert.equal(radarPolygon([10, 10, 10, 10, 10, 10]).split(' ').length, 6)
})

test('statScale tetap 160 kecuali ada statistik yang lebih besar', () => {
  assert.equal(statScale([45, 49, 65]), 160)
  assert.equal(statScale([255, 10, 10]), 255)
})
