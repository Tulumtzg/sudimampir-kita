import { IkonPanah } from '../components/IkonPanah'
import { PageIntro } from '../components/PageIntro'
import { hrefRute } from '../hooks/useRute'
import { useDokumen } from '../hooks/useDokumen'
import { identitas } from '../lib/konten'

const FOKUS = [
  {
    judul: 'Informasi dan berita warga',
    isi: 'Kabar peristiwa, layanan, dan hal-hal yang perlu diketahui bersama, dengan sumber yang jelas.',
  },
  {
    judul: 'Promosi UMKM lokal',
    isi: 'Katalog produk dan jasa warga yang bisa dihubungi langsung tanpa perantara pembayaran daring.',
  },
  {
    judul: 'Publikasi kegiatan',
    isi: 'Agenda mendatang serta liputan kegiatan yang terbuka untuk masyarakat.',
  },
  {
    judul: 'Dokumentasi budaya dan kehidupan desa',
    isi: 'Catatan visual dan cerita tentang tradisi, kebiasaan, dan keseharian warga Sudimampir.',
  },
  {
    judul: 'Pengenalan potensi Sudimampir',
    isi: 'Profil wilayah dan gambaran potensi desa yang bersumber dari data yang dapat diperiksa.',
  },
]

const PRINSIP = [
  'Tidak menerbitkan berita, usaha, harga, agenda, atau angka rekaan. Bila data belum ada, ruang dibiarkan kosong dengan keterangan yang jujur.',
  'Menuliskan sumber data dan mengoreksi kekeliruan begitu ditemukan.',
  'Mencantumkan nomor WhatsApp atau kontak pribadi hanya dengan izin pemiliknya.',
  'Memakai foto dokumentasi asli warga, bukan foto stok, dan menghormati izin orang yang tampak di dalamnya.',
  'Memisahkan informasi editorial dari kepentingan politik atau promosi berbayar yang tidak jelas.',
]

export function Tentang() {
  useDokumen('Tentang Kanal Tajug', identitas.deskripsi)

  return (
    <>
      <PageIntro
        kicker="Tentang kanal"
        judul="Media digital yang tumbuh dari kampung."
        lead={identitas.pernyataanIdentitas}
      />

      <section className="bagian bagian--terang" aria-label="Penjelasan Kanal Tajug">
        <div className="wrap tentang-tata">
          <div className="tentang-utama" data-muncul>
            <p className="tentang-pembuka">
              Kanal Tajug adalah media digital independen untuk masyarakat Desa {identitas.wilayah.desa},
              Kecamatan {identitas.wilayah.kecamatan}, Kabupaten {identitas.wilayah.kabupaten}. Kanal ini
              disiapkan sebagai ruang bersama untuk saling memberi kabar, memperkenalkan usaha warga, dan
              merawat ingatan tentang kampung.
            </p>
            <p>
              Kanal Tajug diinisiasi oleh {identitas.inisiator} dan dikelola secara sukarela. Isi situs
              bertumbuh dari kiriman warga: kabar yang benar-benar terjadi, produk yang benar-benar dijual,
              kegiatan yang benar-benar berlangsung, dan dokumentasi yang benar-benar dipotret di Sudimampir.
            </p>

            <h2>Apa yang dimuat</h2>
            <ul className="daftar-nilai">
              {FOKUS.map((item) => (
                <li key={item.judul}>
                  <strong>{item.judul}.</strong> {item.isi}
                </li>
              ))}
            </ul>

            <h2>Prinsip editorial</h2>
            <ol className="daftar-nilai daftar-nilai--nomor">
              {PRINSIP.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ol>

            <h2>Bukan situs resmi pemerintah desa</h2>
            <p>{identitas.catatanIndependensi}</p>
            <p>
              Untuk keperluan administratif — surat-menyurat, pengurusan berkas kependudukan, atau
              informasi resmi desa — tetap rujuk kantor desa dan instansi pemerintah terkait. Halaman
              profil desa di kanal ini memuat data pembanding dengan sumber yang dicantumkan.
            </p>

            <h2>Inisiator</h2>
            <p>
              {identitas.inisiator} adalah inisiator dan pengelola teknis Kanal Tajug. Identitas kanal ini
              tidak mewakili lembaga lain dan tidak dimiliki oleh pemerintah desa maupun partai politik.
            </p>
          </div>

          <aside className="tentang-sisi" aria-label="Ringkasan identitas dan ajakan">
            <div className="kotak-info" data-muncul>
              <p className="label-kecil">Identitas kanal</p>
              <p className="kotak-info__judul">Kanal Tajug</p>
              <dl className="kotak-info__daftar">
                <div>
                  <dt>Wilayah</dt>
                  <dd>
                    Desa {identitas.wilayah.desa}, Kec. {identitas.wilayah.kecamatan}, {identitas.wilayah.kabupaten}
                  </dd>
                </div>
                <div>
                  <dt>Inisiator</dt>
                  <dd>{identitas.inisiator}</dd>
                </div>
                <div>
                  <dt>Status</dt>
                  <dd>Media digital independen, bukan situs resmi desa</dd>
                </div>
              </dl>
            </div>

            <div className="kotak-info kotak-info--gelap" data-muncul>
              <p className="label-kecil label-kecil--terang">Ikut mengisi</p>
              <p className="kotak-info__judul">Punya kabar, usaha, atau dokumentasi?</p>
              <p>
                Kirim usulan publikasi ke redaksi. Setiap kiriman diperiksa kelengkapan data dan izinnya
                sebelum diterbitkan.
              </p>
              <a className="tombol tombol--terakota" href={hrefRute('/kirim')}>
                Kirim Kabar
              </a>
              <a className="tautan-panah tautan-panah--terang" href={hrefRute('/kontak')}>
                <span>Lihat kanal kontak</span>
                <IkonPanah className="tautan-panah__panah" />
              </a>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}
