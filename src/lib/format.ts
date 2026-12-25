import type { AlamatUsaha, KetersediaanProduk } from '../types/konten'

/**
 * Mengubah path foto yang ditulis di JSON menjadi URL yang aman untuk
 * deployment di domain utama maupun subfolder (base: './' di Vite).
 *
 * Contoh isi JSON: "foto/sawah-pagi.jpg"
 */
export function urlFoto(foto: string | null | undefined): string | null {
  if (!foto) return null
  const bersih = foto.trim()
  if (!bersih) return null
  if (/^(https?:)?\/\//i.test(bersih) || bersih.startsWith('data:')) return bersih
  const basis = import.meta.env.BASE_URL || './'
  return `${basis.endsWith('/') ? basis : `${basis}/`}${bersih.replace(/^\/+/, '')}`
}

/** "15000" menjadi "Rp15.000". Null jika harga tidak tersedia. */
export function formatRupiah(harga: number | null | undefined): string | null {
  if (typeof harga !== 'number' || !Number.isFinite(harga) || harga <= 0) return null
  return `Rp${Math.round(harga).toLocaleString('id-ID')}`
}

/**
 * Menormalkan nomor WhatsApp Indonesia ke format internasional tanpa tanda "+".
 * Menerima "0812-3456-7890", "6281234567890", atau "+62 812 3456 7890".
 */
export function normalisasiNomorWa(nomor: string | null | undefined): string | null {
  if (!nomor) return null
  const angka = nomor.replace(/\D/g, '')
  if (angka.length < 9) return null
  if (angka.startsWith('0')) return `62${angka.slice(1)}`
  if (angka.startsWith('62')) return angka
  if (angka.startsWith('8')) return `62${angka}`
  return angka
}

export function tautanWhatsApp(nomor: string | null | undefined, pesan?: string): string | null {
  const normal = normalisasiNomorWa(nomor)
  if (!normal) return null
  const teks = pesan ? `?text=${encodeURIComponent(pesan)}` : ''
  return `https://wa.me/${normal}${teks}`
}

export function tautanSurel(alamat: string | null | undefined, subjek: string, isi: string): string | null {
  if (!alamat) return null
  return `mailto:${alamat}?subject=${encodeURIComponent(subjek)}&body=${encodeURIComponent(isi)}`
}

export function alamatUsaha(lokasi: AlamatUsaha | null | undefined): string | null {
  if (!lokasi) return null
  const bagian = [lokasi.alamat, lokasi.dusun, lokasi.patokan]
    .map((nilai) => (nilai ? nilai.trim() : ''))
    .filter(Boolean)
  return bagian.length ? bagian.join(' · ') : null
}

export function labelKetersediaan(ketersediaan: KetersediaanProduk | null | undefined): string | null {
  switch (ketersediaan) {
    case 'tersedia':
      return 'Tersedia'
    case 'habis':
      return 'Sedang habis'
    case 'musiman':
      return 'Musiman'
    case 'pre-order':
      return 'Pre-order'
    default:
      return null
  }
}

/** Perkiraan waktu baca ringan berdasarkan jumlah kata. */
export function estimasiBaca(paragraf: string[]): string {
  const kata = paragraf.join(' ').trim().split(/\s+/).filter(Boolean).length
  if (!kata) return '1 menit baca'
  const menit = Math.max(1, Math.round(kata / 200))
  return `${menit} menit baca`
}
