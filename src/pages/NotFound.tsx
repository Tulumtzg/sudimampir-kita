import { EmptyState } from '../components/EmptyState'
import { PageIntro } from '../components/PageIntro'
import { hrefRute } from '../hooks/useRute'
import { useDokumen } from '../hooks/useDokumen'

export function NotFound({
  judul = 'Halaman tidak ditemukan',
  pesan = 'Alamat yang kamu buka tidak tersedia atau sudah dipindahkan. Periksa kembali tautannya, lalu mulai dari beranda.',
}: {
  judul?: string
  pesan?: string
}) {
  useDokumen(judul, pesan)

  return (
    <>
      <PageIntro kicker="404" judul={judul} lead={pesan} />
      <section className="bagian bagian--terang">
        <div className="wrap">
          <EmptyState
            label="Kembali ke kanal"
            judul="Mari mulai lagi dari beranda."
            isi={
              <p>
                Kanal Tajug memuat berita, ruang UMKM, cerita warga, agenda, dan dokumentasi Sudimampir.
                Gunakan tautan di bawah untuk menemukan halaman yang dicari.
              </p>
            }
            aksi={{ label: 'Ke beranda', href: hrefRute('/') }}
            aksiSekunder={{ label: 'Buka indeks berita', href: hrefRute('/berita') }}
          />
        </div>
      </section>
    </>
  )
}
