'use client'

import { motion, useReducedMotion } from 'framer-motion'
import SectionEyebrow from '@/components/ui/SectionEyebrow'
import { testimonials } from '@/data/testimonials'

function Stars({ count }: { count: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} viewBox="0 0 24 24" className="w-4 h-4 fill-rose">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </div>
  )
}

export default function TestimonialsPage() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <>
      {/* Hero strip */}
      <div className="bg-blush py-20 md:py-28 text-center">
        <div className="max-w-3xl mx-auto px-6">
          <SectionEyebrow text="Reviews" />
          <h1 className="font-cormorant italic text-deep text-[clamp(40px,5vw,64px)] leading-tight mb-4">
            Love Notes
          </h1>
          <p className="font-dm text-grey text-[15px] mb-4">
            Words from couples and clients who trusted us with their most important days.
          </p>
          <div className="flex items-center justify-center gap-2">
            <div className="flex items-center gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <svg key={i} viewBox="0 0 24 24" className="w-5 h-5 fill-rose">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
              ))}
            </div>
            <span className="font-dm text-[14px] text-grey">4.9/5 · 200+ Reviews</span>
          </div>
        </div>
      </div>

      {/* Masonry testimonials grid */}
      <section className="bg-white py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-6 md:px-12">
          <div className="columns-1 md:columns-3 gap-4 md:gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name + i}
                initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
                whileInView={prefersReducedMotion ? {} : { opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.08, ease: [0.25, 0.1, 0.25, 1] }}
                className="break-inside-avoid mb-4 md:mb-6"
              >
                <div className="bg-white border border-blush rounded-2xl p-6 md:p-7">
                  {/* Decorative quotation mark */}
                  <p className="font-cormorant text-6xl text-rose-light leading-none mb-2">&ldquo;</p>
                  <p className="font-dm text-[14px] text-grey leading-[1.85] mb-5 italic">
                    {t.quote}
                  </p>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-dm-serif text-deep text-[15px]">{t.name}</p>
                      <p className="font-dm text-[12px] text-mauve mt-0.5">{t.event}</p>
                    </div>
                    <Stars count={t.stars} />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-blush py-16 text-center">
        <div className="max-w-xl mx-auto px-6">
          <SectionEyebrow text="Your Turn" />
          <h2 className="font-dm-serif text-deep text-2xl md:text-3xl mb-4">
            Ready to Write Your Story?
          </h2>
          <p className="font-dm text-grey text-[14px] mb-6">
            Join 200+ happy couples and clients who trusted Bloom Events with their most special days.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center bg-rose hover:bg-rose-dark text-white font-dm font-semibold text-[13px] tracking-[0.1em] uppercase px-7 py-3.5 rounded-full transition-colors duration-200"
          >
            Book a Free Consultation
          </a>
        </div>
      </section>
    </>
  )
}
