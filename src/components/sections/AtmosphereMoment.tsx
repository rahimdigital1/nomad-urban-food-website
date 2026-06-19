'use client'
import { useRef, useEffect } from 'react'
import Image from 'next/image'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReducedMotion } from '@/hooks/useReducedMotion'

gsap.registerPlugin(ScrollTrigger)

export function AtmosphereMoment() {
  const sectionRef = useRef<HTMLElement>(null)
  const imageWrapRef = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    if (reduced || !imageWrapRef.current || !sectionRef.current) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        imageWrapRef.current,
        { yPercent: -10 },
        {
          yPercent: 10,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [reduced])

  return (
    <section
      ref={sectionRef}
      className="relative h-[80vh] md:h-screen flex items-center justify-center overflow-hidden"
      aria-label="Restaurant atmosphere"
    >
      {/* Parallax image */}
      <div ref={imageWrapRef} className="absolute inset-[-15%] w-[130%] h-[130%]">
        <Image
          src="/images/food-neon-bar.png"
          alt="Nomad bar — Amor, Alegría y Cerveza Fría neon sign"
          fill
          sizes="100vw"
          className="object-cover"
          loading="lazy"
        />
      </div>

      {/* Dark scrim */}
      <div className="absolute inset-0 bg-nomad-black/55" aria-hidden="true" />

      {/* Centred quote */}
      <div className="relative z-10 text-center px-6 select-none">
        <p
          className="font-display italic text-nomad-white leading-tight"
          style={{ fontSize: 'clamp(36px, 7vw, 92px)' }}
        >
          &ldquo;Amor, Alegría
        </p>
        <p
          className="font-display italic text-nomad-gold leading-tight"
          style={{ fontSize: 'clamp(36px, 7vw, 92px)' }}
        >
          y Cerveza Fría&rdquo;
        </p>
      </div>
    </section>
  )
}
