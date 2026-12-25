import { EmptyState } from '../components/EmptyState'
import { PageIntro } from '../components/PageIntro'
import { hrefRute } from '../hooks/useRute'
import { useDokumen } from '../hooks/useDokumen'
import { profilDesa } from '../data'
import { kelompokProfil } from '../lib/konten'
import { formatTanggal } from '../lib/tanggal'

function slugId(teks: string): string {
  return teks
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export function ProfilDesa() {
  const { desa, meta, sumber, sumberCatatan } = profilDesa
  const kelompok = kelompokProfil()

  useDokumen(
    `Profil Desa ${desa.nama}`,
    `Profil wilayah, pemerintahan, dan penduduk Desa ${desa.nama}, Kecamatan ${desa.kecamatan}, ${desa.kabupaten}, bersumber dari publikasi BPS.`,
  )

  return (
    <>
      <PageIntro
        kicker="Profil desa"
        judul={`Desa ${desa.nama}`}
        lead={`${desa.kecamatan}, ${desa.kabupaten}, ${desa.provinsi}. Data dasar wilayah dan kependudukan yang tersedia untuk umum, lengkap dengan sumbernya.`}
      />

      <section className="bagian bagian--terang bagian--profil" aria-label="Data profil desa">
        <div className="wrap">
          <div className="profil-catatan-atas" data-muncul>
            <p>{meta.catatan}</p>
            <p className="label-kecil">Diperbarui {formatTanggal(meta.diperbarui)}</p>
          </div>

          {kelompok.length === 0 ? (
            <EmptyState
              label="Data profil"
              judul="Data profil desa belum tersedia."
              isi={<p>Belum ada rincian profil desa yang tercatat di kanal ini.</p>}
            />
          ) : (
            kelompok.map((k) => {
              const idJudul = `profil-${slugId(k.nama)}`
              return (
                <section className="profil-kelompok" key={k.nama} aria-labelledby={idJudul}>
                  <div className="profil-kelompok__kepala" data-muncul>
                    <h2 id={idJudul}>{k.nama}</h2>
                    <span>{k.item.length} indikator</span>
                  </div>
                  <dl className="profil-daftar">
                    {k.item.map((item) => (
                      <div className="profil-item" key={item.label} data-muncul>
                        <dt>{item.label}</dt>
                        <dd>
                          {item.nilai ? (
                            item.tautan ? (
                              <a href={item.tautan} target="_blank" rel="noreferrer">
                                {item.nilai}
                              </a>
                            ) : (
                              item.nilai
                            )
                          ) : (
                            <span className="nilai-kosong">Belum diisi</span>
                          )}
                          {!item.nilai && item.petunjuk && (
                            <span className="keterangan">{item.petunjuk}</span>
                          )}
                          {item.catatan && <span className="keterangan">{item.catatan}</span>}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </section>
              )
            })
          )}

          <div className="sumber-data" data-muncul>
            <h2>Sumber data</h2>
            <ul>
              {sumber.map((item) => (
                <li key={item.nama}>
                  {item.tautan ? (
                    <a href={item.tautan} target="_blank" rel="noreferrer">
                      {item.nama}
                    </a>
                  ) : (
                    <span>{item.nama}</span>
                  )}
                </li>
              ))}
            </ul>
            <p>{sumberCatatan}</p>
            <p className="sumber-data__koreksi">
              Menemukan data yang perlu diperbarui?{' '}
              <a href={hrefRute('/kirim?jenis=koreksi')}>Kirim koreksi data</a>. Kanal Tajug bukan situs
              resmi pemerintah desa; untuk keperluan administratif tetap rujuk kantor desa.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
