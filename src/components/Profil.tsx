import { desa } from '../data'
import type { ProfilItem } from '../data'
import { Section } from './Section'

interface Kelompok {
  nama: string
  item: ProfilItem[]
}

export function Profil() {
  // Data tetap dikelompokkan sesuai urutan kemunculannya di desa.json.
  const kelompok = desa.profil.reduce<Kelompok[]>((hasil, item) => {
    const terakhir = hasil[hasil.length - 1]
    if (terakhir && terakhir.nama === item.kelompok) {
      terakhir.item.push(item)
    } else {
      hasil.push({ nama: item.kelompok, item: [item] })
    }
    return hasil
  }, [])

  return (
    <Section
      id="profil"
      nomor="01"
      judul="Profil desa"
      ringkas="Data yang jarang berubah. Angka di bawah berasal dari publikasi BPS, bukan perkiraan."
    >
      {kelompok.map((k) => (
        <div className="profil-kelompok" key={k.nama}>
          <h3>{k.nama}</h3>
          <dl className="profil-grid">
            {k.item.map((item) => (
              <div className="profil-item" key={item.label}>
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
                    <span className="kosong">Belum diisi</span>
                  )}
                  {!item.nilai && item.petunjuk && (
                    <span className="petunjuk">{item.petunjuk}</span>
                  )}
                  {item.catatan && <span className="keterangan">{item.catatan}</span>}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      ))}

      <div className="sumber">
        <p className="sumber-judul">Sumber data</p>
        <ul>
          {desa.sumber.map((s) => (
            <li key={s.nama}>
              {s.tautan ? (
                <a href={s.tautan} target="_blank" rel="noreferrer">
                  {s.nama}
                </a>
              ) : (
                <span>{s.nama}</span>
              )}
            </li>
          ))}
        </ul>
        <p className="sumber-catatan">{desa.sumberCatatan}</p>
      </div>
    </Section>
  )
}
