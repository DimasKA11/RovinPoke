import assert from 'node:assert/strict'
import test from 'node:test'
import { parseEvolution } from '../src/api/evolution.ts'

type Node = Parameters<typeof parseEvolution>[0]['chain']

const node = (
  id: number,
  name: string,
  evolution_details: Node['evolution_details'] = [],
  evolves_to: Node[] = [],
): Node => ({
  species: { name, url: `https://pokeapi.co/api/v2/pokemon-species/${id}/` },
  evolution_details,
  evolves_to,
})
const level = (min_level: number) => ({ is_default: true, trigger: { name: 'level-up' }, min_level })
const steps = (chain: Node) =>
  parseEvolution({ chain }).map((path) => path.map(({ name, how }) => [name, how]))

test('evolusi bercabang menghasilkan satu jalur per bentuk akhir', () => {
  const chain = node(265, 'wurmple', [], [
    node(266, 'silcoon', [level(7)], [node(267, 'beautifly', [level(10)])]),
    node(268, 'cascoon', [level(7)], [node(269, 'dustox', [level(10)])]),
  ])
  assert.deepEqual(steps(chain), [
    [['Wurmple', ''], ['Silcoon', 'Lv. 7'], ['Beautifly', 'Lv. 10']],
    [['Wurmple', ''], ['Cascoon', 'Lv. 7'], ['Dustox', 'Lv. 10']],
  ])
})

test('memakai syarat terbaru untuk wujud biasa', () => {
  const details = [
    { trigger: { name: 'level-up' }, location: { name: 'eterna-forest' } },
    { ...level(20), evolved_pokemon_form: { name: 'raticate-alola' }, time_of_day: 'night' },
    { ...level(20), evolved_pokemon_form: { name: 'raticate' } },
  ]
  assert.equal(steps(node(19, 'rattata', [], [node(20, 'raticate', details)]))[0][1][1], 'Lv. 20')
})

test('syarat yang hanya menentukan penampilan tidak ditampilkan', () => {
  const details = [
    { ...level(25), gender: 2, evolved_pokemon_form: { name: 'meowstic-male' } },
    { ...level(25), gender: 1, evolved_pokemon_form: { name: 'meowstic-female' } },
  ]
  assert.equal(steps(node(677, 'espurr', [], [node(678, 'meowstic', details)]))[0][1][1], 'Lv. 25')
})

test('menyebutkan kalau hanya bentuk region tertentu yang berevolusi', () => {
  const details = [{ ...level(28), required_pokemon_form: { name: 'meowth-galar' } }]
  const chain = node(52, 'meowth', [], [node(863, 'perrserker', details)])
  assert.equal(steps(chain)[0][1][1], 'Galar form · Lv. 28')
})

test('melewati Pokémon tanpa cara evolusi', () => {
  assert.deepEqual(steps(node(489, 'phione', [], [node(490, 'manaphy')])), [[['Phione', '']]])
})
