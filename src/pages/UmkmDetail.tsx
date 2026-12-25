import { Breadcrumb } from '../components/Breadcrumb'
import { EmptyState } from '../components/EmptyState'
import { Foto } from '../components/Foto'
import { IkonPanah } from '../components/IkonPanah'
import { TautanPanah } from '../components/TautanPanah'
import { hrefRute } from '../hooks/useRute'
import { useDokumen } from '../hooks/useDokumen'
import {
  alamatUsaha,
  formatRupiah,
  labelKetersediaan,
  tautanWhatsApp,
} from '../lib/format'
import {
  cariKategoriUmkm,
  cariUmkm,
  labelKategoriUmkm,
  usahaLain,
} from '../lib/konten'
import { formatTanggal } from '../lib/tanggal'
import type { StatusUsaha } from '../types/konten'
import { NotFound } from './NotFound'

const LABEL_STATUS_USAHA: Record<StatusUsaha, string> = {
  aktif: 'Usaha aktif',
  'tutup-sementara': 'Tutup sementara',
  tutup: 'Tidak beroperasi',
}

export function UmkmDetail({ slug }: { slug: string }) {
  const usaha = cariUmkm(slug)

  useDokumen(
    usaha ? `${usaha.namaUsaha} — Ruang UMKM` : 'Usaha tidak ditemukan',
    usaha?.deskripsi ?? 'Data usaha yang kamu cari tidak tersedia di Ruang UMKM Kanal Tajug.',
  )

  if (!usaha) {
    return (
      <NotFound
        judul="Usaha tidak ditemukan"
        pesan="Data usaha ini belum tersedia atau tautannya sudah berubah. Lihat katalog Ruang UMKM untuk usaha warga lainnya."
      />
    )
  }

  const kategori = cariKategoriUmkm(usaha.kategori)
  const namaKategori = kategori?.nama ?? labelKategoriUmkm(usaha.kategori)
  const lokasi = alamatUsaha(usaha.lokasi)
  const pesanUtama = `Halo ${usaha.namaUsaha}, saya melihat usaha Anda di Kanal Tajug. Saya ingin bertanya tentang produk Anda.`
  const tautanWa = usaha.izinKontak
    ? tautanWhatsApp(usaha.whatsapp, pesanUtama)
    : null
  const lain = usahaLain(usaha, 3)

  return (
    <>
      <header className="kepala-usaha">
        <div className="wrap">
          <Breadcrumb
            items={[
              { label: 'Beranda', path: '/' },
              { label: 'UMKM', path: '/umkm' },
              { label: usaha.namaUsaha },
            ]}
          />

          <div className="kepala-usaha__kisi">
            <div className="kepala-usaha__teks">
              <p className="kicker">
                {namaKategori}
                {usaha.status !== 'aktif' ? ` · ${LABEL_STATUS_USAHA[usaha.status]}` : ''}
              </p>
              <h1>{usaha.namaUsaha}</h1>
              <p className="kepala-usaha__deskripsi">{usaha.deskripsi}</p>

              <dl className="kepala-usaha__info">
                {usaha.pemilik && (
                  <div>
                    <dt>Pemilik</dt>
                    <dd>{usaha.pemilik}</dd>
                  </div>
                )}
                <div>
                  <dt>Lokasi usaha</dt>
                  <dd>{lokasi ?? 'Belum dicantumkan'}</dd>
                </div>
                {usaha.jamBuka && (
                  <div>
                    <dt>Jam buka</dt>
                    <dd>{usaha.jamBuka}</dd>
                  </div>
                )}
                {usaha.tanggalDiperbarui && (
                  <div>
                    <dt>Info diperbarui</dt>
                    <dd>{formatTanggal(usaha.tanggalDiperbarui)}</dd>
                  </div>
                )}
              </dl>

              <div className="kepala-usaha__aksi">
                {tautanWa ? (
                  <a className="tombol" href={tautanWa} target="_blank" rel="noreferrer">
                    Hubungi Penjual <IkonPanah />
                  </a>
                ) : (
                  <p className="kepala-usaha__tanpa-wa">
                    Penjual belum mencantumkan nomor WhatsApp yang boleh dipublikasikan.
                  </p>
                )}
                {usaha.lokasi.peta && (
                  <a
                    className="tombol tombol--garis"
                    href={usaha.lokasi.peta}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Buka lokasi di peta
                  </a>
                )}
              </div>

              <p className="kepala-usaha__catatan">
                Transaksi dilakukan langsung antara pembeli dan penjual. Kanal Tajug hanya menampilkan
                informasi dan tidak memproses pembayaran.
              </p>
            </div>

            <div className="kepala-usaha__foto" data-muncul>
              <Foto
                src={usaha.foto}
                alt={usaha.fotoAlt ?? usaha.namaUsaha}
                rasio="4 / 3"
                prioritas
                labelKosong="Foto usaha belum tersedia"
              />
            </div>
          </div>
        </div>
      </header>

      <section className="bagian bagian--terang" aria-labelledby="produk-usaha-judul">
        <div className="wrap">
          <div className="judul-bagian-kecil">
            <h2 id="produk-usaha-judul">Produk dan layanan</h2>
            <span>
              {usaha.produk.length > 0 ? `${usaha.produk.length} entri` : 'Belum ada produk rinci'}
            </span>
          </div>

          {usaha.produk.length === 0 ? (
            <EmptyState
              label="Daftar produk"
              judul="Pemilik belum mencantumkan produk secara rinci."
              isi={
                <p>
                  Hubungi penjual langsung bila kontaknya tersedia, atau lihat keterangan usaha di atas.
                  Rincian produk akan ditambahkan setelah pemilik melengkapinya.
                </p>
              }
            />
          ) : (
            <div className="produk-usaha__daftar">
              {usaha.produk.map((produk) => {
                const harga = formatRupiah(produk.harga)
                const ketersediaan = labelKetersediaan(produk.ketersediaan)
                const tautanProduk = usaha.izinKontak
                  ? tautanWhatsApp(
                      usaha.whatsapp,
                      `Halo ${usaha.namaUsaha}, saya melihat ${produk.nama} di Kanal Tajug. Apakah produk ini masih tersedia?`,
                    )
                  : null

                return (
                  <article className="produk-baris" key={produk.id} data-muncul>
                    <div className="produk-baris__foto">
                      <Foto
                        src={produk.foto}
                        alt={produk.fotoAlt ?? produk.nama}
                        rasio="4 / 3"
                        labelKosong="Foto produk belum tersedia"
                      />
                    </div>
                    <div className="produk-baris__isi">
                      <div className="produk-baris__atas">
                        <h3>{produk.nama}</h3>
                        {ketersediaan && (
                          <span className={`lencana-status lencana-status--${produk.ketersediaan ?? 'netral'}`}>
                            {ketersediaan}
                          </span>
                        )}
                      </div>
                      <p className="produk-baris__deskripsi">{produk.deskripsi}</p>
                      <div className="produk-baris__kaki">
                        <p className="produk-baris__harga">
                          {harga ? (
                            <>
                              {harga}
                              {produk.satuanHarga ? <span> · {produk.satuanHarga}</span> : null}
                            </>
                          ) : (
                            <span className="produk-baris__harga-kosong">Harga belum dicantumkan</span>
                          )}
                        </p>
                        {tautanProduk && (
                          <a
                            className="tombol tombol--kecil"
                            href={tautanProduk}
                            target="_blank"
                            rel="noreferrer"
                          >
                            Hubungi Penjual
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>
          )}

          {usaha.catatan && <p className="catatan-usaha">{usaha.catatan}</p>}
        </div>
      </section>

      {lain.length > 0 && (
        <section className="bagian bagian--putih" aria-labelledby="usaha-lain-judul">
          <div className="wrap">
            <div className="judul-bagian-kecil">
              <h2 id="usaha-lain-judul">Usaha lain di Ruang UMKM</h2>
              <TautanPanah href={hrefRute('/umkm')}>Semua UMKM</TautanPanah>
            </div>
            <div className="kisi-usaha">
              {lain.map((item) => (
                <article className="kartu-usaha" key={item.id} data-muncul>
                  <p className="kartu-usaha__kategori">{labelKategoriUmkm(item.kategori)}</p>
                  <h3>
                    <a href={hrefRute(`/umkm/${item.slug}`)}>{item.namaUsaha}</a>
                  </h3>
                  <p>{item.deskripsi}</p>
                  <p className="kartu-usaha__lokasi">
                    {alamatUsaha(item.lokasi) ?? 'Lokasi belum dicantumkan'}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="bagian bagian--terang bagian--ajakan" aria-label="Ajakan mendaftarkan usaha">
        <div className="wrap">
          <div className="ajakan" data-muncul>
            <div>
              <p className="kicker">Ruang UMKM</p>
              <p className="ajakan__judul">Punya usaha di Sudimampir?</p>
              <p>
                Ajukan pendaftaran agar usahamu masuk katalog warga. Kamu dapat memilih sendiri apakah
                nomor WhatsApp boleh ditampilkan.
              </p>
            </div>
            <a className="tombol" href={hrefRute('/kirim?jenis=umkm')}>
              Daftarkan usaha
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
