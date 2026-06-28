'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import SectionEyebrow from '@/components/ui/SectionEyebrow'

const packages = [
  {
    num: '01',
    name: 'Blush Package',
    price: 'From ৳50,000',
    description: 'For intimate gatherings up to 100 guests.',
    image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=700',
    inclusions: [
      'Event consultation (2 sessions)',
      'Basic stage & seating decor',
      'Floral arrangements',
      'Day-of coordination (1 coordinator)',
      'Vendor referrals',
    ],
  },
  {
    num: '02',
    name: 'Petal Package',
    price: 'From ৳1,20,000',
    description: 'For weddings and receptions up to 250 guests.',
    image: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=700',
    inclusions: [
      'Full planning (unlimited consultations)',
      'Custom theme & mood board',
      'Stage, entrance & table decor',
      'Floral design',
      '2 day-of coordinators',
      'Vendor management (catering, photography, cake)',
      'Lighting setup',
    ],
  },
  {
    num: '03',
    name: 'Bloom Package',
    price: 'From ৳2,50,000',
    description: 'For grand weddings up to 500 guests.',
    popular: true,
    image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=700',
    inclusions: [
      'Everything in Petal +',
      'Full venue transformation',
      'Custom backdrop & draping',
      'Bridal suite setup',
      'Guest welcome experience',
      'Entertainment coordination',
      '4 day-of coordinators',
      'Post-event cleanup management',
    ],
  },
  {
    num: '04',
    name: 'Signature Package',
    price: 'Custom Quote',
    description: 'For multi-day events, luxury weddings, destination events.',
    image: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?w=700',
    inclusions: [
      'Everything in Bloom +',
      'Multi-day event management',
      'Destination coordination',
      'International vendor sourcing',
      'Personal bridal concierge',
      '6+ coordinators',
      'Exclusive design elements',
    ],
  },
]

const addOns = [
  { icon: '📸', name: 'Photography Coordination', price: '৳15,000' },
  { icon: '🎂', name: 'Custom Cake Arrangement', price: '৳8,000' },
  { icon: '🎤', name: 'Entertainment Booking', price: '৳20,000' },
  { icon: '🚗', name: 'Guest Transportation', price: '৳12,000' },
  { icon: '💐', name: 'Extra Floral Arrangements', price: '৳10,000' },
  { icon: '🎥', name: 'Videography Coordination', price: '৳18,000' },
]

const faqs = [
  {
    q: 'How far in advance should we book?',
    a: 'We recommend booking at least 4–6 months in advance for weddings and large events. For corporate events and smaller gatherings, 2–3 months is usually sufficient.',
  },
  {
    q: 'Do you plan events outside Dhaka?',
    a: 'Yes! We have coordinated destination weddings and events across Bangladesh. Travel and logistics coordination fees may apply.',
  },
  {
    q: 'What is your payment structure?',
    a: 'We require a 30% deposit to secure your date, 40% one month before the event, and the remaining 30% on the event day.',
  },
  {
    q: 'Can we customize a package?',
    a: 'Absolutely. All our packages are flexible starting points. We will work with you to build the perfect plan within your budget.',
  },
  {
    q: 'Do you work with our chosen vendors?',
    a: 'Yes, we are vendor-agnostic and happy to work with your preferred caterers, photographers, and venues. We can also recommend trusted partners.',
  },
  {
    q: 'What happens if something goes wrong on event day?',
    a: 'Our coordinators are trained for contingency management. We always have backup plans for decor, catering, and key vendors. Your event will go on beautifully.',
  },
]

