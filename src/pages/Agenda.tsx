import { EmptyState } from '../components/EmptyState'
import { DaftarAgenda } from '../components/DaftarAgenda'
import { PageIntro } from '../components/PageIntro'
import { hrefRute } from '../hooks/useRute'
import { useDokumen } from '../hooks/useDokumen'
import { agendaLampau, agendaMendatang } from '../lib/konten'

export function AgendaHalaman() {
  useDokumen(
    'Agenda Masyarakat',
    'Jadwal kegiatan mendatang warga Desa Sudimampir, Kecamatan Balongan, Indramayu.',
  )

  const mendatang = agendaMendatang()
  const lampau = agendaLampau()

  return (
    <>
      <PageIntro
        kicker="Agenda masyarakat"
        judul="Kegiatan warga Sudimampir"
        lead="Jadwal kegiatan yang terbuka untuk warga. Tanggal, waktu, dan lokasi ditampilkan setelah dipastikan bersama penyelenggara."
      />

      <section className="bagian bagian--terang" aria-labelledby="agenda-mendatang-judul">
        <div className="wrap">
          <div className="judul-bagian-kecil">
            <h2 id="agenda-mendatang-judul">Agenda mendatang</h2>
            <span>{mendatang.length} kegiatan</span>
          </div>
          {mendatang.length > 0 ? (
            <DaftarAgenda daftar={mendatang} />
          ) : (
            <EmptyState
              label="Agenda mendatang"
              judul="Belum ada agenda mendatang yang dicatat."
              isi={
                <p>
                  Kanal Tajug tidak menampilkan jadwal contoh. Agenda kegiatan akan diumumkan setelah
                  tanggal dan lokasinya dipastikan bersama penyelenggara.
                </p>
              }
              aksi={{ label: 'Kirim jadwal kegiatan', href: hrefRute('/kirim?jenis=agenda') }}
            />
          )}
        </div>
      </section>

      {lampau.length > 0 && (
        <section className="bagian bagian--putih" aria-labelledby="agenda-lampau-judul">
          <div className="wrap">
            <div className="judul-bagian-kecil">
              <h2 id="agenda-lampau-judul">Agenda yang sudah berlangsung</h2>
              <span>{lampau.length} kegiatan</span>
            </div>
            <DaftarAgenda daftar={lampau} />
          </div>
        </section>
      )}
    </>
  )
}
