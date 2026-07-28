'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Sparkles, Globe, MessageCircle, Play, Heart } from 'lucide-react'
import { staggerContainer, fadeInUp } from '@/lib/animations'

const footerLinks = {
  Shop: [
    { label: 'New Arrivals', href: '/collections?sort=newest' },
    { label: 'Bestsellers', href: '/collections?sort=popular' },
    { label: 'Sale', href: '/collections?sale=true' },
    { label: 'All Products', href: '/collections' },
  ],
  Customize: [
    { label: 'Design Studio', href: '/customize/oversized-drop-shoulder-tee' },
    { label: 'AI Designer', href: '/customize/oversized-drop-shoulder-tee?tab=ai' },
    { label: 'Design Library', href: '/customize/oversized-drop-shoulder-tee?tab=library' },
    { label: 'Upload Design', href: '/customize/oversized-drop-shoulder-tee?tab=upload' },
  ],
  Company: [
    { label: 'About Us', href: '/about' },
    { label: 'Blog', href: '/blog' },
    { label: 'Careers', href: '/careers' },
    { label: 'Contact', href: '/contact' },
  ],
  Support: [
    { label: 'FAQ', href: '/faq' },
    { label: 'Shipping & Returns', href: '/shipping' },
    { label: 'Size Guide', href: '/size-guide' },
    { label: 'Track Order', href: '/profile/orders' },
  ],
}

const socials = [
  { icon: MessageCircle, href: '#', label: 'Instagram' },
  { icon: Globe, href: '#', label: 'Twitter' },
  { icon: Play, href: '#', label: 'YouTube' },
]

export function Footer() {
  return (
    <footer className="relative border-t border-white/6 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-violet-950/20 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative">
        {/* Top Section */}
        <div className="py-16 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {/* Brand */}
          <div className="col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-600 to-cyan-500 flex items-center justify-center shadow-lg shadow-violet-500/30">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="font-display font-bold text-2xl text-white">Stitchify</span>
            </Link>
            <p className="text-white/40 text-sm leading-relaxed max-w-xs">
              The most advanced AI-powered clothing customization platform. Design your story, wear your identity.
            </p>
            <div className="flex items-center gap-3 mt-6">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-lg bg-white/6 border border-white/8 flex items-center justify-center text-white/50 hover:text-white hover:bg-white/12 hover:border-violet-500/50 transition-all"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="font-semibold text-white text-sm mb-4">{category}</h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-white/40 hover:text-white/80 text-sm transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter */}
        <div className="py-8 border-t border-white/6 border-b border-white/6">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h3 className="font-display font-bold text-lg text-white">Stay in the loop</h3>
              <p className="text-white/40 text-sm mt-1">New drops, AI features, and exclusive offers.</p>
            </div>
            <div className="flex gap-3 w-full md:w-auto">
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 md:w-64 bg-white/6 border border-white/10 rounded-xl px-4 py-2.5 text-white placeholder:text-white/30 text-sm focus:outline-none focus:border-violet-500 transition-colors"
              />
              <button className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-violet-500 text-white text-sm font-semibold hover:from-violet-500 hover:to-cyan-500 transition-all whitespace-nowrap">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-sm">
            © 2025 Stitchify. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <Link href="/privacy" className="text-white/30 hover:text-white/60 text-xs transition-colors">Privacy</Link>
            <Link href="/terms" className="text-white/30 hover:text-white/60 text-xs transition-colors">Terms</Link>
            <p className="text-white/30 text-xs flex items-center gap-1">
              Made with <Heart className="w-3 h-3 text-red-400 fill-red-400" /> in Pakistan
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
