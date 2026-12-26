import { agenda, artikel, galeri, kategori, kontak, profilDesa, situs, umkm } from '../data'
import type {
  Agenda,
  Artikel,
  FotoGaleri,
  KategoriUmkm,
  ProfilItem,
  RubrikArtikel,
  Umkm,
} from '../types/konten'
import { tanggalHariIni } from './tanggal'

/** Rubrik yang masuk ke payung "Cerita Sudimampir" di beranda. */
export const RUBRIK_CERITA = ['cerita', 'pelaku-usaha', 'budaya']

/* ------------------------------------------------------------------ */
/* Artikel                                                             */
/* ------------------------------------------------------------------ */

export function daftarArtikel(pilihan?: { rubrik?: string[]; batas?: number }): Artikel[] {
  const { rubrik, batas } = pilihan ?? {}
  const hasil = artikel
    .filter((item) => item.status === 'terbit')
    .filter((item) => !rubrik || rubrik.includes(item.rubrik))
    .sort((a, b) => b.tanggal.localeCompare(a.tanggal))
  return typeof batas === 'number' ? hasil.slice(0, batas) : hasil
}

export function artikelUnggulan(): Artikel | null {
  const semua = daftarArtikel()
  return semua.find((item) => item.unggulan) ?? semua[0] ?? null
}

export function artikelPendamping(utama: Artikel | null, batas = 3): Artikel[] {
  return daftarArtikel()
    .filter((item) => item.id !== utama?.id)
    .slice(0, batas)
}

export function cariArtikel(slug: string): Artikel | null {
  return daftarArtikel().find((item) => item.slug === slug) ?? null
}

export function daftarRubrik(): RubrikArtikel[] {
  return kategori.artikel
}

export function labelRubrik(id: string): string {
  return kategori.artikel.find((item) => item.id === id)?.nama ?? id
}

/* ------------------------------------------------------------------ */
/* UMKM dan produk                                                     */
/* ------------------------------------------------------------------ */

export interface ItemKatalog {
  usaha: Umkm
  produk: Umkm['produk'][number] | null
  kategori: KategoriUmkm | null
}

export function daftarKategoriUmkm(): KategoriUmkm[] {
  return kategori.umkm
}

export function labelKategoriUmkm(id: string): string {
  return kategori.umkm.find((item) => item.id === id)?.nama ?? id
}

export function cariKategoriUmkm(id: string | null | undefined): KategoriUmkm | null {
  if (!id) return null
  return kategori.umkm.find((item) => item.id === id) ?? null
}

function cocokKueri(nilai: Array<string | null | undefined>, kueri: string): boolean {
  if (!kueri) return true
  return nilai
    .filter(Boolean)
    .join(' ')
    .toLowerCase()
    .includes(kueri)
}

function teksUsaha(usaha: Umkm): Array<string | null | undefined> {
  return [
    usaha.namaUsaha,
    usaha.pemilik,
    usaha.deskripsi,
    labelKategoriUmkm(usaha.kategori),
    usaha.lokasi.alamat,
    usaha.lokasi.dusun,
    usaha.lokasi.patokan,
  ]
}

function teksProduk(produk: Umkm['produk'][number]): Array<string | null | undefined> {
  return [produk.nama, produk.deskripsi]
}

/**
 * Katalog datar berisi produk (atau usaha tanpa produk) yang bisa dicari
 * berdasarkan nama produk, nama usaha, deskripsi, kategori, dan lokasi.
 */
export function katalogUmkm(pilihan?: { q?: string; kategoriId?: string }): ItemKatalog[] {
  const kueri = (pilihan?.q ?? '').trim().toLowerCase()
  const kategoriId = pilihan?.kategoriId && pilihan.kategoriId !== 'semua' ? pilihan.kategoriId : null
  const hasil: ItemKatalog[] = []

  for (const usaha of umkm) {
    if (usaha.status === 'tutup') continue
    if (kategoriId && usaha.kategori !== kategoriId) continue

    const kategoriUsaha = cariKategoriUmkm(usaha.kategori)
    const usahaCocok = cocokKueri(teksUsaha(usaha), kueri)

    if (usaha.produk.length === 0) {
      if (usahaCocok) hasil.push({ usaha, produk: null, kategori: kategoriUsaha })
      continue
    }

    for (const produk of usaha.produk) {
      if (usahaCocok || cocokKueri(teksProduk(produk), kueri)) {
        hasil.push({ usaha, produk, kategori: kategoriUsaha })
      }
    }
  }

  return hasil
}

