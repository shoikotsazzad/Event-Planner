'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/portfolio', label: 'Portfolio' },
  { href: '/packages', label: 'Packages' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/testimonials', label: 'Testimonials' },
  { href: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-sm border-b border-light">
      <div className="max-w-6xl mx-auto px-6 md:px-12 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-baseline gap-1">
          <span className="font-cormorant italic text-2xl text-rose leading-none">Bloom</span>
          <span className="font-dm font-semibold text-sm text-deep tracking-wide">Events</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => {
            const isActive = pathname === link.href
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`font-dm text-[13px] tracking-wide transition-colors duration-200 relative pb-0.5 ${
                  isActive
                    ? 'text-rose after:absolute after:bottom-0 after:left-0 after:right-0 after:h-px after:bg-rose'
                    : 'text-grey hover:text-rose'
                }`}
              >
                {link.label}
              </Link>
            )
          })}
        </nav>

        {/* Right CTA */}
        <div className="flex items-center gap-4">
          <Link
            href="/contact"
            className="hidden lg:inline-flex items-center bg-rose hover:bg-rose-dark text-white font-dm font-semibold text-[13px] tracking-[0.1em] uppercase px-5 py-2 rounded-full transition-colors duration-200"
          >
            Book Now
          </Link>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden flex flex-col gap-1.5 p-1"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <span className={`block h-px bg-rose transition-all duration-300 ${mobileOpen ? 'w-5 rotate-45 translate-y-2.5' : 'w-5'}`} />
            <span className={`block h-px bg-rose transition-all duration-300 ${mobileOpen ? 'opacity-0 w-5' : 'w-3.5'}`} />
            <span className={`block h-px bg-rose transition-all duration-300 ${mobileOpen ? 'w-5 -rotate-45 -translate-y-2.5' : 'w-5'}`} />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 top-16 bg-blush z-30 flex flex-col items-center justify-center gap-8">
          {navLinks.map((link) => {
            const isActive = pathname === link.href
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`font-dm text-lg tracking-wide transition-colors duration-200 ${
                  isActive ? 'text-rose' : 'text-deep hover:text-rose'
                }`}
              >
                {link.label}
              </Link>
            )
          })}
          <Link
            href="/contact"
            onClick={() => setMobileOpen(false)}
            className="mt-4 inline-flex items-center bg-rose hover:bg-rose-dark text-white font-dm font-semibold text-[13px] tracking-[0.1em] uppercase px-6 py-3 rounded-full transition-colors duration-200"
          >
            Book Now
          </Link>
        </div>
      )}
    </header>
  )
}
