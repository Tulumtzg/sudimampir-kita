import type { ReactNode } from 'react'
import { IkonPanah } from './IkonPanah'

interface TautanPanahProps {
  href: string
  children: ReactNode
  terang?: boolean
  className?: string
}

export function TautanPanah({ href, children, terang = false, className }: TautanPanahProps) {
  return (
    <a
      className={`tautan-panah${terang ? ' tautan-panah--terang' : ''}${className ? ` ${className}` : ''}`}
      href={href}
    >
      <span>{children}</span>
      <IkonPanah className="tautan-panah__panah" />
    </a>
  )
}
