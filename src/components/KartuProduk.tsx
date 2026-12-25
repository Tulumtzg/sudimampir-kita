import { hrefRute } from '../hooks/useRute'
import { alamatUsaha, formatRupiah, labelKetersediaan } from '../lib/format'
import { labelKategoriUmkm } from '../lib/konten'
import type { ItemKatalog } from '../lib/konten'
import { Foto } from './Foto'
import { IkonPanah } from './IkonPanah'

interface KartuProdukProps {
  item: ItemKatalog
  gelap?: boolean
}

/** Kartu produk UMKM untuk beranda dan katalog. */
export function KartuProduk({ item, gelap = false }: KartuProdukProps) {
  const { usaha, produk, kategori } = item
  const href = hrefRute(`/umkm/${usaha.slug}`)
  const harga = formatRupiah(produk?.harga ?? null)
  const ketersediaan = labelKetersediaan(produk?.ketersediaan ?? null)
  const lokasi = alamatUsaha(usaha.lokasi)
  const namaProduk = produk?.nama ?? usaha.namaUsaha
  const deskripsi = produk?.deskripsi ?? usaha.deskripsi
  const namaKategori = kategori?.nama ?? labelKategoriUmkm(usaha.kategori)

  return (
    <article className={`kartu-produk${gelap ? ' kartu-produk--gelap' : ''}`} data-muncul>
      <a className="kartu-produk__foto" href={href} tabIndex={-1} aria-hidden="true">
        <Foto
          src={produk?.foto ?? usaha.foto}
          alt={produk?.fotoAlt ?? usaha.fotoAlt ?? namaProduk}
          rasio="4 / 3"
          labelKosong={produk ? 'Foto produk menyusul' : 'Foto usaha menyusul'}
        />
      </a>
      <div className="kartu-produk__badan">
        <p className="kartu-produk__kategori">
          <span>{namaKategori}</span>
          {ketersediaan && (
            <span className={`lencana-status lencana-status--${produk?.ketersediaan ?? 'netral'}`}>
              {ketersediaan}
            </span>
          )}
        </p>
        <h3 className="kartu-produk__nama">
          <a href={href}>{namaProduk}</a>
        </h3>
        {produk && <p className="kartu-produk__usaha">{usaha.namaUsaha}</p>}
        <p className="kartu-produk__deskripsi">{deskripsi}</p>
        <div className="kartu-produk__kaki">
          <div className="kartu-produk__harga-lokasi">
            {harga ? (
              <p className="kartu-produk__harga">
                {harga}
                {produk?.satuanHarga ? <span> · {produk.satuanHarga}</span> : null}
              </p>
            ) : (
              <p className="kartu-produk__harga kartu-produk__harga--kosong">Harga belum dicantumkan</p>
            )}
            <p className="kartu-produk__lokasi">{lokasi ?? 'Lokasi belum dicantumkan'}</p>
          </div>
          <span className={`tautan-panah kartu-produk__tautan${gelap ? ' tautan-panah--terang' : ''}`} aria-hidden="true">
            <span>Lihat usaha</span>
            <IkonPanah className="tautan-panah__panah" />
          </span>
        </div>
      </div>
    </article>
  )
}
