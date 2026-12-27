/**
 * Hitungan posisi untuk grafik segi enam. Titik tengah grafik adalah (0, 0).
 * Dipakai di: components/StatChart.tsx. Tes: tests/radar.test.ts.
 */

/** Titik sudut ke-`index` dari 6, searah jarum jam mulai dari atas. */
export function radarPoint(index: number, radius: number) {
  const angle = (Math.PI / 3) * index
  return { x: radius * Math.sin(angle), y: -radius * Math.cos(angle) }
}

/** Enam jarak dari tengah -> isi atribut `points` untuk <polygon>. */
export const radarPolygon = (radii: number[]) =>
  radii
    .map((radius, index) => radarPoint(index, radius))
    .map(({ x, y }) => `${x.toFixed(1)},${y.toFixed(1)}`)
    .join(' ')

/**
 * Nilai di tepi luar grafik. Biasanya 160 supaya mudah dibandingkan antar-Pokémon;
 * lebih besar hanya kalau ada statistik yang melewatinya (Blissey punya HP 255).
 */
export const statScale = (values: number[]) => Math.max(160, ...values)
