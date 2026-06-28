'use client'

import { useState, useEffect, useCallback } from 'react'
import Image from 'next/image'
import { motion, useReducedMotion } from 'framer-motion'
import SectionEyebrow from '@/components/ui/SectionEyebrow'

const allImages = [
  { src: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=600', category: 'Weddings' },
  { src: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=600', category: 'Decor Details' },
  { src: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=600', category: 'Weddings' },
  { src: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=600', category: 'Gaaye Holud' },
  { src: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?w=600', category: 'Weddings' },
  { src: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600', category: 'Corporate' },
  { src: 'https://images.unsplash.com/photo-1470509037663-253d2d33b6be?w=600', category: 'Reception' },
  { src: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=600', category: 'Decor Details' },
  { src: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=600', category: 'Reception' },
  { src: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=600', category: 'Gaaye Holud' },
  { src: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=600', category: 'Corporate' },
  { src: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=600', category: 'Corporate' },
  { src: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=600', category: 'Corporate' },
  { src: 'https://images.unsplash.com/photo-1529543544282-ea669407fca3?w=600', category: 'Weddings' },
  { src: 'https://images.unsplash.com/photo-1478146896981-b80fe463b330?w=600', category: 'Decor Details' },
  { src: 'https://images.unsplash.com/photo-1550005809-91ad75fb315f?w=600', category: 'Decor Details' },
  { src: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=600', category: 'Weddings' },
  { src: 'https://images.unsplash.com/photo-1591604466107-ec97de577aff?w=600', category: 'Reception' },
  { src: 'https://images.unsplash.com/photo-1621184455862-c163dfb30e0f?w=600', category: 'Decor Details' },
  { src: 'https://images.unsplash.com/photo-1525328437458-0c4d4db7cab4?w=600', category: 'Weddings' },
]

const filters = ['All', 'Weddings', 'Gaaye Holud', 'Reception', 'Corporate', 'Decor Details']

export default function GalleryPage() {
  const [active, setActive] = useState('All')
  const [lightbox, setLightbox] = useState({ open: false, index: 0 })
  const prefersReducedMotion = useReducedMotion()

  const filtered = active === 'All' ? allImages : allImages.filter((img) => img.category === active)

  const closeLightbox = useCallback(() => setLightbox({ open: false, index: 0 }), [])
  const prev = useCallback(() => setLightbox((lb) => ({ open: true, index: (lb.index - 1 + filtered.length) % filtered.length })), [filtered.length])
  const next = useCallback(() => setLightbox((lb) => ({ open: true, index: (lb.index + 1) % filtered.length })), [filtered.length])

  useEffect(() => {
    if (!lightbox.open) return
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox()
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [lightbox.open, closeLightbox, prev, next])

  // Lock body scroll when lightbox is open
  useEffect(() => {
    document.body.style.overflow = lightbox.open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [lightbox.open])

  return (
    <>
      {/* Hero strip */}
      <div className="py-20 md:py-28 text-center" style={{ background: 'linear-gradient(135deg, #D4847A 0%, #B5635A 100%)' }}>
        <div className="max-w-3xl mx-auto px-6">
          <h1 className="font-dm-serif text-white text-[clamp(36px,5vw,56px)] leading-tight mb-4">
            Our Gallery
          </h1>
          <p className="font-dm text-white/80 text-[15px]">Every photo tells a story.</p>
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
                active === f ? 'bg-rose text-white' : 'text-grey hover:text-deep hover:bg-blush'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Masonry grid */}
      <section className="bg-cream py-16 md:py-20">
        <div className="max-w-6xl mx-auto px-6 md:px-12">
          <div className="columns-2 md:columns-4 gap-3 md:gap-4">
            {filtered.map((img, i) => (
              <motion.div
                key={img.src + i}
                initial={prefersReducedMotion ? {} : { opacity: 0, scale: 0.98 }}
                animate={prefersReducedMotion ? {} : { opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: i * 0.04, ease: [0.25, 0.1, 0.25, 1] }}
                className="break-inside-avoid mb-3 md:mb-4"
              >
                <button
                  onClick={() => setLightbox({ open: true, index: i })}
                  className="group relative block w-full overflow-hidden rounded-xl cursor-pointer"
                >
                  <Image
                    src={img.src}
                    alt={`Gallery — ${img.category}`}
                    width={400}
                    height={i % 3 === 0 ? 500 : 300}
                    className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    unoptimized
                  />
                  <div className="absolute inset-0 bg-rose/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightbox.open && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center"
          onClick={closeLightbox}
        >
          {/* Close button */}
          <button
            className="absolute top-5 right-5 text-white hover:text-rose-light transition-colors z-10"
            onClick={closeLightbox}
            aria-label="Close"
          >
            <svg viewBox="0 0 24 24" className="w-8 h-8 stroke-current stroke-2 fill-none">
              <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
            </svg>
          </button>

          {/* Prev arrow */}
          <button
            className="absolute left-4 md:left-8 text-white hover:text-rose-light transition-colors z-10 bg-white/10 hover:bg-white/20 rounded-full p-2"
            onClick={(e) => { e.stopPropagation(); prev() }}
            aria-label="Previous"
          >
            <svg viewBox="0 0 24 24" className="w-7 h-7 stroke-current stroke-2 fill-none">
              <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          {/* Image */}
          <div
            className="relative max-w-[85vw] max-h-[85vh] flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={filtered[lightbox.index].src.replace('w=600', 'w=1200')}
              alt={`Gallery image ${lightbox.index + 1}`}
              width={1200}
              height={900}
              className="object-contain max-h-[85vh] rounded-lg shadow-2xl"
              unoptimized
            />
            <p className="absolute bottom-3 left-1/2 -translate-x-1/2 text-white/60 font-dm text-[12px]">
              {lightbox.index + 1} / {filtered.length}
            </p>
          </div>

          {/* Next arrow */}
          <button
            className="absolute right-4 md:right-8 text-white hover:text-rose-light transition-colors z-10 bg-white/10 hover:bg-white/20 rounded-full p-2"
            onClick={(e) => { e.stopPropagation(); next() }}
            aria-label="Next"
          >
            <svg viewBox="0 0 24 24" className="w-7 h-7 stroke-current stroke-2 fill-none">
              <path d="M9 18l6-6-6-6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      )}
    </>
  )
}
