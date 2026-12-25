/**
 * Struktur data Kanal Tajug.
 *
 * Semua koleksi kini dibaca dari berkas JSON terpisah di folder ini agar
 * mudah dipindahkan ke backend PHP/MySQL nanti. Nama field sengaja dibuat
 * konsisten dengan istilah tabel yang lazim: artikel, umkm, produk, agenda,
 * galeri, profil, kontak.
 */

export type StatusTerbit = 'terbit' | 'draf'

export interface RubrikArtikel {
  id: string
  nama: string
  deskripsi: string
}

export interface KategoriUmkm {
  id: string
  nama: string
  deskripsi: string
}

export interface KategoriData {
  artikel: RubrikArtikel[]
  umkm: KategoriUmkm[]
}

export interface Artikel {
  id: string
  slug: string
  judul: string
  ringkas: string
  /** Satu elemen array adalah satu paragraf. */
  isi: string[]
  /** Merujuk ke id pada kategori.json bagian artikel. */
  rubrik: string
  penulis: string
  /** Format ISO YYYY-MM-DD. */
  tanggal: string
  foto: string | null
  fotoAlt: string | null
  lokasi: string | null
  unggulan: boolean
  status: StatusTerbit
  sumber: string | null
}

export type KetersediaanProduk = 'tersedia' | 'habis' | 'musiman' | 'pre-order'

export interface ProdukUmkm {
  id: string
  nama: string
  deskripsi: string
  foto: string | null
  fotoAlt: string | null
  /** Angka rupiah penuh tanpa titik, misalnya 15000. Null jika tidak dipublikasikan. */
  harga: number | null
  /** Keterangan satuan, misalnya "per bungkus" atau "per kilogram". */
  satuanHarga: string | null
  ketersediaan: KetersediaanProduk | null
  unggulan: boolean
}

export interface AlamatUsaha {
  alamat: string | null
  dusun: string | null
  patokan: string | null
  /** Tautan peta (Google Maps/OpenStreetMap) jika pemilik mengizinkan. */
  peta: string | null
}

export type StatusUsaha = 'aktif' | 'tutup-sementara' | 'tutup'

export interface Umkm {
  id: string
  slug: string
  namaUsaha: string
  pemilik: string | null
  /** Merujuk ke id pada kategori.json bagian umkm. */
  kategori: string
  deskripsi: string
  foto: string | null
  fotoAlt: string | null
  produk: ProdukUmkm[]
  lokasi: AlamatUsaha
  /** Hanya diisi jika pemilik memberikan izin kontak. */
  whatsapp: string | null
  izinKontak: boolean
  jamBuka: string | null
  status: StatusUsaha
  tanggalDiperbarui: string | null
  catatan: string | null
}

export type StatusAgenda = 'terjadwal' | 'dibatalkan' | 'selesai'

export interface Agenda {
  id: string
  judul: string
  /** Format ISO YYYY-MM-DD. Null jika tanggal belum dipastikan. */
  tanggal: string | null
  waktu: string | null
  lokasi: string | null
  deskripsi: string
  penyelenggara: string | null
  foto: string | null
  fotoAlt: string | null
  status: StatusAgenda
}

export type OrientasiFoto = 'landscape' | 'potret' | 'persegi'

export interface FotoGaleri {
  id: string
  judul: string
  keterangan: string | null
  foto: string | null
  fotoAlt: string | null
  tanggal: string | null
  lokasi: string | null
  orientasi: OrientasiFoto
}

export interface ProfilItem {
  kelompok: string
  label: string
  nilai: string | null
  petunjuk: string | null
  catatan: string | null
  tautan?: string | null
}

export interface SumberData {
  nama: string
  tautan: string | null
}

export interface ProfilDesa {
  meta: {
    tahap: string
    diperbarui: string
    catatan: string
  }
  desa: {
    nama: string
    kecamatan: string
    kabupaten: string
    provinsi: string
  }
  profil: ProfilItem[]
  sumber: SumberData[]
  sumberCatatan: string
}

export interface KontakKanal {
  whatsapp: string | null
  surel: string | null
  alamat: string | null
  jamLayanan: string | null
  catatan: string
}

export interface KontakDesa {
  alamat: string | null
  telepon: string | null
  surel: string | null
  jamLayanan: string | null
  catatan: string
}

export interface TautanSosial {
  instagram: string | null
  facebook: string | null
  youtube: string | null
  tiktok: string | null
}

export interface KontakData {
  kanal: KontakKanal
  desa: KontakDesa
  sosial: TautanSosial
}

export interface Situs {
  nama: string
  tagline: string
  deskripsi: string
  wilayah: {
    desa: string
    kecamatan: string
    kabupaten: string
    provinsi: string
  }
  inisiator: string
  domain: string
  pernyataanIdentitas: string
  catatanIndependensi: string
}
