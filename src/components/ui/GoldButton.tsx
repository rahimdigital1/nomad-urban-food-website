import Link from 'next/link'
import { ReactNode } from 'react'

interface GoldButtonProps {
  href?: string
  onClick?: () => void
  variant?: 'filled' | 'outline' | 'ghost'
  children: ReactNode
  className?: string
  external?: boolean
}

export function GoldButton({
  href,
  onClick,
  variant = 'outline',
  children,
  className = '',
  external = false,
}: GoldButtonProps) {
  const base =
    'inline-flex items-center gap-2 px-6 py-3 text-sm tracking-widest uppercase font-body font-medium transition-all duration-300 cursor-pointer'

  const variants = {
    filled:  'bg-nomad-gold text-nomad-black hover:bg-nomad-gold-dim',
    outline: 'border border-nomad-gold text-nomad-gold hover:bg-nomad-gold hover:text-nomad-black',
    ghost:   'border border-nomad-cream/30 text-nomad-cream hover:border-nomad-gold hover:text-nomad-gold',
  }

  const cls = `${base} ${variants[variant]} ${className}`

  if (href) {
    const isExternal = external || href.startsWith('http') || href.startsWith('tel:') || href.startsWith('mailto:')
    if (isExternal) {
      return (
        <a
          href={href}
          className={cls}
          target={external ? '_blank' : undefined}
          rel={external ? 'noopener noreferrer' : undefined}
        >
          {children}
        </a>
      )
    }
    return <Link href={href} className={cls}>{children}</Link>
  }

  return (
    <button onClick={onClick} className={cls} type="button">
      {children}
    </button>
  )
}
