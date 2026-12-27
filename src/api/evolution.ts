/**
 * Mengubah data evolusi PokéAPI menjadi jalur yang siap ditampilkan.
 * Dipakai di: components/Evolutions.tsx. Teks syaratnya: api/evolutionText.ts.
 * Tes: tests/evolution.test.ts.
 */
import { describeEvolution, REGIONAL_FORM, type EvolutionDetail } from './evolutionText.ts'
import { formatName, idFromUrl } from './pokeapi.ts'

/** Data dari PokéAPI berbentuk pohon: setiap Pokémon punya daftar evolusi berikutnya. */
type ChainNode = {
  species: { name: string; url: string }
  evolution_details: EvolutionDetail[]
  evolves_to: ChainNode[]
}

/** how = cara Pokémon sebelumnya menjadi yang ini; kosong untuk yang pertama. */
export type EvolutionStep = { id: number; name: string; how: string }

/**
 * PokéAPI punya satu syarat untuk tiap game dan tiap wujud. Yang diambil hanya syarat terbaru
 * untuk wujud biasa, dan hanya bagian yang sama di semuanya. Contoh: Espurr berevolusi di Lv. 25;
 * jantan atau betina hanya menentukan penampilannya, jadi tidak ikut ditampilkan.
 */
function currentDetail(details: EvolutionDetail[]): Partial<EvolutionDetail> {
  const current = details.filter(
    (detail) => detail.is_default && !REGIONAL_FORM.test(detail.evolved_pokemon_form?.name ?? ''),
  )
  const [first, ...others] = current.length ? current : details.slice(0, 1)
  return Object.fromEntries(
    Object.entries(first).filter(([key, value]) =>
      others.every(
        (other) => JSON.stringify(other[key as keyof EvolutionDetail]) === JSON.stringify(value),
      ),
    ),
  )
}

function toPaths(node: ChainNode, how: string): EvolutionStep[][] {
  const step = { id: idFromUrl(node.species.url), name: formatName(node.species.name), how }
  // Phione -> Manaphy ada di data tanpa cara evolusi, karena itu hasil breeding
  const next = node.evolves_to.filter((child) => child.evolution_details.length)
  if (!next.length) return [[step]]
  return next.flatMap((child) => {
    const childHow = describeEvolution(currentDetail(child.evolution_details))
    return toPaths(child, childHow).map((path) => [step, ...path])
  })
}

/** Satu jalur per bentuk akhir: Eevee punya 8 jalur, Bulbasaur 1 jalur berisi 3 Pokémon. */
export const parseEvolution = ({ chain }: { chain: ChainNode }) => toPaths(chain, '')
