/**
 * Bagian merah di atas: logo, tombol animasi, dan kotak pencarian.
 * Dipakai di: App.tsx. Tampilan: styles/layout.css.
 */
type Props = {
  query: string
  onQueryChange: (query: string) => void
  animate: boolean
  onToggleAnimation: () => void
}

export function Header({ query, onQueryChange, animate, onToggleAnimation }: Props) {
  return (
    <header className="header">
      <span className="lens" aria-hidden="true" />
      <h1>RovinPoke</h1>
      <button type="button" className="button" onClick={onToggleAnimation}>
        Animation: {animate ? 'on' : 'off'}
      </button>
      <input
        type="search"
        aria-label="Search Pokémon"
        placeholder="Search name or number"
        value={query}
        onChange={(event) => onQueryChange(event.target.value)}
      />
    </header>
  )
}
