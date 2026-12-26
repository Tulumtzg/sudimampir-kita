# Kanal Tajug

**KANAL TAJUG — Media digital masyarakat Sudimampir. Diinisiasi oleh Tajug Digital Lab.**

Kanal Tajug adalah media digital independen untuk masyarakat Desa Sudimampir,
Kecamatan Balongan, Kabupaten Indramayu. Situs ini menjadi ruang informasi
warga, promosi UMKM lokal, catatan agenda, dan dokumentasi budaya.

> Kanal Tajug **bukan situs resmi Pemerintah Desa Sudimampir** dan tidak mewakili
> pemerintah desa. Keterangan ini tercantum di halaman depan, Tentang Kanal,
> dan kaki halaman.

Dibangun dengan React 19 + Vite + TypeScript. Situs statis: tanpa server, tanpa
basis data, tanpa login, tanpa pelacak.

## Status isi

Kerangka situs dan seluruh halaman sudah jadi. Isi editorial hanya diterbitkan
bila faktanya tersedia; data yang belum ada tetap dibiarkan kosong.

Per 26 Desember 2026 isi yang sudah terbit:

- `src/data/umkm.json` — 1 usaha, **Yusril Bike Store** (kategori "Lainnya",
  tanpa rincian produk, harga, jam buka, atau kontak).
- `src/data/artikel.json` — 1 artikel rubrik "Cerita pelaku usaha" tentang
  Yusril Bike Store, disusun dari foto dokumentasi yang tersedia.
- `src/data/galeri.json` — 1 foto potret Yusril Bike Store.
- `src/data/agenda.json` — masih `[]`.

Fakta yang belum diberikan pemilik atau warga tidak dicantumkan. Bagian lain
yang kosong menampilkan keadaan kosong yang jujur dan ajakan untuk mengirim
kabar lewat halaman Kirim. Jangan mengisi dengan berita, usaha, harga, jadwal,
foto stok, atau angka karangan. Profil desa sudah berisi data BPS yang
dipertahankan dari versi sebelumnya (lihat `docs/profil-desa.md`).

## Menjalankan di komputer

Butuh Node.js 20 atau lebih baru.

```bash
npm install
npm run dev
```

Perintah lain:

```bash
npm run build     # cek tipe + menghasilkan folder dist/
npm run preview   # mencoba hasil build
npm run lint      # memeriksa kode dengan oxlint
```

## Mengubah isi

Semua isi situs dibaca dari berkas JSON di `src/data/`. Kamu tidak perlu
menyentuh kode React untuk menambah artikel, UMKM, agenda, atau foto galeri.
Setelah menyunting JSON, jalankan `npm run build` untuk memastikan tidak ada
yang rusak (tanda kutip, koma, atau nama field).

| Berkas | Isi |
| --- | --- |
| `situs.json` | Nama kanal, tagline, deskripsi, wilayah, inisiator, domain, pernyataan identitas, catatan independensi |
| `profil-desa.json` | Profil Desa Sudimampir dari BPS, sumber, dan catatan sumber |
| `kategori.json` | Daftar rubrik artikel dan kategori UMKM |
| `artikel.json` | Publikasi: berita, cerita warga, pelaku usaha, budaya, kegiatan |
| `umkm.json` | Data usaha warga beserta produk dan kontaknya |
| `agenda.json` | Kegiatan warga yang terjadwal, selesai, atau dibatalkan |
| `galeri.json` | Foto dokumentasi kegiatan dan budaya |
| `kontak.json` | Kontak redaksi Kanal Tajug, kontak pemerintah desa, dan media sosial |

### Aturan kecil yang perlu dijaga

- Nilai `null` (tanpa tanda kutip) berarti "belum diisi". Tampilan akan
  menuliskannya jujur sebagai belum tersedia, bukan angka atau teks karangan.
- Gunakan `null` untuk data yang belum ada. Jangan menebak harga, nomor telepon,
  tanggal, atau jumlah.
- Tanda kutip harus berpasangan dan daftar dipisahkan koma. Jalankan
  `npm run build` setelah menyimpan.
- Judul dan teks ringkas sebaiknya tidak memakai huruf kapital semua.
- Setiap foto wajib punya `fotoAlt` yang menjelaskan isi gambar secara singkat.

### Artikel (`artikel.json`)

