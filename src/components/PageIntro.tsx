import type { ReactNode } from 'react'

interface PageIntroProps {
  kicker: string
  judul: string
  lead?: ReactNode
  children?: ReactNode
}

/** Kepala halaman untuk halaman selain beranda. */
export function PageIntro({ kicker, judul, lead, children }: PageIntroProps) {
  return (
    <header className="kepala-halaman">
      <div className="wrap">
        <p className="kicker">{kicker}</p>
        <h1>{judul}</h1>
        {lead && <div className="kepala-halaman__lead">{lead}</div>}
        {children}
      </div>
    </header>
  )
}
