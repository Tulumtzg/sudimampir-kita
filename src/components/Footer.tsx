import { hrefRute } from '../hooks/useRute'
import { identitas } from '../lib/konten'
import { IkonPanah } from './IkonPanah'
import { Logo } from './Logo'

const RUBRIK = [
  { label: 'Beranda', path: '/' },
  { label: 'Berita', path: '/berita' },
  { label: 'Cerita Sudimampir', path: '/cerita' },
  { label: 'Agenda', path: '/agenda' },
  { label: 'Galeri', path: '/galeri' },
]

const WARGA = [
  { label: 'Ruang UMKM', path: '/umkm' },
  { label: 'Profil Desa', path: '/profil-desa' },
  { label: 'Kirim Kabar', path: '/kirim' },
  { label: 'Tentang Kanal', path: '/tentang' },
  { label: 'Kontak', path: '/kontak' },
]

const TAHUN_INI = new Date().getFullYear()

export function Footer() {
  const tahun = TAHUN_INI

  function kembaliKeAtas() {
    const kurangiGerak = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: kurangiGerak ? 'auto' : 'smooth' })
  }

  return (
    <footer className="kaki-situs">
      <div className="wrap">
        <div className="kaki-situs__utama">
          <div className="kaki-situs__merek">
            <a className="merek merek--kaki" href={hrefRute('/')}>
              <Logo className="merek__logo" terang />
              <span className="merek__teks">
                <span className="merek__nama">Kanal Tajug</span>
                <span className="merek__wilayah">Sudimampir · Balongan · Indramayu</span>
              </span>
            </a>
            <p className="kaki-situs__pernyataan">{identitas.pernyataanIdentitas}</p>
            <p className="kaki-situs__deskripsi">{identitas.deskripsi}</p>
          </div>

          <div className="kaki-situs__kolom">
            <h2>Rubrik</h2>
            <ul>
              {RUBRIK.map((item) => (
                <li key={item.path}>
                  <a href={hrefRute(item.path)}>{item.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="kaki-situs__kolom">
            <h2>Warga</h2>
            <ul>
              {WARGA.map((item) => (
                <li key={item.path}>
                  <a href={hrefRute(item.path)}>{item.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="kaki-situs__kolom kaki-situs__kolom--lab">
            <h2>Inisiator</h2>
            <p className="kaki-situs__lab">{identitas.inisiator}</p>
            <p>
              Kanal Tajug diinisiasi dan dikelola secara independen oleh {identitas.inisiator} bersama
              masyarakat Sudimampir.
            </p>
          </div>
        </div>

        <div className="kaki-situs__bawah">
          <div className="kaki-situs__legal">
            <p>
              © {tahun} Kanal Tajug. Bukan situs resmi Pemerintah Desa {identitas.wilayah.desa}.
            </p>
            <p>Dibangun dengan React, Vite, dan TypeScript. Tanpa pelacak, tanpa iklan.</p>
          </div>
          <button className="tautan-naik" type="button" onClick={kembaliKeAtas}>
            Kembali ke atas <IkonPanah arah="atas" />
          </button>
        </div>
      </div>
    </footer>
  )
}
