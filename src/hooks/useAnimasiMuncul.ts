import { useEffect } from 'react'

type ElemenMuncul = HTMLElement

function siapTampil(el: ElemenMuncul) {
  const kotak = el.getBoundingClientRect()
  return kotak.top < window.innerHeight * 0.96 && kotak.bottom > 0
}

/**
 * Animasi muncul halus saat elemen ber-atribut `data-muncul` masuk viewport.
 *
 * - Kelas `animasi-siap` baru dipasang setelah JavaScript siap, sehingga konten
 *   tetap terlihat penuh bila JavaScript gagal.
 * - MutationObserver memastikan kartu hasil filter/pencarian yang baru dirender
 *   ikut teramati, tidak tertinggal dalam keadaan transparan.
 * - prefers-reduced-motion langsung menampilkan semuanya tanpa animasi.
 */
export function useAnimasiMuncul(kunci: string) {
  useEffect(() => {
    const akar = document.documentElement
    const kurangiGerak = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const adaObserver = typeof IntersectionObserver !== 'undefined'

    if (kurangiGerak || !adaObserver) {
      document.querySelectorAll<ElemenMuncul>('[data-muncul]').forEach((el) => el.classList.add('is-muncul'))
      return
    }

    akar.classList.add('animasi-siap')

    const pengamat = new IntersectionObserver(
      (entri) => {
        for (const item of entri) {
          if (item.isIntersecting) {
            item.target.classList.add('is-muncul')
            pengamat.unobserve(item.target)
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.06 },
    )

    const amati = (el: ElemenMuncul) => {
      if (el.classList.contains('is-muncul')) return
      if (siapTampil(el)) {
        el.classList.add('is-muncul')
      } else {
        pengamat.observe(el)
      }
    }

    const amatiPohon = (akarElemen: Element) => {
      if (akarElemen instanceof HTMLElement && akarElemen.matches('[data-muncul]')) amati(akarElemen)
      akarElemen.querySelectorAll<ElemenMuncul>('[data-muncul]:not(.is-muncul)').forEach(amati)
    }

    amatiPohon(document.body)

    const pengamatMutasi = new MutationObserver((mutasi) => {
      for (const perubahan of mutasi) {
        for (const simpul of perubahan.addedNodes) {
          if (simpul instanceof Element) amatiPohon(simpul)
        }
      }
    })
    pengamatMutasi.observe(document.body, { childList: true, subtree: true })

    return () => {
      pengamat.disconnect()
      pengamatMutasi.disconnect()
    }
  }, [kunci])
}
