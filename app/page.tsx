'use client'

import { useRef, useState, useEffect } from 'react'
import { motion, useScroll, useTransform, useSpring, useInView, AnimatePresence, animate, type MotionValue } from 'framer-motion'
import { Leaf, CheckCircle, Star, ArrowRight, Truck, Shield, Clock, Phone, Sparkles, Award, MapPin, Mail, ChevronDown, Package, Calendar, Gift } from 'lucide-react'

// Modular Component Imports
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

/* ─── Assets & Media ──────────────────────────────────────────────────────── */

// Single 1080p working video to completely prevent Safari freezing
/* ─── Hero video sources ───────────────────────────────────────────────────
   ✓ = URL format verified.  If any video shows black, go to pexels.com/video/{ID},
   click "Edit in Canva", copy the file-url= parameter to replace it.
   ─────────────────────────────────────────────────────────────────────────── */
const VIDEO_SOURCES = [
  // ✓ Verified: busy launderette with rows of washing machines
  'https://videos.pexels.com/video-files/5535852/5535852-hd_1920_1080_30fps.mp4',
  // ✓ Verified: industrial washing machine close-up (internal ID confirmed)
  'https://videos.pexels.com/video-files/30183230/12942770_1920_1080_30fps.mp4',
  // Washing machine spinning — vibrant laundry (old-format Pexels ID ~2020)
  'https://videos.pexels.com/video-files/4119968/4119968-hd_1920_1080_25fps.mp4',
  // Shirt pressing / professional garment care (fallback)
  'https://videos.pexels.com/video-files/5698050/5698050-hd_1280_720_25fps.mp4',
]
const VIDEO_POSTER = 'https://images.unsplash.com/photo-1582735689369-4fe89db7114c?w=1600&q=90&fit=crop'

/* ─── Contact ─────────────────────────────────────────────────────────────── */
const TEL     = '02089932000'
const TEL_FMT = '020 8993 2000'
const EMAIL   = 'hello@pressgangealing.co.uk'
const ADDR    = '3 Station Parade, Ealing, London W5 3LD'

/* ─── Content Arrays ──────────────────────────────────────────────────────── */

const TICKER_ITEMS = [
  '🚛💨 FREE Pickup & Delivery — Just spend £30 or more!',
  '🧺✨ New Customers: 10% Discount + FREE Branded Laundry Bag',
  '🎁 Refer a Friend — Get £25 Credit Each!',
  '⭐ Rated 5.0 on Google · 20+ Years Serving Ealing',
  '🌿 Eco-Certified Process · Zero Harsh Chemicals',
]

const STEPS = [
  {
    num: '01', title: 'Seamless Collection 🚛💨', color: '#0A84FF',
    sub: 'Booked in 60 seconds. Collected from your door.',
    body: 'Schedule a collection in under a minute. Choose any window that suits your day — morning, afternoon or evening. Your driver arrives at the precise time you selected and issues a digital receipt on the spot.',
    detail: 'Same-day collection across Ealing',
    // Verified Delivery Van Image
    img: 'https://images.pexels.com/photos/4391470/pexels-photo-4391470.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2', 
  },
  {
    num: '02', title: 'Eco-Certified Care 🌿✨', color: '#86A789',
    sub: 'Zero harsh chemicals. Fabric-specific precision.',
    body: 'Every garment is inspected and assessed individually. Delicate silks, structured wool and heirloom linens each receive a bespoke protocol. Our biodegradable solvents remove stains without degrading a single fibre.',
    detail: 'Safe for children, pets and the planet',
    // Original Working Image
    img: 'https://images.unsplash.com/photo-1549396535-c11d5c55b9df?w=1300&q=90&fit=crop', 
  },
  {
    num: '03', title: 'Pristine Return 👔📦', color: '#0A84FF',
    sub: 'Pressed, packaged, back within 48 hours.',
    body: 'Hand-inspected, precision-pressed and wrapped in archival tissue. Every order is photographed before dispatch. Not completely satisfied? We re-clean at no charge — unconditionally.',
    detail: 'Free delivery · 100% satisfaction guarantee',
    // Original Working Image
    img: 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=1300&q=90&fit=crop', 
  },
]

