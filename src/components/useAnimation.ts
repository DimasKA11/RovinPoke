/**
 * Menyimpan apakah animasi menyala. Pilihan pengguna diingat di browser (localStorage).
 * Dipakai di: App.tsx. Animasinya sendiri: styles/animations.css.
 */
import { useState } from 'react'

const STORAGE_KEY = 'animasi'

/** Kunjungan pertama mengikuti sistem: Windows dan HP punya setelan untuk mematikan animasi. */
function initialValue() {
  const saved = localStorage.getItem(STORAGE_KEY)
  if (saved) return saved === 'nyala'
  return !matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function useAnimation() {
  const [animate, setAnimate] = useState(initialValue)

  function toggleAnimation() {
    localStorage.setItem(STORAGE_KEY, animate ? 'mati' : 'nyala')
    setAnimate(!animate)
  }

  return { animate, toggleAnimation }
}
