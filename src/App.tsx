/**
 * Halaman utama. Menyimpan semua pilihan pengguna (kata pencarian, region, game, tipe).
 *
 * Alurnya: Header + FilterBar mengubah pilihan -> PokemonList menampilkan hasilnya
 *          -> klik kartu membuka PokemonDialog (diatur di dalam PokemonList).
 */
import { useState } from 'react'
import { Background } from './components/Background.tsx'
import { FilterBar } from './components/FilterBar.tsx'
import { Header } from './components/Header.tsx'
import { PokemonList } from './components/PokemonList.tsx'
import { useAnimation } from './components/useAnimation.ts'
import { REGIONS, type Game, type Region } from './data/regions.ts'

export default function App() {
  const [query, setQuery] = useState('')
  const [region, setRegion] = useState(REGIONS[0])
  const [game, setGame] = useState<Game>()
  const [type, setType] = useState('')
  const { animate, toggleAnimation } = useAnimation()

  function selectRegion(next: Region) {
    setRegion(next)
    // Game milik region lama tidak ada di region baru
    setGame(undefined)
  }

  return (
    // Class "animate" menyalakan semua animasi di styles/animations.css
    <div className={animate ? 'animate' : undefined}>
      <Background />
      <Header
        query={query}
        onQueryChange={setQuery}
        animate={animate}
        onToggleAnimation={toggleAnimation}
      />
      <main>
        <FilterBar
          region={region}
          game={game}
          type={type}
          onRegionChange={selectRegion}
          onGameChange={setGame}
          onTypeChange={setType}
        />
        <PokemonList region={region} game={game} type={type} query={query} />
      </main>
    </div>
  )
}
