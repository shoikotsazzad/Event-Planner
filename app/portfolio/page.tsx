'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion, useReducedMotion } from 'framer-motion'
import { events } from '@/data/events'

const filters = ['All', 'Wedding', 'Gaaye Holud', 'Reception', 'Corporate', 'Birthday']

export default function PortfolioPage() {
  const [active, setActive] = useState('All')
  const prefersReducedMotion = useReducedMotion()

  const filtered = active === 'All' ? events : events.filter((e) => e.type === active)

  return (
    <>
      {/* Hero strip */}
      <div className="py-20 md:py-28 text-center" style={{ background: 'linear-gradient(135deg, #D4847A 0%, #B5635A 100%)' }}>
        <div className="max-w-3xl mx-auto px-6">
          <h1 className="font-dm-serif text-white text-[clamp(36px,5vw,56px)] leading-tight mb-4">
            Our Portfolio
          </h1>
          <p className="font-dm text-white/80 text-[15px]">
            200+ events across Bangladesh. Each one unique.
          </p>
        </div>
      </div>

      {/* Filter tabs */}
      <div className="bg-white border-b border-light sticky top-16 z-30">
        <div className="max-w-6xl mx-auto px-6 md:px-12 flex overflow-x-auto gap-1 py-3 no-scrollbar">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActive(f)}
              className={`flex-shrink-0 font-dm text-[13px] px-5 py-2 rounded-full transition-all duration-200 ${
                active === f
                  ? 'bg-rose text-white'
                  : 'text-grey hover:text-deep hover:bg-blush'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Cards grid */}
      <section className="bg-cream py-16 md:py-20 min-h-[60vh]">
        <div className="max-w-6xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-8">
            {filtered.map((event, i) => (
              <motion.div
                key={event.slug}
                initial={prefersReducedMotion ? {} : { opacity: 0, scale: 0.96 }}
                animate={prefersReducedMotion ? {} : { opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: i * 0.05, ease: [0.25, 0.1, 0.25, 1] }}
              >
                <Link href={`/portfolio/${event.slug}`} className="group block relative overflow-hidden rounded-2xl aspect-[4/5]">
                  <Image
                    src={event.coverImage}
                    alt={event.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    unoptimized
                  />
                  {/* Bottom overlay — always visible */}
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-deep/80 to-transparent p-5">
                    <h3 className="font-dm-serif text-white text-lg leading-tight mb-1">{event.title}</h3>
                    <div className="flex items-center justify-between">
                      <span className="font-dm text-[11px] tracking-[0.1em] uppercase text-white/70">
                        {event.location}
                      </span>
                      <span className="font-dm text-[10px] bg-rose text-white px-2 py-0.5 rounded-full">
                        {event.type}
                      </span>
                    </div>
                  </div>
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-rose/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <span className="font-dm font-semibold text-[13px] tracking-[0.1em] uppercase text-white border border-white/50 px-5 py-2.5 rounded-full">
                      View Details →
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
          {filtered.length === 0 && (
            <p className="text-center text-grey font-dm py-20">No events found in this category.</p>
          )}
        </div>
      </section>
    </>
  )
}
