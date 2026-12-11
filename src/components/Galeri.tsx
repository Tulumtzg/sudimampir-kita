import { desa } from '../data'
import { Section } from './Section'

export function Galeri() {
  const adaFoto = desa.galeri.some((item) => item.foto)

  return (
    <Section
      id="galeri"
      nomor="04"
      judul="Galeri"
      ringkas="Foto desa, kegiatan, dan hasil usaha warga. Dipotong dan dikompres dulu supaya tidak berat."
    >
      {!adaFoto && (
        <p className="catatan-contoh">
          Belum ada foto. Simpan berkas di <code>public/foto/</code>, lalu tulis
          nama berkasnya pada <code>galeri</code> di <code>desa.json</code>.
        </p>
      )}

      <div className="galeri-grid">
        {desa.galeri.map((item) => (
          <figure className="galeri-item" key={item.judul}>
            {item.foto ? (
              <img src={item.foto} alt={item.judul} loading="lazy" />
            ) : (
              <div className="galeri-kosong" aria-hidden="true">
                <span>foto menyusul</span>
              </div>
            )}
            <figcaption>{item.judul}</figcaption>
          </figure>
        ))}
      </div>
    </Section>
  )
}
