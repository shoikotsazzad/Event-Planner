'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion, useReducedMotion } from 'framer-motion'
import SectionEyebrow from '@/components/ui/SectionEyebrow'

const images = [
  'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=600',
  'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=600',
  'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=600',
  'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=600',
  'https://images.unsplash.com/photo-1606800052052-a08af7148866?w=600',
  'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600',
]

export default function GalleryTeaser() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section className="bg-cream py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="text-center mb-14">
          <SectionEyebrow text="Captured Moments" />
          <h2 className="text-deep">
            <span className="block font-dm-serif text-[clamp(28px,4vw,48px)] leading-tight">
              A Glimpse
            </span>
            <span className="block font-cormorant italic text-[clamp(32px,4vw,48px)] leading-tight">
              of Our Events
            </span>
          </h2>
        </div>

        {/* 3×2 Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4 mb-12">
          {images.map((src, i) => (
            <motion.div
              key={src}
              initial={prefersReducedMotion ? {} : { opacity: 0, scale: 0.98 }}
              whileInView={prefersReducedMotion ? {} : { opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.05, ease: [0.25, 0.1, 0.25, 1] }}
              className="group relative aspect-square overflow-hidden rounded-lg"
            >
              <Image
                src={src}
                alt={`Gallery image ${i + 1}`}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                unoptimized
              />
              <div className="absolute inset-0 bg-rose/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <Link
            href="/gallery"
            className="inline-flex items-center gap-2 font-dm font-semibold text-[13px] tracking-[0.08em] uppercase text-rose hover:text-rose-dark transition-colors duration-200 border-b border-rose pb-0.5"
          >
            Explore Full Gallery →
          </Link>
        </div>
      </div>
    </section>
  )
}
