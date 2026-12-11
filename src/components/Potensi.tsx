import { desa } from '../data'
import { Section } from './Section'

export function Potensi() {
  const adaContoh = desa.potensi.some((item) => item.contoh)

  return (
    <Section
      id="potensi"
      nomor="02"
      judul="Potensi desa"
      ringkas="Yang bisa ditawarkan desa ini ke orang luar — dan yang perlu diketahui warga sendiri."
    >
      {adaContoh && (
        <p className="catatan-contoh">
          Kartu bertanda <span className="lencana">contoh</span> masih kerangka.
          Ganti isinya dengan potensi yang benar-benar ada di desa.
        </p>
      )}

      <div className="kartu-grid">
        {desa.potensi.map((item) => (
          <article className="kartu" key={item.judul}>
            <div className="kartu-kepala">
              <h3>{item.judul}</h3>
              {item.contoh && <span className="lencana">contoh</span>}
            </div>
            <p>{item.ringkas}</p>
          </article>
        ))}
      </div>
    </Section>
  )
}
