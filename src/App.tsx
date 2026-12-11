import { Banner } from './components/Banner'
import { Footer } from './components/Footer'
import { Galeri } from './components/Galeri'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Kegiatan } from './components/Kegiatan'
import { Kontak } from './components/Kontak'
import { Potensi } from './components/Potensi'
import { Profil } from './components/Profil'

function App() {
  return (
    <>
      <a className="lewati" href="#utama">
        Langsung ke isi
      </a>

      <Banner />
      <Header />

      <main id="utama">
        <Hero />
        <Profil />
        <Potensi />
        <Kegiatan />
        <Galeri />
        <Kontak />
      </main>

      <Footer />
    </>
  )
}

export default App
