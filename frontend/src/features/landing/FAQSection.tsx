'use client'

import { useState, useRef } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { Plus, Minus } from 'lucide-react'

const faqs = [
  {
    question: 'What is the GSM weight and cotton specification?',
    answer: 'Our oversized tees are constructed from 240 GSM heavy combed cotton. Hoodies use 400 GSM French Terry fleece. Every piece undergoes an enzyme wash for an ultra-soft drape that resists shrinking.',
  },
  {
    question: 'How does the AI design generator work?',
    answer: 'Enter a detailed prompt in the studio — such as "Japanese Irezumi dragon in fine black linework" — and our generative engine renders a high-res vector design in seconds ready for print placement.',
  },
  {
    question: 'What printing method is used for custom orders?',
    answer: 'We use industrial Direct-To-Film (DTF) digital printing with eco-friendly inks. This guarantees ultra-sharp resolution, vivid color matching, and high stretch durability with zero cracking.',
  },
  {
    question: 'What is the estimated delivery timeframe?',
    answer: 'Custom orders are printed within 24 hours. Express shipping delivers nationwide within 72 hours across major metropolitan centers.',
  },
  {
    question: 'Can I upload my vector logos and PNG files?',
    answer: 'Yes! You can upload transparent PNGs, SVG vector logos, or high-res JPG files directly in the studio. You can scale, rotate, flip, and reposition your graphics across front, back, and sleeve areas.',
  },
]

function FAQItem({ question, answer, index }: { question: string; answer: string; index: number }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="border-b border-slate-200 py-5">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between text-left group"
      >
        <span className="font-semibold text-slate-900 text-base group-hover:text-slate-600 transition-colors">
          {question}
        </span>
        <div className="w-7 h-7 rounded-lg bg-slate-100 flex items-center justify-center text-slate-600 ml-4 flex-shrink-0">
          {open ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
        </div>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <p className="pt-3 text-slate-600 text-sm leading-relaxed max-w-2xl">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export function FAQSection() {
  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-slate-400">Questions & Answers</span>
          <h2 className="font-display font-bold text-4xl sm:text-5xl text-slate-950 mt-2">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="divide-y divide-slate-200">
          {faqs.map((faq, i) => (
            <FAQItem key={i} {...faq} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
