import { hrefRute } from '../hooks/useRute'
import { labelRubrik } from '../lib/konten'
import { formatTanggal } from '../lib/tanggal'
import type { Artikel } from '../types/konten'
import { Foto } from './Foto'
import { TautanPanah } from './TautanPanah'

interface ArtikelUtamaProps {
  artikel: Artikel
  sebagai?: 'h2' | 'h3'
}

export function ArtikelUtama({ artikel, sebagai = 'h3' }: ArtikelUtamaProps) {
  const href = hrefRute(`/berita/${artikel.slug}`)
  const Judul = sebagai

  return (
    <article className="artikel-utama" data-muncul>
      <a className="artikel-utama__foto" href={href} tabIndex={-1} aria-hidden="true">
        <Foto
          src={artikel.foto}
          alt={artikel.fotoAlt ?? artikel.judul}
          rasio="16 / 10"
          labelKosong="Foto liputan belum tersedia"
        />
      </a>
      <div className="artikel-utama__isi">
        <p className="meta-artikel">
          <span className="meta-artikel__rubrik">{labelRubrik(artikel.rubrik)}</span>
          <span aria-hidden="true">/</span>
          <time dateTime={artikel.tanggal}>{formatTanggal(artikel.tanggal)}</time>
        </p>
        <Judul className="artikel-utama__judul">
          <a href={href}>{artikel.judul}</a>
        </Judul>
        <p className="artikel-utama__ringkas">{artikel.ringkas}</p>
        <TautanPanah href={href}>Baca selengkapnya</TautanPanah>
      </div>
    </article>
  )
}
