'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion, useReducedMotion } from 'framer-motion'
import SectionEyebrow from '@/components/ui/SectionEyebrow'
import { events } from '@/data/events'

const featured = events.filter((e) => e.featured)

export default function PortfolioTeaser() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section className="bg-cream py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="text-center mb-14">
          <SectionEyebrow text="Our Work" />
          <h2 className="text-deep">
            <span className="block font-cormorant italic text-[clamp(32px,4vw,48px)] leading-tight">
              Events We&apos;ve
            </span>
            <span className="block font-dm-serif text-[clamp(28px,4vw,48px)] leading-tight">
              Brought to Life
            </span>
          </h2>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8 mb-12">
          {featured.map((event, i) => (
            <motion.div
              key={event.slug}
              initial={prefersReducedMotion ? {} : { opacity: 0, scale: 0.96 }}
              whileInView={prefersReducedMotion ? {} : { opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.25, 0.1, 0.25, 1] }}
            >
              <Link href={`/portfolio/${event.slug}`} className="group block relative overflow-hidden rounded-2xl aspect-[4/5]">
                <Image
                  src={event.coverImage}
                  alt={event.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  unoptimized
                />
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-rose/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-2">
                  <h3 className="font-dm-serif text-white text-xl text-center px-4">{event.title}</h3>
                  <span className="font-dm text-[11px] tracking-[0.15em] uppercase text-white/80 bg-white/20 px-3 py-1 rounded-full">
                    {event.type}
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 font-dm font-semibold text-[13px] tracking-[0.08em] uppercase text-rose hover:text-rose-dark transition-colors duration-200 border-b border-rose pb-0.5"
          >
            View Full Portfolio →
          </Link>
        </div>
      </div>
    </section>
  )
}
