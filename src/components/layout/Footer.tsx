import { useTranslations } from 'next-intl'
import { CompassLogo } from '@/components/ui/CompassLogo'
import { LanguageSwitcher } from '@/components/ui/LanguageSwitcher'

interface FooterProps {
  locale: string
}

export function Footer({ locale }: FooterProps) {
  const t = useTranslations('footer')

  return (
    <footer className="bg-nomad-black border-t border-nomad-gold/10 py-16 px-6 text-center">
      <CompassLogo size={72} className="text-nomad-gold/15 mx-auto mb-6" />

      <p className="font-display text-lg text-nomad-mist tracking-wider mb-4">
        {t('tagline')}
      </p>

      <a
        href="https://www.instagram.com/nomadurbanfood"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block text-xs tracking-widest uppercase text-nomad-gold hover:text-nomad-gold-dim transition-colors mb-8"
      >
        @nomadurbanfood
      </a>

      <div className="flex justify-center mb-6">
        <LanguageSwitcher currentLocale={locale} />
      </div>

      <p className="text-xs text-nomad-mist/50">{t('copy')}</p>
    </footer>
  )
}
