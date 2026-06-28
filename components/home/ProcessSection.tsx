'use client'

import { motion, useReducedMotion } from 'framer-motion'
import SectionEyebrow from '@/components/ui/SectionEyebrow'

const steps = [
  { num: '01', title: 'First Consultation', desc: 'We meet to understand your vision, budget, and dream.' },
  { num: '02', title: 'Vision & Mood Board', desc: 'We craft a custom theme and mood board just for you.' },
  { num: '03', title: 'Planning & Booking', desc: 'We coordinate vendors, venue, and every tiny detail.' },
  { num: '04', title: 'Coordination Day', desc: 'Our team is on-site to make everything run flawlessly.' },
  { num: '05', title: 'Your Perfect Day', desc: 'You show up, we handle the rest. Just enjoy your moment.' },
]

export default function ProcessSection() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section className="bg-white py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="text-center mb-16">
          <SectionEyebrow text="How It Works" />
          <h2 className="text-deep">
            <span className="block font-dm-serif text-[clamp(28px,4vw,48px)] leading-tight">
              Your Journey
            </span>
            <span className="block font-cormorant italic text-[clamp(32px,4vw,48px)] leading-tight">
              With Us
            </span>
          </h2>
        </div>

        {/* Desktop: horizontal timeline */}
        <div className="hidden md:block relative">
          {/* Dashed connecting line */}
          <div className="absolute top-8 left-[calc(10%+16px)] right-[calc(10%+16px)] h-px border-t-2 border-dashed border-rose opacity-40" />

          <div className="grid grid-cols-5 gap-4">
            {steps.map((step, i) => (
              <motion.div
                key={step.num}
                initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
                whileInView={prefersReducedMotion ? {} : { opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.15, ease: [0.25, 0.1, 0.25, 1] }}
                className="flex flex-col items-center text-center"
              >
                <div className="w-16 h-16 rounded-full bg-blush border-2 border-rose flex items-center justify-center mb-5 relative z-10">
                  <span className="font-dm-serif text-rose text-lg">{step.num}</span>
                </div>
                <h3 className="font-dm-serif text-deep text-[16px] mb-2">{step.title}</h3>
                <p className="font-dm text-[13px] text-grey leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Mobile: vertical timeline */}
        <div className="md:hidden relative pl-8">
          <div className="absolute left-8 top-2 bottom-2 w-px border-l-2 border-dashed border-rose opacity-40" />
          <div className="space-y-10">
            {steps.map((step, i) => (
              <motion.div
                key={step.num}
                initial={prefersReducedMotion ? {} : { opacity: 0, x: -16 }}
                whileInView={prefersReducedMotion ? {} : { opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1, ease: [0.25, 0.1, 0.25, 1] }}
                className="relative pl-8"
              >
                <div className="absolute -left-4 top-0 w-8 h-8 rounded-full bg-blush border-2 border-rose flex items-center justify-center">
                  <span className="font-dm text-rose text-[11px] font-semibold">{step.num}</span>
                </div>
                <h3 className="font-dm-serif text-deep text-[16px] mb-1">{step.title}</h3>
                <p className="font-dm text-[13px] text-grey leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
