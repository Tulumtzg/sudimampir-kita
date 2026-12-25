export const BULAN = [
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

export const BULAN_SINGKAT = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'Mei',
  'Jun',
  'Jul',
  'Agu',
  'Sep',
  'Okt',
  'Nov',
  'Des',
]

interface BagianTanggal {
  hari: number
  bulan: number
  tahun: number
}

function uraikanTanggal(iso: string | null | undefined): BagianTanggal | null {
  if (!iso) return null
  const cocok = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso)
  if (!cocok) return null
  const tahun = Number(cocok[1])
  const bulan = Number(cocok[2])
  const hari = Number(cocok[3])
  if (!tahun || bulan < 1 || bulan > 12 || hari < 1 || hari > 31) return null
  return { hari, bulan, tahun }
}

/**
 * Mengubah "2026-12-11" menjadi "11 Desember 2026".
 * Kalau tanggalnya kosong atau tidak valid, kembalikan teks pengganti.
 */
export function formatTanggal(iso: string | null | undefined, pengganti = 'Tanggal menyusul') {
  const bagian = uraikanTanggal(iso)
  if (!bagian) return iso && !/^\d{4}-\d{2}-\d{2}/.test(iso) ? iso : pengganti
  return `${bagian.hari} ${BULAN[bagian.bulan - 1]} ${bagian.tahun}`
}

/** Versi pendek untuk kartu dan daftar: "11 Des 2026". */
export function formatTanggalPendek(iso: string | null | undefined, pengganti = '—') {
  const bagian = uraikanTanggal(iso)
  if (!bagian) return pengganti
  return `${bagian.hari} ${BULAN_SINGKAT[bagian.bulan - 1]} ${bagian.tahun}`
}

/** Komponen tanggal untuk blok kalender agenda. */
export function bagianTanggal(iso: string | null | undefined) {
  const bagian = uraikanTanggal(iso)
  if (!bagian) return null
  return {
    hari: String(bagian.hari).padStart(2, '0'),
    bulan: BULAN[bagian.bulan - 1],
    bulanSingkat: BULAN_SINGKAT[bagian.bulan - 1],
    tahun: bagian.tahun,
  }
}

/** Tanggal hari ini menurut waktu lokal, format YYYY-MM-DD. */
export function tanggalHariIni() {
  const sekarang = new Date()
  const tahun = sekarang.getFullYear()
  const bulan = String(sekarang.getMonth() + 1).padStart(2, '0')
  const hari = String(sekarang.getDate()).padStart(2, '0')
  return `${tahun}-${bulan}-${hari}`
}
