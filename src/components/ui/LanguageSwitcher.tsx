'use client'
import { usePathname, useRouter } from 'next/navigation'
import { routing } from '@/i18n/routing'

const labels: Record<string, string> = {
  en: 'EN',
  es: 'ES',
  de: 'DE',
  sv: 'SV',
}

interface LanguageSwitcherProps {
  currentLocale: string
}

export function LanguageSwitcher({ currentLocale }: LanguageSwitcherProps) {
  const router = useRouter()
  const pathname = usePathname()

  function switchLocale(locale: string) {
    const segments = pathname.split('/')
    segments[1] = locale
    router.push(segments.join('/'))
  }

  return (
    <div className="flex items-center gap-1">
      {routing.locales.map((locale, i) => (
        <span key={locale} className="flex items-center gap-1">
          <button
            onClick={() => switchLocale(locale)}
            className={`text-xs tracking-widest uppercase transition-colors duration-200 ${
              locale === currentLocale
                ? 'text-nomad-gold font-medium'
                : 'text-nomad-mist hover:text-nomad-cream'
            }`}
          >
            {labels[locale]}
          </button>
          {i < routing.locales.length - 1 && (
            <span className="text-nomad-mist/40 text-xs">·</span>
          )}
        </span>
      ))}
    </div>
  )
}