export default function PackagesPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  return (
    <>
      {/* Hero strip */}
      <div className="bg-blush py-20 md:py-28 text-center">
        <div className="max-w-3xl mx-auto px-6">
          <SectionEyebrow text="Pricing" />
          <h1 className="font-dm-serif text-deep text-[clamp(36px,5vw,56px)] leading-tight mb-4">
            Our Packages
          </h1>
          <p className="font-dm text-grey text-[15px]">
            Flexible plans for every budget and dream.
          </p>
        </div>
      </div>

      {/* Package sections — alternating layout */}
      {packages.map((pkg, i) => {
        const isEven = i % 2 === 0
        return (
          <section
            key={pkg.num}
            className={`py-20 md:py-28 ${isEven ? 'bg-white' : 'bg-cream'}`}
          >
            <div className="max-w-6xl mx-auto px-6 md:px-12">
              <div className={`grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center ${!isEven ? 'md:grid-flow-col-dense' : ''}`}>
                {/* Image */}
                <div className={`relative aspect-[4/3] rounded-2xl overflow-hidden ${!isEven ? 'md:col-start-2' : ''}`}>
                  <Image
                    src={pkg.image}
                    alt={pkg.name}
                    fill
                    className="object-cover"
                    unoptimized
                  />
                  {pkg.popular && (
                    <div className="absolute top-4 right-4 bg-rose text-white font-dm text-[11px] tracking-[0.1em] uppercase px-3 py-1.5 rounded-full">
                      ⭐ Most Popular
                    </div>
                  )}
                </div>
                {/* Content */}
                <div className={!isEven ? 'md:col-start-1' : ''}>
                  <span className="font-cormorant italic text-rose text-5xl leading-none">{pkg.num}</span>
                  <h2 className="font-dm-serif text-deep text-3xl md:text-4xl mt-1 mb-2">{pkg.name}</h2>
                  <p className="font-cormorant italic text-rose text-2xl mb-3">{pkg.price}</p>
                  <p className="font-dm text-grey text-[15px] leading-[1.85] mb-6">{pkg.description}</p>
                  <ul className="space-y-2 mb-8">
                    {pkg.inclusions.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 font-dm text-[14px] text-grey">
                        <span className="text-rose mt-0.5 flex-shrink-0">✓</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/contact"
                    className="inline-flex items-center bg-rose hover:bg-rose-dark text-white font-dm font-semibold text-[13px] tracking-[0.1em] uppercase px-7 py-3.5 rounded-full transition-colors duration-200"
                  >
                    Book This Package
                  </Link>
                </div>
              </div>
            </div>
          </section>
        )
      })}

      {/* Add-Ons */}
      <section className="bg-blush py-20 md:py-28">
        <div className="max-w-6xl mx-auto px-6 md:px-12">
          <div className="text-center mb-14">
            <SectionEyebrow text="Extras" />
            <h2 className="font-dm-serif text-deep text-[clamp(28px,4vw,42px)]">
              Customize Your Package
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
            {addOns.map((addon) => (
              <div key={addon.name} className="bg-white rounded-2xl border border-light p-6 flex items-center gap-4">
                <span className="text-2xl">{addon.icon}</span>
                <div>
                  <p className="font-dm-serif text-deep text-[15px]">{addon.name}</p>
                  <p className="font-cormorant italic text-rose text-lg">{addon.price}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white py-20 md:py-28">
        <div className="max-w-3xl mx-auto px-6 md:px-12">
          <div className="text-center mb-12">
            <SectionEyebrow text="Questions" />
            <h2 className="font-dm-serif text-deep text-[clamp(28px,4vw,42px)]">
              Frequently Asked
            </h2>
          </div>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div key={i} className="border border-light rounded-2xl overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between p-5 md:p-6 text-left"
                >
                  <span className="font-dm-serif text-deep text-[16px] pr-4">{faq.q}</span>
                  <span
                    className={`text-rose flex-shrink-0 transition-transform duration-300 ${openFaq === i ? 'rotate-180' : ''}`}
                  >
                    <svg viewBox="0 0 24 24" className="w-5 h-5 fill-none stroke-current stroke-2">
                      <path d="M19 9l-7 7-7-7" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </button>
                {openFaq === i && (
                  <div className="px-5 md:px-6 pb-5 md:pb-6">
                    <p className="font-dm text-[14px] text-grey leading-[1.85]">{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
