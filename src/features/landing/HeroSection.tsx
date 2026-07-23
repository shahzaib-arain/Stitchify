'use client'

import { useRef } from 'react'
import Link from 'next/link'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Sparkles, ArrowRight, ShieldCheck, Truck, Star } from 'lucide-react'
import { fadeInUp, staggerContainer } from '@/lib/animations'
import { ApparelMockup } from '@/components/common/ApparelMockup'

export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], [0, 80])
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  return (
    <section
      ref={containerRef}
      className="relative min-h-[92vh] flex items-center justify-center bg-white overflow-hidden pt-16 border-b border-slate-100"
    >
      {/* Background Grid Accent */}
      <div className="absolute inset-0 bg-grid opacity-30 pointer-events-none" />

      <motion.div style={{ y, opacity }} className="relative z-10 w-full max-w-7xl mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Editorial Copy */}
          <motion.div
            variants={staggerContainer}
            initial="initial"
            animate="animate"
            className="lg:col-span-7"
          >
            {/* Top Tag */}
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 border border-slate-200 text-slate-800 text-xs font-semibold uppercase tracking-wider mb-6">
              <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
              <span>Next-Gen Apparel Customizer</span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              variants={fadeInUp}
              className="font-display font-bold text-5xl sm:text-6xl lg:text-7xl leading-[1.04] tracking-tight text-slate-950"
            >
              Craft Your Identity.
              <span className="block text-slate-500 font-normal mt-1">
                Worn In High Quality.
              </span>
            </motion.h1>

            {/* Subtext */}
            <motion.p
              variants={fadeInUp}
              className="text-slate-600 text-lg sm:text-xl leading-relaxed mt-6 max-w-xl font-normal"
            >
              Custom luxury heavyweights, engineered to order. Generate custom artwork using AI, preview on photorealistic studio silhouettes, and receive bespoke garments.
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              variants={fadeInUp}
              className="flex flex-wrap items-center gap-4 mt-10"
            >
              <Link
                href="/customize/oversized-drop-shoulder-tee"
                id="hero-start-designing-btn"
                className="group flex items-center gap-3 px-8 py-4 rounded-xl bg-slate-950 text-white font-semibold text-base hover:bg-slate-800 transition-all shadow-md hover:shadow-xl hover:-translate-y-0.5"
              >
                <Sparkles className="w-4 h-4 text-indigo-300" />
                Launch Customizer Studio
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/collections"
                id="hero-browse-btn"
                className="flex items-center gap-3 px-7 py-4 rounded-xl border border-slate-200 text-slate-800 font-semibold text-base hover:bg-slate-50 transition-all"
              >
                Browse Blank Canvas Collection
              </Link>
            </motion.div>

            {/* Trust Badges */}
            <motion.div
              variants={fadeInUp}
              className="flex flex-wrap items-center gap-8 mt-14 pt-8 border-t border-slate-100 text-slate-500 text-sm font-medium"
            >
              <div className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-slate-900" />
                <span>Express 72hr Delivery</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-slate-900" />
                <span>240-400 GSM Heavyweight Guarantee</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right — Realistic Studio Apparel Preview */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            {/* Background Soft Studio Glow */}
            <div className="absolute w-[360px] h-[360px] rounded-full bg-slate-100 filter blur-3xl -z-10" />

            {/* Studio Card Canvas */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative w-full max-w-sm bg-slate-50 rounded-3xl p-8 border border-slate-200/80 shadow-2xl shadow-slate-200/50"
            >
              {/* Top Studio Bar */}
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-200/60">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                  <span className="text-xs font-mono text-slate-600 font-semibold">STUDIO LIVE CANVAS</span>
                </div>
                <span className="text-xs font-mono text-slate-400">240 GSM</span>
              </div>

              {/* High Definition Realistic Apparel Vector */}
              <div className="relative aspect-square flex items-center justify-center p-4">
                <ApparelMockup category="shirts" colorHex="#121212" className="w-full h-full drop-shadow-2xl" />

                {/* Live Design Overlay Sample */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-28 h-28 border border-dashed border-indigo-400/80 rounded-lg flex items-center justify-center bg-indigo-500/10 backdrop-blur-xs">
                  <span className="text-[10px] font-mono text-indigo-700 font-bold uppercase tracking-widest text-center px-1">
                    AI Design Area
                  </span>
                </div>
              </div>

              {/* Bottom Specs Pill */}
              <div className="mt-6 p-4 rounded-xl bg-white border border-slate-200 flex items-center justify-between shadow-xs">
                <div>
                  <div className="text-xs font-bold text-slate-900">Oversized Heavyweight Tee</div>
                  <div className="text-[110px] sm:text-xs text-slate-400">Obsidian Black • 100% Cotton</div>
                </div>
                <div className="flex items-center gap-1 text-amber-500 font-bold text-xs">
                  <Star className="w-3.5 h-3.5 fill-amber-400" />
                  <span>4.9</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
