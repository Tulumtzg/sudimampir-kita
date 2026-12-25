import { IndeksArtikel } from '../components/IndeksArtikel'
import { useDokumen } from '../hooks/useDokumen'
import { RUBRIK_CERITA } from '../lib/konten'

export function Cerita() {
  useDokumen(
    'Cerita Sudimampir',
    'Profil warga, kisah pelaku usaha, serta budaya dan aktivitas masyarakat Desa Sudimampir.',
  )

  return (
    <IndeksArtikel
      pathDasar="/cerita"
      kicker="Cerita Sudimampir"
      judul="Warga, usaha, dan kebiasaan yang tumbuh."
      lead="Ruang untuk profil warga, perjalanan pelaku usaha, serta budaya dan aktivitas yang membuat Sudimampir terasa hidup."
      rubrikDiizinkan={RUBRIK_CERITA}
      labelKosong="Ruang cerita"
      judulKosong="Belum ada cerita yang diterbitkan."
      isiKosong={
        <p>
          Belum ada profil warga atau kisah pelaku usaha yang ditulis. Kanal Tajug menunggu cerita
          yang datang dari warga sendiri — bukan tokoh atau usaha rekaan — agar setiap tulisan
          benar-benar mewakili Sudimampir.
        </p>
      }
    />
  )
}
