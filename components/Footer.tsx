'use client'

/* ════════════════════════════════════════════════════════════════════════════
   PRESS GANG EALING — Footer
   Design: iOS 26 / macOS Tahoe "Liquid Glass" aesthetic
   - Ultra-dark base (#060a12)
   - Frosted glass column panels (backdrop-blur + semi-transparent bg)
   - Liquid Glass rim-lit borders (rgba white hairlines)
   - Live logo image (brightness/invert → white)
   - Correct phone: 020 8993 2000
   ════════════════════════════════════════════════════════════════════════════ */

import Link from 'next/link'
import { Leaf, Phone, Mail, MapPin, ArrowRight } from 'lucide-react'

const LOGO_URL = 'https://pressgangealing.co.uk/wp-content/uploads/2025/05/web-logo-1.webp'
const TEL      = '02089932000'
const TEL_FMT  = '020 8993 2000'
const EMAIL    = 'hello@pressgangealing.co.uk'
const ADDR     = '3 Station Parade, Ealing, London W5 3LD'

const SERVICES_LIST = [
  'Dry Cleaning', 'Wash & Iron', 'Alterations',
  'Wedding Dress', 'Same-Day Express', 'Bundle Packages',
]

const COMPANY_LINKS: [string, string][] = [
  ['About Us',      '/about'],
  ['How It Works',  '/#how-it-works'],
  ['Testimonials',  '/#reviews'],
  ["FAQ's",         '/#faqs'],
  ['Contact',       '/#contact'],
]

/* Shared glass panel style */
const glass = {
  backgroundColor: 'rgba(255,255,255,0.04)',
  border: '1px solid rgba(255,255,255,0.09)',
  backdropFilter: 'blur(20px)',
  WebkitBackdropFilter: 'blur(20px)',
}

