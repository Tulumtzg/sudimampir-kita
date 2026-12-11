import mentah from './desa.json'

export interface ProfilItem {
  kelompok: string
  label: string
  nilai: string | null
  petunjuk: string | null
  catatan: string | null
  tautan?: string | null
}

export interface Potensi {
  judul: string
  ringkas: string
  contoh: boolean
}

export interface Kegiatan {
  tanggal: string | null
  judul: string
  ringkas: string
  contoh: boolean
}

export interface Foto {
  judul: string
  foto: string | null
  contoh: boolean
}

export interface Kontak {
  alamat: string | null
  telepon: string | null
  surel: string | null
  jamLayanan: string | null
  catatan: string
}

export interface Sumber {
  nama: string
  tautan: string | null
}

export interface DataDesa {
  meta: {
    tahap: 'kerangka' | 'siap'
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
  potensi: Potensi[]
  kegiatan: Kegiatan[]
  galeri: Foto[]
  kontak: Kontak
  sumber: Sumber[]
  sumberCatatan: string
}

/**
 * Semua isi situs berasal dari `src/data/desa.json`.
 * Lihat README.md bagian "Mengubah isi" untuk cara menyuntingnya.
 */
export const desa = mentah as DataDesa
