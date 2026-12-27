/**
 * Gambar besar di pop-up, dengan tombol warna shiny dan suara Pokémon.
 * Dipakai di: PokemonDialog, dengan key = nomor Pokémon supaya selalu mulai dari warna biasa.
 * Tampilan: styles/dialog.css.
 */
import { useRef, useState } from 'react'
import { artworkUrl, cryUrl } from '../api/pokeapi.ts'

export function Artwork({ pokemonId }: { pokemonId: number }) {
  const [shiny, setShiny] = useState(false)
  const [cryFailed, setCryFailed] = useState(false)
  const audioRef = useRef<HTMLAudioElement>(null)

  async function playCry() {
    const audio = audioRef.current!
    audio.currentTime = 0
    try {
      await audio.play()
      setCryFailed(false)
    } catch (error) {
      // Pop-up ditutup atau pindah Pokémon sebelum suaranya termuat: bukan kegagalan
      if ((error as Error).name === 'AbortError') return
      console.error(error)
      setCryFailed(true)
    }
  }

  return (
    <>
      <img
        // key: gambar baru = elemen baru, supaya animasi munculnya diputar ulang
        key={String(shiny)}
        className="artwork"
        src={artworkUrl(pokemonId, shiny)}
        alt=""
        width="240"
        height="240"
      />
      <audio ref={audioRef} src={cryUrl(pokemonId)} preload="none" />
      <div className="hero-buttons">
        <button
          type="button"
          className="button"
          aria-pressed={shiny}
          onClick={() => setShiny(!shiny)}
        >
          Shiny
        </button>
        <button type="button" className="button" onClick={playCry}>
          Play cry
        </button>
      </div>
      {cryFailed && <p role="alert">Could not play the cry.</p>}
    </>
  )
}
