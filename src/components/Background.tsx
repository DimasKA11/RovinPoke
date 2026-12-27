/**
 * Pokéball yang melayang naik di belakang halaman. Hanya hiasan.
 * Dipakai di: App.tsx. Gerakannya: styles/animations.css (cari "naik").
 */

// left: posisi dari kiri (%), size: ukuran (px), seconds: lama naik sampai atas.
// Tambah atau hapus baris untuk mengubah jumlah Pokéball.
const BALLS = [
  { left: 2, size: 90, seconds: 34 },
  { left: 12, size: 44, seconds: 22 },
  { left: 23, size: 64, seconds: 29 },
  { left: 35, size: 36, seconds: 19 },
  { left: 46, size: 100, seconds: 38 },
  { left: 58, size: 48, seconds: 24 },
  { left: 68, size: 72, seconds: 31 },
  { left: 79, size: 40, seconds: 20 },
  { left: 90, size: 84, seconds: 35 },
]

export function Background() {
  return (
    <div className="background" aria-hidden="true">
      {BALLS.map(({ left, size, seconds }, index) => (
        <span
          key={left}
          className="pokeball"
          style={{
            left: `${left}%`,
            width: size,
            animationDuration: `${seconds}s`,
            // Delay negatif: animasi seolah sudah berjalan, jadi langsung ramai saat web dibuka
            animationDelay: `${-seconds * ((index * 0.37) % 1)}s`,
          }}
        />
      ))}
    </div>
  )
}