```json
{
  "id": "satu-satunya",
  "slug": "sawah-pagi-di-sudimampir",
  "judul": "Sawah pagi di Sudimampir",
  "ringkas": "Satu dua kalimat ringkasan untuk kartu dan metadata.",
  "isi": ["Paragraf pertama.", "Paragraf kedua."],
  "rubrik": "berita",
  "penulis": "Redaksi Kanal Tajug",
  "tanggal": "2026-12-20",
  "foto": "foto/sawah-pagi.jpg",
  "fotoAlt": "Hamparan sawah di Sudimampir saat pagi",
  "lokasi": "Sudimampir",
  "unggulan": true,
  "status": "terbit",
  "sumber": "Wawancara warga, 20 Desember 2026"
}
```

- `slug` harus unik dan tanpa spasi (pakai tanda hubung). Alamat publikasi:
  `#/berita/<slug>`.
- `isi` adalah array; setiap elemen menjadi satu paragraf.
- `rubrik` merujuk ke `id` di `kategori.json` bagian `artikel`: `berita`,
  `cerita`, `pelaku-usaha`, `budaya`, atau `kegiatan`.
- `status`: `"terbit"` untuk tampil, `"draf"` untuk disembunyikan. Artikel draf
  tidak muncul di indeks, beranda, ataupun halaman publikasinya.
- `unggulan: true` menandai satu artikel sebagai berita utama. Bila tidak ada
  yang ditandai, artikel terbaru yang dipakai. Artikel unggulan dengan foto
  menggantikan ilustrasi sampul di beranda.
- `sumber` diisi bila klaim atau angka berasal dari sumber tertentu. Boleh `null`.

### UMKM (`umkm.json`)

```json
{
  "id": "warung-contoh",
  "slug": "warung-contoh",
  "namaUsaha": "Warung Contoh",
  "pemilik": null,
  "kategori": "kuliner",
  "deskripsi": "Deskripsi singkat usaha.",
  "foto": "foto/warung-contoh.jpg",
  "fotoAlt": "Tampak depan Warung Contoh",
  "produk": [
    {
      "id": "produk-1",
      "nama": "Nama produk",
      "deskripsi": "Deskripsi singkat produk.",
      "foto": null,
      "fotoAlt": null,
      "harga": 15000,
      "satuanHarga": "per porsi",
      "ketersediaan": "tersedia",
      "unggulan": true
    }
  ],
  "lokasi": {
    "alamat": null,
    "dusun": "Dusun ...",
    "patokan": "Depan ...",
    "peta": null
  },
  "whatsapp": null,
  "izinKontak": false,
  "jamBuka": null,
  "status": "aktif",
  "tanggalDiperbarui": "2026-12-20",
  "catatan": null
}
```

- `slug` unik. Alamat publikasi: `#/umkm/<slug>`.
- `kategori` merujuk ke `id` di `kategori.json` bagian `umkm`: `kuliner`,
  `makanan-minuman`, `pertanian-hasil-bumi`, `kerajinan`, `fashion`, `jasa`,
  atau `lainnya`.
- `produk` boleh `[]`; usaha tetap tampil di katalog sebagai satu kartu usaha.
- `harga` ditulis angka rupiah penuh tanpa titik (contoh `15000` untuk
  Rp15.000). Isi `null` bila harga tidak dipublikasikan.
- `ketersediaan`: `"tersedia"`, `"habis"`, `"musiman"`, `"pre-order"`, atau `null`.
- `unggulan: true` mengutamakan produk untuk tampil di beranda.
- `status`: `"aktif"`, `"tutup-sementara"`, atau `"tutup"`. Usaha berstatus
  `"tutup"` tidak tampil di katalog, beranda, maupun rekomendasi usaha lain.
- **Kontak:** isi `whatsapp` hanya jika pemilik memberi izin dan
  `izinKontak: true`. Tanpa izin, tautan WhatsApp tidak akan dibuat walaupun
  nomornya diisi. Jangan pernah mencantumkan nomor pribadi tanpa izin.
- `peta` diisi tautan Google Maps/OpenStreetMap yang boleh dibagikan, atau `null`.

### Agenda (`agenda.json`)

```json
{
  "id": "kerja-bakti-2027-01",
  "judul": "Kerja bakti saluran irigasi",
  "tanggal": "2027-01-10",
  "waktu": "07.00–10.00",
  "lokasi": "Dusun ...",
  "deskripsi": "Kegiatan dan ajakan singkat.",
  "penyelenggara": "Kelompok tani ...",
  "foto": null,
  "fotoAlt": null,
  "status": "terjadwal"
}
```

- `tanggal` format `YYYY-MM-DD` atau `null` bila belum dipastikan; agenda
  tanpa tanggal tetap tampil di daftar mendatang dengan keterangan tanggal
  menyusul.
- `status`: `"terjadwal"`, `"selesai"`, atau `"dibatalkan"`. Agenda terjadwal
  yang tanggalnya sudah lewat otomatis masuk daftar sudah berlangsung.
