'use client'
import { useEffect, useRef, useState } from 'react'
import { useTranslations } from 'next-intl'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { motion, AnimatePresence } from 'framer-motion'
import { CompassLogo } from '@/components/ui/CompassLogo'
import { LanguageSwitcher } from '@/components/ui/LanguageSwitcher'

gsap.registerPlugin(ScrollTrigger)

interface NavProps {
  locale: string
}

export function Nav({ locale }: NavProps) {
  const t = useTranslations('nav')
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const compassRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(compassRef.current, {
        rotation: 360,
        ease: 'none',
        scrollTrigger: {
          start: 'top top',
          end: 'max',
          scrub: 2,
        },
      })
    })
    return () => ctx.revert()
  }, [])

  const links = [
    { href: '#story',   label: t('story')  },
    { href: '#menu',    label: t('menu')   },
    { href: '#gallery', label: t('gallery') },
    { href: '#find-us', label: t('findUs') },
  ]

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 h-16 flex items-center px-6 md:px-10 transition-all duration-500 ${
          scrolled ? 'bg-nomad-void border-b border-nomad-gold/15' : 'bg-transparent'
        }`}
      >
        {/* Logo */}
        <a href="#" className="flex items-center gap-2.5 text-nomad-gold shrink-0">
          <span ref={compassRef} className="inline-flex">
            <CompassLogo size={28} />
          </span>
          <span className="font-display text-xl font-semibold tracking-wider text-nomad-white">
            NOMAD
          </span>
        </a>

        {/* Desktop anchor links */}
        <nav className="hidden md:flex items-center gap-8 mx-auto" aria-label="Main navigation">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-xs tracking-widest uppercase text-nomad-mist hover:text-nomad-gold transition-colors duration-200"
            >
              {l.label}
            </a>
          ))}
        </nav>

        {/* Right side */}
        <div className="hidden md:flex items-center gap-6 ml-auto">
          <LanguageSwitcher currentLocale={locale} />
          <a
            href="tel:+34971964547"
            className="text-xs tracking-widest text-nomad-mist hover:text-nomad-gold transition-colors duration-200"
          >
            +34 971 964 547
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen(true)}
          className="ml-auto md:hidden text-nomad-cream p-2"
          aria-label="Open menu"
        >
          <span className="block w-5 h-px bg-current mb-1.5" />
          <span className="block w-5 h-px bg-current mb-1.5" />
          <span className="block w-3.5 h-px bg-current" />
        </button>
      </header>

      {/* Mobile full-screen overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[100] bg-nomad-black flex flex-col p-8"
          >
            <button
              onClick={() => setMenuOpen(false)}
              className="self-end text-nomad-mist hover:text-nomad-cream text-4xl leading-none mb-12"
              aria-label="Close menu"
            >
              ×
            </button>
            <nav className="flex flex-col gap-8">
              {links.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  onClick={() => setMenuOpen(false)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08 }}
                  className="font-display text-5xl text-nomad-white hover:text-nomad-gold transition-colors"
                >
                  {l.label}
                </motion.a>
              ))}
            </nav>
            <div className="mt-auto pt-8">
              <LanguageSwitcher currentLocale={locale} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
