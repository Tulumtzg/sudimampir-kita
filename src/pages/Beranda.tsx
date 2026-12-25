import { ArtikelRingkas } from '../components/ArtikelRingkas'
import { ArtikelUtama } from '../components/ArtikelUtama'
import { DaftarAgenda } from '../components/DaftarAgenda'
import { EmptyState } from '../components/EmptyState'
import { Foto } from '../components/Foto'
import { GaleriMosaik } from '../components/GaleriMosaik'
import { IkonPanah } from '../components/IkonPanah'
import { KartuArtikel } from '../components/KartuArtikel'
import { KartuProduk } from '../components/KartuProduk'
import { SampulIlustrasi } from '../components/SampulIlustrasi'
import { Section } from '../components/Section'
import { TautanPanah } from '../components/TautanPanah'
import { hrefRute } from '../hooks/useRute'
import { useDokumen } from '../hooks/useDokumen'
import {
  agendaMendatang,
  artikelPendamping,
  artikelUnggulan,
  daftarArtikel,
  daftarKategoriUmkm,
  galeriBerfoto,
  identitas,
  produkPilihan,
  RUBRIK_CERITA,
} from '../lib/konten'
import { formatTanggal } from '../lib/tanggal'

const RUBRIK_CERITA_TAMPIL = [
  {
    nomor: '01',
    judul: 'Profil warga',
    isi: 'Kisah orang-orang yang menjalani hari di Sudimampir: pekerjaan, kebiasaan, dan hal kecil yang membentuk kampung.',
  },
  {
    nomor: '02',
    judul: 'Cerita pelaku usaha',
    isi: 'Perjalanan warga yang merintis usaha: dari dapur rumah, lapak kecil, hingga ladang dan bengkel.',
  },
  {
    nomor: '03',
    judul: 'Budaya & aktivitas',
    isi: 'Tradisi, kesenian, kegiatan bersama, dan cara warga merawat kebersamaan dari masa ke masa.',
  },
]

