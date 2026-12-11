import { desa } from '../data'
import { formatTanggal } from '../lib/tanggal'

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <div className="footer-identitas">
          <p className="footer-nama">Sudimampir Kita</p>
          <p>
            Situs warga, bukan situs resmi Pemerintah Desa {desa.desa.nama}.
            Dikelola sukarela dan terbuka untuk diperbaiki.
          </p>
        </div>

        <div className="footer-meta">
          <p>Isi diperbarui {formatTanggal(desa.meta.diperbarui)}.</p>
          <p>
            Dibangun dengan React dan Vite. Tidak ada pelacak, tidak ada iklan.
          </p>
          <p>
            <a href="#atas">Kembali ke atas</a>
          </p>
        </div>
      </div>
    </footer>
  )
}
