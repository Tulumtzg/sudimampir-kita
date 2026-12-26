import { formatTanggal } from '../lib/tanggal'
import type { FotoGaleriTampil } from '../lib/konten'
import { Foto } from './Foto'

function rasioFoto(orientasi: FotoGaleriTampil['orientasi']): string {
  if (orientasi === 'potret') return '3 / 4'
  if (orientasi === 'persegi') return '1 / 1'
  return '3 / 2'
}

/** Grid dokumentasi editorial dengan ukuran bingkai yang bervariasi. */
export function GaleriMosaik({ daftar }: { daftar: FotoGaleriTampil[] }) {
  const tunggal = daftar.length === 1
  return (
    <div className={`galeri-mosaik${tunggal ? ' galeri-mosaik--tunggal' : ''}`}>
      {daftar.map((foto) => {
        const meta = [foto.lokasi, foto.tanggal ? formatTanggal(foto.tanggal) : null]
          .filter(Boolean)
          .join(' · ')
        return (
          <figure className={`galeri-item galeri-item--${foto.orientasi}`} key={foto.id} data-muncul>
            <Foto
              src={foto.foto}
              alt={foto.fotoAlt ?? foto.judul}
              rasio={rasioFoto(foto.orientasi)}
              labelKosong="Foto galeri belum tersedia"
            />
            <figcaption>
              <span className="galeri-item__judul">{foto.judul}</span>
              {foto.keterangan && <span className="galeri-item__ket">{foto.keterangan}</span>}
              {meta && <span className="galeri-item__meta">{meta}</span>}
            </figcaption>
          </figure>
        )
      })}
    </div>
  )
}
