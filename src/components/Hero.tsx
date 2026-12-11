import { desa } from '../data'

export function Hero() {
  const { nama, kecamatan, kabupaten } = desa.desa

  return (
    <section className="hero" id="atas">
      <div className="wrap hero-inner">
        <div className="hero-text">
          <p className="kicker">
            Desa {nama} · Kecamatan {kecamatan} · {kabupaten}
          </p>
          <h1>
            Kabar dan potensi satu desa,
            <br />
            dalam satu tempat.
          </h1>
          <p className="lead">
            Halaman ini disusun warga untuk warga: kegiatan, potensi, dan hal-hal
            yang perlu diketahui bersama. Tanpa akun, tanpa aplikasi tambahan, dan
            tetap ringan dibuka dari sinyal apa adanya.
          </p>
          <div className="hero-aksi">
            <a className="tombol" href="#kegiatan">
              Lihat kegiatan
            </a>
            <a className="tombol tombol-garis" href="#profil">
              Kenali desa
            </a>
          </div>
        </div>

        <aside className="hero-catatan" aria-label="Keterangan situs">
          <p className="hero-catatan-judul">Situs warga</p>
          <p>
            Ini <strong>bukan</strong> situs resmi Pemerintah Desa {nama}. Isinya
            dikelola sukarela oleh warga, dan setiap angka sebaiknya dicek ke
            sumber resmi sebelum dipakai untuk keperluan administratif.
          </p>
        </aside>
      </div>
    </section>
  )
}
