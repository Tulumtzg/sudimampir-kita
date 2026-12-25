import { formatTanggal, bagianTanggal } from '../lib/tanggal'
import type { Agenda } from '../types/konten'

const LABEL_STATUS: Record<Agenda['status'], string> = {
  terjadwal: 'Terjadwal',
  dibatalkan: 'Dibatalkan',
  selesai: 'Selesai',
}

export function DaftarAgenda({ daftar }: { daftar: Agenda[] }) {
  return (
    <ol className="agenda-daftar">
      {daftar.map((item) => {
        const tanggal = bagianTanggal(item.tanggal)
        return (
          <li className="agenda-item" key={item.id} data-muncul>
            <div className="agenda-item__tanggal" aria-hidden="true">
              {tanggal ? (
                <>
                  <span className="agenda-item__hari">{tanggal.hari}</span>
                  <span className="agenda-item__bulan">
                    {tanggal.bulanSingkat} {tanggal.tahun}
                  </span>
                </>
              ) : (
                <span className="agenda-item__menyusul">Tanggal menyusul</span>
              )}
            </div>
            <div className="agenda-item__isi">
              <div className="agenda-item__atas">
                <h3>{item.judul}</h3>
                {item.status !== 'terjadwal' && (
                  <span className={`lencana-status lencana-status--${item.status}`}>
                    {LABEL_STATUS[item.status]}
                  </span>
                )}
              </div>
              <p className="agenda-item__deskripsi">{item.deskripsi}</p>
              <dl className="agenda-item__rincian">
                <div>
                  <dt>Tanggal</dt>
                  <dd>{formatTanggal(item.tanggal)}</dd>
                </div>
                {item.waktu && (
                  <div>
                    <dt>Waktu</dt>
                    <dd>{item.waktu}</dd>
                  </div>
                )}
                {item.lokasi && (
                  <div>
                    <dt>Lokasi</dt>
                    <dd>{item.lokasi}</dd>
                  </div>
                )}
                {item.penyelenggara && (
                  <div>
                    <dt>Penyelenggara</dt>
                    <dd>{item.penyelenggara}</dd>
                  </div>
                )}
              </dl>
            </div>
          </li>
        )
      })}
    </ol>
  )
}
