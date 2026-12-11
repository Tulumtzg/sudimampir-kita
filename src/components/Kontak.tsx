import { desa } from '../data'
import { Section } from './Section'

const KOSONG = <span className="kosong">Belum diisi</span>

export function Kontak() {
  const { alamat, telepon, surel, jamLayanan, catatan } = desa.kontak

  return (
    <Section
      id="kontak"
      nomor="05"
      judul="Kontak"
      ringkas="Kanal yang boleh dipublikasikan. Jangan cantumkan nomor pribadi tanpa izin pemiliknya."
    >
      <div className="kontak-grid">
        <dl className="kontak-daftar">
          <div>
            <dt>Alamat balai desa</dt>
            <dd>{alamat ?? KOSONG}</dd>
          </div>
          <div>
            <dt>Telepon</dt>
            <dd>
              {telepon ? <a href={`tel:${telepon.replace(/\s+/g, '')}`}>{telepon}</a> : KOSONG}
            </dd>
          </div>
          <div>
            <dt>Surel</dt>
            <dd>{surel ? <a href={`mailto:${surel}`}>{surel}</a> : KOSONG}</dd>
          </div>
          <div>
            <dt>Jam layanan</dt>
            <dd>{jamLayanan ?? KOSONG}</dd>
          </div>
        </dl>

        <aside className="kontak-catatan">
          <p className="kontak-catatan-judul">Cara mengisi</p>
          <p>{catatan}</p>
          <p>
            Kalau warga punya kabar, foto, atau koreksi data, tulis di kotak
            saran balai desa atau sampaikan saat kegiatan warga. Situs ini hanya
            menampung yang sudah jelas sumbernya.
          </p>
        </aside>
      </div>
    </Section>
  )
}