export default function Footer() {
  return (
    <footer
      className="px-5 sm:px-8 pt-16 pb-8 overflow-hidden relative"
      style={{ backgroundColor: '#060a12' }}
    >
      {/* Subtle radial glow behind the content — Liquid Glass depth effect */}
      <div className="absolute inset-0 pointer-events-none" style={{
        background: 'radial-gradient(ellipse 80% 55% at 50% 0%, rgba(10,132,255,0.07) 0%, transparent 70%)',
      }} />
      <div className="absolute inset-0 pointer-events-none" style={{
        background: 'radial-gradient(ellipse 50% 40% at 80% 100%, rgba(134,167,137,0.05) 0%, transparent 60%)',
      }} />

      <div className="relative max-w-7xl mx-auto">

        {/* ── Top: Logo + tagline (full-width glass card) ── */}
        <div
          className="rounded-3xl px-7 py-8 mb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6"
          style={glass}
        >
          <div className="flex flex-col gap-4">
            <img
              src={LOGO_URL}
              alt="Press Gang Ealing"
              className="h-12 sm:h-14 w-auto object-contain"
              style={{ filter: 'brightness(0) invert(1)', opacity: 0.90 }}
            />
            <p className="text-sm leading-relaxed max-w-sm" style={{ color: 'rgba(255,255,255,0.42)' }}>
              Premium dry cleaning &amp; laundry in Ealing W5.<br />
              Trusted by local families for 20+ years.
            </p>
            {/* Eco badge — Liquid Glass pill */}
            <span
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold w-fit"
              style={{
                backgroundColor: 'rgba(134,167,137,0.12)',
                border: '1px solid rgba(134,167,137,0.28)',
                color: '#86A789',
                backdropFilter: 'blur(12px)',
              }}
            >
              <Leaf className="w-3.5 h-3.5" />
              Eco-Certified Process
            </span>
          </div>

          {/* CTA — iOS 26 frosted glass pill button */}
          <Link
            href="/#contact"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-bold transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap flex-shrink-0"
            style={{
              backgroundColor: '#0A84FF',
              color: 'white',
              boxShadow: '0 0 24px rgba(10,132,255,0.35), inset 0 1px 0 rgba(255,255,255,0.18)',
            }}
          >
            Book a Collection <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* ── Three glass columns ── */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">

          {/* Services */}
          <div className="rounded-2xl p-6" style={glass}>
            <p
              className="text-[10px] font-black tracking-[0.28em] uppercase mb-5"
              style={{ color: 'rgba(255,255,255,0.35)' }}
            >
              Services
            </p>
            <ul className="space-y-3">
              {SERVICES_LIST.map(s => (
                <li key={s}>
                  <Link
                    href="/#services"
                    className="text-sm transition-all duration-200 hover:text-white flex items-center gap-2 group"
                    style={{ color: 'rgba(255,255,255,0.42)' }}
                  >
                    <span
                      className="w-1 h-1 rounded-full flex-shrink-0 transition-all duration-200 group-hover:w-1.5 group-hover:h-1.5"
                      style={{ backgroundColor: 'rgba(10,132,255,0.55)' }}
                    />
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div className="rounded-2xl p-6" style={glass}>
            <p
              className="text-[10px] font-black tracking-[0.28em] uppercase mb-5"
              style={{ color: 'rgba(255,255,255,0.35)' }}
            >
              Company
            </p>
            <ul className="space-y-3">
              {COMPANY_LINKS.map(([l, h]) => (
                <li key={l}>
                  <Link
                    href={h}
                    className="text-sm transition-all duration-200 hover:text-white flex items-center gap-2 group"
                    style={{ color: 'rgba(255,255,255,0.42)' }}
                  >
                    <span
                      className="w-1 h-1 rounded-full flex-shrink-0 transition-all duration-200 group-hover:w-1.5 group-hover:h-1.5"
                      style={{ backgroundColor: 'rgba(134,167,137,0.55)' }}
                    />
                    {l}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="rounded-2xl p-6" style={glass}>
            <p
              className="text-[10px] font-black tracking-[0.28em] uppercase mb-5"
              style={{ color: 'rgba(255,255,255,0.35)' }}
            >
              Get in Touch
            </p>
            <ul className="space-y-4">
              <li>
                <a
                  href={`tel:${TEL}`}
                  className="flex items-center gap-3 text-sm transition-colors duration-200 hover:text-white"
                  style={{ color: 'rgba(255,255,255,0.50)' }}
                >
                  <span
                    className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: 'rgba(10,132,255,0.14)', border: '1px solid rgba(10,132,255,0.22)' }}
                  >
                    <Phone className="w-3.5 h-3.5" style={{ color: '#0A84FF' }} />
                  </span>
                  {TEL_FMT}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${EMAIL}`}
                  className="flex items-start gap-3 text-sm transition-colors duration-200 hover:text-white"
                  style={{ color: 'rgba(255,255,255,0.50)' }}
                >
                  <span
                    className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5"
                    style={{ backgroundColor: 'rgba(10,132,255,0.14)', border: '1px solid rgba(10,132,255,0.22)' }}
                  >
                    <Mail className="w-3.5 h-3.5" style={{ color: '#0A84FF' }} />
                  </span>
                  <span className="break-all">{EMAIL}</span>
                </a>
              </li>
              <li>
                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(ADDR)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 text-sm transition-colors duration-200 hover:text-white"
                  style={{ color: 'rgba(255,255,255,0.50)' }}
                >
                  <span
                    className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5"
                    style={{ backgroundColor: 'rgba(134,167,137,0.14)', border: '1px solid rgba(134,167,137,0.22)' }}
                  >
                    <MapPin className="w-3.5 h-3.5" style={{ color: '#86A789' }} />
                  </span>
                  {ADDR}
                </a>
              </li>
            </ul>

            {/* Opening hours — mini glass inset */}
            <div
              className="mt-5 rounded-xl p-4"
              style={{ backgroundColor: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}
            >
              <p className="text-[10px] font-bold tracking-widest uppercase mb-3" style={{ color: 'rgba(255,255,255,0.28)' }}>
                Hours
              </p>
              {[['Mon – Fri', '8am – 7pm'], ['Saturday', '9am – 6pm'], ['Sunday', '10am – 4pm']].map(([d, t]) => (
                <div key={d} className="flex justify-between items-center mb-1.5 last:mb-0">
                  <span className="text-xs" style={{ color: 'rgba(255,255,255,0.35)' }}>{d}</span>
                  <span className="text-xs font-semibold" style={{ color: 'rgba(255,255,255,0.58)' }}>{t}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Bottom bar — Liquid Glass hairline ── */}
        <div
          className="pt-6 flex flex-col sm:flex-row justify-between items-center gap-3"
          style={{ borderTop: '1px solid rgba(255,255,255,0.07)' }}
        >
          <p className="text-xs" style={{ color: 'rgba(255,255,255,0.22)' }}>
            © {new Date().getFullYear()} Press Gang Ealing Ltd. All rights reserved.
          </p>
          <div className="flex gap-5">
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map(l => (
              <Link
                key={l}
                href="#"
                className="text-xs transition-colors duration-200 hover:text-white/50"
                style={{ color: 'rgba(255,255,255,0.20)' }}
              >
                {l}
              </Link>
            ))}
          </div>
        </div>

      </div>
    </footer>
  )
}