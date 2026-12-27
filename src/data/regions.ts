/**
 * Daftar region dan game untuk filter. Tambah region atau game baru di sini.
 * Dipakai di: App.tsx, FilterBar, dan PokemonList. Cara menambah: docs/PANDUAN.md.
 *
 * Region: from dan to = nomor nasional Pokémon yang pertama kali muncul di region itu.
 * Game:   dex     = nama Pokédex di https://pokeapi.co/api/v2/pokedex?limit=100
 *         sprites = folder gambar asli game itu. Game baru tidak punya, jadi memakai gambar standar.
 */
export type Game = { name: string; dex: string; sprites?: string }
export type Region = { name: string; from: number; to: number; games: Game[] }

export const REGIONS: Region[] = [
  { name: 'All', from: 1, to: 1025, games: [] },
  {
    name: 'Kanto',
    from: 1,
    to: 151,
    games: [
      { name: 'Red, Blue', dex: 'kanto', sprites: 'generation-i/red-blue/transparent' },
      { name: 'Yellow', dex: 'kanto', sprites: 'generation-i/yellow/transparent' },
      { name: 'FireRed, LeafGreen', dex: 'kanto', sprites: 'generation-iii/firered-leafgreen' },
      { name: "Let's Go Pikachu, Let's Go Eevee", dex: 'letsgo-kanto' },
    ],
  },
  {
    name: 'Johto',
    from: 152,
    to: 251,
    games: [
      { name: 'Gold', dex: 'original-johto', sprites: 'generation-ii/gold/transparent' },
      { name: 'Silver', dex: 'original-johto', sprites: 'generation-ii/silver/transparent' },
      { name: 'Crystal', dex: 'original-johto', sprites: 'generation-ii/crystal/transparent' },
      {
        name: 'HeartGold, SoulSilver',
        dex: 'updated-johto',
        sprites: 'generation-iv/heartgold-soulsilver',
      },
    ],
  },
  {
    name: 'Hoenn',
    from: 252,
    to: 386,
    games: [
      { name: 'Ruby, Sapphire', dex: 'hoenn', sprites: 'generation-iii/ruby-sapphire' },
      { name: 'Emerald', dex: 'hoenn', sprites: 'generation-iii/emerald' },
      {
        name: 'Omega Ruby, Alpha Sapphire',
        dex: 'updated-hoenn',
        sprites: 'generation-vi/omega-ruby-alpha-sapphire',
      },
    ],
  },
  {
    name: 'Sinnoh',
    from: 387,
    to: 493,
    games: [
      { name: 'Diamond, Pearl', dex: 'original-sinnoh', sprites: 'generation-iv/diamond-pearl' },
      { name: 'Platinum', dex: 'extended-sinnoh', sprites: 'generation-iv/platinum' },
      { name: 'Brilliant Diamond, Shining Pearl', dex: 'original-sinnoh' },
      { name: 'Legends: Arceus', dex: 'hisui' },
    ],
  },
  {
    name: 'Unova',
    from: 494,
    to: 649,
    games: [
      { name: 'Black, White', dex: 'original-unova', sprites: 'generation-v/black-white' },
      { name: 'Black 2, White 2', dex: 'updated-unova', sprites: 'generation-v/black-white' },
    ],
  },
  {
    name: 'Kalos',
    from: 650,
    to: 721,
    games: [
      { name: 'X, Y (Central)', dex: 'kalos-central', sprites: 'generation-vi/x-y' },
      { name: 'X, Y (Coastal)', dex: 'kalos-coastal', sprites: 'generation-vi/x-y' },
      { name: 'X, Y (Mountain)', dex: 'kalos-mountain', sprites: 'generation-vi/x-y' },
      { name: 'Legends: Z-A', dex: 'lumiose-city' },
      { name: 'Legends: Z-A (Hyperspace)', dex: 'hyperspace' },
    ],
  },
  {
    name: 'Alola',
    from: 722,
    to: 809,
    games: [
      { name: 'Sun, Moon', dex: 'original-alola' },
      { name: 'Ultra Sun, Ultra Moon', dex: 'updated-alola' },
    ],
  },
  {
    name: 'Galar',
    from: 810,
    to: 905,
    games: [
      { name: 'Sword, Shield', dex: 'galar' },
      { name: 'Sword, Shield (Isle of Armor)', dex: 'isle-of-armor' },
      { name: 'Sword, Shield (Crown Tundra)', dex: 'crown-tundra' },
    ],
  },
  {
    name: 'Paldea',
    from: 906,
    to: 1025,
    games: [
      { name: 'Scarlet, Violet', dex: 'paldea' },
      { name: 'Scarlet, Violet (Teal Mask)', dex: 'kitakami' },
      { name: 'Scarlet, Violet (Indigo Disk)', dex: 'blueberry' },
    ],
  },
]
