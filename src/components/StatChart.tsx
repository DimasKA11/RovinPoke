/**
 * Statistik Pokémon: grafik segi enam seperti di gamenya, plus batang dengan angkanya.
 * Dipakai di: PokemonDialog. Hitungan titiknya: radar.ts. Tampilan: styles/stats.css.
 */
import type { Stat } from '../api/pokeapi.ts'
import { radarPoint, radarPolygon, statScale } from './radar.ts'

// Nama dari PokéAPI -> tulisan di layar. Urutannya searah jarum jam, sama seperti di gamenya.
const STATS = [
  { name: 'hp', label: 'HP' },
  { name: 'attack', label: 'Attack' },
  { name: 'defense', label: 'Defense' },
  { name: 'speed', label: 'Speed' },
  { name: 'special-defense', label: 'Sp. Def' },
  { name: 'special-attack', label: 'Sp. Atk' },
]

const RADIUS = 75
const RINGS = [50, 100, 150, 200, 250] // garis bantu, dalam nilai statistik

export function StatChart({ stats }: { stats: Stat[] }) {
  const rows = STATS.map(({ name, label }) => ({
    label,
    value: stats.find((stat) => stat.name === name)?.value ?? 0,
  }))
  const scale = statScale(rows.map(({ value }) => value))
  const toRadius = (value: number) => (value / scale) * RADIUS

  return (
    <div className="stats">
      {/* Disembunyikan dari pembaca layar karena angkanya sudah ada di daftar di bawah */}
      <svg className="radar" viewBox="-120 -100 240 200" aria-hidden="true">
        {/* Garis bantu yang hampir menempel ke tepi luar tidak digambar */}
        {RINGS.filter((ring) => ring < scale * 0.9).map((ring) => (
          <polygon
            key={ring}
            className="radar-ring"
            points={radarPolygon(Array(6).fill(toRadius(ring)))}
          />
        ))}
        <polygon className="radar-ring" points={radarPolygon(Array(6).fill(RADIUS))} />

        <g className="radar-shape">
          <polygon points={radarPolygon(rows.map(({ value }) => toRadius(value)))} />
          {rows.map(({ label, value }, index) => {
            const { x, y } = radarPoint(index, toRadius(value))
            return (
              <g key={label}>
                <circle className="radar-dot" cx={x} cy={y} r="4" />
                {/* Lingkaran tak terlihat yang lebih besar, supaya mudah disorot mouse */}
                <circle cx={x} cy={y} r="12" fill="transparent">
                  <title>{`${label}: ${value}`}</title>
                </circle>
              </g>
            )
          })}
        </g>

        {rows.map(({ label }, index) => {
          const { x, y } = radarPoint(index, RADIUS + 10)
          const anchor = Math.abs(x) < 1 ? 'middle' : x > 0 ? 'start' : 'end'
          return (
            <text key={label} x={x} y={y} textAnchor={anchor} dominantBaseline="middle">
              {label}
            </text>
          )
        })}
      </svg>

      <ul className="bars">
        {rows.map(({ label, value }) => (
          <li key={label}>
            <span>{label}</span>
            <strong>{value}</strong>
            <span className="bar" aria-hidden="true">
              <span style={{ width: `${(value / scale) * 100}%` }} />
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
