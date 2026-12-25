import { EmptyState } from '../components/EmptyState'
import { GaleriMosaik } from '../components/GaleriMosaik'
import { PageIntro } from '../components/PageIntro'
import { hrefRute } from '../hooks/useRute'
import { useDokumen } from '../hooks/useDokumen'
import { galeriBerfoto } from '../lib/konten'

export function GaleriHalaman() {
  useDokumen(
    'Galeri Visual',
    'Dokumentasi foto kehidupan, kegiatan, budaya, dan UMKM masyarakat Desa Sudimampir.',
  )

  const foto = galeriBerfoto()

  return (
    <>
      <PageIntro
        kicker="Galeri visual"
        judul="Dokumentasi Sudimampir"
        lead="Catatan visual kehidupan desa: kegiatan warga, budaya, UMKM, dan keseharian yang dipotret dengan izin."
      />

      <section className="bagian bagian--terang" aria-label="Galeri dokumentasi">
        <div className="wrap">
          {foto.length > 0 ? (
            <GaleriMosaik daftar={foto} />
          ) : (
            <EmptyState
              label="Galeri dokumentasi"
              judul="Belum ada foto yang diterbitkan."
              isi={
                <p>
                  Kanal Tajug hanya memuat foto dokumentasi asli warga Sudimampir yang sudah
                  mendapat izin dari pemilik atau orang yang tampak di dalamnya. Saat ini belum ada
                  berkas foto yang siap dipublikasikan — tidak ada foto stok yang dipakai sebagai
                  pengganti.
                </p>
              }
              besar
              aksi={{ label: 'Kirim dokumentasi', href: hrefRute('/kirim?jenis=dokumentasi') }}
              aksiSekunder={{ label: 'Tentang Kanal Tajug', href: hrefRute('/tentang') }}
            />
          )}
        </div>
      </section>
    </>
  )
}
