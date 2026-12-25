import { useState } from 'react'
import type { ReactNode } from 'react'
import { useRute, hrefRute } from '../hooks/useRute'
import { daftarArtikel, daftarRubrik } from '../lib/konten'
import { ArtikelRingkas } from './ArtikelRingkas'
import { ArtikelUtama } from './ArtikelUtama'
import { EmptyState } from './EmptyState'
import { KartuArtikel } from './KartuArtikel'
import { PageIntro } from './PageIntro'

interface IndeksArtikelProps {
  pathDasar: string
  kicker: string
  judul: string
  lead: string
  rubrikDiizinkan?: string[]
  labelKosong: string
  judulKosong: string
  isiKosong: ReactNode
}

/**
 * Indeks publikasi dengan penyaring rubrik. Dipakai halaman Berita dan
 * Cerita Sudimampir; pilihan rubrik disimpan di query hash agar bisa dibagikan.
 */
export function IndeksArtikel({
  pathDasar,
  kicker,
  judul,
  lead,
  rubrikDiizinkan,
  labelKosong,
  judulKosong,
  isiKosong,
}: IndeksArtikelProps) {
  const rute = useRute()
  const semuaRubrik = daftarRubrik().filter(
    (rubrik) => !rubrikDiizinkan || rubrikDiizinkan.includes(rubrik.id),
  )
  const idSah = semuaRubrik.map((rubrik) => rubrik.id)
  const semua = daftarArtikel({ rubrik: rubrikDiizinkan })

  const [pilihan, setPilihan] = useState<string>(() => {
    const dariUrl = rute.query.get('rubrik')
    return dariUrl && idSah.includes(dariUrl) ? dariUrl : 'semua'
  })

  const [hashTerakhir, setHashTerakhir] = useState(rute.hash)

  // Samakan pilihan dengan query URL ketika rute berubah dari luar.
  if (hashTerakhir !== rute.hash) {
    setHashTerakhir(rute.hash)
    const dariUrl = rute.query.get('rubrik')
    const idSahSekarang = daftarRubrik()
      .filter((rubrik) => !rubrikDiizinkan || rubrikDiizinkan.includes(rubrik.id))
      .map((rubrik) => rubrik.id)
    setPilihan(dariUrl && idSahSekarang.includes(dariUrl) ? dariUrl : 'semua')
  }

  function pilih(id: string) {
    setPilihan(id)
    const tujuan = `${hrefRute(pathDasar)}${id === 'semua' ? '' : `?rubrik=${encodeURIComponent(id)}`}`
    window.history.replaceState(null, '', tujuan)
  }

  const tersaring = pilihan === 'semua' ? semua : semua.filter((item) => item.rubrik === pilihan)
  const utama = tersaring[0] ?? null
  const pendamping = tersaring.slice(1, 4)
  const lainnya = tersaring.slice(4)
  const namaPilihan = semuaRubrik.find((rubrik) => rubrik.id === pilihan)?.nama ?? pilihan

  return (
    <>
      <PageIntro kicker={kicker} judul={judul} lead={lead} />

      <section className="bagian bagian--terang bagian--indeks" aria-label="Daftar publikasi">
        <div className="wrap">
          {semua.length === 0 ? (
            <EmptyState
              label={labelKosong}
              judul={judulKosong}
              isi={isiKosong}
              besar
              aksi={{ label: 'Kirim kabar pertama', href: hrefRute('/kirim') }}
              aksiSekunder={{ label: 'Tentang Kanal Tajug', href: hrefRute('/tentang') }}
            />
          ) : (
            <>
              <div className="penyaring" role="group" aria-label="Saring menurut rubrik">
                <button
                  type="button"
                  className="penyaring__tombol"
                  aria-pressed={pilihan === 'semua'}
                  onClick={() => pilih('semua')}
                >
                  Semua <span className="penyaring__jumlah">{semua.length}</span>
                </button>
                {semuaRubrik.map((rubrik) => {
                  const jumlah = semua.filter((item) => item.rubrik === rubrik.id).length
                  return (
                    <button
                      key={rubrik.id}
                      type="button"
                      className="penyaring__tombol"
                      aria-pressed={pilihan === rubrik.id}
                      onClick={() => pilih(rubrik.id)}
                    >
                      {rubrik.nama} <span className="penyaring__jumlah">{jumlah}</span>
                    </button>
                  )
                })}
              </div>

              {!utama ? (
                <EmptyState
                  label="Rubrik kosong"
                  judul={`Belum ada publikasi di rubrik ${namaPilihan}.`}
                  isi={
                    <p>
                      Rubrik ini sudah tersedia, tetapi belum ada tulisan yang diterbitkan. Lihat
                      publikasi lain atau kirim usulan liputan untuk rubrik ini.
                    </p>
                  }
                  aksi={{ label: 'Lihat semua publikasi', onClick: () => pilih('semua') }}
                  aksiSekunder={{ label: 'Kirim usulan', href: `${hrefRute('/kirim')}?jenis=berita` }}
                />
              ) : (
                <>
                  <div className="indeks-utama">
                    <ArtikelUtama artikel={utama} sebagai="h2" />
                    {pendamping.length > 0 && (
                      <div className="indeks-pendamping">
                        {pendamping.map((artikel, indeks) => (
                          <ArtikelRingkas key={artikel.id} artikel={artikel} nomor={indeks + 2} />
                        ))}
                      </div>
                    )}
                  </div>

                  {lainnya.length > 0 && (
                    <div className="kisi-artikel">
                      {lainnya.map((artikel) => (
                        <KartuArtikel key={artikel.id} artikel={artikel} />
                      ))}
                    </div>
                  )}
                </>
              )}
            </>
          )}
        </div>
      </section>
    </>
  )
}
