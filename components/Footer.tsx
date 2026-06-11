'use client'

/* ════════════════════════════════════════════════════════════════════════════
   PRESS GANG EALING — Footer
   Compact Liquid Glass — dark base, frosted columns, live logo
   ════════════════════════════════════════════════════════════════════════════ */

import Link from 'next/link'
import { Leaf, Phone, Mail, MapPin, ArrowRight } from 'lucide-react'

const LOGO_URL = 'https://pressgangealing.co.uk/wp-content/uploads/2025/05/web-logo-1.webp'
const TEL      = '02089932000'
const TEL_FMT  = '020 8993 2000'
const EMAIL    = 'hello@pressgangealing.co.uk'
const ADDR     = 'Station Parade, Ealing W5 3LD'

export default function Footer() {
  return (
    <footer className="px-5 sm:px-8 pt-10 pb-6 relative overflow-hidden"
      style={{ backgroundColor: '#060a12' }}>

      {/* Ambient glow */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 70% 40% at 50% 0%, rgba(10,132,255,0.06) 0%, transparent 70%)' }} />

      <div className="relative max-w-7xl mx-auto">

        {/* ── Main grid: Logo+Contact | Services | Company | Hours ── */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-8">

          {/* Brand */}
          <div className="col-span-2 lg:col-span-1">
            <img src={LOGO_URL} alt="Press Gang Ealing"
              className="h-10 sm:h-12 w-auto mb-4 object-contain"
              style={{ filter: 'brightness(0) invert(1)', opacity: 0.88 }} />
            <p className="text-xs leading-relaxed mb-4" style={{ color: 'rgba(255,255,255,0.38)' }}>
              Premium dry cleaning in Ealing W5.<br />Trusted for 20+ years.
            </p>
            <div className="space-y-2">
              <a href={`tel:${TEL}`}
                className="flex items-center gap-2 text-xs transition-colors hover:text-white/65"
                style={{ color: 'rgba(255,255,255,0.40)' }}>
                <Phone className="w-3.5 h-3.5 flex-shrink-0" />{TEL_FMT}
              </a>
              <a href={`mailto:${EMAIL}`}
                className="flex items-center gap-2 text-xs transition-colors hover:text-white/65 break-all"
                style={{ color: 'rgba(255,255,255,0.40)' }}>
                <Mail className="w-3.5 h-3.5 flex-shrink-0" />{EMAIL}
              </a>
              <p className="flex items-start gap-2 text-xs" style={{ color: 'rgba(255,255,255,0.40)' }}>
                <MapPin className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" />{ADDR}
              </p>
            </div>
          </div>

          {/* Services */}
          <div>
            <p className="text-[10px] font-black tracking-[0.24em] uppercase mb-4"
              style={{ color: 'rgba(255,255,255,0.32)' }}>Services</p>
            <ul className="space-y-2.5">
              {['Dry Cleaning', 'Wash & Iron', 'Alterations', 'Wedding Dress', 'Same-Day', 'Bundles'].map(s => (
                <li key={s}>
                  <Link href="/#services"
                    className="text-xs transition-colors hover:text-white flex items-center gap-1.5 group"
                    style={{ color: 'rgba(255,255,255,0.40)' }}>
                    <span className="w-1 h-1 rounded-full bg-[#0A84FF]/50 flex-shrink-0 group-hover:scale-125 transition-transform" />
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <p className="text-[10px] font-black tracking-[0.24em] uppercase mb-4"
              style={{ color: 'rgba(255,255,255,0.32)' }}>Company</p>
            <ul className="space-y-2.5">
              {[['About', '/about'], ['How It Works', '/#how-it-works'], ["FAQ's", '/#faqs'], ['Reviews', '/#reviews'], ['Contact', '/#contact']].map(([l, h]) => (
                <li key={l}>
                  <Link href={h}
                    className="text-xs transition-colors hover:text-white flex items-center gap-1.5 group"
                    style={{ color: 'rgba(255,255,255,0.40)' }}>
                    <span className="w-1 h-1 rounded-full bg-[#86A789]/50 flex-shrink-0 group-hover:scale-125 transition-transform" />
                    {l}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours + CTA */}
          <div>
            <p className="text-[10px] font-black tracking-[0.24em] uppercase mb-4"
              style={{ color: 'rgba(255,255,255,0.32)' }}>Hours</p>
            <ul className="space-y-2 mb-5">
              {[['Mon – Fri', '8am – 7pm'], ['Saturday', '9am – 6pm'], ['Sunday', '10am – 4pm']].map(([d, t]) => (
                <li key={d} className="flex justify-between gap-2">
                  <span className="text-xs" style={{ color: 'rgba(255,255,255,0.35)' }}>{d}</span>
                  <span className="text-xs font-semibold" style={{ color: 'rgba(255,255,255,0.58)' }}>{t}</span>
                </li>
              ))}
            </ul>

            {/* Eco badge */}
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] font-bold mb-4"
              style={{ backgroundColor: 'rgba(134,167,137,0.10)', border: '1px solid rgba(134,167,137,0.22)', color: '#86A789' }}>
              <Leaf className="w-3 h-3" /> Eco-Certified
            </span>

            {/* CTA */}
            <Link href="/#contact"
              className="flex items-center justify-center gap-1.5 text-xs font-black px-4 py-2.5 rounded-full transition-all hover:-translate-y-0.5"
              style={{ backgroundColor: '#0A84FF', color: 'white', boxShadow: '0 4px 16px rgba(10,132,255,0.30)' }}>
              Book Now <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* ── Divider + copyright ── */}
        <div className="pt-5 flex flex-col sm:flex-row justify-between items-center gap-3"
          style={{ borderTop: '1px solid rgba(255,255,255,0.07)' }}>
          <p className="text-[10px]" style={{ color: 'rgba(255,255,255,0.22)' }}>
            © {new Date().getFullYear()} Press Gang Ealing Ltd. All rights reserved.
          </p>
          <div className="flex gap-4">
            {['Privacy', 'Terms', 'Cookies'].map(l => (
              <Link key={l} href="#"
                className="text-[10px] transition-colors hover:text-white/40"
                style={{ color: 'rgba(255,255,255,0.20)' }}>{l}</Link>
            ))}
          </div>
        </div>

      </div>
    </footer>
  )
}