import { hrefRute } from '../hooks/useRute'
import { labelRubrik } from '../lib/konten'
import { formatTanggal } from '../lib/tanggal'
import type { Artikel } from '../types/konten'
import { IkonPanah } from './IkonPanah'

interface ArtikelRingkasProps {
  artikel: Artikel
  nomor?: number
}

/** Baris berita pendamping: tanpa foto, mengandalkan hierarki tipografi. */
export function ArtikelRingkas({ artikel, nomor }: ArtikelRingkasProps) {
  const href = hrefRute(`/berita/${artikel.slug}`)

  return (
    <article className="artikel-ringkas">
      <a className="artikel-ringkas__tautan" href={href}>
        {typeof nomor === 'number' && (
          <span className="artikel-ringkas__nomor" aria-hidden="true">
            {String(nomor).padStart(2, '0')}
          </span>
        )}
        <span className="artikel-ringkas__isi">
          <span className="meta-artikel">
            <span className="meta-artikel__rubrik">{labelRubrik(artikel.rubrik)}</span>
            <span aria-hidden="true">/</span>
            <time dateTime={artikel.tanggal}>{formatTanggal(artikel.tanggal)}</time>
          </span>
          <span className="artikel-ringkas__judul">{artikel.judul}</span>
          <span className="artikel-ringkas__ringkas">{artikel.ringkas}</span>
        </span>
        <IkonPanah className="artikel-ringkas__panah" />
      </a>
    </article>
  )
}
