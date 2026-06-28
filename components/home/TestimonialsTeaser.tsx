'use client'

import Link from 'next/link'
import { motion, useReducedMotion } from 'framer-motion'
import SectionEyebrow from '@/components/ui/SectionEyebrow'
import { testimonials } from '@/data/testimonials'

export default function TestimonialsTeaser() {
  const prefersReducedMotion = useReducedMotion()
  const featured = testimonials.slice(0, 3)

  return (
    <section className="bg-blush py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="text-center mb-14">
          <SectionEyebrow text="Love Notes" />
          <h2 className="font-cormorant italic text-[clamp(32px,4vw,48px)] text-deep leading-tight">
            What Our Couples Say
          </h2>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8 mb-12">
          {featured.map((t, i) => (
            <motion.div
              key={t.name}
              initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
              whileInView={prefersReducedMotion ? {} : { opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.25, 0.1, 0.25, 1] }}
              className="bg-white rounded-2xl p-8 border border-light"
            >
              <p className="font-cormorant text-5xl text-rose-light leading-none mb-3">&ldquo;</p>
              <p className="font-dm text-[14px] text-grey leading-[1.85] mb-5 italic">
                {t.quote}
              </p>
              <p className="font-dm-serif text-deep text-[15px]">{t.name}</p>
              <p className="font-dm text-[12px] text-mauve mt-0.5">{t.event}</p>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <Link
            href="/testimonials"
            className="inline-flex items-center gap-2 font-dm font-semibold text-[13px] tracking-[0.08em] uppercase text-rose hover:text-rose-dark transition-colors duration-200 border-b border-rose pb-0.5"
          >
            Read All Reviews →
          </Link>
        </div>
      </div>
    </section>
  )
}
