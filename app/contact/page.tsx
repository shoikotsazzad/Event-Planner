'use client'

import { useState } from 'react'
import SectionEyebrow from '@/components/ui/SectionEyebrow'

interface FormData {
  name: string
  phone: string
  email: string
  eventType: string
  guestCount: string
  date: string
  venue: string
  packageInterest: string
  vision: string
}

export default function ContactPage() {
  const [form, setForm] = useState<FormData>({
    name: '',
    phone: '',
    email: '',
    eventType: '',
    guestCount: '',
    date: '',
    venue: '',
    packageInterest: '',
    vision: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({})

  const update = (field: keyof FormData) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => setForm((prev) => ({ ...prev, [field]: e.target.value }))

  const handleSubmit = () => {
    const newErrors: typeof errors = {}
    if (!form.name.trim()) newErrors.name = 'Please enter your name'
    if (!form.phone.trim()) newErrors.phone = 'Phone number is required'
    setErrors(newErrors)
    if (Object.keys(newErrors).length === 0) {
      setSubmitted(true)
    }
  }

  const inputClass =
    'w-full font-dm text-[14px] text-deep bg-white border border-light rounded-xl px-4 py-3 focus:outline-none focus:border-rose transition-colors duration-200 placeholder:text-mauve'
  const labelClass = 'block font-dm text-[11px] tracking-[0.15em] uppercase text-grey mb-1.5'

  return (
    <>
      {/* Page header */}
      <div className="bg-blush py-16 md:py-20 text-center">
        <div className="max-w-2xl mx-auto px-6">
          <SectionEyebrow text="Get In Touch" />
          <h1 className="font-dm-serif text-deep text-[clamp(32px,4vw,48px)] leading-tight">
            Plan Your Event With Us
          </h1>
        </div>
      </div>

      <section className="bg-white py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-[60fr_40fr] gap-12 md:gap-20 items-start">

            {/* Left: Form */}
            <div>
              <h2 className="font-cormorant italic text-deep text-[clamp(32px,4vw,52px)] leading-tight mb-3">
                Let&apos;s Plan
                <br />
                Your Day
              </h2>
              <p className="font-dm text-[14px] text-grey mb-8">
                Tell us about your event. We&apos;ll reach out within 24 hours.
              </p>

              {submitted ? (
                <div className="flex flex-col items-center text-center py-16 px-8 bg-blush rounded-2xl">
                  {/* Rose checkmark */}
                  <svg viewBox="0 0 60 60" className="w-16 h-16 mb-5">
                    <circle cx="30" cy="30" r="28" fill="#F9EDE8" stroke="#D4847A" strokeWidth="2" />
                    <path d="M18 31l9 9 15-15" stroke="#D4847A" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                  </svg>
                  <h3 className="font-dm-serif text-deep text-2xl mb-3">Inquiry Received!</h3>
                  <p className="font-dm text-[14px] text-grey leading-[1.85]">
                    We received your inquiry! Expect a WhatsApp message within a few hours.
                  </p>
                </div>
              ) : (
                <div className="space-y-5">
                  {/* Name */}
                  <div>
                    <label className={labelClass}>Full Name *</label>
                    <input
                      type="text"
                      placeholder="Your full name"
                      value={form.name}
                      onChange={update('name')}
                      className={inputClass}
                    />
                    {errors.name && <p className="text-rose text-[12px] mt-1">{errors.name}</p>}
                  </div>

                  {/* Phone + Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className={labelClass}>Phone Number *</label>
                      <input
                        type="tel"
                        placeholder="+880 1XXX-XXXXXX"
                        value={form.phone}
                        onChange={update('phone')}
                        className={inputClass}
                      />
                      {errors.phone && <p className="text-rose text-[12px] mt-1">{errors.phone}</p>}
                    </div>
                    <div>
                      <label className={labelClass}>Email Address</label>
                      <input
                        type="email"
                        placeholder="you@email.com"
                        value={form.email}
                        onChange={update('email')}
                        className={inputClass}
                      />
                    </div>
                  </div>

                  {/* Event Type + Guest Count */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className={labelClass}>Event Type</label>
                      <select value={form.eventType} onChange={update('eventType')} className={inputClass}>
                        <option value="">Select type…</option>
                        <option>Wedding</option>
                        <option>Gaaye Holud</option>
                        <option>Reception</option>
                        <option>Corporate</option>
                        <option>Birthday</option>
                        <option>Other</option>
                      </select>
                    </div>
                    <div>
                      <label className={labelClass}>Estimated Guests</label>
                      <select value={form.guestCount} onChange={update('guestCount')} className={inputClass}>
                        <option value="">Select range…</option>
                        <option>Under 50</option>
                        <option>50–150</option>
                        <option>150–300</option>
                        <option>300–500</option>
                        <option>500+</option>
                      </select>
                    </div>
                  </div>

                  {/* Date + Venue */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className={labelClass}>Event Date</label>
                      <input
                        type="date"
                        value={form.date}
                        onChange={update('date')}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className={labelClass}>Venue in Mind?</label>
                      <input
                        type="text"
                        placeholder="Venue name or 'Not sure yet'"
                        value={form.venue}
                        onChange={update('venue')}
                        className={inputClass}
                      />
                    </div>
                  </div>

                  {/* Package Interest */}
                  <div>
                    <label className={labelClass}>Package Interest</label>
                    <select value={form.packageInterest} onChange={update('packageInterest')} className={inputClass}>
                      <option value="">Select package…</option>
                      <option>Blush</option>
                      <option>Petal</option>
                      <option>Bloom</option>
                      <option>Signature</option>
                      <option>Not Sure</option>
                    </select>
                  </div>

                  {/* Vision */}
                  <div>
                    <label className={labelClass}>Tell Us Your Vision</label>
                    <textarea
                      rows={5}
                      placeholder="Describe your dream event — colors, mood, theme, anything that inspires you…"
                      value={form.vision}
                      onChange={update('vision')}
                      className={`${inputClass} resize-none`}
                    />
                  </div>

                  {/* Submit */}
                  <button
                    onClick={handleSubmit}
                    className="w-full bg-rose hover:bg-rose-dark text-white font-dm font-semibold text-[13px] tracking-[0.1em] uppercase px-8 py-4 rounded-full transition-colors duration-200 min-h-12"
                  >
                    Send Inquiry
                  </button>
                </div>
              )}
            </div>

            {/* Right: Info card */}
            <div className="space-y-6">
              <div className="bg-white border-2 border-rose rounded-2xl p-7 md:p-8">
                <div className="flex items-baseline gap-1 mb-5">
                  <span className="font-cormorant italic text-xl text-rose">Bloom</span>
                  <span className="font-dm font-semibold text-sm text-deep">Events</span>
                </div>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <span className="text-[18px] mt-0.5">📍</span>
                    <div>
                      <p className="font-dm text-[14px] text-deep">House 5, Road 3, Gulshan-1</p>
                      <p className="font-dm text-[13px] text-grey">Dhaka 1212, Bangladesh</p>
                    </div>
                  </li>
                  <li>
                    <a href="tel:+8801700000000" className="flex items-center gap-3 group">
                      <span className="text-[18px]">📞</span>
                      <span className="font-dm text-[14px] text-deep group-hover:text-rose transition-colors">
                        +880 1700-000000
                      </span>
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://wa.me/8801700000000"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3"
                    >
                      <span className="text-[18px]">💬</span>
                      <span className="inline-flex items-center bg-green-500 hover:bg-green-600 text-white font-dm font-semibold text-[12px] tracking-wide px-4 py-1.5 rounded-full transition-colors duration-200">
                        WhatsApp Us
                      </span>
                    </a>
                  </li>
                  <li>
                    <a href="mailto:hello@bloomevents.com.bd" className="flex items-center gap-3 group">
                      <span className="text-[18px]">📧</span>
                      <span className="font-dm text-[14px] text-deep group-hover:text-rose transition-colors">
                        hello@bloomevents.com.bd
                      </span>
                    </a>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[18px]">🕐</span>
                    <div>
                      <p className="font-dm text-[14px] text-deep">Sat–Thu: 10am–7pm</p>
                      <p className="font-dm text-[13px] text-grey">Friday: Closed</p>
                    </div>
                  </li>
                  <li>
                    <a
                      href="https://instagram.com/bloomeventsbd"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 group"
                    >
                      <span className="text-rose">
                        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
                          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                        </svg>
                      </span>
                      <span className="font-dm text-[14px] text-deep group-hover:text-rose transition-colors">
                        @bloomeventsbd
                      </span>
                    </a>
                  </li>
                </ul>
                <hr className="border-light my-5" />
                <p className="font-dm text-[12px] text-mauve italic">
                  Walk-in visits by appointment only.
                </p>
              </div>

              {/* Map placeholder */}
              <div className="bg-blush rounded-2xl p-8 text-center">
                <p className="font-dm text-deep text-[15px] mb-2">📍 Gulshan-1, Dhaka 1212</p>
                <a
                  href="https://maps.google.com/?q=Gulshan-1,Dhaka"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-dm font-semibold text-[13px] text-rose hover:text-rose-dark transition-colors"
                >
                  Get Directions →
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
