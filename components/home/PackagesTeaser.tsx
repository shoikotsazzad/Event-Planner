import Link from 'next/link'
import SectionEyebrow from '@/components/ui/SectionEyebrow'

const packages = [
  {
    name: 'Blush Package',
    description: 'For intimate gatherings up to 100 guests.',
    price: '৳50,000',
  },
  {
    name: 'Petal Package',
    description: 'Full planning for weddings up to 250 guests.',
    price: '৳1,20,000',
  },
  {
    name: 'Bloom Package',
    description: 'Grand weddings up to 500 guests.',
    price: '৳2,50,000',
    popular: true,
  },
]

export default function PackagesTeaser() {
  return (
    <section className="bg-blush py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="text-center mb-14">
          <SectionEyebrow text="What We Offer" />
          <h2 className="text-deep">
            <span className="block font-dm-serif text-[clamp(28px,4vw,48px)] leading-tight">
              Packages for
            </span>
            <span className="block font-cormorant italic text-[clamp(32px,4vw,48px)] leading-tight">
              Every Dream
            </span>
          </h2>
        </div>

        {/* Package mini-cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8 mb-12">
          {packages.map((pkg) => (
            <div
              key={pkg.name}
              className={`bg-white rounded-2xl p-8 border ${
                pkg.popular ? 'border-rose shadow-md' : 'border-light'
              } relative`}
            >
              {pkg.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-rose text-white font-dm text-[11px] tracking-[0.1em] uppercase px-4 py-1 rounded-full">
                  Most Popular
                </span>
              )}
              <h3 className="font-dm-serif text-deep text-xl mb-2">{pkg.name}</h3>
              <p className="font-dm text-[14px] text-grey leading-relaxed mb-4">{pkg.description}</p>
              <p className="font-cormorant italic text-rose text-2xl">
                Starting from {pkg.price}
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <Link
            href="/packages"
            className="inline-flex items-center gap-2 font-dm font-semibold text-[13px] tracking-[0.08em] uppercase text-rose hover:text-rose-dark transition-colors duration-200 border-b border-rose pb-0.5"
          >
            See Full Packages &amp; Pricing →
          </Link>
        </div>
      </div>
    </section>
  )
}
