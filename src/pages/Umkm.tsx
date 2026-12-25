import { useEffect, useState } from 'react'
import { EmptyState } from '../components/EmptyState'
import { KartuProduk } from '../components/KartuProduk'
import { PageIntro } from '../components/PageIntro'
import { hrefRute, useRute } from '../hooks/useRute'
import { useDokumen } from '../hooks/useDokumen'
import {
  daftarKategoriUmkm,
  katalogUmkm,
  labelKategoriUmkm,
} from '../lib/konten'

export function UmkmHalaman() {
  useDokumen(
    'Ruang UMKM',
    'Katalog produk dan usaha warga Sudimampir, Kecamatan Balongan, Indramayu. Cari produk, saring kategori, dan hubungi penjual langsung.',
  )

  const rute = useRute()
  const kategoriUmkm = daftarKategoriUmkm()
  const idSah = kategoriUmkm.map((item) => item.id)

  const [kategoriAktif, setKategoriAktif] = useState<string>(() => {
    const dariUrl = rute.query.get('kategori')
    return dariUrl && idSah.includes(dariUrl) ? dariUrl : 'semua'
  })
  const [kueri, setKueri] = useState<string>(() => rute.query.get('q') ?? '')

  // Sinkronkan bila query hash berubah dari tautan luar (mis. tautan kategori).
  const [hashTerakhir, setHashTerakhir] = useState(rute.hash)
  if (hashTerakhir !== rute.hash) {
    setHashTerakhir(rute.hash)
    const idValid = daftarKategoriUmkm().map((item) => item.id)
    const kategoriUrl = rute.query.get('kategori')
    setKategoriAktif(kategoriUrl && idValid.includes(kategoriUrl) ? kategoriUrl : 'semua')
    setKueri(rute.query.get('q') ?? '')
  }

  // Simpan saringan di URL agar bisa dibagikan atau dibuka kembali.
  useEffect(() => {
    const params = new URLSearchParams()
    if (kategoriAktif !== 'semua') params.set('kategori', kategoriAktif)
    const kueriBersih = kueri.trim()
    if (kueriBersih) params.set('q', kueriBersih)
    const query = params.toString()
    window.history.replaceState(null, '', `#/umkm${query ? `?${query}` : ''}`)
  }, [kategoriAktif, kueri])

  const semuaItem = katalogUmkm()
  const hasil = katalogUmkm({ q: kueri, kategoriId: kategoriAktif })
  const adaData = semuaItem.length > 0
  const adaSaringan = kategoriAktif !== 'semua' || kueri.trim() !== ''
  const namaKategoriAktif = labelKategoriUmkm(kategoriAktif)

  function hapusSaringan() {
    setKategoriAktif('semua')
    setKueri('')
  }

  let ringkasanHasil = 'Belum ada data usaha'
  if (adaData) {
    ringkasanHasil = `${hasil.length} hasil`
    if (adaSaringan) ringkasanHasil += ` · saringan aktif${kategoriAktif !== 'semua' ? `: ${namaKategoriAktif}` : ''}`
  }

  return (
    <>
      <PageIntro
        kicker="Ruang UMKM"
        judul="Usaha warga, dikenali lebih dekat."
        lead="Katalog produk dan jasa warga Sudimampir. Cari produk atau saring kategori, lalu hubungi penjual langsung lewat WhatsApp bila pemilik mencantumkan nomornya."
      />

      <section className="bagian bagian--terang bagian--katalog" aria-labelledby="katalog-judul">
        <div className="wrap">
          <div className="katalog-alat">
            <div className="katalog-cari">
              <label htmlFor="cari-umkm">Cari produk, usaha, atau lokasi</label>
              <div className="katalog-cari__kotak">
                <input
                  id="cari-umkm"
                  type="search"
                  value={kueri}
                  onChange={(event) => setKueri(event.target.value)}
                  placeholder="Tulis nama produk, usaha, atau lokasi"
                  autoComplete="off"
                />
                {kueri && (
                  <button
                    type="button"
                    className="katalog-cari__hapus"
                    onClick={() => setKueri('')}
                    aria-label="Hapus kata pencarian"
                  >
                    Hapus
                  </button>
                )}
              </div>
            </div>

            <div className="katalog-saring" role="group" aria-label="Saring kategori UMKM">
              <button
                type="button"
                className="penyaring__tombol"
                aria-pressed={kategoriAktif === 'semua'}
                onClick={() => setKategoriAktif('semua')}
              >
                Semua <span className="penyaring__jumlah">{semuaItem.length}</span>
              </button>
              {kategoriUmkm.map((kategori) => {
                const jumlah = semuaItem.filter((item) => item.usaha.kategori === kategori.id).length
                return (
                  <button
                    key={kategori.id}
                    type="button"
                    className="penyaring__tombol"
                    aria-pressed={kategoriAktif === kategori.id}
                    onClick={() => setKategoriAktif(kategori.id)}
                    title={kategori.deskripsi}
                  >
                    {kategori.nama} <span className="penyaring__jumlah">{jumlah}</span>
                  </button>
                )
              })}
            </div>
          </div>

          <div className="katalog-hasil">
            <h2 id="katalog-judul">Daftar usaha dan produk</h2>
            <p role="status" aria-live="polite">
              {ringkasanHasil}
            </p>
          </div>

          {hasil.length > 0 ? (
            <div className="kisi-produk">
              {hasil.map((item) => (
                <KartuProduk key={`${item.usaha.id}-${item.produk?.id ?? 'usaha'}`} item={item} />
              ))}
            </div>
          ) : !adaData ? (
            <EmptyState
              label="Katalog UMKM"
              judul="Belum ada usaha yang terdaftar."
              isi={
                <p>
                  Ruang UMKM belum berisi data. Kami tidak menampilkan nama usaha, produk, atau harga
                  contoh. Pemilik usaha warga Sudimampir dapat mengajukan pendaftaran agar usahanya
                  dikenali warga lain, lengkap dengan foto produk dan kontak yang diizinkan.
                </p>
              }
              besar
              aksi={{ label: 'Daftarkan usaha', href: hrefRute('/kirim?jenis=umkm') }}
              aksiSekunder={{ label: 'Tentang Kanal Tajug', href: hrefRute('/tentang') }}
            />
          ) : (
            <EmptyState
              label="Tidak ada hasil"
              judul="Belum ada yang cocok dengan pencarianmu."
              isi={
                <p>
                  Coba kata kunci lain atau hapus saringan kategori.
                  {kategoriAktif !== 'semua'
                    ? ` Kategori yang sedang aktif: ${namaKategoriAktif}.`
                    : ''}
                </p>
              }
              aksi={{ label: 'Hapus semua saringan', onClick: hapusSaringan }}
            />
          )}
        </div>
      </section>
    </>
  )
}
