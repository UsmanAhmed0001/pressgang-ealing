'use client'

import { useRef, useState, useEffect } from 'react'
import { motion, useScroll, useTransform, useSpring, type MotionValue, AnimatePresence } from 'framer-motion'
import { Truck, Leaf, Settings, CheckCircle, ArrowRight } from 'lucide-react'

/* Machine centre & porthole radii */
const MX = 200, MY = 288, OR = 116, GR = 100

export default function CinematicMachine() {
  const ref = useRef<HTMLDivElement>(null)
  const [isMobile, setIsMobile] = useState(true)

  useEffect(() => {
    setIsMobile(window.innerWidth < 1024)
    const handleResize = () => setIsMobile(window.innerWidth < 1024)
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const s = useSpring(scrollYProgress, { damping: 40, stiffness: 150, restDelta: 0.0004 })

  /* ── Phase 1 [0→0.33]: pathLength line-art draws in ── */
  const dp     = useTransform(s, [0, 0.30], [0, 1])
  const bodyD  = useTransform(dp, [0,    0.36], [0, 1])
  const bezD   = useTransform(dp, [0.20, 0.64], [0, 1])
  const innerD = useTransform(dp, [0.36, 0.78], [0, 1])
  const ctrlD  = useTransform(dp, [0.50, 0.90], [0, 1])
  const fineD  = useTransform(dp, [0.64, 1.00], [0, 1])

  /* ── Phase 2 [0.33→0.66]: fill + cinematic pan left + scale up ── */
  const fillOp  = useTransform(s, [0.33, 0.52], [0, 1])
  const goldStk = useTransform(s, [0.33, 0.52], ['#c8a97e', 'rgba(200,169,126,0.55)'])
  const cyanStk = useTransform(s, [0.33, 0.52], ['#00AEEF', 'rgba(0,174,239,0.55)'])
  
  // Mobile scaling fix
  const maxScale = isMobile ? 1.15 : 1.6
  const maxXShift = isMobile ? '0vw' : '-20vw'
  
  const rawMX   = useTransform(s, [0.33, 0.62], ['0vw', maxXShift])
  const rawSc   = useTransform(s, [0.33, 0.62], [1, maxScale])
  const machSc  = useSpring(rawSc, { damping: 40, stiffness: 100, mass: 1.2 })

  /* ── Dynamic Changing Backgrounds (100% Verified Premium Object Links) ── */
  const bgKB  = useTransform(s, [0, 1], [1, 1.08]) 
  const bg1Op = useTransform(s, [0, 0.28, 0.36], [1, 1, 0]) 
  const bg2Op = useTransform(s, [0.28, 0.36, 0.62, 0.70], [0, 1, 1, 0]) 
  const bg3Op = useTransform(s, [0.62, 0.70, 1], [0, 1, 1]) 

  /* ── Phase 3 [0.66→1.0]: drum spins, cyan glow, dispatch widget ── */
  const drumRot  = useTransform(s, [0.66, 1.0], [0, 540])  
  const swirlOp  = useTransform(s, [0.70, 0.84], [0, 1])
  const wOp      = useTransform(s, [0.68, 0.84], [0, 1])
  const wY       = useTransform(s, [0.68, 0.84], [60, 0])

  /* ── Step cards ── */
  const c1Op = useTransform(s, [0.04, 0.14, 0.26, 0.33], [0, 1, 1, 0])
  const c1Y  = useTransform(s, [0.04, 0.14], [20, 0])
  const c2Op = useTransform(s, [0.36, 0.46, 0.59, 0.66], [0, 1, 1, 0])
  const c2Y  = useTransform(s, [0.36, 0.46], [20, 0])

  /* ── Chrome ── */
  const pW   = useTransform(s, [0, 1], ['0%', '100%'])
  const cuOp = useTransform(s, [0, 0.07], [1, 0])

  /* LED colours */
  const LEDS = [
    { x: 128, c: '#c8a97e' }, { x: 152, c: '#00AEEF' }, { x: 176, c: '#c8a97e' },
    { x: 200, c: '#00AEEF' }, { x: 224, c: '#86A789' },
  ]

  // Track dynamic text for the pill based on scroll
  const [phaseText, setPhaseText] = useState("Phase 01: Setup ⚙️")
  
  useEffect(() => {
    const unsub = s.onChange((val) => {
      if (val < 0.33) setPhaseText("Phase 01: Collection 🚛")
      else if (val < 0.66) setPhaseText("Phase 02: Eco-Clean 🌿")
      else setPhaseText("Phase 03: Delivery 📦")
    })
    return () => unsub()
  }, [s])

  return (
    <section style={{ backgroundColor: '#0d1321' }}>

      <div className="max-w-7xl mx-auto px-6 pt-20 pb-14 text-center relative z-20">
        <p className="text-xs font-bold tracking-[0.28em] uppercase mb-4" style={{ color: '#c8a97e' }}>
          How It Works
        </p>
        <h2 className="text-white font-light tracking-tight"
          style={{ fontSize: 'clamp(2rem, 4vw, 3.2rem)' }}>
          Watch the craft unfold.
        </h2>
        <p className="mt-4 text-sm max-w-md mx-auto" style={{ color: 'rgba(148,163,184,0.65)' }}>
          Scroll through our three-phase cleaning process — from doorstep collection to immaculate return.
        </p>
      </div>

      <div ref={ref} className="relative h-[300vh] -mt-32 pt-32">
        <div className="sticky top-0 h-screen overflow-hidden" style={{ backgroundColor: '#0d1321' }}>

          {/* BACKGROUND 1: Collection (Premium Fresh Towels) */}
          <motion.div className="absolute inset-0 z-0" style={{ opacity: bg1Op }}>
            <motion.img
              src="https://images.unsplash.com/photo-1582735689369-4fe89db7114c?w=1600&q=90&fit=crop"
              alt="Collection" className="w-full h-full object-cover" style={{ scale: bgKB }} />
            <div className="absolute inset-0" style={{ backgroundColor: 'rgba(13,19,33,0.85)' }} />
          </motion.div>

          {/* BACKGROUND 2: Eco-Clean (Sleek Machine Macro) */}
          <motion.div className="absolute inset-0 z-0" style={{ opacity: bg2Op }}>
            <motion.img
              src="https://images.pexels.com/photos/7282381/pexels-photo-7282381.jpeg?auto=compress&cs=tinysrgb&w=1600"
              alt="Eco Clean" className="w-full h-full object-cover" style={{ scale: bgKB }} />
            <div className="absolute inset-0" style={{ backgroundColor: 'rgba(13,19,33,0.85)' }} />
          </motion.div>

          {/* BACKGROUND 3: Delivery (Pristine Suits on Rack) */}
          <motion.div className="absolute inset-0 z-0" style={{ opacity: bg3Op }}>
            <motion.img
              src="https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=1600&q=90&fit=crop"
              alt="Delivery" className="w-full h-full object-cover" style={{ scale: bgKB }} />
            <div className="absolute inset-0" style={{ backgroundColor: 'rgba(13,19,33,0.85)' }} />
          </motion.div>

          {/* ════════ SVG MACHINE IS BACK ════════ */}
          <div className="absolute inset-0 flex items-center justify-center z-10 overflow-hidden">
            <motion.div style={{ x: rawMX, scale: machSc }} className="w-[85vw] max-w-[360px] flex justify-center">
              <svg viewBox="0 0 400 480"
                style={{ width: '100%', height: 'auto', overflow: 'visible' }} fill="none">
                <defs>
                  <linearGradient id="cmBodyFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%"   stopColor="#1a2540" />
                    <stop offset="100%" stopColor="#0d1321" />
                  </linearGradient>
                  <linearGradient id="cmPanelFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%"   stopColor="#141d2e" />
                    <stop offset="100%" stopColor="#0a1020" />
                  </linearGradient>
                  <radialGradient id="cmWater1" cx="0.4" cy="0.4" r="0.6">
                    <stop offset="0%"   stopColor="rgba(0,174,239,0.85)" />
                    <stop offset="55%"  stopColor="rgba(0,174,239,0.28)" />
                    <stop offset="100%" stopColor="rgba(0,174,239,0)" />
                  </radialGradient>
                  <radialGradient id="cmWater2" cx="0.6" cy="0.65" r="0.5">
                    <stop offset="0%"   stopColor="rgba(0,100,200,0.60)" />
                    <stop offset="100%" stopColor="rgba(0,100,200,0)" />
                  </radialGradient>
                  <radialGradient id="cmShadow" cx="0.5" cy="0.5" r="0.5">
                    <stop offset="0%"   stopColor="rgba(0,0,0,0.40)" />
                    <stop offset="100%" stopColor="rgba(0,0,0,0)" />
                  </radialGradient>
                  <clipPath id="cmDrum"><circle cx={MX} cy={MY} r={GR - 2} /></clipPath>
                </defs>

                {/* Floor shadow */}
                <ellipse cx={MX} cy={470} rx={180} ry={12} fill="url(#cmShadow)" />

                {/* Fill layers */}
                <motion.rect x={48} y={28} width={304} height={432} rx={22}
                  fill="url(#cmBodyFill)" style={{ opacity: fillOp }} />
                <motion.rect x={48} y={28} width={304} height={82} rx={22}
                  fill="url(#cmPanelFill)" style={{ opacity: fillOp }} />
                <motion.rect x={48} y={88} width={304} height={22}
                  fill="url(#cmPanelFill)" style={{ opacity: fillOp }} />

                {/* DRUM */}
                <circle cx={MX} cy={MY} r={GR - 2} fill="#0a141f" />
                <g clipPath="url(#cmDrum)">
                  <motion.g style={{ rotate: drumRot, transformOrigin: `${MX}px ${MY}px` }}>
                    {[28, 52, 76].map(r =>
                      Array.from({ length: Math.round(r / 8) }, (_, i) => {
                        const a = (i * 360) / Math.round(r / 8)
                        const rad = (a * Math.PI) / 180
                        return <circle key={`${r}-${i}`}
                          cx={MX + Math.sin(rad) * r} cy={MY - Math.cos(rad) * r} r={2.5}
                          fill="rgba(255,255,255,0.12)" />
                      })
                    )}
                    {[0, 120, 240].map(a => (
                      <g key={a} transform={`rotate(${a} ${MX} ${MY})`}>
                        <rect x={MX - 5} y={MY - 90} width={10} height={24} rx={5} fill="rgba(200,169,126,0.45)" />
                        <rect x={MX - 5} y={MY - 90} width={3}  height={24} rx={1.5} fill="rgba(200,169,126,0.20)" />
                      </g>
                    ))}
                    <motion.g style={{ opacity: swirlOp }}>
                      <circle cx={MX + 26} cy={MY - 20} r={58} fill="url(#cmWater1)" />
                      <circle cx={MX - 22} cy={MY + 28} r={50} fill="url(#cmWater2)" />
                    </motion.g>
                  </motion.g>
                </g>
                {/* Hub */}
                <circle cx={MX} cy={MY} r={11} fill="rgba(200,169,126,0.20)" stroke="rgba(200,169,126,0.48)" strokeWidth={1} />
                <circle cx={MX} cy={MY} r={4.5} fill="#c8a97e" opacity={0.70} />

                {/* LINE ART */}
                <motion.rect x={48} y={28} width={304} height={432} rx={22} strokeWidth={1.5}
                  style={{ pathLength: bodyD, stroke: goldStk, fill: 'transparent' }} />
                <motion.line x1={48} y1={110} x2={352} y2={110} strokeWidth={0.8}
                  style={{ pathLength: bodyD, stroke: goldStk }} />

                {/* Drawer */}
                <motion.rect x={60} y={42} width={78} height={46} rx={7} strokeWidth={1.2}
                  style={{ pathLength: ctrlD, stroke: goldStk, fill: 'transparent' }} />
                <motion.line x1={99} y1={42} x2={99} y2={88} strokeWidth={0.7}
                  style={{ pathLength: fineD, stroke: goldStk }} />
                <motion.rect x={80} y={86} width={38} height={3} rx={1.5} strokeWidth={0.8}
                  style={{ pathLength: fineD, stroke: goldStk, fill: 'transparent' }} />

                {/* Power button */}
                <motion.circle cx={154} cy={65} r={8} strokeWidth={1.2}
                  style={{ pathLength: ctrlD, stroke: cyanStk, fill: 'transparent' }} />
                <motion.line x1={154} y1={59} x2={154} y2={63} strokeWidth={1.5} strokeLinecap="round"
                  style={{ pathLength: fineD, stroke: cyanStk }} />

                {/* Display */}
                <motion.rect x={172} y={38} width={128} height={54} rx={8} strokeWidth={1.2}
                  style={{ pathLength: ctrlD, stroke: goldStk, fill: 'transparent' }} />
                <motion.text x={236} y={60} textAnchor="middle"
                  fontSize={9} letterSpacing={2.0} fontFamily="system-ui,sans-serif" fontWeight={600}
                  style={{ opacity: fineD, fill: goldStk }}>
                  PRESS GANG
                </motion.text>
                <motion.text x={236} y={78} textAnchor="middle"
                  fontSize={6.5} letterSpacing={1.4} fontFamily="system-ui,sans-serif"
                  style={{ opacity: fineD, fill: goldStk }}>
                  EALING · EST. 2004
                </motion.text>

                {/* Right dial cx=332 r=20 */}
                <motion.circle cx={332} cy={65} r={20} strokeWidth={1.2}
                  style={{ pathLength: ctrlD, stroke: goldStk, fill: 'transparent' }} />
                <motion.circle cx={332} cy={65} r={12} strokeWidth={0.7}
                  style={{ pathLength: fineD, stroke: goldStk, fill: 'transparent' }} />
                <motion.line x1={332} y1={46} x2={332} y2={54} strokeWidth={2} strokeLinecap="round"
                  style={{ pathLength: fineD, stroke: goldStk }} />

                {/* LEDs */}
                {LEDS.map(({ x, c }) => (
                  <g key={x}>
                    <circle cx={x} cy={100} r={4.5}
                      fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.14)" strokeWidth={0.7} />
                    <motion.circle cx={x} cy={100} r={4.5} fill={c} style={{ opacity: fineD }} />
                  </g>
                ))}

                {/* Porthole rings */}
                <motion.circle cx={MX} cy={MY} r={OR + 8} strokeWidth={0.7}
                  style={{ pathLength: bezD, stroke: goldStk, fill: 'transparent' }} />
                <motion.circle cx={MX} cy={MY} r={OR} strokeWidth={1.5}
                  style={{ pathLength: bezD, stroke: goldStk, fill: 'transparent' }} />
                <motion.circle cx={MX} cy={MY} r={OR - 8} strokeWidth={8}
                  style={{ pathLength: bezD, stroke: 'rgba(10,16,32,0.90)', fill: 'transparent' }} />
                <motion.circle cx={MX} cy={MY} r={GR} strokeWidth={1.2}
                  style={{ pathLength: innerD, stroke: cyanStk, fill: 'transparent' }} />
                <motion.circle cx={MX} cy={MY} r={78} strokeWidth={0.7} strokeDasharray="5 4"
                  style={{ pathLength: fineD, stroke: cyanStk, fill: 'transparent' }} />

                {/* Handle */}
                <motion.rect x={342} y={270} width={10} height={36} rx={5} strokeWidth={1.2}
                  style={{ pathLength: fineD, stroke: goldStk, fill: 'transparent' }} />

                {/* Base */}
                <motion.line x1={48} y1={422} x2={352} y2={422} strokeWidth={0.8}
                  style={{ pathLength: bezD, stroke: goldStk }} />
                {[72, 278].map(x => (
                  <motion.rect key={x} x={x} y={450} width={54} height={13} rx={6.5} strokeWidth={1.2}
                    style={{ pathLength: fineD, stroke: goldStk, fill: 'transparent' }} />
                ))}
                {[[54, 34], [346, 34]].map(([cx, cy]) => (
                  <motion.circle key={cx} cx={cx} cy={cy} r={3} strokeWidth={1}
                    style={{ pathLength: fineD, stroke: goldStk, fill: 'transparent' }} />
                ))}
              </svg>
            </motion.div>
          </div>

          {/* ── Card 1 (left, Phase 1) ── */}
          <motion.div style={{ opacity: c1Op, y: c1Y }}
            className="absolute left-6 xl:left-12 top-1/2 -translate-y-1/2 hidden lg:block z-20">
            <div className="rounded-2xl p-6 border w-64"
              style={{ background: 'rgba(255,255,255,0.06)', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)', borderColor: 'rgba(200,169,126,0.22)' }}>
              <div className="flex items-center gap-2.5 mb-4">
                <div className="w-8 h-8 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: 'rgba(200,169,126,0.16)', border: '1px solid rgba(200,169,126,0.30)' }}>
                  <Truck className="w-4 h-4" style={{ color: '#c8a97e' }} />
                </div>
                <span className="text-[10px] font-bold tracking-[0.22em] uppercase" style={{ color: '#c8a97e' }}>Step 01</span>
              </div>
              <h3 className="text-white font-semibold text-base mb-2">Seamless Collection</h3>
              <p className="text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.52)' }}>
                Book in 60 seconds. Your driver arrives at exactly the time you choose — no waiting.
              </p>
            </div>
          </motion.div>

          {/* ── Card 2 (right, Phase 2) ── */}
          <motion.div style={{ opacity: c2Op, y: c2Y }}
            className="absolute right-6 xl:right-12 top-1/2 -translate-y-1/2 hidden lg:block z-20">
            <div className="rounded-2xl p-6 border w-64"
              style={{ background: 'rgba(255,255,255,0.06)', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)', borderColor: 'rgba(0,174,239,0.22)' }}>
              <div className="flex items-center gap-2.5 mb-4">
                <div className="w-8 h-8 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: 'rgba(0,174,239,0.14)', border: '1px solid rgba(0,174,239,0.28)' }}>
                  <Leaf className="w-4 h-4" style={{ color: '#00AEEF' }} />
                </div>
                <span className="text-[10px] font-bold tracking-[0.22em] uppercase" style={{ color: '#00AEEF' }}>Step 02</span>
              </div>
              <h3 className="text-white font-semibold text-base mb-2">Eco-Certified Care</h3>
              <p className="text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.52)' }}>
                Zero harsh chemicals. Every fabric assessed individually with biodegradable solvents.
              </p>
            </div>
          </motion.div>

          {/* ── Order Dispatched widget (Phase 3) ── */}
          <motion.div style={{ opacity: wOp, y: wY }}
            className="absolute right-6 xl:right-12 top-1/2 -translate-y-1/2 hidden lg:block z-20">
            <div className="rounded-2xl border w-72"
              style={{ background: 'rgba(13,19,33,0.95)', backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)', borderColor: 'rgba(200,169,126,0.30)', boxShadow: '0 0 40px rgba(200,169,126,0.10)' }}>
              <div className="px-6 pt-6 pb-5 border-b" style={{ borderColor: 'rgba(200,169,126,0.14)' }}>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{ backgroundColor: 'rgba(0,174,239,0.14)', border: '1px solid rgba(0,174,239,0.28)' }}>
                    <Truck className="w-5 h-5" style={{ color: '#00AEEF' }} />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest" style={{ color: '#c8a97e' }}>Step 03</p>
                    <p className="text-white font-bold text-sm">Order Dispatched 🚚</p>
                  </div>
                  <div className="ml-auto w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: '#00AEEF' }} />
                </div>
              </div>
              <div className="px-6 py-5">
                <div className="h-1.5 rounded-full mb-3 overflow-hidden" style={{ backgroundColor: 'rgba(255,255,255,0.08)' }}>
                  <motion.div className="h-full rounded-full"
                    style={{ background: 'linear-gradient(90deg,#c8a97e,#00AEEF)' }}
                    initial={{ width: '0%' }} animate={{ width: '90%' }}
                    transition={{ duration: 1.6, delay: 0.4, ease: [0.22, 1, 0.36, 1] }} />
                </div>
                <div className="flex justify-between mb-5">
                  {['Collected ✓', 'Cleaned ✓', 'Dispatched ✓', 'Delivered'].map((step, i) => (
                    <span key={step} className="text-[9px] font-semibold"
                      style={{ color: i < 3 ? '#c8a97e' : 'rgba(255,255,255,0.25)' }}>
                      {step}
                    </span>
                  ))}
                </div>
                <div className="grid grid-cols-3 gap-2 mb-5">
                  {[['5', 'Items'], ['48h', 'Return'], ['100%', 'Eco-Safe']].map(([v, l]) => (
                    <div key={l} className="text-center py-2.5 rounded-xl"
                      style={{ backgroundColor: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}>
                      <p className="font-bold text-sm mb-0.5" style={{ color: '#c8a97e' }}>{v}</p>
                      <p className="text-[9px]" style={{ color: 'rgba(255,255,255,0.35)' }}>{l}</p>
                    </div>
                  ))}
                </div>
                <a href="/#contact"
                  className="w-full flex items-center justify-center gap-2 font-black py-3 rounded-xl text-sm transition-all hover:-translate-y-0.5"
                  style={{ backgroundColor: '#c8a97e', color: '#0d1321', boxShadow: '0 6px 20px rgba(200,169,126,0.32)' }}>
                  Book Your Collection <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </motion.div>


          {/* ════ MOBILE PHASE CARDS — shown below machine, lg:hidden ════ */}
          <div className="absolute bottom-16 left-0 right-0 px-4 lg:hidden z-20">
            <div className="relative" style={{ height: '130px' }}>

              {/* Phase 1 — Collection */}
              <motion.div style={{ opacity: c1Op, y: c1Y }}
                className="absolute inset-0">
                <div className="rounded-2xl p-4"
                  style={{ background: 'rgba(13,19,33,0.92)', backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)', border: '1px solid rgba(200,169,126,0.28)', boxShadow: '0 4px 24px rgba(0,0,0,0.35)' }}>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: 'rgba(200,169,126,0.16)', border: '1px solid rgba(200,169,126,0.28)' }}>
                      <Truck className="w-3.5 h-3.5" style={{ color: '#c8a97e' }} />
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-widest" style={{ color: '#c8a97e' }}>
                      Step 01 · Collection
                    </span>
                    <div className="ml-auto w-1.5 h-1.5 rounded-full animate-pulse" style={{ backgroundColor: '#c8a97e' }} />
                  </div>
                  <p className="text-white font-semibold text-sm mb-1">Seamless Collection</p>
                  <p className="text-xs leading-relaxed" style={{ color: 'rgba(255,255,255,0.55)' }}>
                    Book in 60 seconds. Driver arrives at exactly your chosen time — no waiting.
                  </p>
                </div>
              </motion.div>

              {/* Phase 2 — Eco Care */}
              <motion.div style={{ opacity: c2Op, y: c2Y }}
                className="absolute inset-0">
                <div className="rounded-2xl p-4"
                  style={{ background: 'rgba(13,19,33,0.92)', backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)', border: '1px solid rgba(0,174,239,0.28)', boxShadow: '0 4px 24px rgba(0,0,0,0.35)' }}>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: 'rgba(0,174,239,0.14)', border: '1px solid rgba(0,174,239,0.28)' }}>
                      <Leaf className="w-3.5 h-3.5" style={{ color: '#00AEEF' }} />
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-widest" style={{ color: '#00AEEF' }}>
                      Step 02 · Eco Care
                    </span>
                    <div className="ml-auto w-1.5 h-1.5 rounded-full animate-pulse" style={{ backgroundColor: '#00AEEF' }} />
                  </div>
                  <p className="text-white font-semibold text-sm mb-1">Eco-Certified Care</p>
                  <p className="text-xs leading-relaxed" style={{ color: 'rgba(255,255,255,0.55)' }}>
                    Zero harsh chemicals. Every fabric individually assessed with biodegradable solvents.
                  </p>
                </div>
              </motion.div>

              {/* Phase 3 — Order Dispatched */}
              <motion.div style={{ opacity: wOp }}
                className="absolute inset-0">
                <div className="rounded-2xl p-4"
                  style={{ background: 'rgba(13,19,33,0.92)', backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)', border: '1px solid rgba(200,169,126,0.30)', boxShadow: '0 0 24px rgba(200,169,126,0.12)' }}>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: 'rgba(0,174,239,0.14)', border: '1px solid rgba(0,174,239,0.28)' }}>
                      <Truck className="w-3.5 h-3.5" style={{ color: '#00AEEF' }} />
                    </div>
                    <div className="flex-1">
                      <p className="text-[10px] font-black uppercase tracking-widest" style={{ color: '#c8a97e' }}>Step 03</p>
                      <p className="text-white font-bold text-xs">Order Dispatched 🚚</p>
                    </div>
                    <div className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ backgroundColor: '#00AEEF' }} />
                  </div>
                  {/* Compact progress */}
                  <div className="h-1 rounded-full mb-2 overflow-hidden" style={{ backgroundColor: 'rgba(255,255,255,0.10)' }}>
                    <motion.div className="h-full rounded-full"
                      style={{ background: 'linear-gradient(90deg,#c8a97e,#00AEEF)' }}
                      initial={{ width: '0%' }} animate={{ width: '90%' }}
                      transition={{ duration: 1.4, delay: 0.3, ease: [0.22, 1, 0.36, 1] }} />
                  </div>
                  <div className="flex justify-between mb-3">
                    {['Collected ✓', 'Cleaned ✓', 'Dispatched ✓', 'Delivered'].map((st, i) => (
                      <span key={st} className="text-[8px] font-semibold"
                        style={{ color: i < 3 ? '#c8a97e' : 'rgba(255,255,255,0.25)' }}>{st}</span>
                    ))}
                  </div>
                  <a href="/#contact"
                    className="w-full flex items-center justify-center gap-2 font-black py-2.5 rounded-xl text-xs pointer-events-auto"
                    style={{ backgroundColor: '#c8a97e', color: '#0d1321' }}>
                    Book Your Collection <ArrowRight className="w-3 h-3" />
                  </a>
                </div>
              </motion.div>

            </div>
          </div>

          {/* DYNAMIC TRACKING PILL */}
          <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-30">
            <motion.div 
              className="flex items-center gap-3 px-6 py-3 rounded-full border shadow-2xl backdrop-blur-xl"
              style={{ backgroundColor: 'rgba(255,255,255,0.08)', borderColor: 'rgba(200,169,126,0.3)' }}
            >
              <div className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: '#c8a97e' }} />
              <span className="text-sm font-bold tracking-wide" style={{ color: '#fff' }}>
                {phaseText}
              </span>
            </motion.div>
          </div>

          {/* Progress bar */}
          <div className="absolute bottom-0 left-0 right-0 h-1 z-20" style={{ backgroundColor: 'rgba(200,169,126,0.12)' }}>
            <motion.div className="h-full" style={{ width: pW, backgroundColor: '#c8a97e', boxShadow: '0 0 10px #c8a97e' }} />
          </div>

        </div>
      </div>
    </section>
  )
}