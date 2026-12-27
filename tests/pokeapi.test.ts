import assert from 'node:assert/strict'
import test from 'node:test'
import {
  formatName,
  parseDetail,
  parseDex,
  parseSpecies,
  parseTypeIds,
  searchPokemon,
  spriteUrl,
} from '../src/api/pokeapi.ts'
import { REGIONS } from '../src/data/regions.ts'

const entry = (id: number, entry_number: number, name: string) => ({
  entry_number,
  pokemon_species: { name, url: `https://pokeapi.co/api/v2/pokemon-species/${id}/` },
})
const list = parseDex({
  pokemon_entries: [
    entry(25, 25, 'pikachu'),
    entry(29, 29, 'nidoran-f'),
    entry(122, 122, 'mr-mime'),
    entry(384, 384, 'rayquaza'),
    entry(1025, 1025, 'pecharunt'),
  ],
})
const [all, ...regions] = REGIONS
const hoenn = regions.find(({ name }) => name === 'Hoenn')!
const search = (query: string, region = all) =>
  searchPokemon(list, query, region).map(({ id }) => id)

test('parseDex menyimpan nomor nasional dan nomor di Pokédex itu', () => {
  assert.deepEqual(parseDex({ pokemon_entries: [entry(25, 156, 'pikachu')] }), [
    { id: 25, number: 156, name: 'Pikachu' },
  ])
})

test('spriteUrl memakai nomor nasional, di folder game kalau ada', () => {
  assert.match(spriteUrl(25), /\/sprites\/pokemon\/25\.png$/)
  assert.match(spriteUrl(25, 'generation-iii/emerald'), /\/versions\/generation-iii\/emerald\/25\.png$/)
})

test('parseTypeIds mengumpulkan nomor nasional', () => {
  const data = { pokemon: [{ pokemon: { url: 'https://pokeapi.co/api/v2/pokemon/89/' } }] }
  assert.deepEqual(parseTypeIds(data), new Set([89]))
})

test('formatName mengubah tanda gender dan strip', () => {
  assert.equal(formatName('nidoran-f'), 'Nidoran♀')
  assert.equal(formatName('nidoran-m'), 'Nidoran♂')
  assert.equal(formatName('mr-mime'), 'Mr Mime')
})

test('searchPokemon mencari nama atau nomor', () => {
  assert.deepEqual(search(''), [25, 29, 122, 384, 1025])
  assert.deepEqual(search(' PIKA '), [25])
  assert.deepEqual(search('mr mime'), [122])
  assert.deepEqual(search('25'), [25])
  assert.deepEqual(search('#025'), [25])
  assert.deepEqual(search('zzz'), [])
})

test('searchPokemon hanya mencari di dalam region', () => {
  assert.deepEqual(search('', hoenn), [384])
  assert.deepEqual(search('pikachu', hoenn), [])
})

test('searchPokemon memakai nomor dari Pokédex game', () => {
  const emerald = parseDex({
    pokemon_entries: [entry(280, 28, 'ralts'), entry(25, 156, 'pikachu')],
  })
  assert.deepEqual(searchPokemon(emerald, '156'), [emerald[1]])
  assert.deepEqual(searchPokemon(emerald, '25'), [])
})

test('rentang nomor region tidak bolong dan tidak tumpang tindih', () => {
  let next = all.from
  for (const { from, to } of regions) {
    assert.equal(from, next)
    next = to + 1
  }
  assert.equal(next, all.to + 1)
})

test('parseSpecies mengambil teks Inggris terbaru, label, dan alamat evolusi', () => {
  const en = { name: 'en' }
  const species = {
    genera: [
      { genus: 'ねずみポケモン', language: { name: 'ja' } },
      { genus: 'Mouse Pokémon', language: en },
    ],
    flavor_text_entries: [
      { flavor_text: 'Lama', language: en },
      { flavor_text: 'It has\nelectric\fsacs.', language: en },
      { flavor_text: 'Il a', language: { name: 'fr' } },
    ],
    is_legendary: false,
    is_mythical: false,
    evolution_chain: { url: 'https://pokeapi.co/api/v2/evolution-chain/10/' },
  }
  assert.deepEqual(parseSpecies(species), {
    genus: 'Mouse Pokémon',
    description: 'It has electric sacs.',
    rank: undefined,
    evolutionPath: 'evolution-chain/10',
  })
  assert.equal(parseSpecies({ ...species, is_legendary: true }).rank, 'Legendary')
  assert.equal(parseSpecies({ ...species, is_mythical: true }).rank, 'Mythical')
})

test('parseDetail mengubah satuan', () => {
  const detail = parseDetail({
    height: 17,
    weight: 905,
    types: [{ type: { name: 'fire' } }],
    stats: [{ base_stat: 78, stat: { name: 'hp' } }],
  })
  assert.deepEqual(detail, {
    types: ['fire'],
    heightM: 1.7,
    weightKg: 90.5,
    stats: [{ name: 'hp', value: 78 }],
  })
})