- Halaman Agenda mengurutkan sendiri: mendatang dari yang paling dekat, lampau
  dari yang terbaru.

### Galeri (`galeri.json`)

```json
{
  "id": "kerja-bakti-foto-1",
  "judul": "Kerja bakti saluran irigasi",
  "keterangan": "Keterangan singkat kegiatan.",
  "foto": "foto/kerja-bakti-1.jpg",
  "fotoAlt": "Warga membersihkan saluran irigasi bersama",
  "tanggal": "2027-01-10",
  "lokasi": "Dusun ...",
  "orientasi": "landscape"
}
```

- Hanya foto dengan `foto` terisi yang ditampilkan di galeri. Foto tanpa berkas
  tidak masuk daftar publik.
- `orientasi`: `"landscape"`, `"potret"`, atau `"persegi"`.

### Kategori (`kategori.json`)

Berisi rubrik artikel dan kategori UMKM. Kamu boleh menambah kategori baru
dengan `id` unik dan `nama`; halaman katalog dan saringan beranda otomatis
mengikuti daftar ini. Kategori dengan jumlah nol tetap tampil sebagai saringan.

### Kontak (`kontak.json`)

- `kanal`: WhatsApp, surel, alamat, jam layanan, dan `catatan` untuk kontak
  redaksi Kanal Tajug. Semuanya `null` sampai kanal resmi diumumkan.
- `desa`: kontak pemerintah desa yang boleh dipublikasikan. Tampil sebagai
  rujukan layanan administratif; bila kosong, halaman Kontak menjelaskan bahwa
  kontak resmi desa belum tercantum.
- `sosial`: tautan Instagram, Facebook, YouTube, TikTok. Hanya yang terisi yang
  ditampilkan.
- `catatan` redaksi hanya ditampilkan bila WhatsApp dan surel redaksi belum
  terisi. Setelah keduanya diisi, formulir Kirim otomatis menawarkan tautan
  WhatsApp dan surel.

### Menambah foto

1. Kompres foto ke lebar maksimal 1600 px, ukuran di bawah 300 KB, format JPG
   atau WebP.
2. Simpan di `public/foto/`, misalnya `public/foto/sawah-pagi.jpg`.
3. Tulis `"foto": "foto/sawah-pagi.jpg"` di JSON. Path ini relatif terhadap
   folder `public/`, bukan `src/`.

Foto dimuat malas (lazy) kecuali sampul utama. Bila berkas tidak ditemukan,
gagal dimuat, atau `foto` bernilai `null`, tampil panel ilustrasi bertuliskan
foto belum tersedia, bukan gambar rusak. Jangan memakai tautan foto eksternal
yang bisa hilang; simpan berkasnya di `public/foto/`.

### Profil desa (`profil-desa.json`)

Data profil desa yang sudah ada dipertahankan dari versi sebelumnya, termasuk
`nilai`, `catatan`, `sumber`, dan `sumberCatatan`. Nilai `null` tampil sebagai
"Belum diisi". Rujukan lengkap ada di `docs/profil-desa.md`. Jangan mengganti
data BPS dengan perkiraan; lengkapi dari monografi desa atau kantor desa.

## Halaman dan rute

Situs memakai perutean hash agar bisa di-host di hosting statis mana pun tanpa
pengaturan jatuh tempo server (rewrite):

| Rute | Isi |
| --- | --- |
| `#/` | Beranda: hero, Berita utama, Ruang UMKM, Cerita Sudimampir, Agenda, Galeri |
| `#/berita` | Indeks publikasi (`?rubrik=...`) |
| `#/berita/<slug>` | Detail publikasi |
| `#/cerita` | Berkas cerita warga, pelaku usaha, dan budaya |
| `#/umkm` | Katalog produk dan usaha (`?kategori=...&q=...`) |
| `#/umkm/<slug>` | Detail usaha dan produk |
| `#/agenda` | Agenda mendatang dan yang sudah berlangsung |
| `#/galeri` | Mosaik dokumentasi foto |
| `#/profil-desa` | Profil Desa Sudimampir dan sumber data |
| `#/tentang` | Identitas dan cara kerja Kanal Tajug |
| `#/kontak` | Kanal kontak redaksi dan rujukan pemerintah desa |
| `#/kirim` | Formulir pengajuan publikasi (`?jenis=berita\|umkm\|agenda\|dokumentasi\|koreksi`) |

Saringan katalog UMKM dan rubrik tersimpan di query hash sehingga bisa
dibagikan atau dibuka kembali.

