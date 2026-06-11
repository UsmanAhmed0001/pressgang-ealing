'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, ArrowRight, Phone } from 'lucide-react'

const LOGO_URL = 'https://pressgangealing.co.uk/wp-content/uploads/2025/05/web-logo-1.webp'
const TEL      = '02089932000'
const TEL_FMT  = '020 8993 2000'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  // Track scroll for dynamic iOS-style transition
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const links: [string, string][] = [
    ['Home',          '/'],
    ['About',         '/about'],
    ['Services',      '/#services'],
    ['Why Choose Us', '/#why-us'],
    ['Testimonials',  '/#reviews'],
    ["FAQ's",         '/#faqs'],
    ['Contact',       '/#contact'],
  ]

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'backdrop-blur-md bg-white/90 border-b border-[#E8EDF4] py-2' 
          : 'bg-transparent border-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between transition-all duration-300">

        {/* Live logo — larger at top, shrinks on scroll, inverts on dark background */}
        <Link href="/" className="flex items-center flex-shrink-0">
          <img
            src={LOGO_URL}
            alt="Press Gang Ealing"
            className={`w-auto object-contain transition-all duration-300 ${
              scrolled ? 'h-10 sm:h-12' : 'h-12 sm:h-16'
            }`}
            style={{ filter: scrolled ? 'none' : 'brightness(0) invert(1)' }}
          />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-5 xl:gap-7">
          {links.map(([l, h]) => (
            <Link key={l} href={h}
              className={`text-xs font-medium tracking-wide transition-colors duration-200 whitespace-nowrap ${
                scrolled ? 'text-slate-600 hover:text-[#1C2434]' : 'text-white/90 hover:text-white'
              }`}>
              {l}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <a href={`tel:${TEL}`}
            className={`hidden xl:flex items-center gap-1.5 text-xs transition-colors whitespace-nowrap ${
                scrolled ? 'text-slate-500 hover:text-[#1C2434]' : 'text-white/80 hover:text-white'
            }`}>
            <Phone className="w-3.5 h-3.5" />{TEL_FMT}
          </a>
          <a href="/#contact"
            className="flex items-center gap-1.5 text-xs font-semibold px-4 py-2.5 rounded-full text-white
                       bg-[#0A84FF] hover:bg-[#0070E0] transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shadow-lg shadow-blue-500/25">
            <span className="hidden sm:inline">Collection /</span> Delivery <ArrowRight className="w-3 h-3" />
          </a>
          <button onClick={() => setOpen(o => !o)}
            className={`lg:hidden p-2 rounded-lg transition-colors ${
                scrolled ? 'text-slate-600 hover:bg-slate-50' : 'text-white hover:bg-white/10'
            }`}>
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.22, ease: 'easeInOut' }}
            className="lg:hidden overflow-hidden border-t border-[#E8EDF4] bg-white shadow-xl absolute top-full left-0 right-0">
            <div className="px-5 py-4 flex flex-col gap-3">
              {links.map(([l, h]) => (
                <Link key={l} href={h} onClick={() => setOpen(false)}
                  className="text-[#1C2434] font-medium py-2 border-b border-slate-50 last:border-0 text-sm">
                  {l}
                </Link>
              ))}
              <a href={`tel:${TEL}`}
                className="flex items-center gap-2 text-[#0A84FF] font-medium text-sm py-1">
                <Phone className="w-4 h-4" /> {TEL_FMT}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}