'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Upload, Sparkles, Palette, Eye, ArrowRight } from 'lucide-react'
import Link from 'next/link'

const steps = [
  {
    icon: Palette,
    step: '01',
    title: 'Select Blank Silhouettes',
    description: 'Choose from 240-400 GSM heavyweights including drop shoulder tees, french terry hoodies, and mercerized polos.',
  },
  {
    icon: Sparkles,
    step: '02',
    title: 'AI Generative Artwork',
    description: 'Describe your vision — "Japanese irezumi dragon in fine linework" — and our generative engine crafts vector graphics.',
  },
  {
    icon: Upload,
    step: '03',
    title: 'Upload Artwork or Stickers',
    description: 'Import transparent PNGs, SVG vector logos, or pick from our curated studio design vault with drag & scale controls.',
  },
  {
    icon: Eye,
    step: '04',
    title: 'Studio Proof & 72hr Delivery',
    description: 'Review interactive front & back studio proofs. Confirm order for Direct-To-Film printing and delivery.',
  },
]

export function HowItWorksSection() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section className="py-24 px-6 bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-20"
        >
          <span className="text-xs font-bold uppercase tracking-widest text-slate-400">Streamlined Process</span>
          <h2 className="font-display font-bold text-4xl sm:text-5xl text-slate-950 mt-2">
            Bespoke Customization In 4 Steps
          </h2>
          <p className="text-slate-600 mt-3 max-w-xl mx-auto text-base">
            From digital concept to hand-crafted garment in 72 hours.
          </p>
        </motion.div>

        {/* Steps Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, i) => {
            const Icon = step.icon
            return (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="p-8 rounded-2xl bg-slate-50 border border-slate-200/80 hover:border-slate-400 transition-all hover:-translate-y-1 relative"
              >
                <span className="font-mono text-xs font-bold text-slate-400 block mb-6">{step.step}</span>
                <div className="w-12 h-12 rounded-xl bg-slate-900 flex items-center justify-center mb-6 text-white shadow-sm">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-display font-bold text-slate-900 text-lg mb-2">{step.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{step.description}</p>
              </motion.div>
            )
          })}
        </div>

        <div className="text-center mt-16">
          <Link
            href="/customize/oversized-drop-shoulder-tee"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-slate-950 text-white font-semibold text-base hover:bg-slate-800 transition-all shadow-md hover:-translate-y-0.5"
          >
            <Sparkles className="w-4 h-4 text-indigo-400" />
            Start Designing Now
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
