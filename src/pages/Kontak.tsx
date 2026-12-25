import { PageIntro } from '../components/PageIntro'
import { hrefRute } from '../hooks/useRute'
import { useDokumen } from '../hooks/useDokumen'
import { tautanSurel, tautanWhatsApp } from '../lib/format'
import { kontakDesa, kontakKanal, sosialKanal } from '../lib/konten'

const NAMA_SOSIAL: Record<string, string> = {
  instagram: 'Instagram',
  facebook: 'Facebook',
  youtube: 'YouTube',
  tiktok: 'TikTok',
}

const KOSONG = <span className="nilai-kosong">Belum diumumkan</span>

export function Kontak() {
  useDokumen(
    'Kontak',
    'Kanal kontak Kanal Tajug untuk kiriman kabar, pendaftaran UMKM, agenda, dokumentasi, dan koreksi data.',
  )

  const tautanWa = tautanWhatsApp(
    kontakKanal.whatsapp,
    'Halo Kanal Tajug, saya ingin mengirim informasi untuk kanal.',
  )
  const tautanEmail = kontakKanal.surel ? tautanSurel(kontakKanal.surel, 'Pesan untuk Kanal Tajug', 'Halo redaksi Kanal Tajug,') : null
  const sosialAktif = Object.entries(sosialKanal).filter(([, url]) => Boolean(url))
  const kontakDesaKosong = ![kontakDesa.alamat, kontakDesa.telepon, kontakDesa.surel, kontakDesa.jamLayanan].some(Boolean)

  return (
    <>
      <PageIntro
        kicker="Kontak"
        judul="Hubungi Kanal Tajug"
        lead="Kanal komunikasi redaksi untuk kiriman kabar, pendaftaran UMKM, agenda, dokumentasi, dan koreksi data."
      />

      <section className="bagian bagian--terang" aria-label="Informasi kontak">
        <div className="wrap kontak-tata">
          <div className="kontak-utama" data-muncul>
            <h2>Redaksi Kanal Tajug</h2>
            <dl className="kontak-daftar">
              <div>
                <dt>WhatsApp</dt>
                <dd>
                  {tautanWa && kontakKanal.whatsapp ? (
                    <a href={tautanWa} target="_blank" rel="noreferrer">
                      {kontakKanal.whatsapp}
                    </a>
                  ) : (
                    KOSONG
                  )}
                </dd>
              </div>
              <div>
                <dt>Surel</dt>
                <dd>
                  {kontakKanal.surel && tautanEmail ? (
                    <a href={tautanEmail}>{kontakKanal.surel}</a>
                  ) : (
                    KOSONG
                  )}
                </dd>
              </div>
              <div>
                <dt>Alamat</dt>
                <dd>{kontakKanal.alamat ?? KOSONG}</dd>
              </div>
              <div>
                <dt>Jam layanan</dt>
                <dd>{kontakKanal.jamLayanan ?? KOSONG}</dd>
              </div>
            </dl>
            {!tautanWa && !tautanEmail && kontakKanal.catatan && (
              <p className="kontak-catatan">{kontakKanal.catatan}</p>
            )}

            {sosialAktif.length > 0 && (
              <>
                <h3>Media sosial</h3>
                <ul className="kontak-sosial">
                  {sosialAktif.map(([nama, url]) => (
                    <li key={nama}>
                      <a href={url ?? '#'} target="_blank" rel="noreferrer">
                        {NAMA_SOSIAL[nama] ?? nama}
                      </a>
                    </li>
                  ))}
                </ul>
              </>
            )}

            <div className="kontak-aksi">
              <a className="tombol" href={hrefRute('/kirim')}>
                Buka formulir pengajuan
              </a>
            </div>
          </div>

          <aside className="kontak-sisi" aria-label="Kontak pemerintah desa">
            <div className="kotak-info" data-muncul>
              <p className="label-kecil">Rujukan layanan desa</p>
              <p className="kotak-info__judul">Kontak Pemerintah Desa</p>
              <p className="kotak-info__catatan">
                Ditampilkan sebagai rujukan layanan administratif. Kanal Tajug tetap media independen dan
                bukan situs resmi desa.
              </p>
              <dl className="kontak-daftar kontak-daftar--rapat">
                <div>
                  <dt>Alamat balai desa</dt>
                  <dd>{kontakDesa.alamat ?? <span className="nilai-kosong">Belum diisi</span>}</dd>
                </div>
                <div>
                  <dt>Telepon</dt>
                  <dd>
                    {kontakDesa.telepon ? (
                      <a href={`tel:${kontakDesa.telepon.replace(/\s+/g, '')}`}>{kontakDesa.telepon}</a>
                    ) : (
                      <span className="nilai-kosong">Belum diisi</span>
                    )}
                  </dd>
                </div>
                <div>
                  <dt>Surel</dt>
                  <dd>
                    {kontakDesa.surel ? (
                      <a href={`mailto:${kontakDesa.surel}`}>{kontakDesa.surel}</a>
                    ) : (
                      <span className="nilai-kosong">Belum diisi</span>
                    )}
                  </dd>
                </div>
                <div>
                  <dt>Jam layanan</dt>
                  <dd>{kontakDesa.jamLayanan ?? <span className="nilai-kosong">Belum diisi</span>}</dd>
                </div>
              </dl>
              {kontakDesaKosong && (
                <p className="kotak-info__catatan">
                  Kontak resmi pemerintah desa belum tercantum di kanal ini. Untuk urusan administratif,
                  silakan hubungi atau datangi kantor desa.
                </p>
              )}
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}
