import { useState } from 'react'
import type { CSSProperties } from 'react'
import { urlFoto } from '../lib/format'

interface FotoProps {
  src: string | null | undefined
  alt: string
  rasio?: string
  prioritas?: boolean
  className?: string
  labelKosong?: string
  posisi?: string
}

/**
 * Pembungkus foto dengan rasio tetap, lazy loading, dan fallback yang jujur
 * ketika berkas foto belum tersedia atau gagal dimuat.
 */
export function Foto({
  src,
  alt,
  rasio = '4 / 3',
  prioritas = false,
  className,
  labelKosong = 'Foto belum tersedia',
  posisi,
}: FotoProps) {
  const [gagalUrl, setGagalUrl] = useState<string | null>(null)
  const url = urlFoto(src)
  const gagal = url !== null && gagalUrl === url
  const gaya: CSSProperties = { aspectRatio: rasio }
  const kelas = `foto${className ? ` ${className}` : ''}`

  if (!url || gagal) {
    return (
      <div className={`${kelas} foto--kosong`} style={gaya} role="img" aria-label={`${alt}. ${labelKosong}.`}>
        <span className="foto__kosong-label">{labelKosong}</span>
        <span className="foto__kosong-catatan">Dokumentasi warga menyusul</span>
      </div>
    )
  }

  return (
    <div className={kelas} style={gaya}>
      <img
        src={url}
        alt={alt}
        loading={prioritas ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={prioritas ? 'high' : 'auto'}
        onError={() => setGagalUrl(url)}
        style={posisi ? { objectPosition: posisi } : undefined}
      />
    </div>
  )
}
