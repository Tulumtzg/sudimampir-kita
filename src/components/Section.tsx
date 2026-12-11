import type { ReactNode } from 'react'

interface Props {
  id: string
  nomor: string
  judul: string
  ringkas?: string
  children: ReactNode
}

export function Section({ id, nomor, judul, ringkas, children }: Props) {
  return (
    <section id={id} className="section" aria-labelledby={`${id}-judul`}>
      <div className="wrap">
        <header className="section-head">
          <p className="section-nomor" aria-hidden="true">
            {nomor}
          </p>
          <h2 id={`${id}-judul`}>{judul}</h2>
          {ringkas && <p className="section-ringkas">{ringkas}</p>}
        </header>
        {children}
      </div>
    </section>
  )
}
