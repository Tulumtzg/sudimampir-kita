import { hrefRute } from '../hooks/useRute'
import { labelRubrik } from '../lib/konten'
import { formatTanggal } from '../lib/tanggal'
import type { Artikel } from '../types/konten'
import { Foto } from './Foto'

/** Kartu artikel untuk indeks dan daftar "Baca juga". */
export function KartuArtikel({ artikel, sebagai = 'h3' }: { artikel: Artikel; sebagai?: 'h2' | 'h3' }) {
  const href = hrefRute(`/berita/${artikel.slug}`)
  const Judul = sebagai

  return (
    <article className="kartu-artikel" data-muncul>
      <a className="kartu-artikel__foto" href={href} tabIndex={-1} aria-hidden="true">
        <Foto
          src={artikel.foto}
          alt={artikel.fotoAlt ?? artikel.judul}
          rasio="4 / 3"
          labelKosong="Foto liputan belum tersedia"
        />
      </a>
      <p className="meta-artikel">
        <span className="meta-artikel__rubrik">{labelRubrik(artikel.rubrik)}</span>
        <span aria-hidden="true">/</span>
        <time dateTime={artikel.tanggal}>{formatTanggal(artikel.tanggal)}</time>
      </p>
      <Judul className="kartu-artikel__judul">
        <a href={href}>{artikel.judul}</a>
      </Judul>
      <p className="kartu-artikel__ringkas">{artikel.ringkas}</p>
    </article>
  )
}
