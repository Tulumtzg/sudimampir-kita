# Sudimampir Kita

Situs warga untuk Desa Sudimampir, Kecamatan Balongan, Kabupaten Indramayu.

Isinya: profil desa, potensi, kegiatan, galeri, dan kontak. Dibangun dengan
React + Vite + TypeScript, tanpa server, tanpa basis data, tanpa login.

> **Status: kerangka.** Angka, foto, dan kegiatan yang tampil sekarang masih
> contoh. Jangan dipakai sebagai data resmi desa sampai sumbernya diisi.

## Menjalankan di komputer

Butuh Node.js 20 atau lebih baru.

```bash
npm install
npm run dev
```

Buka alamat yang muncul di terminal (biasanya `http://localhost:5173`).

Perintah lain:

```bash
npm run build     # menghasilkan folder dist/
npm run preview   # mencoba hasil build
npm run lint      # memeriksa kode
```

## Mengubah isi

Hampir semua teks ada di **`src/data/desa.json`**. Kamu tidak perlu menyentuh
kode React untuk mengisi situs.

| Bagian | Yang diubah |
| --- | --- |
| `meta.tahap` | `"kerangka"` selama isi belum siap, `"siap"` untuk mematikan pemberitahuan di atas halaman |
| `meta.diperbarui` | Tanggal pembaruan terakhir, format `YYYY-MM-DD` |
| `desa` | Nama desa, kecamatan, kabupaten, provinsi |
| `profil` | Daftar berkelompok (Wilayah, Pemerintahan, Penduduk). Isi `null` kalau datanya belum ada; `catatan` untuk keterangan tambahan |
| `potensi` | Kartu potensi desa |
| `kegiatan` | Agenda dan kabar. Urutkan bebas; tampilan mengurutkan sendiri |
| `galeri` | Daftar foto dan judulnya |
| `kontak` | Alamat, telepon, surel, jam layanan |
| `sumber` | Rujukan data yang ditampilkan di bagian profil |

Aturan kecil yang perlu dijaga:

- Semua tanda kutip harus berpasangan. Setelah menyimpan, jalankan
  `npm run build` untuk memastikan tidak ada yang rusak.
- Nilai `null` (tanpa tanda kutip) berarti "belum diisi" dan akan tampil
  sebagai teks miring, bukan sebagai angka palsu.
- Hapus `"contoh": true` setelah kartu diisi dengan data yang benar.

### Menambah foto

1. Kompres foto ke lebar maksimal 1600 px, ukuran di bawah 300 KB.
2. Simpan di `public/foto/`, misalnya `public/foto/sawah-pagi.jpg`.
3. Isi di `desa.json`:

```json
{ "judul": "Sawah pagi hari", "foto": "foto/sawah-pagi.jpg", "contoh": false }
```

Alamat `foto/...` mengarah ke folder `public/foto`, bukan `src`.

## Menerbitkan

Situs ini statis, jadi bisa ditaruh di GitHub Pages, Netlify, atau hosting
statis mana pun.

### GitHub Pages

1. Buat repositori, misalnya `sudimampir-kita`.
2. Unggah seluruh isi folder ini.
3. Jalankan `npm run build`, lalu terbitkan isi folder `dist/`.

Alamat aset sudah dibuat relatif (`base: './'` di `vite.config.ts`), jadi situs
bisa diletakkan di domain sendiri maupun di subfolder seperti
`https://nama.github.io/sudimampir-kita/` tanpa mengubah konfigurasi.

Yang paling mudah dirawat: hubungkan repositori ke GitHub Actions, jalankan
`npm ci && npm run build`, lalu terbitkan `dist/` sebagai Pages. Dengan begitu
setiap kali `desa.json` diubah, situs ikut diperbarui.

## Struktur berkas

```
src/
  data/desa.json     isi situs
  data/index.ts      tipe data + pembacaan desa.json
  components/        bagian-bagian halaman
  lib/tanggal.ts     format tanggal Indonesia
  index.css          seluruh gaya tampilan
  App.tsx            susunan halaman
public/
  foto/              foto yang diunggah
  favicon.svg
docs/
  profil-desa.md     ringkasan data desa dan sumbernya
```

## Sumber data

Angka profil desa diambil dari **Kecamatan Balongan Dalam Angka 2026** (BPS
Kabupaten Indramayu), kondisi umum tahun 2025. Rincian data dan catatan
kelengkapannya ada di `docs/profil-desa.md`.

Data yang tidak ada di sumber tersebut — kode pos, nama dusun, batas wilayah,
serta rincian pendidikan, kesehatan, pertanian, dan ekonomi — sengaja
dibiarkan `null`. Jangan diisi dengan perkiraan.

## Lisensi

Kode situs ini memakai GNU GPL v3.0 (lihat `LICENSE`). Siapa pun boleh
memakai, mengubah, dan menyebarkannya, asalkan hasil ubahannya tetap terbuka
dengan lisensi yang sama.

Isi desa — teks, angka, dan foto — tetap milik warga dan sumbernya. Lisensi
kode tidak berarti bebas mengklaim data desa.

## Catatan

- **Ini situs warga, bukan situs resmi pemerintah desa.** Keterangan itu
  sengaja ditulis di halaman depan dan kaki halaman. Jangan dihapus selama
  situs belum resmi dikelola pemerintah desa.
- Jangan mencantumkan nomor pribadi tanpa izin pemiliknya.
- Setiap angka sebaiknya punya sumber: monografi desa, BPS, atau data kantor
  desa. Cantumkan tahun datanya.
