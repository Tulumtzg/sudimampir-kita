import { desa } from '../data'
import { formatTanggal } from '../lib/tanggal'
import { Section } from './Section'

export function Kegiatan() {
  // Yang bertanggal tampil lebih dulu, dari yang terbaru ke yang terlama.
  const daftar = [...desa.kegiatan].sort((a, b) => {
    if (!a.tanggal && !b.tanggal) return 0
    if (!a.tanggal) return 1
    if (!b.tanggal) return -1
    return b.tanggal.localeCompare(a.tanggal)
  })

  return (
    <Section
      id="kegiatan"
      nomor="03"
      judul="Kegiatan"
      ringkas="Agenda dan kabar warga. Yang terbaru di atas; yang sudah lewat boleh dihapus."
    >
      {daftar.length === 0 ? (
        <p className="kosong-blok">Belum ada kegiatan yang dicatat.</p>
      ) : (
        <ol className="kegiatan-list">
          {daftar.map((item) => (
            <li className="kegiatan-item" key={item.judul}>
              <p className="kegiatan-tanggal">{formatTanggal(item.tanggal)}</p>
              <div className="kegiatan-isi">
                <div className="kartu-kepala">
                  <h3>{item.judul}</h3>
                  {item.contoh && <span className="lencana">contoh</span>}
                </div>
                <p>{item.ringkas}</p>
              </div>
            </li>
          ))}
        </ol>
      )}
    </Section>
  )
}
