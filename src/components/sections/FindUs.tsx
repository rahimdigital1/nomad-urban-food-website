import { useTranslations } from 'next-intl'
import { GoldButton } from '@/components/ui/GoldButton'

const MAPS_EMBED =
  'https://maps.google.com/maps?q=39.841901,3.1313318&hl=en&z=17&output=embed'

const MAPS_DIRECTIONS = 'https://maps.app.goo.gl/xoiUgFvKcdCzSFm27'

export function FindUs() {
  const t = useTranslations('findUs')

  return (
    <section id="find-us" className="bg-nomad-black py-24 md:py-32 px-6 md:px-10">
      <div className="max-w-screen-xl mx-auto grid md:grid-cols-2 gap-12 md:gap-20 items-start">
        {/* Info column */}
        <div>
          <p className="text-[11px] tracking-[0.3em] uppercase text-nomad-gold mb-3 font-body">
            {t('number')}
          </p>
          <h2
            className="font-display font-bold text-nomad-white mb-10"
            style={{ fontSize: 'clamp(30px, 4vw, 52px)' }}
          >
            {t('heading')}
          </h2>

          {/* Address */}
          <div className="flex gap-3 mb-8">
            <span className="text-nomad-gold mt-0.5 shrink-0" aria-hidden="true">◈</span>
            <address className="text-nomad-cream font-body leading-relaxed not-italic whitespace-pre-line">
              {t('address')}
            </address>
          </div>

          {/* Hours */}
          <div className="mb-10">
            <p className="text-[11px] tracking-[0.25em] uppercase text-nomad-mist mb-4 font-body">
              {t('hoursHeading')}
            </p>
            <div className="space-y-2.5">
              <div className="flex justify-between text-sm font-body border-b border-nomad-gold/8 pb-2">
                <span className="text-nomad-mist">{t('monWed')}</span>
                <span className="text-nomad-cream">{t('hours')}</span>
              </div>
              <div className="flex justify-between text-sm font-body border-b border-nomad-gold/8 pb-2">
                <span className="text-nomad-mist">{t('friSun')}</span>
                <span className="text-nomad-cream">{t('hours')}</span>
              </div>
              <div className="flex justify-between text-sm font-body pb-2">
                <span className="text-nomad-mist">{t('thu')}</span>
                <span className="text-nomad-mist/55 italic">{t('thuValue')}</span>
              </div>
            </div>
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row flex-wrap gap-3">
            <GoldButton href="tel:+34971964547" variant="outline">
              {t('callBtn')}
            </GoldButton>
            <GoldButton href="mailto:nomadurbanfood@gmail.com" variant="ghost">
              {t('emailBtn')}
            </GoldButton>
            <GoldButton href={MAPS_DIRECTIONS} variant="filled" external>
              {t('directionsBtn')} →
            </GoldButton>
          </div>
        </div>

        {/* Map column */}
        <div className="rounded-sm overflow-hidden h-72 md:h-[460px] border border-nomad-gold/10">
          <iframe
            src={MAPS_EMBED}
            width="100%"
            height="100%"
            style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) saturate(0.8)' }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Nomad Urban Food Restaurante location map"
          />
        </div>
      </div>
    </section>
  )
}
