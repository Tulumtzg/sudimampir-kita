const BULAN = [
  'Januari',
  'Februari',
  'Maret',
  'April',
  'Mei',
  'Juni',
  'Juli',
  'Agustus',
  'September',
  'Oktober',
  'November',
  'Desember',
]

/**
 * Mengubah "2026-12-11" menjadi "11 Desember 2026".
 * Kalau tanggalnya kosong, kembalikan teks pengganti.
 */
export function formatTanggal(iso: string | null, pengganti = 'Tanggal menyusul') {
  if (!iso) return pengganti

  const [tahun, bulan, hari] = iso.split('-').map(Number)
  if (!tahun || !bulan || !hari || bulan > 12) return iso

  return `${hari} ${BULAN[bulan - 1]} ${tahun}`
}
