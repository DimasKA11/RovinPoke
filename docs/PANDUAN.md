# Panduan merawat RovinPoke

Baca ini kalau mau mengubah sesuatu dan bingung mulai dari mana. Cara menjalankan proyek ada di [README](../README.md).

## Mau ubah apa? Buka file ini

| Mau ubah | Buka |
|---|---|
| Daftar region atau game | `src/data/regions.ts` |
| Pilihan tipe | `src/data/types.ts` |
| Warna tiap tipe | `src/styles/types.css` |
| Warna utama (merah, abu-abu, teks) | `:root` di `src/styles/base.css` |
| Semua animasi | `src/styles/animations.css` |
| Jumlah, ukuran, dan kecepatan Pokéball di background | `BALLS` di `src/components/Background.tsx` |
| Isi pop-up | `src/components/PokemonDialog.tsx` |
| Tombol shiny dan suara | `src/components/Artwork.tsx` |
| Hitungan kelemahan | `src/api/weakness.ts` |
| Grafik statistik | `src/components/StatChart.tsx` |
| Teks syarat evolusi ("Lv. 16", "Trade") | `src/api/evolutionText.ts` |
| Isi kartu | `src/components/PokemonList.tsx` |
| Cara pencarian | `searchPokemon` di `src/api/pokeapi.ts` |

## Isi folder

```text
src/
├─ main.tsx         Titik awal, memasang App ke index.html
├─ App.tsx          Halaman utama, menyimpan semua pilihan filter
├─ api/             Mengambil dan merapikan data. Tidak ada tampilan di sini
├─ data/            Daftar yang ditulis tangan: region, game, tipe
├─ components/      Bagian-bagian tampilan
├─ styles/          CSS, satu file per bagian
└─ assets/          Gambar Pokéball
tests/              Tes untuk api/, data/, dan hitungan grafik
```

Setiap file dibuka dengan komentar yang menjelaskan gunanya dan dipakai di mana.

## Siapa memanggil siapa

```text
App
├─ Background              Pokéball melayang
├─ Header                  Logo, tombol animasi, pencarian
├─ FilterBar               Region, tipe, game
└─ PokemonList             Kartu
   └─ PokemonDialog        Pop-up, muncul saat kartu diklik
      ├─ Artwork           Gambar besar, tombol shiny dan suara
      ├─ StatChart         Grafik segi enam dan batang
      ├─ Weaknesses        Tipe serangan yang paling sakit
      └─ Evolutions        Jalur evolusi
```

Pilihan filter disimpan di `App`, lalu dikirim ke `PokemonList`. Pokémon yang sedang dibuka disimpan di `PokemonList`.

## Perjalanan data

1. Komponen memanggil `usePokeApi(alamat, fungsiParse)`.
2. `usePokeApi` mengambil data dari `https://pokeapi.co/api/v2/` + alamat.
3. Fungsi parse mengubah jawabannya menjadi bentuk yang sederhana.
4. Komponen menampilkan `data`, atau `LoadStatus` selama memuat atau kalau gagal.

| Alamat | Fungsi parse | Dipakai untuk |
|---|---|---|
| `pokedex/national` atau `pokedex/{dex}` | `parseDex` | Daftar kartu |
| `type/{tipe}` | `parseTypeIds` | Filter tipe |
| `type/{tipe}` | `parseDamageFrom` | Kelemahan di pop-up |
| `pokemon/{id}` | `parseDetail` | Tipe, ukuran, dan statistik di pop-up |
| `pokemon-species/{id}` | `parseSpecies` | Teks Pokédex, julukan, label legendaris, dan alamat evolusinya |
| `evolution-chain/{id}` | `parseEvolution` | Jalur evolusi |

Gambar dan suara diambil langsung dari GitHub PokeAPI lewat `spriteUrl` (kecil), `artworkUrl` (besar), dan `cryUrl` (suara).

### Dua macam nomor

- `id` adalah nomor nasional. Selalu sama, dipakai untuk mengambil gambar dan detail.
- `number` adalah nomor di Pokédex yang sedang tampil. Pikachu selalu `id` 25, tapi `number`-nya 156 di Emerald.

## Cara melakukan hal yang sering

### Menambah game

1. Cari nama Pokédex-nya di <https://pokeapi.co/api/v2/pokedex?limit=100>.
2. Tambahkan satu baris di `games` milik region-nya, di `src/data/regions.ts`:

   ```ts
   { name: 'Nama Game', dex: 'nama-pokedex' },
   ```

3. Kalau game itu punya gambar sendiri di [folder versions](https://github.com/PokeAPI/sprites/tree/master/sprites/pokemon/versions), tambahkan `sprites: 'generation-…/nama-folder'`.

### Menambah region atau generasi baru

1. Tambahkan region baru di `src/data/regions.ts`. `from` harus tepat setelah `to` region sebelumnya.
2. Naikkan `to` milik `All` ke nomor terakhir yang baru.
3. Jalankan `npm test`. Tes akan gagal kalau ada nomor yang bolong atau dobel.

### Mengubah atau mematikan animasi

- **Satu animasi:** hapus bloknya di `src/styles/animations.css`.
- **Kecepatan:** ubah angka detiknya, misalnya `0.35s`.
- **Semua animasi:** pakai tombol "Animation" di header. Pilihannya diingat di browser itu.

Saat web pertama kali dibuka, animasi mengikuti setelan sistem. Kalau efek animasi di Windows mati, animasi di web ini juga mati sampai tombolnya diklik. Aturannya ada di `src/components/useAnimation.ts`.

### Menambah informasi di pop-up

Contoh: menampilkan `base_experience`.

1. Tambahkan field itu ke `DetailResponse` dan `PokemonDetail`, lalu isi di `parseDetail` (`src/api/pokeapi.ts`).
2. Tampilkan `data.…` di `src/components/PokemonDialog.tsx`.
3. Sesuaikan tes `parseDetail` di `tests/pokeapi.test.ts`.

## Sebelum menganggap perubahan selesai

```sh
npm test
npm run lint
npm run build
```

`npm run build` juga memeriksa tipe TypeScript, jadi salah ketik nama field ketahuan di sini.

## Kalau ada masalah

| Gejala | Kemungkinan dan solusi |
|---|---|
| "Failed to load data" | Internet putus atau PokéAPI sedang mati. Coba buka <https://pokeapi.co/api/v2/pokemon/25> |
| Halaman putih saat `npm run dev` | Buka Console (F12). Kalau tertulis "does not provide an export", hentikan server dengan `Ctrl+C`, lalu jalankan `npm run dev` lagi |
| Animasi tidak jalan | Lihat tombol "Animation" di header |
| Gambar satu game kosong | Nama folder `sprites` di `regions.ts` salah |
| Data diambil terus-menerus | Fungsi parse dibuat di dalam komponen. Pindahkan ke luar |

## Batasan yang disengaja

- Tipe, statistik, dan evolusi selalu memakai data game terbaru, walaupun yang dipilih game lama.
- Semua teks di web berbahasa Inggris, sama seperti teks Pokédex dari PokéAPI. Komentar kode dan panduan ini tetap berbahasa Indonesia.
- Kelemahan dihitung dari tipe saja. Kemampuan seperti Levitate tidak ikut dihitung.
- Hanya wujud biasa yang ditampilkan. Mega, Gigantamax, dan bentuk region tidak punya kartu sendiri.
- Tidak ada salinan data di proyek ini, jadi web tidak jalan tanpa internet.
- Tepi luar grafik statistik bernilai 160. Kalau ada statistik yang lebih besar, tepinya mengikuti statistik itu.
