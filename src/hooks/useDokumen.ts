import { useEffect } from 'react'
import { situs } from '../data'

function perbaruiMeta(selector: string, isi: string) {
  let elemen = document.head.querySelector<HTMLMetaElement>(selector)
  if (!elemen) {
    elemen = document.createElement('meta')
    const cocokProperty = /property="([^"]+)"/.exec(selector)
    const cocokName = /name="([^"]+)"/.exec(selector)
    if (cocokProperty) elemen.setAttribute('property', cocokProperty[1])
    else if (cocokName) elemen.setAttribute('name', cocokName[1])
    document.head.appendChild(elemen)
  }
  elemen.setAttribute('content', isi)
}

/**
 * Memperbarui judul tab dan metadata deskripsi untuk setiap halaman.
 * Judul otomatis memakai pola "Judul — Kanal Tajug".
 */
export function useDokumen(judul: string, deskripsi?: string) {
  useEffect(() => {
    const judulLengkap = judul.includes(situs.nama) ? judul : `${judul} — ${situs.nama}`
    document.title = judulLengkap
    perbaruiMeta('meta[property="og:title"]', judulLengkap)
    if (deskripsi) {
      perbaruiMeta('meta[name="description"]', deskripsi)
      perbaruiMeta('meta[property="og:description"]', deskripsi)
      perbaruiMeta('meta[name="twitter:description"]', deskripsi)
    }
  }, [judul, deskripsi])
}
