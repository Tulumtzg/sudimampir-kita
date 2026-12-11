import { desa } from '../data'

/**
 * Muncul selama `meta.tahap` di desa.json belum bernilai "siap".
 * Setelah isi situs benar-benar beres, ubah nilainya menjadi "siap".
 */
export function Banner() {
  if (desa.meta.tahap === 'siap') return null

  return (
    <div className="banner" role="status">
      <div className="wrap">
        <p>
          <strong>Masih kerangka.</strong> {desa.meta.catatan}
        </p>
      </div>
    </div>
  )
}
