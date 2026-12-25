import { IndeksArtikel } from '../components/IndeksArtikel'
import { useDokumen } from '../hooks/useDokumen'

export function Berita() {
  useDokumen(
    'Berita',
    'Kabar, informasi, dan liputan kegiatan masyarakat Sudimampir, Kecamatan Balongan, Indramayu.',
  )

  return (
    <IndeksArtikel
      pathDasar="/berita"
      kicker="Berita & publikasi"
      judul="Kabar dari Sudimampir"
      lead="Catatan peristiwa, informasi warga, dan liputan kegiatan di Desa Sudimampir, Kecamatan Balongan, Indramayu."
      labelKosong="Ruang publikasi"
      judulKosong="Belum ada berita yang diterbitkan."
      isiKosong={
        <p>
          Redaksi belum menerbitkan tulisan apa pun. Kanal Tajug tidak memakai berita contoh: setiap
          publikasi menunggu kabar yang benar-benar terjadi di Sudimampir, lengkap dengan sumber dan
          izin dari pihak yang terlibat.
        </p>
      }
    />
  )
}
