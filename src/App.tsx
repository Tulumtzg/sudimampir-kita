import { useEffect } from 'react'
import type { MouseEvent } from 'react'
import { Footer } from './components/Footer'
import { Header, Topbar } from './components/Header'
import { useAnimasiMuncul } from './hooks/useAnimasiMuncul'
import { useRute } from './hooks/useRute'
import type { Rute } from './hooks/useRute'
import { AgendaHalaman } from './pages/Agenda'
import { ArtikelHalaman } from './pages/Artikel'
import { Beranda } from './pages/Beranda'
import { Berita } from './pages/Berita'
import { Cerita } from './pages/Cerita'
import { GaleriHalaman } from './pages/Galeri'
import { Kirim } from './pages/Kirim'
import { Kontak } from './pages/Kontak'
import { NotFound } from './pages/NotFound'
import { ProfilDesa } from './pages/ProfilDesa'
import { Tentang } from './pages/Tentang'
import { UmkmHalaman } from './pages/Umkm'
import { UmkmDetail } from './pages/UmkmDetail'

function pilihHalaman(rute: Rute) {
  const { segmen } = rute
  const utama = segmen[0]

  if (!utama) return <Beranda />
  if (segmen.length > 2) return <NotFound />

  switch (utama) {
    case 'berita':
      if (segmen.length === 2) return <ArtikelHalaman slug={segmen[1]} />
      return <Berita />
    case 'cerita':
      if (segmen.length === 2) return <NotFound />
      return <Cerita />
    case 'umkm':
      if (segmen.length === 2) return <UmkmDetail slug={segmen[1]} />
      return <UmkmHalaman />
    case 'agenda':
      if (segmen.length !== 1) return <NotFound />
      return <AgendaHalaman />
    case 'galeri':
      if (segmen.length !== 1) return <NotFound />
      return <GaleriHalaman />
    case 'profil-desa':
      if (segmen.length !== 1) return <NotFound />
      return <ProfilDesa />
    case 'tentang':
      if (segmen.length !== 1) return <NotFound />
      return <Tentang />
    case 'kontak':
      if (segmen.length !== 1) return <NotFound />
      return <Kontak />
    case 'kirim':
      if (segmen.length !== 1) return <NotFound />
      return <Kirim />
    default:
      return <NotFound />
  }
}

function App() {
  const rute = useRute()
  const kunci = `${rute.path}?${rute.query.toString()}`
  useAnimasiMuncul(kunci)

  useEffect(() => {
    // Pindah halaman selalu mulai dari atas, tanpa animasi gulir meskipun CSS
    // memakai scroll-behavior: smooth untuk tautan di dalam halaman.
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [rute.path])

  function lewatiKeIsi(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault()
    const utama = document.getElementById('utama')
    if (!utama) return
    utama.focus({ preventScroll: true })
    utama.scrollIntoView({ block: 'start' })
  }

  return (
    <>
      <a className="lewati" href="#utama" onClick={lewatiKeIsi}>
        Langsung ke isi
      </a>

      <Topbar />
      <Header />

      <main id="utama" tabIndex={-1} key={rute.path}>
        {pilihHalaman(rute)}
      </main>

      <Footer />
    </>
  )
}

export default App