export function Beranda() {
  useDokumen('Kanal Tajug — Media Digital Masyarakat Sudimampir', identitas.deskripsi)

  const utama = artikelUnggulan()
  const pendamping = artikelPendamping(utama, 3)
  const produk = produkPilihan(6)
  const kategoriUmkm = daftarKategoriUmkm()
  const cerita = daftarArtikel({ rubrik: RUBRIK_CERITA, batas: 3 })
  const agenda = agendaMendatang(3)
  const foto = galeriBerfoto(5)
  const tautanPublikasi = utama ? hrefRute(`/berita/${utama.slug}`) : null

  return (
    <>
      {/* A. Hero editorial */}
      <section className="hero" aria-labelledby="hero-judul">
        <div className="wrap hero__isi">
          <div className="hero__teks">
            <p className="kicker">Media digital masyarakat Sudimampir</p>
            <h1 id="hero-judul" className="hero__judul">
              <span>Suara kampung.</span>
              <em>Cerita yang tumbuh.</em>
            </h1>
            <p className="hero__pengantar">
              Kanal informasi warga, ruang promosi UMKM, catatan kegiatan, dan dokumentasi budaya
              Sudimampir, Kecamatan Balongan, Indramayu. Dikelola terbuka oleh {identitas.inisiator}{' '}
              bersama masyarakat.
            </p>

            <div className="hero__aksi">
              {utama && tautanPublikasi ? (
                <a className="tombol" href={tautanPublikasi}>
                  Baca publikasi terbaru <IkonPanah />
                </a>
              ) : (
                <a className="tombol" href={hrefRute('/berita')}>
                  Lihat ruang berita <IkonPanah />
                </a>
              )}
              <a className="tombol tombol--garis" href={hrefRute('/tentang')}>
                Kenali Kanal Tajug
              </a>
            </div>

            {utama && tautanPublikasi ? (
              <p className="hero__publikasi">
                Publikasi terbaru:{' '}
                <a href={tautanPublikasi}>{utama.judul}</a>
                <span aria-hidden="true"> · </span>
                <time dateTime={utama.tanggal}>{formatTanggal(utama.tanggal)}</time>
              </p>
            ) : (
              <p className="hero__publikasi hero__publikasi--kosong">
                Publikasi terbaru akan tampil di sini begitu redaksi menerbitkan tulisan pertama.
              </p>
            )}

            <dl className="hero__data">
              <div>
                <dt>Wilayah</dt>
                <dd>
                  Desa {identitas.wilayah.desa}, Kec. {identitas.wilayah.kecamatan},{' '}
                  {identitas.wilayah.kabupaten}
                </dd>
              </div>
              <div>
                <dt>Fokus</dt>
                <dd>Berita · UMKM · Cerita · Agenda · Budaya</dd>
              </div>
              <div>
                <dt>Inisiator</dt>
                <dd>{identitas.inisiator}</dd>
              </div>
            </dl>
          </div>

          <div className="hero__sampul">
            <figure className="sampul" data-muncul>
              {utama && tautanPublikasi ? (
                <>
                  <a className="sampul__foto" href={tautanPublikasi} tabIndex={-1} aria-hidden="true">
                    <Foto
                      src={utama.foto}
                      alt={utama.fotoAlt ?? utama.judul}
                      rasio="4 / 5"
                      prioritas
                      labelKosong="Foto utama belum tersedia"
                    />
                  </a>
                  <figcaption className="sampul__catatan">
                    <span className="sampul__label">Liputan utama</span>
                    <span className="sampul__kutip">{utama.judul}</span>
                  </figcaption>
                </>
              ) : (
                <>
                  <div className="sampul__gambar">
                    <SampulIlustrasi />
                    <span className="sampul__cap">Sudimampir · Balongan</span>
                  </div>
                  <figcaption className="sampul__catatan">
                    <span className="sampul__label">Ilustrasi</span>
                    <span>
                      Suasana kampung Sudimampir. Foto dokumentasi warga akan tampil di ruang ini.
                    </span>
                  </figcaption>
                </>
              )}
            </figure>
          </div>
        </div>
      </section>

      {/* B. Berita utama */}
      <Section
        id="berita"
        kicker="01 — Berita utama"
        judul="Kabar dari Sudimampir"
        ringkas="Peristiwa, informasi warga, dan liputan kegiatan yang perlu diketahui bersama."
        aksi={<TautanPanah href={hrefRute('/berita')}>Indeks berita</TautanPanah>}
      >
        {utama ? (
          <div className="beranda-berita">
            <ArtikelUtama artikel={utama} />
            {pendamping.length > 0 ? (
              <div className="beranda-berita__pendamping">
                <p className="label-kecil">Ikuti juga</p>
                {pendamping.map((artikel, indeks) => (
                  <ArtikelRingkas key={artikel.id} artikel={artikel} nomor={indeks + 2} />
                ))}
              </div>
            ) : (
              <div className="beranda-berita__catatan">
                <p className="label-kecil">Baru satu publikasi</p>
                <p>
                  Tulisan berikutnya akan tampil di sini. Punya kabar atau cerita dari Sudimampir?
                  Kirim ke redaksi.
                </p>
                <TautanPanah href={hrefRute('/berita')}>Buka indeks berita</TautanPanah>
              </div>
            )}
          </div>
        ) : (
          <EmptyState
            label="Ruang publikasi"
            judul="Ruang berita masih tenang."
            isi={
              <p>
                Belum ada berita atau cerita yang diterbitkan. Kanal Tajug tidak mengisi ruang ini
                dengan berita contoh: setiap tulisan menunggu kabar, data, dan foto yang benar-benar
                berasal dari Sudimampir.
              </p>
            }
            aksi={{ label: 'Kirim kabar pertama', href: hrefRute('/kirim?jenis=berita') }}
            aksiSekunder={{ label: 'Kenali cara kerja redaksi', href: hrefRute('/tentang') }}
            besar
          />
        )}
      </Section>

      {/* C. Ruang UMKM */}
      <Section
        id="umkm"
        nada="gelap"
        kicker="02 — Ruang UMKM"
        judul="Usaha warga, dikenali lebih dekat."
        ringkas="Katalog produk dan jasa warga Sudimampir. Setiap usaha terhubung langsung ke pemiliknya lewat WhatsApp bila diizinkan."
        aksi={
          <TautanPanah href={hrefRute('/umkm')} terang>
            Buka katalog
          </TautanPanah>
        }
      >
        {produk.length > 0 ? (
          <>
            <div className="kisi-produk">
              {produk.map((item) => (
                <KartuProduk key={`${item.usaha.id}-${item.produk?.id ?? 'usaha'}`} item={item} gelap />
              ))}
            </div>
            <div className="umkm-kategori-strip">
              <p className="label-kecil label-kecil--terang">Jelajahi kategori</p>
              <ul>
                {kategoriUmkm.map((kategori) => (
                  <li key={kategori.id}>
                    <a href={hrefRute(`/umkm?kategori=${kategori.id}`)}>{kategori.nama}</a>
                  </li>
                ))}
              </ul>
            </div>
          </>
        ) : (
          <div className="umkm-kosong">
            <div className="umkm-kosong__teks" data-muncul>
              <p className="umkm-kosong__judul">Daftar usaha belum diisi.</p>
              <p>
                Ruang ini disiapkan untuk kuliner, makanan kemasan, hasil bumi, kerajinan, fesyen,
                hingga jasa warga. Belum ada usaha yang mendaftar, dan kami tidak menampilkan produk
                atau harga contoh.
              </p>
              <div className="umkm-kosong__aksi">
                <a className="tombol tombol--terakota" href={hrefRute('/kirim?jenis=umkm')}>
                  Daftarkan usaha
                </a>
                <a className="tombol tombol--garis-terang" href={hrefRute('/umkm')}>
                  Lihat halaman katalog
                </a>
              </div>
              <p className="umkm-kosong__catatan">
                Pemilik usaha menentukan sendiri apakah nomor WhatsApp boleh ditampilkan.
              </p>
            </div>

            <div className="umkm-kategori" data-muncul>
              <p className="label-kecil label-kecil--terang">Kategori yang tersedia</p>
              <ol className="umkm-kategori__daftar">
                {kategoriUmkm.map((kategori, indeks) => (
                  <li key={kategori.id}>
                    <a href={hrefRute(`/umkm?kategori=${kategori.id}`)}>
                      <span className="umkm-kategori__nomor">
                        {String(indeks + 1).padStart(2, '0')}
                      </span>
                      <span className="umkm-kategori__nama">{kategori.nama}</span>
                      <IkonPanah className="umkm-kategori__panah" />
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        )}
      </Section>

      {/* D. Cerita Sudimampir */}
      <Section
        id="cerita"
        kicker="03 — Cerita Sudimampir"
        judul="Warga, usaha, dan kebiasaan yang tumbuh."
        ringkas="Profil warga, perjalanan pelaku usaha, serta budaya dan aktivitas yang membuat Sudimampir terasa hidup."
        aksi={<TautanPanah href={hrefRute('/cerita')}>Semua cerita</TautanPanah>}
      >
        {cerita.length > 0 ? (
          <div className="kisi-artikel">
            {cerita.map((artikel) => (
              <KartuArtikel key={artikel.id} artikel={artikel} />
            ))}
          </div>
        ) : (
          <div className="cerita-kosong">
            <div className="cerita-rubrik">
              {RUBRIK_CERITA_TAMPIL.map((rubrik) => (
                <article className="cerita-rubrik__kolom" key={rubrik.nomor} data-muncul>
                  <span className="cerita-rubrik__nomor" aria-hidden="true">
                    {rubrik.nomor}
                  </span>
                  <h3>{rubrik.judul}</h3>
                  <p>{rubrik.isi}</p>
                  <p className="cerita-rubrik__status">Belum ada cerita terbit.</p>
                </article>
              ))}
            </div>
            <div className="cerita-kosong__kaki" data-muncul>
              <p>
                Cerita yang baik dimulai dari warga sendiri. Sampaikan usulan tokoh, usaha, atau
                tradisi yang layak didokumentasikan.
              </p>
              <a className="tombol" href={hrefRute('/kirim?jenis=berita')}>
                Usulkan cerita
              </a>
            </div>
          </div>
        )}
      </Section>

      {/* E. Agenda masyarakat */}
      <Section
        id="agenda"
        nada="putih"
        kicker="04 — Agenda masyarakat"
        judul="Agenda masyarakat"
        ringkas="Kegiatan mendatang warga Sudimampir: tanggal, lokasi, dan keterangan yang bisa diikuti."
        aksi={<TautanPanah href={hrefRute('/agenda')}>Buka agenda</TautanPanah>}
      >
        {agenda.length > 0 ? (
          <DaftarAgenda daftar={agenda} />
        ) : (
          <EmptyState
            label="Agenda mendatang"
            judul="Belum ada agenda yang dicatat."
            isi={
              <p>
                Kegiatan warga seperti kerja bakti, posyandu, pengajian, atau musyawarah akan tampil
                di sini setelah tanggal dan lokasinya dipastikan. Tidak ada jadwal contoh yang kami
                tampilkan.
              </p>
            }
            aksi={{ label: 'Kirim jadwal kegiatan', href: hrefRute('/kirim?jenis=agenda') }}
          />
        )}
      </Section>

      {/* F. Galeri visual */}
      <Section
        id="galeri"
        kicker="05 — Galeri visual"
        judul="Dokumentasi Sudimampir"
        ringkas="Catatan visual kehidupan desa: kegiatan warga, budaya, dan keseharian yang dipotret dengan izin."
        aksi={<TautanPanah href={hrefRute('/galeri')}>Galeri lengkap</TautanPanah>}
      >
        {foto.length > 0 ? (
          <GaleriMosaik daftar={foto} />
        ) : (
          <div className="galeri-kosong" data-muncul>
            <div className="galeri-kosong__kutip">
              <p className="kicker">Galeri dokumentasi</p>
              <p className="galeri-kosong__kalimat">Setiap kampung punya wajah yang layak dikenang.</p>
            </div>
            <div className="galeri-kosong__isi">
              <p className="galeri-kosong__judul">Bingkai foto masih menunggu cerita.</p>
              <p>
                Belum ada foto dokumentasi yang diterbitkan di Kanal Tajug. Galeri ini akan diisi foto
                asli warga Sudimampir — bukan foto stok — lengkap dengan judul, lokasi, dan keterangan
                singkat.
              </p>
              <div className="galeri-kosong__aksi">
                <a className="tombol tombol--terakota" href={hrefRute('/kirim?jenis=dokumentasi')}>
                  Kirim dokumentasi
                </a>
                <a className="tombol tombol--garis-terang" href={hrefRute('/galeri')}>
                  Buka halaman galeri
                </a>
              </div>
            </div>
          </div>
        )}
      </Section>
    </>
  )
}
