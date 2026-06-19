'use client'
import { useRef, useEffect } from 'react'
import { useTranslations } from 'next-intl'
import Image from 'next/image'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReducedMotion } from '@/hooks/useReducedMotion'

gsap.registerPlugin(ScrollTrigger)

const images = [
  { src: '/images/interior-01.png',      alt: 'Nomad interior — compass logo wall',  w: 480 },
  { src: '/images/food-tacos.png',        alt: 'Taco Mexicano',                        w: 400 },
  { src: '/images/restaurant-front.png',  alt: 'Nomad terrace at night',               w: 540 },
  { src: '/images/food-wings.png',        alt: 'Alitas Asiáticas',                     w: 400 },
  { src: '/images/interior-02.png',       alt: 'Nomad interior ambiance',              w: 480 },
  { src: '/images/food-bao.png',          alt: 'Bao in bamboo steamer',                w: 360 },
  { src: '/images/food-croquettes.png',   alt: 'Nomad Croquets',                       w: 380 },
  { src: '/images/food-drinks.png',       alt: 'Cocktails at Nomad',                   w: 380 },
]

export function Gallery() {
  const t = useTranslations('gallery')
  const sectionRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    if (reduced || !trackRef.current || !sectionRef.current) return

    const track = trackRef.current
    const section = sectionRef.current

    const ctx = gsap.context(() => {
      const getWidth = () => track.scrollWidth - window.innerWidth

      gsap.to(track, {
        x: () => -getWidth(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${getWidth()}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      })
    }, section)

    return () => ctx.revert()
  }, [reduced])

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="bg-nomad-black overflow-hidden"
    >
      {/* Header */}
      <div className="px-6 md:px-10 pt-20 pb-8">
        <p className="text-[11px] tracking-[0.3em] uppercase text-nomad-gold mb-3 font-body">
          {t('number')}
        </p>
        <h2
          className="font-display font-bold text-nomad-white"
          style={{ fontSize: 'clamp(30px, 4vw, 52px)' }}
        >
          {t('heading')}
        </h2>
      </div>

      {/* Scroll strip */}
      <div
        ref={trackRef}
        className={`flex gap-3 px-6 pb-16 items-end ${reduced ? 'flex-wrap' : ''}`}
        style={{ width: reduced ? '100%' : 'max-content' }}
      >
        {images.map((img, i) => (
          <div
            key={i}
            className="relative shrink-0 overflow-hidden rounded-sm group"
            style={{ width: img.w, height: 500 }}
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              sizes={`${img.w}px`}
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              loading={i < 2 ? 'eager' : 'lazy'}
            />
            {/* Hover caption */}
            <div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4"
              style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 55%)' }}
            >
              <p className="text-[11px] tracking-widest uppercase text-nomad-cream font-body">
                {img.alt}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
