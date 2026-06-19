'use client'
import { useRef, useEffect } from 'react'
import { useTranslations } from 'next-intl'
import { motion, useInView } from 'framer-motion'
import Image from 'next/image'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReducedMotion } from '@/hooks/useReducedMotion'

gsap.registerPlugin(ScrollTrigger)

export function Concept() {
  const t = useTranslations('concept')
  const sectionRef = useRef<HTMLElement>(null)
  const imageWrapRef = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const inView = useInView(sectionRef, { once: true, margin: '-100px' })

  useEffect(() => {
    if (reduced || !imageWrapRef.current || !sectionRef.current) return
    const ctx = gsap.context(() => {
      gsap.to(imageWrapRef.current, {
        yPercent: -15,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [reduced])

  const fadeUp = reduced
    ? { hidden: {}, visible: {} }
    : {
        hidden: { opacity: 0, y: 40 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' as const } },
      }

  return (
    <section
      id="story"
      ref={sectionRef}
      className="py-24 md:py-32 px-6 md:px-10 lg:px-20 max-w-screen-xl mx-auto"
    >
      <div className="grid md:grid-cols-[2fr_3fr] gap-12 md:gap-20 items-center">
        {/* Parallax image */}
        <div className="relative overflow-hidden aspect-[3/4] rounded-sm">
          <div ref={imageWrapRef} className="absolute inset-[-10%] w-[120%] h-[120%]">
            <Image
              src="/images/restaurant-front.png"
              alt="Nomad Urban Food terrace by night"
              fill
              sizes="(max-width: 768px) 100vw, 40vw"
              className="object-cover"
              priority
            />
          </div>
        </div>

        {/* Text */}
        <motion.div
          className="relative"
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
        >
          <motion.p variants={fadeUp} className="text-[11px] tracking-[0.3em] uppercase text-nomad-gold mb-3 font-body">
            {t('number')} · {t('label')}
          </motion.p>

          <motion.h2
            variants={fadeUp}
            className="font-display font-bold text-nomad-white leading-tight mb-8"
            style={{ fontSize: 'clamp(34px, 5vw, 68px)' }}
          >
            {t('heading')}
          </motion.h2>

          <motion.p variants={fadeUp} className="text-nomad-cream/80 font-body leading-relaxed mb-5">
            {t('p1')}
          </motion.p>
          <motion.p variants={fadeUp} className="text-nomad-cream/80 font-body leading-relaxed mb-5">
            {t('p2')}
          </motion.p>
          <motion.p variants={fadeUp} className="text-nomad-cream/80 font-body leading-relaxed mb-10">
            {t('p3')}
          </motion.p>

          <motion.blockquote variants={fadeUp} className="border-l-2 border-nomad-gold pl-6">
            <p className="font-display italic text-2xl md:text-3xl text-nomad-gold">
              &ldquo;{t('quote')}&rdquo;
            </p>
          </motion.blockquote>

          {/* Ambient compass glow */}
          <div
            className="absolute right-0 top-1/4 w-80 h-80 rounded-full pointer-events-none -z-10"
            style={{ background: 'radial-gradient(circle, rgba(200,146,42,0.07) 0%, transparent 70%)' }}
            aria-hidden="true"
          />
        </motion.div>
      </div>
    </section>
  )
}
