/**
 * Pop-up detail. Kiri: Artwork, nama, tipe, ukuran.
 * Kanan: teks Pokédex, StatChart, Weaknesses, dan Evolutions.
 * Dipakai di: PokemonList. Tampilan: styles/dialog.css. Warnanya ikut tipe: styles/types.css.
 */
import { useEffect, useRef } from 'react'
import { formatNumber, parseDetail, parseSpecies, type PokemonRef } from '../api/pokeapi.ts'
import { usePokeApi } from '../api/usePokeApi.ts'
import { Artwork } from './Artwork.tsx'
import { Evolutions } from './Evolutions.tsx'
import { LoadStatus } from './LoadStatus.tsx'
import { StatChart } from './StatChart.tsx'
import { Weaknesses } from './Weaknesses.tsx'

type Props = {
  pokemon: PokemonRef
  /** Dipanggil saat Pokémon di jalur evolusi diklik */
  onSelect: (pokemon: PokemonRef) => void
  onClose: () => void
}

export function PokemonDialog({ pokemon, onSelect, onClose }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const { data, failed, retry } = usePokeApi(`pokemon/${pokemon.id}`, parseDetail)
  const species = usePokeApi(`pokemon-species/${pokemon.id}`, parseSpecies)

  // Dijalankan saat dibuka dan saat pindah ke evolusinya: kembali ke atas, fokus ke nama baru
  useEffect(() => {
    dialogRef.current?.showModal()
    dialogRef.current?.scrollTo(0, 0)
    titleRef.current?.focus()
  }, [pokemon.id])

  return (
    <dialog
      ref={dialogRef}
      className="dialog"
      aria-labelledby="dialog-title"
      // Event ini datang terlambat: bisa saja kartu lain sudah membuka pop-up ini lagi
      onClose={(event) => !event.currentTarget.open && onClose()}
      // Isi pop-up menutupi seluruh dialog, jadi klik tepat di <dialog> berarti klik di luarnya
      onClick={(event) => event.target === event.currentTarget && event.currentTarget.close()}
    >
      <div className="dialog-body" data-type={data?.types[0]}>
        <button
          type="button"
          className="button dialog-close"
          onClick={() => dialogRef.current?.close()}
        >
          Close
        </button>

        <div className="hero">
          <span className="pokeball" aria-hidden="true" />
          <Artwork key={pokemon.id} pokemonId={pokemon.id} />
          <p>National {formatNumber(pokemon.id)}</p>
          <h2 id="dialog-title" ref={titleRef} tabIndex={-1}>
            {pokemon.name}
          </h2>
          {species.data && <p>{species.data.genus}</p>}
          {species.data?.rank && <p className="rank">{species.data.rank}</p>}
          {data && (
            <>
              <ul className="types" aria-label="Types">
                {data.types.map((type) => (
                  <li key={type} data-type={type}>
                    {type}
                  </li>
                ))}
              </ul>
              <dl className="size">
                <div>
                  <dt>Height</dt>
                  <dd>{data.heightM.toLocaleString('en')} m</dd>
                </div>
                <div>
                  <dt>Weight</dt>
                  <dd>{data.weightKg.toLocaleString('en')} kg</dd>
                </div>
              </dl>
            </>
          )}
        </div>

        <div className="info">
          {species.data?.description && (
            <p className="description">{species.data.description}</p>
          )}

          <h3>Stats</h3>
          {data ? (
            <>
              <StatChart stats={data.stats} />
              <h3>Weak to</h3>
              <Weaknesses types={data.types} />
            </>
          ) : (
            <LoadStatus failed={failed} onRetry={retry} />
          )}

          <h3>Evolution</h3>
          {species.data ? (
            <Evolutions
              pokemonId={pokemon.id}
              path={species.data.evolutionPath}
              onSelect={onSelect}
            />
          ) : (
            <LoadStatus failed={species.failed} onRetry={species.retry} />
          )}
        </div>
      </div>
    </dialog>
  )
}
