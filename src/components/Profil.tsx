import { desa } from '../data'
import { Section } from './Section'

export function Profil() {
  return (
    <Section
      id="profil"
      nomor="01"
      judul="Profil desa"
      ringkas="Data yang jarang berubah. Kalau ada angka baru dari kantor desa, perbarui di sini."
    >
      <dl className="profil-grid">
        {desa.profil.map((item) => (
          <div className="profil-item" key={item.label}>
            <dt>{item.label}</dt>
            <dd>
              {item.nilai ? (
                item.nilai
              ) : (
                <span className="kosong">Belum diisi</span>
              )}
              {!item.nilai && item.petunjuk && (
                <span className="petunjuk">{item.petunjuk}</span>
              )}
            </dd>
          </div>
        ))}
      </dl>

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
      </div>
    </Section>
  )
}
