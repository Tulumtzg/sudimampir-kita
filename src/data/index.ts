import mentah from './situs.json'
import kategoriMentah from './kategori.json'
import artikelMentah from './artikel.json'
import umkmMentah from './umkm.json'
import agendaMentah from './agenda.json'
import galeriMentah from './galeri.json'
import profilMentah from './profil-desa.json'
import kontakMentah from './kontak.json'
import type {
  Agenda,
  Artikel,
  FotoGaleri,
  KategoriData,
  KontakData,
  ProfilDesa,
  Situs,
  Umkm,
} from '../types/konten'

/**
 * Satu pintu baca data Kanal Tajug.
 *
 * Saat ini seluruh koleksi dimuat dari JSON statis. Kalau nanti pindah ke
 * backend PHP/MySQL, cukup ganti fungsi di `src/lib/konten.ts` menjadi
 * pemanggilan API tanpa mengubah komponen halaman.
 */
export const situs = mentah as Situs
export const kategori = kategoriMentah as KategoriData
export const artikel = artikelMentah as Artikel[]
export const umkm = umkmMentah as Umkm[]
export const agenda = agendaMentah as Agenda[]
export const galeri = galeriMentah as FotoGaleri[]
export const profilDesa = profilMentah as ProfilDesa
export const kontak = kontakMentah as KontakData
