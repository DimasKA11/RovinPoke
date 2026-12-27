import assert from 'node:assert/strict'
import test from 'node:test'
import { findWeaknesses, parseDamageFrom } from '../src/api/weakness.ts'

const names = (text: string) => text.split(' ').filter(Boolean).map((name) => ({ name }))
const type = (double: string, half: string, none = '') =>
  parseDamageFrom({
    damage_relations: {
      double_damage_from: names(double),
      half_damage_from: names(half),
      no_damage_from: names(none),
    },
  })

const fire = type('water ground rock', 'fire grass ice bug steel fairy')
const flying = type('electric ice rock', 'grass fighting bug', 'ground')

test('satu tipe: hanya yang 2×', () => {
  assert.deepEqual(findWeaknesses([fire]), [
    { type: 'water', times: 2 },
    { type: 'ground', times: 2 },
    { type: 'rock', times: 2 },
  ])
})

test('dua tipe: 4× di depan, yang kebal atau saling meniadakan tidak ikut', () => {
  assert.deepEqual(findWeaknesses([fire, flying]), [
    { type: 'rock', times: 4 },
    { type: 'water', times: 2 },
    { type: 'electric', times: 2 },
  ])
})
