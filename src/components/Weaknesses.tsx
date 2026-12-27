/**
 * Daftar tipe serangan yang paling sakit untuk Pokémon ini, misalnya "rock 4×".
 * Dipakai di: PokemonDialog. Hitungannya: api/weakness.ts. Tampilan: .types di styles/dialog.css.
 */
import { usePokeApi } from '../api/usePokeApi.ts'
import { findWeaknesses, parseDamageFrom } from '../api/weakness.ts'
import { LoadStatus } from './LoadStatus.tsx'

export function Weaknesses({ types: [firstType, secondType] }: { types: string[] }) {
  const first = usePokeApi(`type/${firstType}`, parseDamageFrom)
  const second = usePokeApi(secondType && `type/${secondType}`, parseDamageFrom)

  if (!first.data || (secondType && !second.data)) {
    const { failed, retry } = first.failed ? first : second
    return <LoadStatus failed={failed} onRetry={retry} />
  }

  return (
    <ul className="types">
      {findWeaknesses([first.data, second.data ?? {}]).map(({ type, times }) => (
        <li key={type} data-type={type}>
          {type} {times}×
        </li>
      ))}
    </ul>
  )
}