const SERVICES = [
  { Icon: Sparkles, title: 'Dry Cleaning ✨',     price: 'From £8',  desc: 'Expert solvent care for suits, coats and evening wear. Stain removal always included.' },
  { Icon: Shield,   title: 'Wash & Iron 🧺',      price: 'From £12', desc: 'Freshly laundered, crisp-pressed shirts and workwear returned wardrobe-ready.' },
  { Icon: Award,    title: 'Alterations 🪡',      price: 'From £10', desc: 'Hems, resizing, zips and bespoke repairs by our in-house tailors.' },
  { Icon: Star,     title: 'Wedding Dress 👰',    price: 'From £85', desc: 'Specialist cleaning, tissue-wrapped and preservation-boxed with precision.' },
  { Icon: Clock,    title: 'Same-Day Express ⚡', price: 'From £15', desc: "Collected and delivered the same day, guaranteed — for orders placed before 10am." },
  { Icon: Truck,    title: 'Bundle Packages 📦',  price: 'From £35', desc: 'Value wash & fold: 10 kg £35 · 20 kg £65 · 40 kg £120. Perfect for busy households.' },
]

const REVIEWS = [
  { name: 'Sarah M.',   loc: 'Ealing Broadway', body: "Five years and counting — always immaculate. The door-to-door service has genuinely changed how our family runs its week.", src: 'Google' },
  { name: 'Anita D.',   loc: 'South Ealing',    body: "My wedding gown came back spotless and beautifully packaged. The preservation box brought tears to my eyes. True specialists.", src: 'Trustpilot' },
  { name: 'Michael R.', loc: 'Northfields',     body: "Weekly laundry back smelling fresh, neatly folded and always on time. Reliable, affordable and saves me hours every week.", src: 'Google' },
  { name: 'Farah K.',   loc: 'West Ealing',     body: "The shirts come back perfectly pressed and ready to wear. Free collection and delivery make it even better!", src: 'Google' },
  { name: 'Daniel S.',  loc: 'Pitshanger Lane', body: "They accommodated a last-minute same-day request once. Superb customer service — always approachable and helpful.", src: 'Google' },
  { name: 'Lubna A.',   loc: 'Ealing Common',   body: "Had our carpet cleaned — brilliant job. Smells fresh, looks great and dried faster than expected. Very professional.", src: 'Google' },
]

const FAQS = [
  { q: 'How do I book a collection and delivery?', a: 'Book through our online form, call us directly, or message us via WhatsApp. We\'ll confirm the pickup time and handle the rest.' },
  { q: 'Do you charge for collection and delivery?', a: 'No delivery charges on orders above £30 — we\'ll pick up and drop off completely free!' },
  { q: 'What areas do you cover?', a: 'We cover all of Ealing, South Ealing, Northfields, Hanwell, Ealing Broadway, Pitshanger, Acton, Greenford, Northolt, Park Royal, Perivale, Southall, Chiswick, Richmond, Hanger Lane and surrounding areas.' },
  { q: 'How long does the cleaning process take?', a: 'Most items are returned within 24–48 hours. Special items like carpets or wedding dresses may take a little longer.' },
  { q: 'Are my clothes insured while in your care?', a: 'Yes, absolutely. Press Gang Ealing is fully insured — your items are protected at every step of the process.' },
  { q: 'Do you clean delicate items like silk, suede, or leather?', a: 'Yes — we specialise in cleaning delicate and premium fabrics including silk, suede, leather, and more.' },
  { q: 'How do I pay?', a: 'Cash, bank transfer, or credit/debit card. We\'ll share payment details once your order is confirmed.' },
  { q: 'What if I\'m not home during collection or delivery?', a: 'No problem! Just let us know a safe place to collect from or deliver to — or reschedule at your convenience.' },
]

const ITEM_TYPES = [
  'Shirts / Blouses', 'Trousers / Jeans', 'Suits / Jackets',
  'Dresses', 'Coats / Overcoats', 'Bedsheets / Duvets',
  'Towels', 'Curtains', 'Wedding Dress',
  'Leather Items', 'Shoes / Trainers', 'Alterations & Repairs', 'Other',
]

/* ════════════════════════════════════════════════════════════════════════════
   COMPONENTS
   ════════════════════════════════════════════════════════════════════════════ */

