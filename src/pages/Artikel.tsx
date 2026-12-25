import { useState } from 'react'
import { Breadcrumb } from '../components/Breadcrumb'
import { Foto } from '../components/Foto'
import { IkonPanah } from '../components/IkonPanah'
import { KartuArtikel } from '../components/KartuArtikel'
import { hrefRute } from '../hooks/useRute'
import { useDokumen } from '../hooks/useDokumen'
import { estimasiBaca } from '../lib/format'
import { cariArtikel, daftarArtikel, labelRubrik } from '../lib/konten'
import { formatTanggal } from '../lib/tanggal'
import { NotFound } from './NotFound'

export function ArtikelHalaman({ slug }: { slug: string }) {
  const artikel = cariArtikel(slug)
  const [tersalin, setTersalin] = useState(false)

  useDokumen(
    artikel ? artikel.judul : 'Publikasi tidak ditemukan',
    artikel?.ringkas ?? 'Publikasi yang kamu cari tidak tersedia di Kanal Tajug.',
  )

  if (!artikel) {
    return (
      <NotFound
        judul="Publikasi tidak ditemukan"
        pesan="Tautan mungkin salah, atau tulisan ini belum diterbitkan. Lihat publikasi lain di indeks berita."
      />
    )
  }

  const sejenis = daftarArtikel({ rubrik: [artikel.rubrik] }).filter((item) => item.id !== artikel.id)
  const lainnya = (sejenis.length ? sejenis : daftarArtikel().filter((item) => item.id !== artikel.id)).slice(
    0,
    3,
  )

  async function salinTautan() {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setTersalin(true)
      window.setTimeout(() => setTersalin(false), 2500)
    } catch {
      setTersalin(false)
    }
  }

  return (
    <article className="artikel-halaman">
      <header className="kepala-artikel">
        <div className="wrap">
          <Breadcrumb
            items={[
              { label: 'Beranda', path: '/' },
              { label: 'Berita', path: '/berita' },
              { label: artikel.judul },
            ]}
          />
          <p className="kicker">{labelRubrik(artikel.rubrik)}</p>
          <h1>{artikel.judul}</h1>
          <p className="kepala-artikel__ringkas">{artikel.ringkas}</p>
          <div className="kepala-artikel__meta">
            <time dateTime={artikel.tanggal}>{formatTanggal(artikel.tanggal)}</time>
            <span aria-hidden="true">/</span>
            <span>{artikel.penulis}</span>
            <span aria-hidden="true">/</span>
            <span>{estimasiBaca(artikel.isi)}</span>
            {artikel.lokasi && (
              <>
                <span aria-hidden="true">/</span>
                <span>{artikel.lokasi}</span>
              </>
            )}
          </div>
        </div>
      </header>

      {artikel.foto && (
        <div className="wrap artikel-halaman__foto" data-muncul>
          <figure>
            <Foto
              src={artikel.foto}
              alt={artikel.fotoAlt ?? artikel.judul}
              rasio="16 / 9"
              prioritas
              labelKosong="Foto liputan belum tersedia"
            />
            {artikel.fotoAlt && <figcaption>{artikel.fotoAlt}</figcaption>}
          </figure>
        </div>
      )}

      <div className="wrap artikel-halaman__tata">
        <div className="isi-artikel">
          {artikel.isi.length > 0 ? (
            artikel.isi.map((paragraf, indeks) => <p key={indeks}>{paragraf}</p>)
          ) : (
            <p>Isi tulisan belum tersedia.</p>
          )}

          {artikel.sumber && (
            <p className="isi-artikel__sumber">
              <strong>Sumber:</strong> {artikel.sumber}
            </p>
          )}

          <div className="isi-artikel__aksi">
            <button className="tombol tombol--garis tombol--kecil" type="button" onClick={salinTautan}>
              <span>{tersalin ? 'Tautan tersalin' : 'Salin tautan artikel'}</span>
            </button>
            <span className="teks-bantu" role="status" aria-live="polite">
              {tersalin ? 'Tautan artikel berhasil disalin.' : ''}
            </span>
            <a className="tautan-panah" href={hrefRute('/berita')}>
              <span>Kembali ke indeks berita</span>
              <IkonPanah className="tautan-panah__panah" />
            </a>
          </div>
        </div>

        <aside className="catatan-redaksi" aria-label="Catatan redaksi">
          <p className="label-kecil">Catatan redaksi</p>
          <p>
            Artikel ini diterbitkan oleh Kanal Tajug, media digital masyarakat Sudimampir yang
            diinisiasi Tajug Digital Lab.
          </p>
          <p>
            Menemukan kekeliruan atau punya informasi tambahan?{' '}
            <a href={hrefRute('/kirim?jenis=koreksi')}>Kirim koreksi</a>.
          </p>
        </aside>
      </div>

      {lainnya.length > 0 && (
        <section className="bagian bagian--putih bagian--terkait" aria-labelledby="terkait-judul">
          <div className="wrap">
            <div className="judul-bagian-kecil">
              <h2 id="terkait-judul">Baca juga</h2>
              <span>{lainnya.length} tulisan</span>
            </div>
            <div className="kisi-artikel">
              {lainnya.map((item) => (
                <KartuArtikel key={item.id} artikel={item} />
              ))}
            </div>
          </div>
        </section>
      )}
    </article>
  )
}
