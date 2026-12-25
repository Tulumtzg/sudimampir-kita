import { hrefRute } from '../hooks/useRute'

export interface RemahItem {
  label: string
  path?: string
}

/** Jejak navigasi untuk halaman detail. */
export function Breadcrumb({ items }: { items: RemahItem[] }) {
  return (
    <nav className="remah" aria-label="Jejak navigasi">
      <ol>
        {items.map((item, indeks) => {
          const terakhir = indeks === items.length - 1
          return (
            <li key={`${item.label}-${indeks}`}>
              {item.path && !terakhir ? (
                <a href={hrefRute(item.path)}>{item.label}</a>
              ) : (
                <span aria-current={terakhir ? 'page' : undefined}>{item.label}</span>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
