/**
 * Mengubah jawaban PokéAPI menjadi bentuk yang dipakai aplikasi, plus alamat gambar,
 * format nama/nomor, dan pencarian. Tidak ada tampilan di sini.
 *
 * Kalau PokéAPI mengubah bentuk datanya, cukup perbaiki file ini.
 * Evolusi ada di api/evolution.ts. Tes: tests/pokeapi.test.ts.
 */
import type { Region } from '../data/regions.ts'

// ---------- Bentuk data yang dipakai aplikasi ----------

/** id = nomor nasional, number = nomor di Pokédex yang sedang ditampilkan. */
export type Pokemon = { id: number; number: number; name: string }

/** Cukup untuk membuka pop-up sebuah Pokémon. */
export type PokemonRef = Pick<Pokemon, 'id' | 'name'>

export type Stat = { name: string; value: number }

export type PokemonDetail = {
  types: string[]
  heightM: number
  weightKg: number
  stats: Stat[]
}

export type Species = {
  genus?: string
  description?: string
  rank?: string
  evolutionPath: string
}

// ---------- Bentuk jawaban PokéAPI (hanya bagian yang dipakai) ----------

type DexResponse = {
  pokemon_entries: { entry_number: number; pokemon_species: { name: string; url: string } }[]
}

type TypeResponse = { pokemon: { pokemon: { url: string } }[] }

type DetailResponse = {
  height: number
  weight: number
  types: { type: { name: string } }[]
  stats: { base_stat: number; stat: { name: string } }[]
}

type SpeciesResponse = {
  genera: { genus: string; language: { name: string } }[]
  flavor_text_entries: { flavor_text: string; language: { name: string } }[]
  is_legendary: boolean
  is_mythical: boolean
  evolution_chain: { url: string }
}

// ---------- Alamat gambar dan suara ----------

const SPRITES = 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon'

/** Gambar kecil (~1 KB) untuk kartu. gameFolder = kolom `sprites` di data/regions.ts. */
export const spriteUrl = (id: number, gameFolder?: string) =>
  gameFolder ? `${SPRITES}/versions/${gameFolder}/${id}.png` : `${SPRITES}/${id}.png`

/** Gambar besar (~150 KB), jadi hanya dipakai di pop-up. */
export const artworkUrl = (id: number, shiny = false) =>
  `${SPRITES}/other/official-artwork/${shiny ? 'shiny/' : ''}${id}.png`

export const cryUrl = (id: number) =>
  `https://raw.githubusercontent.com/PokeAPI/cries/main/cries/pokemon/latest/${id}.ogg`

// ---------- Format teks ----------

/** 25 -> "#025" */
export const formatNumber = (number: number) => `#${String(number).padStart(3, '0')}`

/** "mr-mime" -> "Mr Mime", "nidoran-f" -> "Nidoran♀" */
export const formatName = (name: string) =>
  name
    .replace(/-f$/, '♀')
    .replace(/-m$/, '♂')
    .replaceAll('-', ' ')
    .replace(/\b[a-z]/g, (letter) => letter.toUpperCase())

// ---------- Pengubah jawaban PokéAPI ----------

/** Banyak jawaban tidak punya id, hanya alamat seperti ".../pokemon-species/25/". */
export const idFromUrl = (url: string) => Number(url.split('/').at(-2))

/** Untuk alamat pokedex/{nama} */
export const parseDex = ({ pokemon_entries }: DexResponse): Pokemon[] =>
  pokemon_entries.map(({ entry_number, pokemon_species: { name, url } }) => ({
    id: idFromUrl(url),
    number: entry_number,
    name: formatName(name),
  }))

/** Untuk alamat type/{tipe}: nomor nasional semua Pokémon bertipe itu */
export const parseTypeIds = (data: TypeResponse) =>
  new Set(data.pokemon.map(({ pokemon }) => idFromUrl(pokemon.url)))

/** Untuk alamat pokemon/{id} */
export const parseDetail = (data: DetailResponse): PokemonDetail => ({
  types: data.types.map(({ type }) => type.name),
  // PokéAPI memakai desimeter dan hektogram
  heightM: data.height / 10,
  weightKg: data.weight / 10,
  stats: data.stats.map(({ base_stat, stat }) => ({ name: stat.name, value: base_stat })),
})

/** Untuk alamat pokemon-species/{id}. Teksnya diambil dari game terbaru yang memilikinya. */
export const parseSpecies = (data: SpeciesResponse): Species => ({
  genus: data.genera.find(({ language }) => language.name === 'en')?.genus,
  description: data.flavor_text_entries
    .findLast(({ language }) => language.name === 'en')
    // Teks aslinya dipotong per baris mengikuti lebar layar di gamenya
    ?.flavor_text.replace(/\s+/g, ' '),
  rank: data.is_legendary ? 'Legendary' : data.is_mythical ? 'Mythical' : undefined,
  evolutionPath: `evolution-chain/${idFromUrl(data.evolution_chain.url)}`,
})

// ---------- Pencarian ----------

/** Mencari berdasarkan sebagian nama atau nomor yang persis. Tanpa region = cari di semuanya. */
export function searchPokemon(list: Pokemon[], query: string, region?: Region) {
  const text = query.trim().toLowerCase().replace(/^#/, '')
  return list.filter(
    ({ id, number, name }) =>
      (!region || (id >= region.from && id <= region.to)) &&
      (name.toLowerCase().includes(text) || number === Number(text)),
  )
}
