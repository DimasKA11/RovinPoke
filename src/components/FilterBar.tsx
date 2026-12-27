/**
 * Tombol region, pilihan tipe, dan pilihan game.
 * Hanya menampilkan pilihan; nilainya disimpan di App.tsx.
 *
 * Isi pilihannya: data/regions.ts (region dan game) dan data/types.ts (tipe).
 */
import { REGIONS, type Game, type Region } from '../data/regions.ts'
import { TYPES } from '../data/types.ts'

type Props = {
  region: Region
  game?: Game
  type: string
  onRegionChange: (region: Region) => void
  onGameChange: (game?: Game) => void
  onTypeChange: (type: string) => void
}

export function FilterBar({
  region,
  game,
  type,
  onRegionChange,
  onGameChange,
  onTypeChange,
}: Props) {
  return (
    <>
      <div className="filters" role="group" aria-label="Region">
        {REGIONS.map((item) => (
          <button
            key={item.name}
            type="button"
            className="button"
            aria-pressed={item === region}
            onClick={() => onRegionChange(item)}
          >
            {item.name}
          </button>
        ))}
      </div>

      <div className="filters">
        <label>
          Type{' '}
          <select
            className="button type-select"
            value={type}
            onChange={(event) => onTypeChange(event.target.value)}
          >
            <option value="">All types</option>
            {TYPES.map((name) => (
              <option key={name}>{name}</option>
            ))}
          </select>
        </label>

        {/* "All" tidak punya daftar game */}
        {region.games.length > 0 && (
          <label>
            Game{' '}
            <select
              className="button"
              value={game?.name ?? ''}
              onChange={(event) =>
                onGameChange(region.games.find(({ name }) => name === event.target.value))
              }
            >
              <option value="">All Pokémon from {region.name}</option>
              {region.games.map(({ name }) => (
                <option key={name}>{name}</option>
              ))}
            </select>
          </label>
        )}
      </div>
    </>
  )
}
