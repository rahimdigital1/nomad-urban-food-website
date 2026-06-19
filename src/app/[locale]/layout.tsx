import { NextIntlClientProvider } from 'next-intl'
import { getMessages, getTranslations } from 'next-intl/server'
import { Cormorant_Garamond, DM_Sans } from 'next/font/google'
import type { Metadata } from 'next'
import { routing } from '@/i18n/routing'
import { LenisProvider } from '@/components/providers/LenisProvider'
import { localBusinessJsonLd } from '@/lib/structuredData'
import { Nav } from '@/components/layout/Nav'
import { StatusBar } from '@/components/layout/StatusBar'
import { Footer } from '@/components/layout/Footer'
import '../globals.css'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-display',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-body',
  display: 'swap',
})

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params

  const descriptions: Record<string, string> = {
    en: 'Global flavours in the heart of Puerto de Alcudia, Mallorca. Gyozas, tacos, bao, woks and signature cocktails. Open Mon–Wed & Fri–Sun 4 PM – 12 AM.',
    es: 'Sabores del mundo en el corazón de Puerto de Alcudia, Mallorca. Gyozas, tacos, bao, woks y cócteles. Abierto Lun–Mié y Vie–Dom 16:00–00:00.',
    de: 'Globale Aromen im Herzen von Puerto de Alcudia, Mallorca. Gyozas, Tacos, Bao, Woks und Signature-Cocktails. Geöffnet Mo–Mi & Fr–So 16:00–00:00.',
    sv: 'Globala smaker i hjärtat av Puerto de Alcudia, Mallorca. Gyozas, tacos, bao, woks och signaturcocktails. Öppet mån–ons & fre–sön 16:00–00:00.',
  }

  return {
    title: 'Nomad Urban Food — Global Flavours · Puerto de Alcudia',
    description: descriptions[locale] ?? descriptions.en,
    openGraph: {
      title: 'Nomad Urban Food Restaurante',
      description: descriptions[locale] ?? descriptions.en,
      images: [{ url: '/images/restaurant-front.png', width: 1200, height: 630 }],
      locale,
      type: 'website',
    },
  }
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const messages = await getMessages()

  return (
    <html lang={locale} className={`${cormorant.variable} ${dmSans.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
        />
      </head>
      <body className="bg-nomad-black font-body antialiased">
        <NextIntlClientProvider messages={messages}>
          <LenisProvider>
            <Nav locale={locale} />
            <StatusBar />
            {children}
            <Footer locale={locale} />
          </LenisProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  )
}
