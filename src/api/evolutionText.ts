/**
 * Mengubah syarat evolusi dari PokéAPI menjadi teks, misalnya "Trade · holding Metal Coat".
 * Ubah kata-katanya di file ini. Dipakai di: api/evolution.ts.
 */
import { formatName } from './pokeapi.ts'

type Named = { name: string } | null

export type EvolutionDetail = {
  is_default?: boolean
  trigger: { name: string }
  min_level?: number | null
  item?: Named
  held_item?: Named
  trade_species?: Named
  min_happiness?: number | null
  min_affection?: number | null
  min_beauty?: number | null
  known_move?: Named
  known_move_type?: Named
  used_move?: Named
  min_move_count?: number | null
  min_steps?: number | null
  min_damage_taken?: number | null
  location?: Named
  time_of_day?: string | null
  gender?: number | null
  party_species?: Named
  party_type?: Named
  relative_physical_stats?: number | null
  needs_overworld_rain?: boolean
  needs_multiplayer?: boolean
  turn_upside_down?: boolean
  allowed_natures?: unknown[] | null
  required_pokemon_form?: Named
  evolved_pokemon_form?: Named
}

const TIMES: Record<string, string> = {
  day: 'day',
  night: 'night',
  dusk: 'dusk',
  'full-moon': 'full moon',
}
// Cara evolusi yang tidak punya keterangan lain di PokéAPI, jadi teksnya ditulis di sini
const TRIGGERS: Record<string, string> = {
  trade: 'Trade',
  spin: 'Spin while holding a Sweet',
  shed: 'Lv. 20 · empty party slot',
  'three-critical-hits': '3 critical hits in 1 battle',
  'three-defeated-bisharp': 'Defeat 3 Bisharp',
  'meltan-candies': '400 Meltan Candies',
  'gimmighoul-coins': '999 Gimmighoul Coins',
}

/** Bentuk khusus sebuah region, misalnya "meowth-galar" */
export const REGIONAL_FORM = /-(alola|galar|hisui|paldea)\b/

/** Setiap baris di `parts` adalah satu syarat; yang tidak ada akan dibuang. */
export function describeEvolution(detail: Partial<EvolutionDetail>) {
  const trigger = detail.trigger?.name ?? ''
  const region = detail.required_pokemon_form?.name.match(REGIONAL_FORM)?.[1]
  const stats = detail.relative_physical_stats
  const named = (label: string, value?: Named) => value && `${label} ${formatName(value.name)}`.trim()

  const parts = [
    region && `${formatName(region)} form`,
    detail.min_level && `Lv. ${detail.min_level}`,
    named('', detail.item),
    TRIGGERS[trigger],
    named('holding', detail.held_item),
    named('for', detail.trade_species),
    detail.min_happiness && 'High happiness',
    detail.min_affection && 'High affection',
    detail.min_beauty && 'High beauty',
    named('knows', detail.known_move),
    detail.known_move_type && `knows ${formatName(detail.known_move_type.name)}-type move`,
    detail.used_move && `use ${formatName(detail.used_move.name)} ${detail.min_move_count}×`,
    detail.min_steps && `walk ${detail.min_steps} steps`,
    detail.min_damage_taken && `take ${detail.min_damage_taken} damage`,
    named('at', detail.location),
    detail.time_of_day && (TIMES[detail.time_of_day] ?? detail.time_of_day),
    detail.gender === 1 && 'female',
    detail.gender === 2 && 'male',
    detail.party_species && `${formatName(detail.party_species.name)} in party`,
    detail.party_type && `${formatName(detail.party_type.name)} type in party`,
    typeof stats === 'number' && `Attack ${['<', '=', '>'][stats + 1]} Defense`,
    detail.needs_overworld_rain && 'while raining',
    detail.needs_multiplayer && 'multiplayer',
    detail.turn_upside_down && 'console upside down',
    detail.allowed_natures?.length && 'depends on nature',
  ].filter(Boolean)

  return parts.join(' · ') || (trigger === 'use-item' ? 'Use a special item' : 'Special method')
}
