import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { IkonPanah } from '../components/IkonPanah'
import { PageIntro } from '../components/PageIntro'
import { hrefRute, useRute } from '../hooks/useRute'
import { useDokumen } from '../hooks/useDokumen'
import { tautanSurel, tautanWhatsApp } from '../lib/format'
import {
  daftarKategoriUmkm,
  kontakKanal,
  labelKategoriUmkm,
} from '../lib/konten'
import { formatTanggal } from '../lib/tanggal'

type JenisKiriman = 'berita' | 'umkm' | 'agenda' | 'dokumentasi' | 'koreksi'

interface FormKirim {
  jenis: JenisKiriman
  nama: string
  kontak: string
  judul: string
  deskripsi: string
  kategori: string
  lokasi: string
  whatsapp: string
  tanggal: string
  waktu: string
  izin: boolean
}

const JENIS: Array<{ id: JenisKiriman; nama: string; deskripsi: string }> = [
  {
    id: 'berita',
    nama: 'Kabar atau cerita warga',
    deskripsi: 'Peristiwa, informasi warga, profil seseorang, atau usulan liputan kegiatan.',
  },
  {
    id: 'umkm',
    nama: 'Pendaftaran UMKM',
    deskripsi: 'Usaha atau produk warga yang ingin ditampilkan di Ruang UMKM.',
  },
  {
    id: 'agenda',
    nama: 'Agenda kegiatan',
    deskripsi: 'Kegiatan mendatang yang terbuka untuk warga, lengkap dengan tanggal dan lokasi.',
  },
  {
    id: 'dokumentasi',
    nama: 'Dokumentasi foto',
    deskripsi: 'Foto kehidupan, budaya, atau kegiatan warga untuk galeri Kanal Tajug.',
  },
  {
    id: 'koreksi',
    nama: 'Koreksi data',
    deskripsi: 'Perbaikan data profil desa, artikel, atau informasi usaha yang sudah terbit.',
  },
]

const LABEL_JUDUL: Record<JenisKiriman, string> = {
  berita: 'Judul kabar atau usulan cerita',
  umkm: 'Nama usaha',
  agenda: 'Nama kegiatan',
  dokumentasi: 'Judul atau objek foto',
  koreksi: 'Data atau halaman yang dikoreksi',
}

const LABEL_DESKRIPSI: Record<JenisKiriman, string> = {
  berita: 'Cerita atau keterangan',
  umkm: 'Deskripsi usaha dan produk',
  agenda: 'Keterangan kegiatan',
  dokumentasi: 'Keterangan foto dan izin',
  koreksi: 'Uraian koreksi',
}

const BANTUAN_DESKRIPSI: Record<JenisKiriman, string> = {
  berita: 'Tuliskan fakta utama: siapa, apa, kapan, dan di mana. Sebutkan pula sumber informasi yang bisa diperiksa.',
  umkm: 'Sebutkan produk, harga bila ingin ditampilkan, ketersediaan, dan hal lain yang perlu diketahui pembeli.',
  agenda: 'Jelaskan singkat isi kegiatan, siapa yang boleh ikut, dan hal yang perlu dibawa.',
  dokumentasi: 'Ceritakan kapan dan di mana foto diambil, siapa yang tampak, dan izin apa yang sudah diperoleh.',
  koreksi: 'Sebutkan data yang keliru, nilai yang benar, serta sumber atau bukti pendukungnya.',
}

function susunRingkasan(form: FormKirim): string {
  const jenis = JENIS.find((item) => item.id === form.jenis) ?? JENIS[0]
  const baris: string[] = [
    'PENGAJUAN UNTUK KANAL TAJUG',
    `Jenis kiriman: ${jenis.nama}`,
    '',
    `Nama pengirim: ${form.nama.trim()}`,
    `Kontak: ${form.kontak.trim()}`,
    `${LABEL_JUDUL[form.jenis]}: ${form.judul.trim()}`,
  ]

  if (form.jenis === 'umkm') {
    baris.push(`Kategori usaha: ${form.kategori ? labelKategoriUmkm(form.kategori) : '-'}`)
    baris.push(`Lokasi usaha: ${form.lokasi.trim() || '-'}`)
    baris.push(`WhatsApp usaha: ${form.whatsapp.trim() || 'tidak dicantumkan'}`)
  }

  if (form.jenis === 'agenda') {
    baris.push(`Tanggal: ${form.tanggal ? formatTanggal(form.tanggal) : '-'}`)
    baris.push(`Waktu: ${form.waktu.trim() || '-'}`)
    baris.push(`Lokasi: ${form.lokasi.trim() || '-'}`)
  }

  if (form.jenis === 'dokumentasi') {
    baris.push(`Lokasi foto: ${form.lokasi.trim() || '-'}`)
    baris.push(`Tanggal foto: ${form.tanggal ? formatTanggal(form.tanggal) : '-'}`)
  }

  baris.push('', `${LABEL_DESKRIPSI[form.jenis]}:`, form.deskripsi.trim())
  baris.push('', 'Saya menyatakan berwenang atas informasi ini dan setuju Kanal Tajug memeriksanya.')
  return baris.join('\n')
}

