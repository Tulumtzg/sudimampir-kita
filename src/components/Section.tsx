import type { ReactNode } from 'react'

interface SectionProps {
  id: string
  kicker: string
  judul: ReactNode
  ringkas?: string
  aksi?: ReactNode
  nada?: 'terang' | 'putih' | 'gelap'
  className?: string
  children: ReactNode
}

/** Bagian editorial dengan kepala bagian yang konsisten di seluruh kanal. */
export function Section({
  id,
  kicker,
  judul,
  ringkas,
  aksi,
  nada = 'terang',
  className,
  children,
}: SectionProps) {
  return (
    <section
      id={id}
      className={`bagian bagian--${nada}${className ? ` ${className}` : ''}`}
      aria-labelledby={`${id}-judul`}
    >
      <div className="wrap">
        <header className="kepala-bagian" data-muncul>
          <div className="kepala-bagian__utama">
            <p className="kicker">{kicker}</p>
            <h2 id={`${id}-judul`}>{judul}</h2>
            {ringkas && <p className="kepala-bagian__ringkas">{ringkas}</p>}
          </div>
          {aksi && <div className="kepala-bagian__aksi">{aksi}</div>}
        </header>
        {children}
      </div>
    </section>
  )
}
