const NAV = [
  { href: '#profil', label: 'Profil' },
  { href: '#potensi', label: 'Potensi' },
  { href: '#kegiatan', label: 'Kegiatan' },
  { href: '#galeri', label: 'Galeri' },
  { href: '#kontak', label: 'Kontak' },
]

export function Header() {
  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <a className="brand" href="#atas">
          <span className="brand-mark" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          <span className="brand-text">
            <strong>Sudimampir Kita</strong>
            <small>Desa Sudimampir, Balongan</small>
          </span>
        </a>

        <nav className="nav" aria-label="Bagian halaman">
          {NAV.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