## Mekanisme pengajuan (halaman Kirim)

Formulir di `#/kirim` **belum terhubung ke server atau basis data**. Alurnya:

1. Warga memilih jenis kiriman dan mengisi fakta yang diminta (wajib diisi dan
   persetujuan izin).
2. Setelah dikirim, situs menyusun ringkasan pengajuan di layar dan
   memindahkan fokus ke bagian hasil.
3. Bila `kontak.json` sudah berisi WhatsApp/surel redaksi, muncul tombol untuk
   meneruskan ringkasan lewat WhatsApp atau surel. Bila belum, tampil keterangan
   jujur bahwa kanal resmi belum diumumkan dan tombol "Salin ringkasan".
4. Tidak ada data yang dikirim ke mana pun sebelum warga sendiri meneruskannya
   ke kanal resmi.

## Font, aksesibilitas, dan SEO

- Font di-host sendiri di `src/assets/fonts/`: Newsreader (judul) dan Plus
  Jakarta Sans (antarmuka), keduanya berlisensi SIL Open Font License 1.1.
  Berkas lisensi ada di folder yang sama.
- Navigasi memakai tautan semantik, tautan "Langsung ke isi", fokus keyboard
  yang terlihat, atribut ARIA pada menu seluler, tombol saring, dan hasil
  pencarian, serta menghormati `prefers-reduced-motion`. Ikon panah digambar
  sebagai SVG agar bentuknya konsisten di semua perangkat.
- Metadata judul, deskripsi, Open Graph, Twitter Card, JSON-LD, favicon,
  `robots.txt`, `sitemap.xml`, dan gambar OG (`public/og-kanal-tajug.png`) ada di
  `index.html` dan `public/`. URL kanonis dan OG memakai
  `https://sudimampir.tulumtzg.my.id/`.

## Menerbitkan

Situs ini statis dan sudah disiapkan untuk domain `sudimampir.tulumtzg.my.id`:

- `public/CNAME` berisi `sudimampir.tulumtzg.my.id`.
- `vite.config.ts` memakai `base: './'`, jadi alamat aset relatif dan situs
  tetap jalan di domain sendiri maupun di subfolder seperti
  `https://nama.github.io/nama-repo/`.
- `.github/workflows/pages.yml` membangun situs dengan `npm ci && npm run build`
  lalu menerbitkannya ke GitHub Pages. Alur ini berjalan saat ada push ke
  cabang `main` atau saat dijalankan manual lewat tab Actions.

Jangan men-deploy tanpa persetujuan pengelola. Untuk uji lokal, cukup jalankan
`npm run build` lalu `npm run preview`.

## Struktur berkas

```
src/
  data/                 isi situs (JSON) + index.ts sebagai satu pintu baca
  types/konten.ts       tipe data Kanal Tajug
  lib/konten.ts         pembantu baca data (daftar, filter, cari, urut)
  lib/format.ts         format rupiah, tautan WhatsApp/surel, URL foto
  lib/tanggal.ts        format tanggal Indonesia
  hooks/                useRute (router hash), useDokumen, useAnimasiMuncul
  components/           Header, Footer, Foto, KartuProduk, IkonPanah, dll.
  pages/                Beranda, Berita, Artikel, Umkm, UmkmDetail, Cerita,
                        Agenda, Galeri, ProfilDesa, Tentang, Kontak, Kirim,
                        NotFound
  assets/fonts/         font Newsreader + Plus Jakarta Sans dan lisensi OFL
  App.tsx               pemilihan halaman berdasarkan rute hash
  index.css             seluruh gaya tampilan
public/
  foto/                 foto warga yang diunggah
  favicon.svg
  og-kanal-tajug.png
  robots.txt
  sitemap.xml
  CNAME
docs/
  profil-desa.md        ringkasan data desa dan sumbernya
.github/workflows/
  pages.yml             alur penerbitan GitHub Pages
```

## Sumber data dan lisensi

- Angka profil desa berasal dari **Kecamatan Balongan Dalam Angka 2026** (BPS
  Kabupaten Indramayu), kondisi umum tahun 2025. Rincian dan catatan
  kelengkapannya ada di `docs/profil-desa.md`. Data yang tidak ada di sumber
  dibiarkan kosong, bukan diperkirakan.
- Kode situs berlisensi GNU GPL v3.0 (lihat `LICENSE`). Isi desa — teks, angka,
  dan foto — tetap milik warga dan sumbernya; lisensi kode tidak berarti bebas
  mengklaim data desa.
- Jangan mencantumkan nomor pribadi tanpa izin pemiliknya, dan jangan memuat
  foto orang tanpa izin.
