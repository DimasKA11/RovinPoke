/**
 * Mengambil daftar Pokémon, menyaringnya, lalu menampilkannya sebagai kartu.
 * Klik kartu membuka PokemonDialog.
 *
 * Dipakai di: App.tsx. Data: api/pokeapi.ts. Tampilan: styles/layout.css.
 */
import { useState } from 'react'
import {
  formatNumber,
  parseDex,
  parseTypeIds,
  searchPokemon,
  spriteUrl,
  type PokemonRef,
} from '../api/pokeapi.ts'
import { usePokeApi } from '../api/usePokeApi.ts'
import type { Game, Region } from '../data/regions.ts'
import { LoadStatus } from './LoadStatus.tsx'
import { PokemonDialog } from './PokemonDialog.tsx'

type Props = { region: Region; game?: Game; type: string; query: string }

export function PokemonList({ region, game, type, query }: Props) {
  const dex = usePokeApi(`pokedex/${game?.dex ?? 'national'}`, parseDex)
  const typeIds = usePokeApi(type && `type/${type}`, parseTypeIds)
  const [selected, setSelected] = useState<PokemonRef | null>(null)

  if (!dex.data || (type && !typeIds.data)) {
    const { failed, retry } = dex.failed ? dex : typeIds
    return <LoadStatus failed={failed} onRetry={retry} />
  }

  // Pokédex sebuah game juga berisi Pokémon dari region lain (Pikachu ada di Emerald),
  // jadi batas nomor region hanya dipakai kalau tidak ada game yang dipilih.
  const results = searchPokemon(dex.data, query, game ? undefined : region).filter(
    ({ id }) => !typeIds.data || typeIds.data.has(id),
  )

  return (
    <>
      <p role="status">
        {results.length ? `${results.length} Pokémon` : 'No matching Pokémon.'}
      </p>

      {/* key: ganti filter = grid baru, supaya animasi kartu selalu diputar ulang */}
      <ul className="grid" key={`${region.name}/${game?.name}/${type}`}>
        {results.map((pokemon, index) => (
          <li key={pokemon.id} style={{ animationDelay: `${index * 25}ms` }}>
            <button type="button" className="card" onClick={() => setSelected(pokemon)}>
              <img
                src={spriteUrl(pokemon.id, game?.sprites)}
                alt=""
                width="96"
                height="96"
                loading="lazy"
              />
              <span className="number">{formatNumber(pokemon.number)}</span>
              <span className="name">{pokemon.name}</span>
            </button>
          </li>
        ))}
      </ul>

      {selected && (
        <PokemonDialog
          pokemon={selected}
          onSelect={setSelected}
          onClose={() => setSelected(null)}
        />
      )}
    </>
  )
}
