'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Star, ShieldCheck, Sparkles, Truck, Award } from 'lucide-react'

export function ReviewsSection() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section className="py-24 px-6 bg-slate-50 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-xs font-bold uppercase tracking-widest text-slate-400">Quality Assured</span>
          <h2 className="font-display font-bold text-4xl sm:text-5xl text-slate-950 mt-2">
            Built For Quality & Precision
          </h2>
          <p className="text-slate-600 mt-3 max-w-xl mx-auto text-base">
            Every piece is crafted with luxury heavyweight cotton, 3D live placement precision, and high-definition Direct-To-Film printing.
          </p>
        </motion.div>

        {/* Brand Value Pillars */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: Sparkles, title: '3D Studio Preview', desc: 'Interact with 360° models and live vector positioning before printing.' },
            { icon: Award, title: 'Heavyweight Cotton', desc: '240 - 400 GSM luxury combed cotton blanks built for maximum durability.' },
            { icon: Truck, title: 'Express Fulfillment', desc: 'Rapid 24-hour printing turnaround and doorstep delivery.' },
            { icon: ShieldCheck, title: 'Satisfaction Guarantee', desc: 'Strict multi-point quality inspections on every single garment.' },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-xs hover:shadow-md transition-all">
              <div className="w-12 h-12 rounded-2xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 mb-4">
                <Icon className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-slate-950 text-base mb-1">{title}</h3>
              <p className="text-slate-500 text-xs leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
