'use client'
import { useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, ArrowRight, Phone } from 'lucide-react'

const LOGO_URL = 'https://pressgangealing.co.uk/wp-content/uploads/2025/05/web-logo-1.webp'
const TEL      = '02089932000'
const TEL_FMT  = '020 8993 2000'

export default function Navbar() {
  const [open, setOpen] = useState(false)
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
    <header className="sticky top-0 z-50 backdrop-blur-md bg-white/92 border-b border-[#E8EDF4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between"
        style={{ height: '72px' }}>

        {/* Live logo — large */}
        <Link href="/" className="flex items-center flex-shrink-0">
          <img
            src={LOGO_URL}
            alt="Press Gang Ealing"
            className="h-12 sm:h-14 w-auto object-contain"
          />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-5 xl:gap-7">
          {links.map(([l, h]) => (
            <Link key={l} href={h}
              className="text-slate-500 hover:text-[#1C2434] text-xs font-medium tracking-wide transition-colors duration-200 whitespace-nowrap">
              {l}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <a href={`tel:${TEL}`}
            className="hidden xl:flex items-center gap-1.5 text-slate-400 hover:text-[#1C2434] text-xs transition-colors whitespace-nowrap">
            <Phone className="w-3.5 h-3.5" />{TEL_FMT}
          </a>
          <a href="/#contact"
            className="flex items-center gap-1.5 text-xs font-semibold px-3 sm:px-4 py-2.5 rounded-full text-white
                       bg-[#0A84FF] hover:bg-[#0070E0] transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap">
            <span className="hidden sm:inline">Collection /</span> Delivery <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
          </a>
          <button onClick={() => setOpen(o => !o)}
            className="lg:hidden p-2 rounded-lg text-slate-500 hover:bg-slate-50 transition-colors">
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.22, ease: 'easeInOut' }}
            className="lg:hidden overflow-hidden border-t border-[#E8EDF4] bg-white">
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
              <a href="/#contact" onClick={() => setOpen(false)}
                className="mt-1 flex items-center justify-center gap-2 font-semibold py-3.5 rounded-2xl text-white bg-[#0A84FF] text-sm">
                Book a Collection <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}