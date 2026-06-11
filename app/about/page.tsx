'use client'
import dynamic from 'next/dynamic'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Link from 'next/link'
import { Award, Leaf, Clock, ArrowRight } from 'lucide-react'

// Scroll-heavy component — skip SSR entirely
const CinematicMachine = dynamic(
  () => import('@/components/CinematicMachine'),
  {
    ssr: false,
    loading: () => (
      <div className="h-[300vh] bg-[#FAFAFA] flex items-center justify-center">
        <span className="text-slate-300 text-xs tracking-[0.22em] uppercase animate-pulse">
          Loading…
        </span>
      </div>
    ),
  }
)

const STATS: [string, string][] = [
  ['20+',    'Years in Ealing'],
  ['1,000+', 'Happy Customers'],
  ['5,000+', 'Collections Done'],
  ['100%',   'Eco-Certified'],
]

const VALUES = [
  {
    Icon: Award, color: '#0A84FF', title: 'Precision',
    body: 'Every garment assessed individually. Twenty years of fabric science applied to every order — no shortcuts, no one-size-fits-all programmes.',
  },
  {
    Icon: Leaf, color: '#86A789', title: 'Ecology',
    body: 'Zero harsh chemicals. Our biodegradable, eco-certified solvents are safe for your family, your wardrobe, and the planet.',
  },
  {
    Icon: Clock, color: '#0A84FF', title: 'Reliability',
    body: 'Same-day collection. 48-hour guaranteed return. Every order tracked from your door back to your door, every single time.',
  },
]

export default function AboutPage() {
  return (
    <>
      <Navbar />

      <main className="bg-[#FAFAFA]">

        {/* ── Hero ── */}
        <section className="bg-white border-b border-slate-100">
          <div className="max-w-4xl mx-auto px-6 py-24 text-center">
            <p className="text-xs font-bold tracking-[0.28em] uppercase text-[#0A84FF] mb-5">
              Our Story
            </p>
            <h1
              className="text-[#1C2434] font-light tracking-tight mb-6"
              style={{ fontSize: 'clamp(2.6rem, 5.5vw, 4.5rem)', lineHeight: 1.06 }}
            >
              Two Decades of<br />Perfect Care.
            </h1>
            <p className="text-slate-500 max-w-2xl mx-auto leading-relaxed text-lg">
              For 20 years, Press Gang has been Ealing&apos;s most trusted garment care
              specialist — combining decades of fabric science with a modern, eco-certified process.
            </p>
          </div>

          {/* Stats */}
          <div className="border-t border-slate-100">
            <div className="max-w-4xl mx-auto px-6 py-10 grid grid-cols-2 md:grid-cols-4 gap-8">
              {STATS.map(([v, l]) => (
                <div key={l} className="text-center">
                  <p
                    className="text-[#1C2434] font-light mb-1"
                    style={{ fontSize: 'clamp(1.8rem, 3vw, 2.6rem)' }}
                  >
                    {v}
                  </p>
                  <p className="text-slate-400 text-sm">{l}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Cinematic Machine (client-only) ── */}
        <CinematicMachine />

        {/* ── Values ── */}
        <section className="py-24 px-6 bg-white">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-14">
              <p className="text-xs font-bold tracking-[0.28em] uppercase text-[#0A84FF] mb-4">
                What We Stand For
              </p>
              <h2
                className="text-[#1C2434] font-light tracking-tight"
                style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}
              >
                The values behind every wash.
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {VALUES.map(({ Icon, color, title, body }) => (
                <div
                  key={title}
                  className="bg-white shadow-sm border border-slate-100 rounded-3xl p-8
                             hover:-translate-y-1 transition-transform duration-300"
                >
                  <div
                    className="w-11 h-11 rounded-2xl flex items-center justify-center mb-6"
                    style={{ backgroundColor: `${color}12` }}
                  >
                    <Icon className="w-5 h-5" style={{ color }} />
                  </div>
                  <h3 className="text-[#1C2434] text-xl font-semibold mb-3">{title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA ── */}
        <section className="px-6 py-20 bg-[#FAFAFA] border-t border-slate-100">
          <div className="max-w-2xl mx-auto text-center">
            <h2
              className="text-[#1C2434] font-light tracking-tight mb-4"
              style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)' }}
            >
              Ready to experience the difference?
            </h2>
            <p className="text-slate-500 mb-8 leading-relaxed">
              New customers receive 10% off their first order and a complimentary laundry bag —
              no code required.
            </p>
            <Link
              href="/#book"
              className="inline-flex items-center gap-2.5 font-semibold px-8 py-4
                         rounded-2xl text-white transition-all duration-200 hover:-translate-y-0.5"
              style={{
                backgroundColor: '#0A84FF',
                boxShadow: '0 8px 24px rgba(10,132,255,0.22)',
              }}
            >
              Book a Free Collection <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>

      </main>

      <Footer />
    </>
  )
}