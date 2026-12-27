/**
 * Satu-satunya tempat yang mengambil data dari internet.
 * Dipakai di: PokemonList, PokemonDialog, Weaknesses, dan Evolutions.
 *
 * Contoh: const { data, failed, retry } = usePokeApi('pokemon/25', parseDetail)
 *   data   -> hasilnya, atau undefined selama masih memuat
 *   failed -> true kalau gagal
 *   retry  -> fungsi untuk mencoba lagi
 *
 * path kosong berarti "belum perlu mengambil apa-apa".
 * parse harus fungsi yang dibuat di luar komponen; kalau tidak, data diambil terus-menerus.
 */
import { useEffect, useState } from 'react'

const API_URL = 'https://pokeapi.co/api/v2'

export function usePokeApi<Response, Data>(
  path: string | undefined,
  parse: (response: Response) => Data,
) {
  const [state, setState] = useState<{ path?: string; data?: Data; failed?: boolean }>({})
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    if (!path) return
    const controller = new AbortController()

    async function load() {
      try {
        const response = await fetch(`${API_URL}/${path}`, { signal: controller.signal })
        if (!response.ok) throw new Error(`PokéAPI ${response.status}`)
        const data = parse(await response.json())
        if (!controller.signal.aborted) setState({ path, data })
      } catch (error) {
        // Dibatalkan karena path berganti atau komponen ditutup: bukan kegagalan
        if (controller.signal.aborted) return
        console.error(error)
        setState({ path, failed: true })
      }
    }

    load()
    return () => controller.abort()
  }, [path, parse, attempt])

  function retry() {
    setState({})
    setAttempt(attempt + 1)
  }

  // Setelah path berganti, hasil yang lama tidak boleh muncul sebagai hasil yang baru
  const { data, failed } = state.path === path ? state : {}
  return { data, failed, retry }
}
