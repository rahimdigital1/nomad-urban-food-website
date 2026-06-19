'use client'
import { useEffect, useRef } from 'react'
import { useTranslations } from 'next-intl'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'
import { GoldButton } from '@/components/ui/GoldButton'
import { useReducedMotion } from '@/hooks/useReducedMotion'

export function Hero() {
  const t = useTranslations('hero')
  const reduced = useReducedMotion()
  const chevronRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (reduced || !chevronRef.current) return
    gsap.to(chevronRef.current, {
      y: 8,
      repeat: -1,
      yoyo: true,
      duration: 1,
      ease: 'power1.inOut',
    })
    return () => gsap.killTweensOf(chevronRef.current)
  }, [reduced])

  const container = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.15, delayChildren: 0.3 } },
  }

  const item = reduced
    ? { hidden: {}, visible: {} }
    : {
        hidden: { opacity: 0, y: 40 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.25, 0.1, 0.25, 1] as const } },
      }

  return (
    <section
      id="hero"
      className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden"
    >
      {/* Video background */}
      <video
        className="absolute inset-0 w-full h-full object-cover"
        src="/videos/hero.mp4"
        autoPlay
        muted
        loop
        playsInline
        poster="/images/restaurant-front.png"
        aria-hidden="true"
      />

      {/* Gradient overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(to bottom, rgba(10,10,10,0.3) 0%, rgba(10,10,10,0.6) 55%, #0A0A0A 100%)',
        }}
        aria-hidden="true"
      />

      {/* Content */}
      <motion.div
        className="relative z-10 text-center px-6 max-w-5xl mx-auto"
        variants={container}
        initial="hidden"
        animate="visible"
      >
        <motion.p
          variants={item}
          className="font-body text-[11px] tracking-[0.3em] uppercase text-nomad-gold mb-6"
        >
          {t('location')}
        </motion.p>

        <motion.h1
          variants={item}
          className="font-display font-bold leading-[0.88] mb-1 text-nomad-white"
          style={{ fontSize: 'clamp(60px, 12vw, 148px)' }}
        >
          {t('line1')}
        </motion.h1>

        <motion.h1
          variants={item}
          className="font-display font-bold leading-[0.88] mb-8 text-nomad-gold"
          style={{ fontSize: 'clamp(60px, 12vw, 148px)' }}
        >
          {t('line2')}
        </motion.h1>

        <motion.p
          variants={item}
          className="font-body text-nomad-cream/90 text-lg md:text-xl mb-10 max-w-lg mx-auto"
        >
          {t('sub')}
        </motion.p>

        <motion.div variants={item} className="flex flex-wrap gap-4 justify-center">
          <GoldButton href="#find-us" variant="outline">
            {t('ctaFind')}
          </GoldButton>
          <GoldButton href="#menu" variant="ghost">
            {t('ctaMenu')}
          </GoldButton>
        </motion.div>
      </motion.div>

      {/* Scroll chevron */}
      <div
        ref={chevronRef}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-nomad-gold/70"
        aria-hidden="true"
      >
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <path
            d="M5 8l6 6 6-6"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </section>
  )
}
