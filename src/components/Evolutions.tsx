/**
 * Jalur evolusi di dalam pop-up. Klik salah satu Pokémon untuk pindah ke detailnya.
 * Dipakai di: PokemonDialog. Data: api/evolution.ts. Tampilan: styles/evolutions.css.
 */
import { Fragment } from 'react'
import { parseEvolution } from '../api/evolution.ts'
import { spriteUrl, type PokemonRef } from '../api/pokeapi.ts'
import { usePokeApi } from '../api/usePokeApi.ts'
import { LoadStatus } from './LoadStatus.tsx'

type Props = {
  pokemonId: number
  /** Alamat data evolusinya, dari parseSpecies */
  path: string
  onSelect: (pokemon: PokemonRef) => void
}

export function Evolutions({ pokemonId, path, onSelect }: Props) {
  const { data: paths, failed, retry } = usePokeApi(path, parseEvolution)

  if (!paths) return <LoadStatus failed={failed} onRetry={retry} />
  if (paths[0].length === 1) return <p>Does not evolve.</p>

  // Jalur pendek (seperti Eevee) cukup sempit untuk ditaruh dua kolom
  const short = paths.every((path) => path.length === 2)

  return (
    <ul className={short ? 'evolutions evolutions-short' : 'evolutions'}>
      {paths.map((path) => (
        <li key={path.at(-1)!.id}>
          {path.map(({ id, name, how }) => (
            <Fragment key={id}>
              {how && (
                <span className="evolution-how">
                  <span aria-hidden="true">→</span>
                  {how}
                </span>
              )}
              <button
                type="button"
                className="evolution"
                aria-current={id === pokemonId || undefined}
                onClick={() => onSelect({ id, name })}
              >
                <img src={spriteUrl(id)} alt="" width="64" height="64" />
                {name}
              </button>
            </Fragment>
          ))}
        </li>
      ))}
    </ul>
  )
}
