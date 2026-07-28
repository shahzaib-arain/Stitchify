'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Sparkles, MessageCircle, Globe, Play, Heart, ArrowRight, CheckCircle2 } from 'lucide-react'
import { toast } from 'sonner'
import { cn } from '@/lib/utils'

const footerLinks = {
  Shop: [
    { label: 'New Arrivals', href: '/collections?sort=newest' },
    { label: 'Bestsellers', href: '/collections?sort=popular' },
    { label: 'Sale Blanks', href: '/collections' },
    { label: 'All Products', href: '/collections' },
  ],
  Customize: [
    { label: 'Design Studio', href: '/customize/oversized-drop-shoulder-tee' },
    { label: 'AI Designer', href: '/customize/oversized-drop-shoulder-tee?tab=ai' },
    { label: 'Design Library', href: '/customize/oversized-drop-shoulder-tee?tab=library' },
    { label: 'Upload Artwork', href: '/customize/oversized-drop-shoulder-tee?tab=upload' },
  ],
  Company: [
    { label: 'Super Admin Portal', href: '/admin' },
    { label: 'About Us', href: '/about' },
    { label: 'Store Collections', href: '/collections' },
    { label: 'Contact Support', href: '/contact' },
  ],
  Support: [
    { label: 'FAQ', href: '/faq' },
    { label: 'Shipping & Returns', href: '/shipping' },
    { label: 'Size Guide', href: '/size-guide' },
    { label: 'Track Order', href: '/profile' },
  ],
}

const socials = [
  { icon: MessageCircle, href: 'https://instagram.com', label: 'Instagram' },
  { icon: Globe, href: 'https://twitter.com', label: 'Twitter' },
  { icon: Play, href: 'https://youtube.com', label: 'YouTube' },
]

export function Footer() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email.trim()) return
    setSubscribed(true)
    toast.success('Welcome to the Stitchify VIP club! ✨')
    setEmail('')
  }

  return (
    <footer className="relative bg-slate-950 text-slate-100 border-t border-slate-800/80 font-sans overflow-hidden z-10">
      {/* Subtle background ambient gradients */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-violet-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Top Section */}
        <div className="py-16 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 lg:gap-10">
          {/* Brand Column */}
          <div className="col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-indigo-500 via-violet-600 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20 border border-white/10">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="font-display font-bold text-2xl text-white tracking-tight leading-none">STITCHIFY</span>
                <span className="text-[10px] text-indigo-400 font-mono font-semibold uppercase tracking-widest mt-1">Apparel Studio</span>
              </div>
            </Link>

            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed max-w-sm">
              The most advanced AI-powered apparel customization platform. Design your story, upload custom transparent artwork, and wear your identity.
            </p>

            <div className="flex items-center gap-2.5 pt-2">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-800 hover:border-indigo-500/50 transition-all duration-200 shadow-sm"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation Columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category} className="space-y-3">
              <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-slate-200">{category}</h3>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-slate-400 hover:text-white text-xs sm:text-sm transition-colors duration-200 inline-block hover:translate-x-0.5 transform"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter Box */}
        <div className="py-8 border-t border-b border-slate-800/80">
          <div className="rounded-2xl bg-gradient-to-r from-slate-900 via-slate-900 to-indigo-950/40 border border-slate-800 p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-inner">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <h3 className="font-display font-bold text-lg text-white">Stay in the loop</h3>
                <span className="px-2 py-0.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-[10px] font-mono font-bold uppercase">VIP Drops</span>
              </div>
              <p className="text-slate-400 text-xs sm:text-sm">Get notified on new blank drops, AI features, and studio graphics.</p>
            </div>

            <form onSubmit={handleSubscribe} className="flex gap-2.5 w-full md:w-auto">
              {subscribed ? (
                <div className="flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold">
                  <CheckCircle2 className="w-4 h-4" /> You're subscribed to VIP drops!
                </div>
              ) : (
                <>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    required
                    className="flex-1 md:w-64 bg-slate-950/80 border border-slate-800 rounded-xl px-4 py-3 text-white placeholder:text-slate-500 text-xs focus:outline-none focus:border-indigo-500 transition-all shadow-inner"
                  />
                  <button
                    type="submit"
                    className="flex items-center gap-1.5 px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition-all shadow-md shadow-indigo-600/20 shrink-0"
                  >
                    Subscribe <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </>
              )}
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Stitchify. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <Link href="/privacy" className="hover:text-slate-300 transition-colors">Privacy</Link>
            <Link href="/terms" className="hover:text-slate-300 transition-colors">Terms</Link>
            <span className="text-slate-700">•</span>
            <p className="flex items-center gap-1 text-slate-400">
              Made with <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" /> for Creator Culture
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