export function Kirim() {
  useDokumen(
    'Kirim Kabar',
    'Sampaikan kabar, pendaftaran UMKM, agenda kegiatan, dokumentasi foto, atau koreksi data untuk Kanal Tajug.',
  )

  const rute = useRute()
  const kategoriUmkm = daftarKategoriUmkm()
  const hasilRef = useRef<HTMLElement>(null)

  const [form, setForm] = useState<FormKirim>(() => {
    const dariUrl = rute.query.get('jenis')
    const jenis = JENIS.some((item) => item.id === dariUrl) ? (dariUrl as JenisKiriman) : 'berita'
    return {
      jenis,
      nama: '',
      kontak: '',
      judul: '',
      deskripsi: '',
      kategori: '',
      lokasi: '',
      whatsapp: '',
      tanggal: '',
      waktu: '',
      izin: false,
    }
  })
  const [ringkasan, setRingkasan] = useState<string | null>(null)
  const [tersalin, setTersalin] = useState(false)

  useEffect(() => {
    if (!ringkasan) return
    const kurangiGerak = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const elemen = hasilRef.current
    if (!elemen) return
    elemen.focus({ preventScroll: true })
    elemen.scrollIntoView({ behavior: kurangiGerak ? 'auto' : 'smooth', block: 'start' })
  }, [ringkasan])

  const jenisAktif = JENIS.find((item) => item.id === form.jenis) ?? JENIS[0]

  function ubah<K extends keyof FormKirim>(kunci: K, nilai: FormKirim[K]) {
    setForm((sebelum) => ({ ...sebelum, [kunci]: nilai }))
    if (ringkasan) setRingkasan(null)
    if (tersalin) setTersalin(false)
  }

  function ubahJenis(nilai: JenisKiriman) {
    ubah('jenis', nilai)
    const tujuan = nilai === 'berita' ? '#/kirim' : `#/kirim?jenis=${nilai}`
    window.history.replaceState(null, '', tujuan)
  }

  function kirim(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setTersalin(false)
    setRingkasan(susunRingkasan(form))
  }

  async function salinRingkasan() {
    if (!ringkasan) return
    try {
      await navigator.clipboard.writeText(ringkasan)
      setTersalin(true)
    } catch {
      setTersalin(false)
    }
  }

  const tautanKanalWa = tautanWhatsApp(
    kontakKanal.whatsapp,
    'Halo Kanal Tajug, saya ingin mengirim informasi untuk kanal.',
  )
  const tautanPesanWa = ringkasan ? tautanWhatsApp(kontakKanal.whatsapp, ringkasan) : null
  const tautanPesanSurel = ringkasan
    ? tautanSurel(
        kontakKanal.surel,
        `Pengajuan publikasi Kanal Tajug: ${jenisAktif.nama}`,
        ringkasan,
      )
    : null

  return (
    <>
      <PageIntro
        kicker="Kirim kabar"
        judul="Punya kabar, usaha, atau agenda?"
        lead="Sampaikan usulan publikasi untuk Kanal Tajug. Redaksi akan memeriksa kelengkapan data dan izin sebelum menerbitkan."
      />

      <section className="bagian bagian--terang" aria-label="Formulir pengajuan publikasi">
        <div className="wrap kirim-tata">
          <form className="formulir" onSubmit={kirim} data-muncul>
            <div className="formulir__kepala">
              <p className="label-kecil">Formulir pengajuan</p>
              <p>
                Kolom bertanda <span aria-hidden="true">*</span> wajib diisi. Tahap ini belum memakai
                server: formulir menyusun ringkasan pesan yang dapat kamu kirim melalui kanal resmi
                Kanal Tajug.
              </p>
            </div>

            <div className="bidang">
              <label htmlFor="jenis">
                Jenis kiriman <span aria-hidden="true">*</span>
              </label>
              <select
                id="jenis"
                name="jenis"
                value={form.jenis}
                onChange={(event) => ubahJenis(event.target.value as JenisKiriman)}
                required
                aria-describedby="bantuan-jenis"
              >
                {JENIS.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.nama}
                  </option>
                ))}
              </select>
              <p className="bidang__bantuan" id="bantuan-jenis">
                {jenisAktif.deskripsi}
              </p>
            </div>

            <div className="bidang-baris">
              <div className="bidang">
                <label htmlFor="nama">
                  Nama pengirim <span aria-hidden="true">*</span>
                </label>
                <input
                  id="nama"
                  name="nama"
                  type="text"
                  value={form.nama}
                  onChange={(event) => ubah('nama', event.target.value)}
                  autoComplete="name"
                  required
                />
              </div>
              <div className="bidang">
                <label htmlFor="kontak">
                  WhatsApp atau surel <span aria-hidden="true">*</span>
                </label>
                <input
                  id="kontak"
                  name="kontak"
                  type="text"
                  value={form.kontak}
                  onChange={(event) => ubah('kontak', event.target.value)}
                  placeholder="08… atau nama@email.com"
                  required
                />
              </div>
            </div>

            <div className="bidang">
              <label htmlFor="judul">
                {LABEL_JUDUL[form.jenis]} <span aria-hidden="true">*</span>
              </label>
              <input
                id="judul"
                name="judul"
                type="text"
                value={form.judul}
                onChange={(event) => ubah('judul', event.target.value)}
                required
              />
            </div>

            {form.jenis === 'umkm' && (
              <>
                <div className="bidang-baris">
                  <div className="bidang">
                    <label htmlFor="kategori">
                      Kategori usaha <span aria-hidden="true">*</span>
                    </label>
                    <select
                      id="kategori"
                      name="kategori"
                      value={form.kategori}
                      onChange={(event) => ubah('kategori', event.target.value)}
                      required
                    >
                      <option value="">Pilih kategori</option>
                      {kategoriUmkm.map((kategori) => (
                        <option key={kategori.id} value={kategori.id}>
                          {kategori.nama}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="bidang">
                    <label htmlFor="lokasi">
                      Lokasi usaha <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="lokasi"
                      name="lokasi"
                      type="text"
                      value={form.lokasi}
                      onChange={(event) => ubah('lokasi', event.target.value)}
                      placeholder="Dusun, RT/RW, atau patokan"
                      required
                    />
                  </div>
                </div>
                <div className="bidang">
                  <label htmlFor="whatsapp">Nomor WhatsApp usaha (opsional)</label>
                  <input
                    id="whatsapp"
                    name="whatsapp"
                    type="tel"
                    value={form.whatsapp}
                    onChange={(event) => ubah('whatsapp', event.target.value)}
                    placeholder="08…"
                    aria-describedby="bantuan-wa"
                  />
                  <p className="bidang__bantuan" id="bantuan-wa">
                    Isi hanya jika pemilik usaha mengizinkan nomornya ditampilkan dan dihubungi calon
                    pembeli.
                  </p>
                </div>
              </>
            )}

            {form.jenis === 'agenda' && (
              <div className="bidang-baris bidang-baris--tiga">
                <div className="bidang">
                  <label htmlFor="tanggal">
                    Tanggal kegiatan <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="tanggal"
                    name="tanggal"
                    type="date"
                    value={form.tanggal}
                    onChange={(event) => ubah('tanggal', event.target.value)}
                    required
                  />
                </div>
                <div className="bidang">
                  <label htmlFor="waktu">Waktu (opsional)</label>
                  <input
                    id="waktu"
                    name="waktu"
                    type="text"
                    value={form.waktu}
                    onChange={(event) => ubah('waktu', event.target.value)}
                    placeholder="Contoh: 07.00–selesai"
                  />
                </div>
                <div className="bidang">
                  <label htmlFor="lokasi">
                    Lokasi <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="lokasi"
                    name="lokasi"
                    type="text"
                    value={form.lokasi}
                    onChange={(event) => ubah('lokasi', event.target.value)}
                    placeholder="Tempat kegiatan"
                    required
                  />
                </div>
              </div>
            )}

            {form.jenis === 'dokumentasi' && (
              <div className="bidang-baris">
                <div className="bidang">
                  <label htmlFor="tanggal">Tanggal foto (opsional)</label>
                  <input
                    id="tanggal"
                    name="tanggal"
                    type="date"
                    value={form.tanggal}
                    onChange={(event) => ubah('tanggal', event.target.value)}
                  />
                </div>
                <div className="bidang">
                  <label htmlFor="lokasi">Lokasi foto (opsional)</label>
                  <input
                    id="lokasi"
                    name="lokasi"
                    type="text"
                    value={form.lokasi}
                    onChange={(event) => ubah('lokasi', event.target.value)}
                    placeholder="Dusun atau tempat pengambilan foto"
                  />
                </div>
              </div>
            )}

            <div className="bidang">
              <label htmlFor="deskripsi">
                {LABEL_DESKRIPSI[form.jenis]} <span aria-hidden="true">*</span>
              </label>
              <textarea
                id="deskripsi"
                name="deskripsi"
                rows={6}
                value={form.deskripsi}
                onChange={(event) => ubah('deskripsi', event.target.value)}
                required
                aria-describedby="bantuan-deskripsi"
              />
              <p className="bidang__bantuan" id="bantuan-deskripsi">
                {BANTUAN_DESKRIPSI[form.jenis]}
              </p>
            </div>

            <div className="bidang bidang--centang">
              <input
                id="izin"
                name="izin"
                type="checkbox"
                checked={form.izin}
                onChange={(event) => ubah('izin', event.target.checked)}
                required
              />
              <label htmlFor="izin">
                Saya pemilik atau berwenang atas informasi, foto, dan data yang saya kirimkan, serta
                setuju Kanal Tajug memeriksa dan menyuntingnya untuk kebutuhan editorial.{' '}
                <span aria-hidden="true">*</span>
              </label>
            </div>

            <div className="formulir__aksi">
              <button className="tombol" type="submit">
                Susun ringkasan pengajuan
              </button>
              <p>Belum ada data yang dikirim ke mana pun sebelum kamu meneruskannya ke kanal resmi.</p>
            </div>
          </form>

          <aside className="kirim-sisi" aria-label="Panduan dan kanal resmi">
            <div className="kotak-info kotak-info--gelap" data-muncul>
              <p className="label-kecil label-kecil--terang">Kanal resmi</p>
              {tautanKanalWa ? (
                <>
                  <p className="kotak-info__judul">Kirim langsung lewat WhatsApp</p>
                  <a className="tombol tombol--terakota" href={tautanKanalWa} target="_blank" rel="noreferrer">
                    Chat WhatsApp redaksi
                  </a>
                </>
              ) : (
                <>
                  <p className="kotak-info__judul">Kanal kontak belum diumumkan.</p>
                  <p>
                    Nomor WhatsApp dan surel resmi Kanal Tajug belum diisi. Gunakan formulir di samping
                    untuk menyiapkan ringkasan, lalu simpan sampai kanal resmi tersedia.
                  </p>
                </>
              )}
              {kontakKanal.surel && (
                <p>
                  Surel:{' '}
                  <a href={`mailto:${kontakKanal.surel}`} className="tautan-terang">
                    {kontakKanal.surel}
                  </a>
                </p>
              )}
              <a className="tautan-panah tautan-panah--terang" href={hrefRute('/kontak')}>
                <span>Halaman kontak</span>
                <IkonPanah className="tautan-panah__panah" />
              </a>
            </div>

            <div className="kotak-info" data-muncul>
              <p className="label-kecil">Yang perlu disiapkan</p>
              <ul className="daftar-periksa">
                <li>Fakta yang jelas: siapa, apa, kapan, dan di mana.</li>
                <li>Foto asli warga, bukan foto stok, dengan izin orang yang tampak di dalamnya.</li>
                <li>
                  Untuk UMKM: nama usaha, produk, harga bila ingin ditampilkan, dan izin menampilkan
                  nomor WhatsApp.
                </li>
                <li>Untuk agenda: tanggal, waktu, lokasi, dan penyelenggara.</li>
              </ul>
            </div>
          </aside>
        </div>
      </section>

      {ringkasan && (
        <section
          className="bagian bagian--putih bagian--hasil"
          ref={hasilRef}
          tabIndex={-1}
          aria-labelledby="ringkasan-judul"
        >
          <div className="wrap">
            <div className="kirim-hasil" data-muncul>
              <p className="kicker">Langkah terakhir</p>
              <h2 id="ringkasan-judul">Ringkasan pengajuan siap dikirim</h2>
              <p className="kirim-hasil__pengantar">
                Periksa kembali ringkasan berikut. Salin atau teruskan melalui kanal resmi Kanal Tajug.
              </p>

              <pre className="kirim-hasil__teks" tabIndex={0}>
                {ringkasan}
              </pre>

              <div className="kirim-hasil__aksi">
                {tautanPesanWa && (
                  <a className="tombol" href={tautanPesanWa} target="_blank" rel="noreferrer">
                    Kirim lewat WhatsApp <IkonPanah />
                  </a>
                )}
                {tautanPesanSurel && kontakKanal.surel && (
                  <a className="tombol tombol--garis" href={tautanPesanSurel}>
                    Kirim lewat surel
                  </a>
                )}
                <button className="tombol tombol--garis" type="button" onClick={salinRingkasan}>
                  {tersalin ? 'Ringkasan tersalin' : 'Salin ringkasan'}
                </button>
              </div>

              {!tautanPesanWa && !tautanPesanSurel && (
                <p className="kirim-hasil__catatan">
                  {kontakKanal.catatan} Sementara itu, salin ringkasan di atas dan simpan sampai kanal
                  resmi diumumkan.
                </p>
              )}

              <p className="teks-bantu" role="status" aria-live="polite">
                {tersalin ? 'Ringkasan berhasil disalin ke papan klip.' : ''}
              </p>
            </div>
          </div>
        </section>
      )}
    </>
  )
}
