import type { ReactNode } from 'react'

interface Aksi {
  label: string
  href?: string
  onClick?: () => void
  eksternal?: boolean
}

interface EmptyStateProps {
  label?: string
  judul: string
  isi: ReactNode
  aksi?: Aksi
  aksiSekunder?: Aksi
  nada?: 'terang' | 'gelap'
  besar?: boolean
  className?: string
}

function TombolAksi({ aksi, sekunder = false }: { aksi: Aksi; sekunder?: boolean }) {
  const kelas = `tombol${sekunder ? ' tombol--garis' : ''}`
  if (aksi.href) {
    const target = aksi.eksternal ? '_blank' : undefined
    return (
      <a className={kelas} href={aksi.href} target={target} rel={aksi.eksternal ? 'noreferrer' : undefined}>
        {aksi.label}
      </a>
    )
  }
  return (
    <button className={kelas} type="button" onClick={aksi.onClick}>
      {aksi.label}
    </button>
  )
}

/**
 * Keadaan kosong yang dirancang sebagai bagian dari editorial, bukan kotak
 * error. Dipakai ketika data belum tersedia atau pencarian tidak menemukan hasil.
 */
export function EmptyState({
  label = 'Ruang tersedia',
  judul,
  isi,
  aksi,
  aksiSekunder,
  nada = 'terang',
  besar = false,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={`kosong-konten kosong-konten--${nada}${besar ? ' kosong-konten--besar' : ''}${className ? ` ${className}` : ''}`}
      data-muncul
    >
      <p className="kicker">{label}</p>
      <p className="kosong-konten__judul">{judul}</p>
      <div className="kosong-konten__isi">{isi}</div>
      {(aksi || aksiSekunder) && (
        <div className="kosong-konten__aksi">
          {aksi && <TombolAksi aksi={aksi} />}
          {aksiSekunder && <TombolAksi aksi={aksiSekunder} sekunder />}
        </div>
      )}
    </div>
  )
}
