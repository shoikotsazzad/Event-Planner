import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { events } from '@/data/events'

export function generateStaticParams() {
  return events.map((e) => ({ slug: e.slug }))
}

interface Props {
  params: { slug: string }
}

export default function EventDetailPage({ params }: Props) {
  const idx = events.findIndex((e) => e.slug === params.slug)
  if (idx === -1) notFound()

  const event = events[idx]
  const nextEvent = events[(idx + 1) % events.length]

  const galleryImages =
    event.images.length > 0
      ? event.images
      : [event.coverImage, event.coverImage, event.coverImage, event.coverImage]

  return (
    <>
      {/* Full-width hero image */}
      <div className="relative w-full" style={{ height: '65vh' }}>
        <Image
          src={event.coverImage}
          alt={event.title}
          fill
          className="object-cover"
          priority
          unoptimized
        />
        <div className="absolute inset-0 bg-gradient-to-t from-deep/70 via-transparent to-transparent" />
        <div className="absolute bottom-8 left-8 md:left-12">
          <span className="font-dm text-[11px] tracking-[0.2em] uppercase text-rose-light mb-2 block">
            {event.type} · {event.date}
          </span>
          <h1 className="font-dm-serif text-white text-[clamp(28px,4vw,52px)] leading-tight">
            {event.title}
          </h1>
        </div>
      </div>

      {/* Content */}
      <div className="bg-cream py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-[65fr_35fr] gap-8 md:gap-16 mb-16">
            {/* Left: image masonry */}
            <div className="columns-2 gap-3 md:gap-4">
              {galleryImages.map((src, i) => (
                <div key={i} className="break-inside-avoid mb-3 md:mb-4 overflow-hidden rounded-xl">
                  <Image
                    src={src}
                    alt={`${event.title} — photo ${i + 1}`}
                    width={600}
                    height={i % 2 === 0 ? 500 : 400}
                    className="w-full object-cover rounded-xl"
                    unoptimized
                  />
                </div>
              ))}
            </div>

            {/* Right: event info card */}
            <div>
              <div className="bg-white rounded-2xl border border-light p-6 md:p-8 sticky top-24">
                <h3 className="font-dm-serif text-deep text-xl mb-5">Event Details</h3>
                <dl className="space-y-4 text-[14px]">
                  <div>
                    <dt className="font-dm text-[11px] tracking-[0.15em] uppercase text-mauve mb-1">Type</dt>
                    <dd className="font-dm text-deep">{event.type}</dd>
                  </div>
                  <div>
                    <dt className="font-dm text-[11px] tracking-[0.15em] uppercase text-mauve mb-1">Date</dt>
                    <dd className="font-dm text-deep">{event.date}</dd>
                  </div>
                  <div>
                    <dt className="font-dm text-[11px] tracking-[0.15em] uppercase text-mauve mb-1">Location</dt>
                    <dd className="font-dm text-deep">{event.location}</dd>
                  </div>
                  <div>
                    <dt className="font-dm text-[11px] tracking-[0.15em] uppercase text-mauve mb-1">Guest Count</dt>
                    <dd className="font-dm text-deep">{event.guests} Guests</dd>
                  </div>
                </dl>
                <hr className="border-light my-5" />
                <p className="font-dm text-[11px] tracking-[0.15em] uppercase text-mauve mb-3">What We Handled</p>
                <ul className="space-y-2">
                  {event.scope.map((item) => (
                    <li key={item} className="flex items-start gap-2 font-dm text-[13px] text-grey">
                      <span className="text-rose mt-0.5">✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/contact"
                  className="mt-6 w-full inline-flex items-center justify-center bg-rose hover:bg-rose-dark text-white font-dm font-semibold text-[13px] tracking-[0.08em] uppercase px-6 py-3.5 rounded-full transition-colors duration-200"
                >
                  Plan My Event
                </Link>
              </div>
            </div>
          </div>

          {/* About section */}
          <div className="max-w-3xl mb-12">
            <h2 className="font-dm-serif text-deep text-2xl md:text-3xl mb-5">About This Event</h2>
            <p className="font-dm text-[15px] text-grey leading-[1.85] mb-4">{event.description}</p>
            <p className="font-dm text-[15px] text-grey leading-[1.85]">
              Every detail was carefully curated to reflect the couple&apos;s unique vision. From the first consultation to the final dance, our team worked tirelessly to ensure every moment was exactly as imagined — and more.
            </p>
          </div>

          {/* Quote blockquote */}
          <blockquote className="bg-blush border-l-4 border-rose rounded-r-2xl p-6 md:p-8 max-w-3xl mb-16">
            <p className="font-cormorant italic text-deep text-xl md:text-2xl leading-relaxed mb-4">
              &ldquo;{event.quote}&rdquo;
            </p>
            <footer className="font-dm text-[13px] text-rose font-semibold">— {event.quoteBy}</footer>
          </blockquote>

          {/* Next event nav */}
          <div className="flex justify-end border-t border-light pt-8">
            <Link
              href={`/portfolio/${nextEvent.slug}`}
              className="group flex items-center gap-3 text-right"
            >
              <div>
                <p className="font-dm text-[11px] tracking-[0.15em] uppercase text-mauve mb-1">Next Event</p>
                <p className="font-dm-serif text-deep text-lg group-hover:text-rose transition-colors duration-200">
                  {nextEvent.title} →
                </p>
              </div>
              <div className="relative w-16 h-16 rounded-xl overflow-hidden flex-shrink-0">
                <Image
                  src={nextEvent.coverImage}
                  alt={nextEvent.title}
                  fill
                  className="object-cover"
                  unoptimized
                />
              </div>
            </Link>
          </div>
        </div>
      </div>
    </>
  )
}