/* ═══ COUNT-UP ═══ */
function CountUp({ target, suffix = '', duration = 1.8, className = '', style = {} }:
  { target: number; suffix?: string; duration?: number; className?: string; style?: React.CSSProperties }) {
  const ref    = useRef<HTMLParagraphElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.5 })
  useEffect(() => {
    if (!inView || !ref.current) return
    const node = ref.current
    const ctrl = animate(0, target, {
      duration, ease: [0.22, 1, 0.36, 1],
      onUpdate(val) { node.textContent = Math.round(val).toLocaleString('en-GB') + suffix },
    })
    return ctrl.stop
  }, [inView, target, suffix, duration])
  return <p ref={ref} className={className} style={style}>0{suffix}</p>
}

function Ticker() {
  return (
    <div className="bg-[#1C2434] overflow-hidden py-2.5 relative z-50">
      <motion.div className="flex whitespace-nowrap"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 55, ease: 'linear', repeat: Infinity }}>
        {[0, 1].map(copy => (
          <div key={copy} className="flex">
            {TICKER_ITEMS.map((item, i) => (
              <span key={i} className="text-white/75 text-xs font-medium tracking-wide px-8">{item}</span>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  )
}

function Hero() {
  const [activeIdx, setActiveIdx]     = useState(0)
  const [failedIdx, setFailedIdx]     = useState<Set<number>>(new Set())

  /* Advance to next non-failed video */
  const nextVideo = (current: number, failed: Set<number>) => {
    let next = (current + 1) % VIDEO_SOURCES.length
    let tries = 0
    while (failed.has(next) && tries < VIDEO_SOURCES.length) {
      next = (next + 1) % VIDEO_SOURCES.length
      tries++
    }
    return next
  }

  /* Cycle every 20 seconds, auto-skipping any that failed to load */
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIdx(prev => nextVideo(prev, failedIdx))
    }, 20000)
    return () => clearInterval(timer)
  }, [failedIdx])

  return (
    <section className="relative flex flex-col justify-end overflow-hidden bg-[#0A1020]" style={{ minHeight: '100svh' }}>

      {/* ── Video layers — crossfade between them ── */}
      <div className="absolute inset-0 z-0 bg-black">
        {VIDEO_SOURCES.map((src, i) => (
          <motion.div
            key={src}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: activeIdx === i ? 1 : 0 }}
            transition={{ duration: 1.4, ease: 'easeInOut' }}>
            <video
              autoPlay muted loop playsInline
              poster={i === 0 ? VIDEO_POSTER : undefined}
              className="w-full h-full object-cover"
              aria-hidden="true"
              onError={() => {
                /* Video failed to load — mark it and skip to next */
                setFailedIdx(prev => {
                  const next = new Set(prev).add(i)
                  setActiveIdx(a => nextVideo(a, next))
                  return next
                })
              }}>
              <source src={src} type="video/mp4" />
            </video>
          </motion.div>
        ))}
        <div className="absolute inset-0 z-10" style={{ backgroundColor: 'rgba(8,16,28,0.45)' }} />
        <div className="absolute inset-0 z-10" style={{ background: 'linear-gradient(to bottom, rgba(8,16,28,0.0) 0%, rgba(8,16,28,0.30) 50%, rgba(8,16,28,0.95) 100%)' }} />
      </div>

      {/* ── Video indicator dots + 20s progress bar ── */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-3">
        {/* Progress bar for current video */}
        <div className="w-32 sm:w-48 h-px rounded-full overflow-hidden" style={{ backgroundColor: 'rgba(255,255,255,0.18)' }}>
          <motion.div
            key={activeIdx}
            className="h-full rounded-full"
            style={{ backgroundColor: 'rgba(255,255,255,0.75)' }}
            initial={{ width: '0%' }}
            animate={{ width: '100%' }}
            transition={{ duration: 20, ease: 'linear' }}
          />
        </div>
        {/* Dot indicators */}
        <div className="flex gap-2 items-center">
          {VIDEO_SOURCES.map((_, i) => (
            <button
              key={i}
              onClick={() => setActiveIdx(i)}
              aria-label={`Switch to video ${i + 1}`}
              className="rounded-full transition-all duration-500 focus:outline-none"
              style={{
                width:  activeIdx === i ? '20px' : '6px',
                height: '6px',
                backgroundColor: activeIdx === i ? 'rgba(255,255,255,0.90)' : 'rgba(255,255,255,0.32)',
              }}
            />
          ))}
        </div>
      </div>

      <div className="relative z-30 w-full px-5 sm:px-8 lg:px-12 xl:px-0 pb-16 pt-32">
        <div className="max-w-7xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.75 }} className="max-w-3xl">

            <div className="inline-flex items-center gap-2 rounded-full px-4 py-2 mb-6 text-xs font-semibold bg-white/10 text-white border border-white/20 backdrop-blur-sm shadow-lg">
              <Leaf className="w-3.5 h-3.5 text-green-400" />
              Eco-Certified · Ealing W5 · Est. 2004
            </div>

            <h1 className="text-white font-bold tracking-tight mb-6" style={{ fontSize: 'clamp(2.5rem, 6vw, 5.6rem)', lineHeight: 1.05 }}>
              Premium Dry Cleaning<br className="hidden sm:block" />
              {' '}& Laundry in Ealing,<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">Trusted for Over 20+ Years</span>
            </h1>

            <p className="text-white/80 leading-relaxed mb-10 max-w-xl text-lg sm:text-xl">
              Doorstep collection and delivery. Fast. Reliable. Fully insured garment care.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-14">
              <a href="#contact"
                className="inline-flex items-center justify-center gap-2 font-bold px-8 py-4 rounded-full text-white text-base bg-[#0A84FF] hover:bg-[#0070E0] transition-all hover:-translate-y-1 w-full sm:w-auto shadow-[0_0_40px_rgba(10,132,255,0.4)]">
                Book a Collection Now <ArrowRight className="w-5 h-5" />
              </a>
              <a href="mailto:hello@pressgangealing.co.uk"
                className="inline-flex items-center justify-center gap-2 font-bold px-8 py-4 rounded-full text-white bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-400 hover:to-amber-400 transition-all hover:-translate-y-1 w-full sm:w-auto shadow-[0_0_30px_rgba(245,158,11,0.3)]">
                <Gift className="w-5 h-5" /> Refer a Friend — Earn £25!
              </a>
            </div>

            <div className="flex flex-wrap gap-x-8 gap-y-4 pt-8 border-t border-white/15">
              {([
                [CheckCircle, '#4ADE80', '48h Return',    'Guaranteed'],
                [Shield,      '#60A5FA', 'Eco-Safe',      'Zero harsh chemicals'],
                [Star,        '#FBBF24', '5.0 Google',    '1,000+ reviews'],
                [Truck,       '#F87171', 'Free Pickup',   'Over £30'],
              ] as [typeof CheckCircle, string, string, string][]).map(([Icon, color, title, sub]) => (
                <div key={title} className="flex items-center gap-3">
                  <div className="p-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm">
                    <Icon className="w-4 h-4 flex-shrink-0" style={{ color }} />
                  </div>
                  <div>
                    <p className="text-white text-sm font-bold">{title}</p>
                    <p className="text-white/50 text-[11px] uppercase tracking-wider">{sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function StatsBar() {
  const STATS = [
    { target: 20,   suffix: '+', label: 'Years of Local Service',  icon: Star,     color: 'text-amber-500'  },
    { target: 1000, suffix: '+', label: 'Garments Cleaned Daily',  icon: Sparkles, color: 'text-blue-500'   },
    { target: 5000, suffix: '+', label: 'Pickup & Deliveries',     icon: Truck,    color: 'text-green-500'  },
    { target: 100,  suffix: '%', label: 'Fully Insured Service',   icon: Shield,   color: 'text-purple-500' },
  ]
  return (
    <section id="why-us" className="bg-white border-y border-[#E8EDF4] relative overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#f0f0f0_1px,transparent_1px),linear-gradient(to_bottom,#f0f0f0_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-20" />
      <div className="relative max-w-6xl mx-auto px-5 py-12 sm:py-16 grid grid-cols-2 md:grid-cols-4 gap-8">
        {STATS.map(({ target, suffix, label: l, icon: Icon, color }, i) => (
          <motion.div key={l} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="flex flex-col items-center text-center group">
            <div className={`p-3 rounded-2xl bg-slate-50 mb-4 transition-transform group-hover:scale-110 group-hover:-translate-y-1`}>
              <Icon className={`w-6 h-6 ${color}`} />
            </div>
            <CountUp target={target} suffix={suffix} duration={1.8 + i * 0.15}
              className="font-extrabold tracking-tight mb-1 text-slate-800"
              style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)' }} />
            <p className="text-slate-500 text-sm font-medium uppercase tracking-widest">{l}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

function EditorialSplit() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const s = useSpring(scrollYProgress, { stiffness: 150, damping: 30 })

  const i1 = useTransform(s, [0, 0.26, 0.36], [1, 1, 0])
  const i2 = useTransform(s, [0.26, 0.36, 0.62, 0.70], [0, 1, 1, 0])
  const i3 = useTransform(s, [0.62, 0.70], [0, 1])
  const k1 = useTransform(s, [0, 0.36], [1, 1.05])
  const k2 = useTransform(s, [0.33, 0.70], [1, 1.05])
  const k3 = useTransform(s, [0.66, 1.0], [1, 1.05])

  return (
    <section id="how-it-works" ref={ref} className="bg-[#FBFBFD]">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 py-14 sm:py-20 text-center">
        <p className="text-xs font-bold tracking-[0.28em] uppercase text-[#0A84FF] mb-4">How It Works</p>
        <h2 className="text-[#1C2434] font-light tracking-tight" style={{ fontSize: 'clamp(1.8rem, 4vw, 3.2rem)' }}>
          Three steps. One perfect result. ✨
        </h2>
      </div>

      <div className="lg:flex border-t border-[#E8EDF4]">
        <div className="w-full lg:w-1/2">
          {STEPS.map((step, i) => <StepText key={i} step={step} />)}
        </div>
        <div className="hidden lg:block w-1/2 sticky top-0 h-screen overflow-hidden">
          {([[i1, k1, 0], [i2, k2, 1], [i3, k3, 2]] as [MotionValue<number>, MotionValue<number>, number][]).map(([op, sc, i]) => (
              <motion.div key={i} className="absolute inset-0" style={{ opacity: op }}>
                <motion.img src={STEPS[i].img} alt={STEPS[i].title} className="w-full h-full object-cover" style={{ scale: sc }} />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1C2434]/90 via-[#1C2434]/20 to-transparent" />
                <div className="absolute bottom-12 left-12">
                  <p className="text-xs font-bold tracking-[0.22em] uppercase mb-2" style={{ color: STEPS[i].color }}>Step {STEPS[i].num}</p>
                  <p className="text-white text-3xl font-bold">{STEPS[i].title}</p>
                </div>
              </motion.div>
            ))}
        </div>
      </div>
    </section>
  )
}

function StepText({ step }: { step: typeof STEPS[0] }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { amount: 0.3 })
  return (
    <div ref={ref} className="flex items-center px-5 sm:px-8 xl:px-16 py-14 sm:py-20 border-b border-[#E8EDF4] bg-white min-h-[70vh] lg:min-h-screen">
      <motion.div initial={{ opacity: 0, y: 22 }} animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }} transition={{ duration: 0.65 }} className="max-w-lg w-full">
        <p className="text-xs font-bold tracking-[0.24em] uppercase mb-4" style={{ color: step.color }}>Step {step.num}</p>
        <h3 className="text-[#1C2434] font-bold tracking-tight mb-3" style={{ fontSize: 'clamp(1.6rem, 3vw, 2.6rem)' }}>{step.title}</h3>
        <p className="font-semibold mb-6 text-base" style={{ color: step.color }}>{step.sub}</p>
        <p className="text-slate-500 leading-relaxed mb-8 text-base">{step.body}</p>
        <div className="lg:hidden mb-8 rounded-2xl overflow-hidden h-64 shadow-lg">
          <img src={step.img} alt={step.title} className="w-full h-full object-cover" />
        </div>
        <div className="inline-flex items-center gap-2 rounded-full px-4 py-2 bg-slate-50 border border-slate-100">
          <CheckCircle className="w-4 h-4" style={{ color: step.color }} />
          <span className="text-sm font-semibold text-slate-700">{step.detail}</span>
        </div>
      </motion.div>
    </div>
  )
}

function Services() {
  return (
    <section id="services" className="py-16 sm:py-24 px-5 sm:px-6 bg-[#F5F7FA]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10 sm:mb-14">
          <p className="text-xs font-bold tracking-[0.28em] uppercase text-[#0A84FF] mb-4">Our Services</p>
          <h2 className="text-[#1C2434] font-light tracking-tight" style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)' }}>
            Everything your wardrobe deserves. 💎
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {SERVICES.map(({ Icon, title, price, desc }, i) => (
            <motion.div key={title}
              initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.06, duration: 0.55 }}
              whileHover={{ y: -6, boxShadow: '0 16px 44px rgba(10,132,255,0.10)' }}
              className="bg-white border border-[#E8EDF4] rounded-2xl sm:rounded-3xl p-6 sm:p-7 shadow-sm transition-shadow duration-300">
              <div className="flex items-start justify-between mb-4 sm:mb-5">
                <div className="w-10 h-10 rounded-xl sm:rounded-2xl bg-[#0A84FF]/8 flex items-center justify-center">
                  <Icon className="w-[18px] h-[18px] text-[#0A84FF]" />
                </div>
                <span className="text-sm font-bold text-[#0A84FF]">{price}</span>
              </div>
              <h3 className="text-[#1C2434] font-semibold mb-2 text-sm sm:text-base">{title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function TrustBanner() {
  return (
    <section className="bg-white border-y border-[#E8EDF4] py-12 sm:py-16 px-5 sm:px-6">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-8 sm:gap-10">
        <div className="flex items-start sm:items-center gap-4 sm:gap-5">
          <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#86A789]/10 border border-[#86A789]/25 flex items-center justify-center flex-shrink-0">
            <Leaf className="w-5 h-5 sm:w-6 sm:h-6 text-[#86A789]" />
          </div>
          <div>
            <h3 className="text-[#1C2434] text-lg sm:text-xl font-semibold mb-1">The Eco-Certified Promise 🌍</h3>
            <p className="text-slate-500 text-sm leading-relaxed max-w-md">
              Biodegradable solvents. Zero harsh chemicals. Recyclable packaging. Clean clothes shouldn't cost the planet.
            </p>
          </div>
        </div>
        <div className="flex gap-8 sm:gap-10 pl-0 md:pl-4">
          {([['100%', 'Non-toxic'], ['0', 'Microplastics'], ['♻', 'Packaging']] as [string, string][]).map(([v, l]) => (
            <div key={l} className="text-center">
              <p className="text-[#86A789] font-semibold text-xl sm:text-2xl mb-0.5">{v}</p>
              <p className="text-slate-400 text-xs">{l}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Reviews() {
  return (
    <section id="reviews" className="py-16 sm:py-24 px-5 sm:px-6 bg-[#FBFBFD]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10 sm:mb-14">
          <p className="text-xs font-bold tracking-[0.28em] uppercase text-[#0A84FF] mb-4">Testimonials</p>
          <h2 className="text-[#1C2434] font-light tracking-tight" style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)' }}>
            Loved by locals. See what they say. ❤️
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {REVIEWS.map((r, i) => (
            <motion.div key={r.name}
              initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.07, duration: 0.55 }}
              whileHover={{ y: -4 }}
              className="bg-white border border-[#E8EDF4] rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-sm transition-all duration-300">
              <div className="flex items-center justify-between mb-4 sm:mb-5">
                <div className="flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, j) => <Star key={j} className="w-3.5 h-3.5 fill-[#0A84FF] text-[#0A84FF]" />)}
                </div>
                <span className="text-slate-300 text-xs">via {r.src}</span>
              </div>
              <p className="text-slate-600 text-sm leading-relaxed mb-5 sm:mb-6">“{r.body}”</p>
              <div className="flex items-center gap-3 pt-4 sm:pt-5 border-t border-[#F5F7FA]">
                <div className="w-9 h-9 rounded-full bg-[#0A84FF] flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                  {r.name.split(' ').map(w => w[0]).join('')}
                </div>
                <div>
                  <p className="text-[#1C2434] font-semibold text-sm">{r.name}</p>
                  <p className="text-slate-400 text-xs">{r.loc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function FAQItem({ q, a, i }: { q: string; a: string; i: number }) {
  const [open, setOpen] = useState(false)
  return (
    <motion.div initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }} transition={{ delay: i * 0.04, duration: 0.45 }}
      className={`border border-[#E8EDF4] rounded-2xl overflow-hidden transition-all duration-200 ${open ? 'bg-white shadow-sm' : 'bg-[#FBFBFD] hover:bg-white'}`}>
      <button onClick={() => setOpen(o => !o)} className="w-full flex items-center justify-between px-5 sm:px-6 py-4 sm:py-5 text-left gap-3 sm:gap-4">
        <span className="text-[#1C2434] font-semibold text-sm leading-snug">{q}</span>
        <motion.div animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.22 }} className="flex-shrink-0">
          <ChevronDown className="w-5 h-5 text-[#0A84FF]" />
        </motion.div>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden">
            <div className="px-5 sm:px-6 pb-5 border-t border-[#E8EDF4]">
              <p className="text-slate-500 text-sm leading-relaxed pt-4">{a}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

function FAQs() {
  return (
    <section id="faqs" className="py-16 sm:py-24 px-5 sm:px-6 bg-white border-t border-[#E8EDF4]">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10 sm:mb-14">
          <p className="text-xs font-bold tracking-[0.28em] uppercase text-[#0A84FF] mb-4">FAQ's</p>
          <h2 className="text-[#1C2434] font-light tracking-tight" style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)' }}>
            Common questions answered. 💬
          </h2>
          <p className="text-slate-500 mt-4 text-sm">
            Can't find your answer?{' '}
            <a href={`tel:${TEL}`} className="text-[#0A84FF] font-medium hover:underline">Call {TEL_FMT}.</a>
          </p>
        </div>
        <div className="space-y-3">
          {FAQS.map((faq, i) => <FAQItem key={i} q={faq.q} a={faq.a} i={i} />)}
        </div>
      </div>
    </section>
  )
}

function ContactForm() {
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', address: '', email: '', phone: '', date: '', time: '', items: '', notes: '' })
  const up = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm(p => ({ ...p, [k]: e.target.value }))

  const inputCls = `w-full px-4 py-3 text-sm text-[#1C2434] bg-[#F5F7FA] border border-[#E8EDF4] rounded-xl
                    focus:outline-none focus:ring-2 focus:ring-[#0A84FF]/30 focus:border-[#0A84FF]
                    transition-all duration-200 placeholder:text-slate-400`

  return (
    <section id="contact" className="py-16 sm:py-24 px-5 sm:px-6 bg-[#1C2434]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-16 items-start">
        {/* Left: contact info + map */}
        <div>
          <p className="text-xs font-bold tracking-[0.28em] uppercase text-[#0A84FF] mb-5">Contact Us</p>
          <h2 className="text-white font-light tracking-tight mb-4" style={{ fontSize: 'clamp(1.9rem, 4vw, 3.2rem)', lineHeight: 1.05 }}>
            We're just a<br />message away.
          </h2>
          <p className="text-white/45 leading-relaxed mb-8 sm:mb-10 max-w-md text-sm">
            Reach out via phone, email or our quick collection form — we'll respond promptly.
          </p>

          <div className="space-y-3 sm:space-y-5 mb-8 sm:mb-10">
            {([
              [MapPin, 'Address', ADDR,    `https://maps.google.com/?q=${encodeURIComponent(ADDR)}`],
              [Phone,  'Phone',   TEL_FMT, `tel:${TEL}`],
              [Mail,   'Email',   EMAIL,   `mailto:${EMAIL}`],
            ] as [typeof Phone, string, string, string][]).map(([Icon, label, value, href]) => (
              <a key={label} href={href}
                className="flex items-start gap-3 sm:gap-4 bg-white/5 hover:bg-white/8 border border-white/10 rounded-2xl px-4 sm:px-5 py-3 sm:py-4 transition-colors duration-200">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#0A84FF]/15 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Icon className="w-4 h-4 text-[#0A84FF]" />
                </div>
                <div className="min-w-0">
                  <p className="text-white/35 text-xs mb-0.5">{label}</p>
                  <p className="text-white font-medium text-sm leading-snug break-words">{value}</p>
                </div>
              </a>
            ))}
          </div>

          <div className="rounded-2xl overflow-hidden border border-white/10" style={{ height: 240 }}>
            <iframe title="Press Gang Ealing location" width="100%" height="100%" style={{ border: 0 }} loading="lazy" referrerPolicy="no-referrer-when-downgrade" src={`https://maps.google.com/maps?q=${encodeURIComponent(ADDR)}&output=embed&z=15`} />
          </div>
        </div>

        {/* Right: form */}
        <div className="bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 lg:p-10">
          {sent ? (
            <div className="flex flex-col items-center justify-center text-center py-10 sm:py-12">
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#86A789]/12 border border-[#86A789]/25 flex items-center justify-center mb-5">
                <CheckCircle className="w-7 h-7 sm:w-8 sm:h-8 text-[#86A789]" strokeWidth={1.5} />
              </div>
              <h3 className="text-[#1C2434] text-xl sm:text-2xl font-semibold mb-3">Message Sent!</h3>
              <p className="text-slate-500 text-sm leading-relaxed max-w-xs">
                We've received your request and will confirm your collection within the hour.
              </p>
              <button onClick={() => setSent(false)} className="mt-6 text-[#0A84FF] text-sm font-semibold hover:underline">
                Submit another enquiry
              </button>
            </div>
          ) : (
            <>
              <div className="mb-6 sm:mb-7">
                <p className="text-xs font-bold tracking-[0.22em] uppercase text-[#0A84FF] mb-2">Query & Collection Form</p>
                <h3 className="text-[#1C2434] text-xl sm:text-2xl font-semibold leading-tight">
                  We Collect.<br />We Clean. We Return.
                </h3>
                <p className="text-slate-500 text-sm mt-2 leading-relaxed">Fill in below to schedule a pickup — no need to step outside.</p>
              </div>

              <form onSubmit={e => { e.preventDefault(); setSent(true) }} className="space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input className={inputCls} placeholder="Full Name*" value={form.name} onChange={up('name')} required />
                  <input className={inputCls} placeholder="Address*" value={form.address} onChange={up('address')} required />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input type="email" className={inputCls} placeholder="Email*" value={form.email} onChange={up('email')} required />
                  <div className="relative">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm flex items-center gap-1 text-slate-400 pointer-events-none select-none">
                      🇬🇧 <span className="text-slate-300">·</span>
                    </span>
                    <input type="tel" className={`${inputCls} pl-12`} placeholder="Contact Number*" value={form.phone} onChange={up('phone')} required />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                    <input type="date" className={`${inputCls} pl-9`} value={form.date} onChange={up('date')} required />
                  </div>
                  <div className="relative">
                    <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                    <input type="time" className={`${inputCls} pl-9`} value={form.time} onChange={up('time')} required />
                  </div>
                  <div className="relative">
                    <Package className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                    <select className={`${inputCls} pl-9 appearance-none`} value={form.items} onChange={up('items')} required>
                      <option value="">Item Types</option>
                      {ITEM_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                  </div>
                </div>
                <textarea className={`${inputCls} resize-none`} rows={3} placeholder="Notes (Special instructions)" value={form.notes} onChange={up('notes')} />
                <div className="flex items-center gap-3 border border-[#E8EDF4] rounded-xl px-4 py-3 bg-[#F5F7FA]">
                  <input type="checkbox" required className="w-4 h-4 accent-[#0A84FF] flex-shrink-0" />
                  <span className="text-slate-500 text-sm">I'm not a robot</span>
                  <div className="ml-auto flex flex-col items-center gap-0.5">
                    <div className="w-8 h-8 bg-[#E8EDF4] rounded flex items-center justify-center text-lg">🔒</div>
                    <p className="text-[9px] text-slate-400 text-center leading-tight">reCAPTCHA</p>
                  </div>
                </div>
                <button type="submit"
                  className="w-full bg-[#0A84FF] hover:bg-[#0070E0] text-white font-semibold py-3.5 rounded-xl text-sm
                             transition-all duration-200 hover:-translate-y-0.5 flex items-center justify-center gap-2"
                  style={{ boxShadow: '0 8px 24px rgba(10,132,255,0.25)' }}>
                  Submit Collection Request <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </section>
  )
}

/* ════════════════════════════════════════════════════════════════════════════
   MAIN PAGE EXPORT
   ════════════════════════════════════════════════════════════════════════════ */

export default function Page() {
  return (
    <>
      <Ticker />
      <Navbar /> 
      <main>
        <Hero />
        <StatsBar />
        <EditorialSplit />
        <Services />
        <TrustBanner />
        <Reviews />
        <FAQs />
        <ContactForm />
      </main>
      <Footer />
    </>
  )
}