/**
 * Isi Ruang UMKM di beranda: produk unggulan lebih dulu, lalu produk lain,
 * lalu usaha yang belum merinci produknya (tetap tampil sebagai kartu usaha).
 */
export function produkPilihan(batas = 6): ItemKatalog[] {
  const semua = katalogUmkm()
  const unggulan = semua.filter((item) => item.produk?.unggulan)
  const produkLain = semua.filter((item) => item.produk !== null && !item.produk.unggulan)
  const tanpaProduk = semua.filter((item) => item.produk === null)
  return [...unggulan, ...produkLain, ...tanpaProduk].slice(0, batas)
}

export function cariUmkm(slug: string): Umkm | null {
  return umkm.find((item) => item.slug === slug) ?? null
}

export function usahaLain(usaha: Umkm, batas = 3): Umkm[] {
  const terbuka = umkm.filter((item) => item.id !== usaha.id && item.status !== 'tutup')
  const sebaya = terbuka.filter((item) => item.kategori === usaha.kategori)
  const lainnya = terbuka.filter((item) => item.kategori !== usaha.kategori)
  return [...sebaya, ...lainnya].slice(0, batas)
}

/* ------------------------------------------------------------------ */
/* Agenda                                                              */
/* ------------------------------------------------------------------ */

function urutTanggalNaik(a: Agenda, b: Agenda): number {
  if (!a.tanggal && !b.tanggal) return 0
  if (!a.tanggal) return 1
  if (!b.tanggal) return -1
  return a.tanggal.localeCompare(b.tanggal)
}

export function agendaMendatang(batas?: number): Agenda[] {
  const hariIni = tanggalHariIni()
  const hasil = agenda
    .filter((item) => item.status === 'terjadwal')
    .filter((item) => !item.tanggal || item.tanggal >= hariIni)
    .sort(urutTanggalNaik)
  return typeof batas === 'number' ? hasil.slice(0, batas) : hasil
}

export function agendaLampau(): Agenda[] {
  const hariIni = tanggalHariIni()
  return agenda
    .filter((item) => item.status !== 'terjadwal' || (item.tanggal !== null && item.tanggal < hariIni))
    .sort((a, b) => {
      if (!a.tanggal && !b.tanggal) return 0
      if (!a.tanggal) return 1
      if (!b.tanggal) return -1
      return b.tanggal.localeCompare(a.tanggal)
    })
}

/* ------------------------------------------------------------------ */
/* Galeri                                                              */
/* ------------------------------------------------------------------ */

export type FotoGaleriTampil = FotoGaleri & { foto: string }

export function galeriBerfoto(batas?: number): FotoGaleriTampil[] {
  const hasil = galeri
    .filter((item): item is FotoGaleriTampil => Boolean(item.foto))
    .sort((a, b) => (b.tanggal ?? '').localeCompare(a.tanggal ?? ''))
  return typeof batas === 'number' ? hasil.slice(0, batas) : hasil
}

/* ------------------------------------------------------------------ */
/* Profil desa                                                         */
/* ------------------------------------------------------------------ */

export interface KelompokProfil {
  nama: string
  item: ProfilItem[]
}

export function kelompokProfil(): KelompokProfil[] {
  return profilDesa.profil.reduce<KelompokProfil[]>((hasil, item) => {
    const terakhir = hasil[hasil.length - 1]
    if (terakhir && terakhir.nama === item.kelompok) {
      terakhir.item.push(item)
    } else {
      hasil.push({ nama: item.kelompok, item: [item] })
    }
    return hasil
  }, [])
}

/* ------------------------------------------------------------------ */
/* Identitas dan kontak                                                */
/* ------------------------------------------------------------------ */

export const identitas = situs
export const kontakKanal = kontak.kanal
export const kontakDesa = kontak.desa
export const sosialKanal = kontak.sosial

export function legalitasTanggalProfil(): string {
  return profilDesa.meta.diperbarui
}
