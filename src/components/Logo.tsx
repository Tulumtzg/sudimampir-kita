interface LogoProps {
  className?: string
  terang?: boolean
}

/** Lambang Kanal Tajug: atap tajug bertingkat dengan matahari terakota. */
export function Logo({ className, terang = false }: LogoProps) {
  return (
    <svg
      className={`logo${terang ? ' logo--terang' : ''}${className ? ` ${className}` : ''}`}
      viewBox="0 0 40 40"
      aria-hidden="true"
      focusable="false"
    >
      <rect className="logo__latar" width="40" height="40" rx="3" fill="#183B32" />
      <g className="logo__atap" fill="#F4F0E7">
        <path d="M20 7.2 26.6 14.4H13.4L20 7.2Z" />
        <path d="M20 16 30 23.6H10L20 16Z" />
        <path d="M20 25 34.4 33.4H5.6L20 25Z" />
      </g>
      <circle className="logo__surya" cx="32.4" cy="8.6" r="2.3" fill="#C76B48" />
    </svg>
  )
}
