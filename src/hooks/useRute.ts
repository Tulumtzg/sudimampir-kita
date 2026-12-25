import { useEffect, useState } from 'react'

export interface Rute {
  /** Path tanpa tanda pagar, diawali garis miring. Contoh: "/umkm". */
  path: string
  segmen: string[]
  query: URLSearchParams
  hash: string
}

function bacaHash(): Rute {
  const mentah = window.location.hash.replace(/^#/, '') || '/'
  const [bagianPath, ...sisa] = mentah.split('?')
  const query = new URLSearchParams(sisa.join('?'))
  const bersih = bagianPath.replace(/^\/+|\/+$/g, '')
  const segmen = bersih
    ? bersih.split('/').map((bagian) => {
        try {
          return decodeURIComponent(bagian)
        } catch {
          return bagian
        }
      })
    : []
  return {
    path: segmen.length ? `/${segmen.join('/')}` : '/',
    segmen,
    query,
    hash: mentah,
  }
}

/**
 * Router ringan berbasis hash agar situs statis tetap bekerja di subdomain
 * maupun subfolder GitHub Pages tanpa aturan rewrite server.
 */
export function useRute(): Rute {
  const [rute, setRute] = useState<Rute>(bacaHash)

  useEffect(() => {
    const saatBerubah = () => setRute(bacaHash())
    window.addEventListener('hashchange', saatBerubah)
    return () => window.removeEventListener('hashchange', saatBerubah)
  }, [])

  return rute
}

export function hrefRute(path: string): string {
  const bersih = path.startsWith('/') ? path : `/${path}`
  return `#${bersih}`
}
