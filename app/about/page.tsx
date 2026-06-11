'use client'

import { useRef, useEffect } from 'react'
import dynamic from 'next/dynamic'
import { motion, useInView, animate } from 'framer-motion'
import { Leaf, Star, Truck, Shield, ArrowRight, CheckCircle, Sparkles } from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

const CinematicMachine = dynamic(() => import('@/components/CinematicMachine'), { ssr: false })

const LOGO_URL = 'https://pressgangealing.co.uk/wp-content/uploads/2025/05/web-logo-1.webp'

/* ═══ COUNT-UP ═══ */
function CountUp({ target, suffix = '', duration = 1.8, className = '', style = {} }:
  { target: number; suffix?: string; duration?: number; className?: string; style?: React.CSSProperties }) {
  const ref    = useRef<HTMLParagraphElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.5 })
  useEffect(() => {
    if (!inView || !ref.current) return
    const node = ref.current
    const ctrl = animate(0, target, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate(val) { node.textContent = Math.round(val).toLocaleString('en-GB') + suffix },
    })
    return ctrl.stop
  }, [inView, target, suffix, duration])
  return <p ref={ref} className={className} style={style}>0{suffix}</p>
}

const STATS = [
  { target: 20,   suffix: '+', label: 'Years in Ealing',     icon: Star,     color: '#0A84FF' },
  { target: 1000, suffix: '+', label: 'Happy Customers',     icon: Sparkles, color: '#86A789' },
  { target: 5000, suffix: '+', label: 'Collections Done',    icon: Truck,    color: '#0A84FF' },
  { target: 100,  suffix: '%', label: 'Eco-Certified',       icon: Leaf,     color: '#86A789' },
]

const VALUES = [
  { icon: '🌿', title: 'Eco-First',      body: 'Biodegradable solvents. Zero harsh chemicals. Safe for your family and the planet.' },
  { icon: '⏱', title: '48h Guaranteed', body: 'Collected from your door and returned immaculate within 48 hours — every single time.' },
  { icon: '🔒', title: 'Fully Insured',  body: 'Every item in our care is fully insured. Your wardrobe is protected from the moment we collect.' },
  { icon: '🤝', title: 'Local Trust',    body: '20+ years serving Ealing families. Built on word of mouth, not advertising.' },
]

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main>

        {/* ── Hero ── */}
        <section className="bg-[#FBFBFD] px-5 sm:px-8 pt-20 pb-16 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
            <p className="text-xs font-bold tracking-[0.28em] uppercase text-[#0A84FF] mb-4">Our Story</p>
            <h1 className="text-[#1C2434] font-light tracking-tight mb-6"
              style={{ fontSize: 'clamp(2.4rem, 6vw, 5rem)', lineHeight: 1.05 }}>
              Two Decades of<br /><span className="text-[#0A84FF]">Perfect Care.</span>
            </h1>
            <p className="text-slate-500 leading-relaxed max-w-2xl mx-auto mb-12"
              style={{ fontSize: 'clamp(1rem, 1.8vw, 1.15rem)' }}>
              For 20 years, Press Gang has been Ealing&apos;s most trusted garment care specialist —
              combining decades of fabric science with a modern, eco-certified process.
            </p>
          </motion.div>

          {/* ── Stats Grid with CountUp ── */}
          <div className="max-w-3xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8">
            {STATS.map(({ target, suffix, label, icon: Icon, color }, i) => (
              <motion.div key={label}
                initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.55 }}
                className="flex flex-col items-center gap-2 group">
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-1 transition-transform group-hover:scale-110 group-hover:-translate-y-1"
                  style={{ backgroundColor: `${color}14`, border: `1px solid ${color}30` }}>
                  <Icon className="w-5 h-5" style={{ color }} />
                </div>
                <CountUp
                  target={target} suffix={suffix}
                  duration={1.8 + i * 0.15}
                  className="font-extrabold tracking-tight text-[#1C2434]"
                  style={{ fontSize: 'clamp(1.9rem, 3.5vw, 2.8rem)' }}
                />
                <p className="text-slate-400 text-xs font-medium uppercase tracking-widest leading-tight text-center">{label}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ── CinematicMachine — How It Works ── */}
        <CinematicMachine />

        {/* ── Values ── */}
        <section className="py-20 sm:py-28 px-5 sm:px-8 bg-[#F5F7FA]">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12 sm:mb-16">
              <p className="text-xs font-bold tracking-[0.28em] uppercase text-[#0A84FF] mb-4">Why Us</p>
              <h2 className="text-[#1C2434] font-light tracking-tight"
                style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)' }}>
                What makes us different.
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {VALUES.map(({ icon, title, body }, i) => (
                <motion.div key={title}
                  initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }} transition={{ delay: i * 0.08, duration: 0.55 }}
                  whileHover={{ y: -6, boxShadow: '0 16px 44px rgba(10,132,255,0.10)' }}
                  className="bg-white border border-[#E8EDF4] rounded-2xl sm:rounded-3xl p-6 sm:p-7 shadow-sm transition-all duration-300">
                  <div className="text-3xl mb-4">{icon}</div>
                  <h3 className="text-[#1C2434] font-semibold mb-2">{title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{body}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA ── */}
        <section className="py-20 px-5 sm:px-8 bg-[#1C2434] text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.65 }}>
            <div className="flex justify-center mb-6">
              <img src={LOGO_URL} alt="Press Gang Ealing" className="h-14 w-auto"
                style={{ filter: 'brightness(0) invert(1)', opacity: 0.85 }} />
            </div>
            <h2 className="text-white font-light tracking-tight mb-4"
              style={{ fontSize: 'clamp(2rem, 4vw, 3.2rem)' }}>
              Ready to experience the difference?
            </h2>
            <p className="text-white/45 text-sm mb-8 max-w-md mx-auto leading-relaxed">
              New customers receive 10% off their first order and a complimentary laundry bag — no code required.
            </p>
            <a href="/#contact"
              className="inline-flex items-center gap-2 font-bold px-8 py-4 rounded-full text-[#1C2434] text-sm transition-all duration-200 hover:-translate-y-1"
              style={{ backgroundColor: '#0A84FF', color: 'white', boxShadow: '0 10px 32px rgba(10,132,255,0.40)' }}>
              Book a Free Collection <ArrowRight className="w-4 h-4" />
            </a>
          </motion.div>
        </section>

      </main>
      <Footer />
    </>
  )
}