'use client'
import Link from 'next/link'
import { Star, Leaf, Phone, Mail, MapPin, ArrowRight } from 'lucide-react'

const SERVICES = [
  'Dry Cleaning', 'Wash & Iron', 'Alterations',
  'Wedding Dress', 'Same-Day Express', 'Bundle Packages',
]

const COMPANY_LINKS: [string, string][] = [
  ['About Us',      '/about'],
  ['How It Works',  '/#how-it-works'],
  ['Reviews',       '/#reviews'],
  ['Pricing',       '/#services'],
]

export default function Footer() {
  return (
    <footer style={{ backgroundColor: '#1C2434' }} className="px-6 pt-16 pb-10">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-14">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-5">
              <div className="w-7 h-7 rounded-lg bg-[#0A84FF] flex items-center justify-center">
                <Star className="w-3.5 h-3.5 text-white fill-white" />
              </div>
              <span className="text-white font-semibold text-sm">Press Gang Ealing</span>
            </div>
            <p className="text-white/35 text-sm leading-relaxed mb-5">
              Premium dry cleaning & laundry in Ealing W5. Trusted by local families and
              businesses for over 20 years.
            </p>
            <span
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold"
              style={{
                backgroundColor: 'rgba(134,167,137,0.12)',
                color: '#86A789',
                border: '1px solid rgba(134,167,137,0.25)',
              }}
            >
              <Leaf className="w-3.5 h-3.5" /> Eco-certified process
            </span>
          </div>

          {/* Services */}
          <div>
            <p className="text-white/45 text-xs font-bold tracking-[0.22em] uppercase mb-5">
              Services
            </p>
            <ul className="space-y-3">
              {SERVICES.map(s => (
                <li key={s}>
                  <Link href="/#services"
                    className="text-white/30 hover:text-white/65 text-sm transition-colors duration-200">
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <p className="text-white/45 text-xs font-bold tracking-[0.22em] uppercase mb-5">
              Company
            </p>
            <ul className="space-y-3">
              {COMPANY_LINKS.map(([l, h]) => (
                <li key={l}>
                  <Link href={h}
                    className="text-white/30 hover:text-white/65 text-sm transition-colors duration-200">
                    {l}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-white/45 text-xs font-bold tracking-[0.22em] uppercase mb-5">
              Get in Touch
            </p>
            <ul className="space-y-4 mb-6">
              <li>
                <a href="tel:02089971234"
                  className="flex items-center gap-3 text-white/30 hover:text-white/65 text-sm transition-colors duration-200">
                  <Phone className="w-4 h-4 flex-shrink-0" /> 020 8997 1234
                </a>
              </li>
              <li>
                <a href="mailto:hello@pressgangealing.co.uk"
                  className="flex items-start gap-3 text-white/30 hover:text-white/65 text-sm transition-colors duration-200">
                  <Mail className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  <span className="break-all">hello@pressgangealing.co.uk</span>
                </a>
              </li>
              <li>
                <span className="flex items-center gap-3 text-white/30 text-sm">
                  <MapPin className="w-4 h-4 flex-shrink-0" /> Ealing, London W5
                </span>
              </li>
            </ul>
            <Link href="/#book"
              className="inline-flex items-center gap-2 text-sm font-semibold px-5 py-2.5
                         rounded-full text-white transition-all duration-200 hover:-translate-y-0.5"
              style={{ backgroundColor: '#0A84FF' }}>
              Book Now <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/8 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-white/20 text-xs">
            © {new Date().getFullYear()} Press Gang Ealing Ltd. All rights reserved.
          </p>
          <div className="flex gap-6">
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map(l => (
              <Link key={l} href="#"
                className="text-white/20 hover:text-white/40 text-xs transition-colors duration-200">
                {l}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}