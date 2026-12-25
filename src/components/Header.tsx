import { useEffect, useRef, useState } from 'react'
import { hrefRute, useRute } from '../hooks/useRute'
import { identitas } from '../lib/konten'
import { Logo } from './Logo'

const NAVIGASI = [
  { label: 'Beranda', path: '/' },
  { label: 'Berita', path: '/berita' },
  { label: 'UMKM', path: '/umkm' },
  { label: 'Cerita', path: '/cerita' },
  { label: 'Agenda', path: '/agenda' },
  { label: 'Galeri', path: '/galeri' },
  { label: 'Profil Desa', path: '/profil-desa' },
]

function akarAktif(segmen: string[]): string {
  return segmen[0] ?? ''
}

function apakahAktif(path: string, akar: string): boolean {
  if (path === '/') return akar === ''
  return `/${akar}` === path
}

export function Header() {
  const rute = useRute()
  const [buka, setBuka] = useState(false)
  const [pathTerakhir, setPathTerakhir] = useState(rute.path)
  const tombolRef = useRef<HTMLButtonElement>(null)
  const akar = akarAktif(rute.segmen)

  // Tutup menu setiap kali rute berubah (pola penyesuaian state saat render).
  if (pathTerakhir !== rute.path) {
    setPathTerakhir(rute.path)
    setBuka(false)
  }

  useEffect(() => {
    if (!buka) return
    const sebelumnya = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    document.documentElement.classList.add('menu-terbuka')

    const saatTombol = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setBuka(false)
        tombolRef.current?.focus()
      }
    }
    document.addEventListener('keydown', saatTombol)

    return () => {
      document.body.style.overflow = sebelumnya
      document.documentElement.classList.remove('menu-terbuka')
      document.removeEventListener('keydown', saatTombol)
    }
  }, [buka])

  const tutupMenu = () => setBuka(false)

  return (
    <header className="kepala-situs">
      <div className="wrap kepala-situs__isi">
        <a className="merek" href={hrefRute('/')} aria-label="Kanal Tajug, kembali ke beranda" onClick={tutupMenu}>
          <Logo className="merek__logo" />
          <span className="merek__teks">
            <span className="merek__nama">Kanal Tajug</span>
            <span className="merek__wilayah">Sudimampir · Balongan</span>
          </span>
        </a>

        <nav className="nav-utama" aria-label="Navigasi utama">
          {NAVIGASI.map((item) => {
            const aktif = apakahAktif(item.path, akar)
            return (
              <a
                key={item.path}
                href={hrefRute(item.path)}
                aria-current={aktif ? 'page' : undefined}
                className={aktif ? 'is-aktif' : undefined}
              >
                {item.label}
              </a>
            )
          })}
        </nav>

        <div className="kepala-situs__aksi">
          <a className="tombol tombol--kecil kepala-situs__kirim" href={hrefRute('/kirim')}>
            Kirim Kabar
          </a>
          <button
            ref={tombolRef}
            className="tombol-menu"
            type="button"
            aria-expanded={buka}
            aria-controls="menu-mobile"
            onClick={() => setBuka((nilai) => !nilai)}
          >
            <span className="tombol-menu__label">{buka ? 'Tutup' : 'Menu'}</span>
            <span className={`tombol-menu__ikon${buka ? ' tombol-menu__ikon--silang' : ''}`} aria-hidden="true">
              <span />
              <span />
            </span>
          </button>
        </div>
      </div>

      {buka && (
        <div className="menu-mobile" id="menu-mobile">
          <div className="wrap menu-mobile__isi">
            <nav aria-label="Menu navigasi seluler">
              <ol className="menu-mobile__daftar">
                {NAVIGASI.map((item, indeks) => {
                  const aktif = apakahAktif(item.path, akar)
                  return (
                    <li key={item.path}>
                      <a
                        href={hrefRute(item.path)}
                        aria-current={aktif ? 'page' : undefined}
                        className={aktif ? 'is-aktif' : undefined}
                        onClick={tutupMenu}
                      >
                        <span className="menu-mobile__nomor" aria-hidden="true">
                          {String(indeks + 1).padStart(2, '0')}
                        </span>
                        <span>{item.label}</span>
                      </a>
                    </li>
                  )
                })}
                <li>
                  <a href={hrefRute('/tentang')} onClick={tutupMenu}>
                    <span className="menu-mobile__nomor" aria-hidden="true">
                      08
                    </span>
                    <span>Tentang Kanal</span>
                  </a>
                </li>
                <li>
                  <a href={hrefRute('/kontak')} onClick={tutupMenu}>
                    <span className="menu-mobile__nomor" aria-hidden="true">
                      09
                    </span>
                    <span>Kontak</span>
                  </a>
                </li>
              </ol>
            </nav>

            <div className="menu-mobile__kaki">
              <a className="tombol tombol--penuh" href={hrefRute('/kirim')} onClick={tutupMenu}>
                Kirim Kabar
              </a>
              <p>{identitas.pernyataanIdentitas}</p>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}

/** Pita identitas tipis di atas kepala situs; ikut tergulir bersama halaman. */
export function Topbar() {
  return (
    <div className="topbar">
      <div className="wrap topbar__isi">
        <p>{identitas.pernyataanIdentitas}</p>
        <p className="topbar__kanan">Media warga · Balongan, Indramayu</p>
      </div>
    </div>
  )
}
