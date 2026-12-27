/**
 * Menghitung kelemahan Pokémon dari tipenya.
 * Dipakai di: components/Weaknesses.tsx. Tes: tests/weakness.test.ts.
 */
import { TYPES } from '../data/types.ts'

type Names = { name: string }[]
type DamageResponse = {
  damage_relations: { double_damage_from: Names; half_damage_from: Names; no_damage_from: Names }
}

/** Contoh untuk tipe api: { water: 2, grass: 0.5, … }. Tipe yang tidak ada di sini berarti 1. */
type DamageFrom = Record<string, number>

/** Untuk alamat type/{tipe}: seberapa sakit serangan tipe lain terhadap tipe itu */
export const parseDamageFrom = ({ damage_relations }: DamageResponse): DamageFrom =>
  Object.fromEntries([
    ...damage_relations.double_damage_from.map(({ name }) => [name, 2]),
    ...damage_relations.half_damage_from.map(({ name }) => [name, 0.5]),
    ...damage_relations.no_damage_from.map(({ name }) => [name, 0]),
  ])

/** Pokémon bertipe dua: pengalinya dikalikan. Charizard (api + terbang) lawan batu = 2 × 2 = 4. */
export const findWeaknesses = (damageFrom: DamageFrom[]) =>
  TYPES.map((type) => ({
    type,
    times: damageFrom.reduce((total, from) => total * (from[type] ?? 1), 1),
  }))
    .filter(({ times }) => times > 1)
    .sort((a, b) => b.times - a.times)
