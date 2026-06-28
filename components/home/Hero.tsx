'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion, useReducedMotion } from 'framer-motion'

export default function Hero() {
  const prefersReducedMotion = useReducedMotion()

  const fadeUp = (delay: number) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay, ease: [0.25, 0.1, 0.25, 1] },
        }

  return (
    <section className="relative min-h-screen bg-cream flex items-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=1200"
          alt="Elegant wedding"
          fill
          className="object-cover object-center"
          priority
          unoptimized
        />
        {/* Gradient overlay — left heavy white, right reveals image */}
        <div className="absolute inset-0 bg-gradient-to-r from-cream via-cream/85 to-cream/30" />
        {/* Subtle grain */}
        <div className="absolute inset-0 opacity-[0.03] bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJub2lzZSI+PGZlVHVyYnVsZW5jZSB0eXBlPSJmcmFjdGFsTm9pc2UiIGJhc2VGcmVxdWVuY3k9IjAuNjUiIG51bU9jdGF2ZXM9IjMiIHN0aXRjaFRpbGVzPSJzdGl0Y2giLz48L2ZpbHRlcj48cmVjdCB3aWR0aD0iMzAwIiBoZWlnaHQ9IjMwMCIgZmlsdGVyPSJ1cmwoI25vaXNlKSIgb3BhY2l0eT0iMSIvPjwvc3ZnPg==')]" />
      </div>

      {/* Floating blush dot decorations */}
      <div className="absolute top-24 left-[12%] w-2 h-2 rounded-full bg-rose-light opacity-60 hidden md:block" />
      <div className="absolute top-40 right-[30%] w-2 h-2 rounded-full bg-rose-light opacity-50 hidden md:block" />
      <div className="absolute bottom-32 left-[25%] w-2 h-2 rounded-full bg-rose-light opacity-40 hidden md:block" />
      <div className="absolute top-60 left-[40%] w-1.5 h-1.5 rounded-full bg-rose opacity-30 hidden md:block" />

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-12 w-full py-32 md:py-36">
        <div className="max-w-xl">
          {/* Eyebrow */}
          <motion.p
            {...fadeUp(0)}
            className="text-[11px] font-dm tracking-[0.25em] uppercase text-rose mb-6"
          >
            Dhaka&apos;s Premier Event Planners
          </motion.p>

          {/* H1 */}
          <h1 className="mb-6">
            <motion.span
              {...fadeUp(0.1)}
              className="block font-cormorant italic text-[clamp(48px,8vw,76px)] leading-tight text-deep"
            >
              Creating Moments
            </motion.span>
            <motion.span
              {...fadeUp(0.3)}
              className="block font-dm-serif text-[clamp(36px,6vw,64px)] leading-tight text-deep"
            >
              That Last Forever
            </motion.span>
          </h1>

          {/* Body */}
          <motion.p
            {...fadeUp(0.5)}
            className="font-dm text-[15px] text-grey leading-[1.85] mb-8 max-w-md"
          >
            From intimate weddings to grand receptions — we plan every detail so you can live every moment.
          </motion.p>

          {/* Buttons */}
          <motion.div {...fadeUp(0.6)} className="flex flex-wrap items-center gap-4 mb-6">
            <Link
              href="/portfolio"
              className="inline-flex items-center bg-rose hover:bg-rose-dark text-white font-dm font-semibold text-[13px] tracking-[0.1em] uppercase px-7 py-3.5 rounded-full transition-colors duration-200 min-h-12"
            >
              Explore Our Work
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center border border-rose text-rose hover:bg-rose hover:text-white font-dm font-semibold text-[13px] tracking-[0.1em] uppercase px-7 py-3.5 rounded-full transition-all duration-200 min-h-12"
            >
              Get a Quote
            </Link>
          </motion.div>

          {/* WhatsApp line */}
          <motion.a
            {...fadeUp(0.7)}
            href="https://wa.me/8801700000000"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-mauve font-dm text-[13px] hover:text-rose transition-colors duration-200"
          >
            <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Chat on WhatsApp
          </motion.a>
        </div>
      </div>

      {/* Floating stat cards — anchored to section bottom corners, desktop only */}
      <div className="hidden md:block">
        <motion.div
          {...(prefersReducedMotion ? {} : { initial: { opacity: 0, y: 10 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6, delay: 0.9, ease: [0.25, 0.1, 0.25, 1] } })}
          className="absolute bottom-10 left-10 z-20 animate-float bg-white rounded-2xl shadow-lg px-5 py-3.5 flex items-center gap-3"
        >
          <span className="text-rose text-lg">✓</span>
          <div>
            <p className="font-dm-serif text-deep text-sm leading-tight">200+ Events</p>
            <p className="font-dm text-grey text-[11px]">Successfully Planned</p>
          </div>
        </motion.div>
        <motion.div
          {...(prefersReducedMotion ? {} : { initial: { opacity: 0, y: 10 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6, delay: 1.1, ease: [0.25, 0.1, 0.25, 1] } })}
          className="absolute bottom-10 right-10 z-20 animate-float bg-white rounded-2xl shadow-lg px-5 py-3.5 flex items-center gap-3"
          style={{ animationDelay: '2s' }}
        >
          <span className="text-[18px]">⭐</span>
          <div>
            <p className="font-dm-serif text-deep text-sm leading-tight">4.9 Rating</p>
            <p className="font-dm text-grey text-[11px]">200+ Reviews</p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
