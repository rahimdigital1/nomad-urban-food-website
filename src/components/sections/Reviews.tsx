'use client'
import { useRef } from 'react'
import { useTranslations } from 'next-intl'
import { motion, useInView } from 'framer-motion'
import { reviews, type ReviewItem } from '@/data/reviews'
import { StarRating } from '@/components/ui/StarRating'
import { useReducedMotion } from '@/hooks/useReducedMotion'

const TRUNCATE = 165

function ReviewCard({
  item,
  index,
  reduced,
}: {
  item: ReviewItem
  index: number
  reduced: boolean
}) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const text =
    item.text.length > TRUNCATE ? item.text.slice(0, TRUNCATE).trimEnd() + '…' : item.text

  return (
    <motion.div
      ref={ref}
      initial={reduced ? false : { opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: (index % 3) * 0.09 }}
      className="bg-nomad-black border border-nomad-gold/10 rounded-sm p-6 flex flex-col gap-3"
    >
      <StarRating rating={item.rating} />
      <p className="text-nomad-cream/85 font-body text-sm leading-relaxed flex-1">
        &ldquo;{text}&rdquo;
      </p>
      <div className="flex items-center justify-between pt-2 border-t border-nomad-gold/8">
        <p className="text-nomad-cream font-body font-medium text-sm">{item.name}</p>
        <time className="text-nomad-mist text-xs font-body">{item.date}</time>
      </div>
    </motion.div>
  )
}

export function Reviews() {
  const t = useTranslations('reviews')
  const reduced = useReducedMotion()

  return (
    <section className="bg-nomad-void py-24 md:py-32 px-6 md:px-10">
      <div className="max-w-screen-xl mx-auto">
        <p className="text-[11px] tracking-[0.3em] uppercase text-nomad-gold mb-3 font-body">
          {t('number')}
        </p>
        <h2
          className="font-display font-bold text-nomad-white mb-14"
          style={{ fontSize: 'clamp(30px, 4vw, 52px)' }}
        >
          {t('heading')}
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {reviews.map((review, i) => (
            <ReviewCard key={review.id} item={review} index={i} reduced={reduced} />
          ))}
        </div>
      </div>
    </section>
  )
}
