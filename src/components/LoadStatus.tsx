/**
 * Tulisan "Loading…", atau pesan gagal dengan tombol "Try again".
 * Dipakai di: PokemonList, PokemonDialog, Weaknesses, dan Evolutions.
 */
type Props = { failed?: boolean; onRetry: () => void }

export function LoadStatus({ failed, onRetry }: Props) {
  if (!failed) {
    return (
      <p role="status" className="loading">
        <span className="pokeball" aria-hidden="true" />
        Loading…
      </p>
    )
  }

  return (
    <div role="alert">
      <p>Failed to load data. Check your internet connection.</p>
      <button type="button" className="button" onClick={onRetry}>
        Try again
      </button>
    </div>
  )
}
