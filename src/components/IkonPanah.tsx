interface IkonPanahProps {
  arah?: 'kanan' | 'kiri' | 'atas'
  className?: string
}

/**
 * Panah garis untuk tautan dan tombol. Digambar sebagai SVG agar bentuknya
 * sama di semua perangkat, tidak bergantung pada glyph panah di font.
 */
export function IkonPanah({ arah = 'kanan', className }: IkonPanahProps) {
  return (
    <svg
      className={`ikon-panah${arah !== 'kanan' ? ` ikon-panah--${arah}` : ''}${className ? ` ${className}` : ''}`}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M2.5 8h10.5M9.2 4.2 13 8l-3.8 3.8" />
    </svg>
  )
}
