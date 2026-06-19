'use client'
import { useRef, useEffect } from 'react'
import { useTranslations } from 'next-intl'
import { motion, useInView } from 'framer-motion'
import Image from 'next/image'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { GoldButton } from '@/components/ui/GoldButton'
import { useReducedMotion } from '@/hooks/useReducedMotion'

gsap.registerPlugin(ScrollTrigger)

export function SignatureDish() {
  const t = useTranslations('signature')
  const sectionRef = useRef<HTMLElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const inView = useInView(sectionRef, { once: true, margin: '-80px' })

  useEffect(() => {
    if (reduced || !imageRef.current || !sectionRef.current) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        imageRef.current,
        { scale: 1.08 },
        {
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'center center',
            scrub: true,
          },
        }
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [reduced])

  const fadeUp = (i: number) =>
    reduced
      ? {}
      : {
          initial: { opacity: 0, y: 30 },
          animate: inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 },
          transition: { duration: 0.7, delay: i * 0.1 },
        }

  return (
    <section ref={sectionRef} className="bg-nomad-void overflow-hidden">
      <div className="grid md:grid-cols-2 min-h-[70vh]">
        {/* Image */}
        <div ref={imageRef} className="relative min-h-[50vh] md:min-h-0 overflow-hidden">
          <Image
            src="/images/food-gambas.png"
            alt="Gambas Chili Garlic — NOMAD signature dish"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
          <div
            className="absolute inset-0 hidden md:block"
            style={{ background: 'linear-gradient(to right, transparent 60%, #111111)' }}
            aria-hidden="true"
          />
        </div>

        {/* Text */}
        <div className="flex flex-col justify-center px-8 md:px-16 py-16">
          <motion.p {...fadeUp(0)} className="text-[11px] tracking-[0.3em] uppercase text-nomad-gold mb-4 font-body">
            {t('eyebrow')}
          </motion.p>

          <motion.h2
            {...fadeUp(1)}
            className="font-display font-bold text-nomad-white leading-tight mb-3"
            style={{ fontSize: 'clamp(38px, 6vw, 88px)' }}
          >
            {t('name')}
          </motion.h2>

          <motion.p {...fadeUp(2)} className="text-3xl text-nomad-gold font-display mb-6">
            {t('price')}
          </motion.p>

          <motion.p {...fadeUp(3)} className="text-nomad-cream/80 font-body leading-relaxed mb-10 max-w-sm">
            {t('desc')}
          </motion.p>

          <motion.div {...fadeUp(4)}>
            <GoldButton href="#menu" variant="outline">
              {t('cta')} →
            </GoldButton>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
