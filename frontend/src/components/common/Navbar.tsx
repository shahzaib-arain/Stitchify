'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, ShoppingBag, Menu, X, Sparkles, ChevronDown, ShieldCheck } from 'lucide-react'
import { useCartStore } from '@/store/cartStore'
import { useUIStore } from '@/store/uiStore'
import { useAuthStore } from '@/store/authStore'
import { useProductStore } from '@/store/productStore'
import { cn } from '@/lib/utils'

const navLinks = [
  {
    label: 'Shop',
    href: '/collections',
    submenu: [
      { label: 'All Apparel', href: '/collections' },
      { label: 'T-Shirts', href: '/collections?category=shirts' },
      { label: 'Hoodies & Sweatshirts', href: '/collections?category=hoodies' },
      { label: 'Polos', href: '/collections?category=polos' },
      { label: 'Cargos & Pants', href: '/collections?category=pants' },
    ],
  },
  { label: 'Customizer Studio', href: '/customize/oversized-drop-shoulder-tee' },
  { label: 'AI Generator', href: '/customize/oversized-drop-shoulder-tee?tab=ai' },
  { label: 'Admin Portal', href: '/admin' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [activeMenu, setActiveMenu] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState('')

  const { products } = useProductStore()
  const { isNavOpen, isSearchOpen, isCartOpen, toggleNav, toggleSearch, toggleCart, closeAll } = useUIStore()
  const totalItems = useCartStore((s) => s.items.reduce((acc, i) => acc + i.quantity, 0))

  const customizerUrl = products.length > 0 ? `/customize/${products[0].slug}` : '/collections'
  const aiUrl = products.length > 0 ? `/customize/${products[0].slug}?tab=ai` : '/collections'

  const links = [
    {
      label: 'Shop',
      href: '/collections',
      submenu: [
        { label: 'All Apparel', href: '/collections' },
        { label: 'T-Shirts', href: '/collections?category=shirts' },
        { label: 'Hoodies & Sweatshirts', href: '/collections?category=hoodies' },
        { label: 'Polos', href: '/collections?category=polos' },
        { label: 'Cargos & Pants', href: '/collections?category=pants' },
      ],
    },
    { label: 'Customizer Studio', href: customizerUrl },
    { label: 'AI Generator', href: aiUrl },
    { label: 'Admin Portal', href: '/admin' },
  ]

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      {/* ─── Main Header ─────────────────────────────────────────────────────── */}
      <motion.header
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4 }}
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
          scrolled
            ? 'bg-white/90 backdrop-blur-md border-b border-slate-150 shadow-sm'
            : 'bg-white border-b border-slate-100'
        )}
      >
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="group flex items-center gap-2.5" onClick={closeAll}>
            <div className="w-8 h-8 rounded-lg bg-slate-900 flex items-center justify-center text-white font-bold text-sm shadow-sm">
              S
            </div>
            <span className="font-display font-bold text-xl tracking-tight text-slate-900">
              STITCHIFY
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {links.map((link) => (
              <div
                key={link.label}
                className="relative"
                onMouseEnter={() => link.submenu && setActiveMenu(link.label)}
                onMouseLeave={() => setActiveMenu(null)}
              >
                <Link
                  href={link.href}
                  className="flex items-center gap-1 px-4 py-2 rounded-lg text-sm font-medium text-slate-700 hover:text-slate-900 hover:bg-slate-50 transition-colors"
                >
                  {link.label}
                  {link.submenu && (
                    <ChevronDown
                      className={cn(
                        'w-3.5 h-3.5 transition-transform duration-200',
                        activeMenu === link.label && 'rotate-180'
                      )}
                    />
                  )}
                </Link>

                {/* Submenu Dropdown */}
                <AnimatePresence>
                  {link.submenu && activeMenu === link.label && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 6 }}
                      transition={{ duration: 0.15 }}
                      className="absolute top-full left-0 mt-1 w-52 bg-white rounded-xl border border-slate-100 shadow-xl p-1.5"
                    >
                      {link.submenu.map((item) => (
                        <Link
                          key={item.label}
                          href={item.href}
                          className="block px-3.5 py-2 text-sm text-slate-600 hover:text-slate-900 hover:bg-slate-50 rounded-lg font-medium transition-colors"
                        >
                          {item.label}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <button
              onClick={toggleSearch}
              className="p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-colors"
              aria-label="Search"
            >
              <Search className="w-5 h-5" />
            </button>

            <button
              onClick={toggleCart}
              className="relative p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-colors"
              aria-label="Cart"
            >
              <ShoppingBag className="w-5 h-5" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-slate-900 text-white text-[11px] font-bold flex items-center justify-center shadow-sm">
                  {totalItems}
                </span>
              )}
            </button>

            <Link
              href={customizerUrl}
              className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 transition-all shadow-sm"
            >
              <Sparkles className="w-4 h-4 text-indigo-400" />
              Customize
            </Link>

            <button
              onClick={toggleNav}
              className="lg:hidden p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-colors"
            >
              {isNavOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Search Bar Overlay */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="fixed top-16 left-0 right-0 z-40 bg-white border-b border-slate-200 px-6 py-4 shadow-sm"
          >
            <div className="max-w-2xl mx-auto relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search heavyweight tees, hoodies, custom prints..."
                autoFocus
                className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-11 pr-4 py-3 text-slate-900 placeholder:text-slate-400 text-sm focus:outline-none focus:border-slate-900 transition-colors"
              />
              {searchQuery && (
                <button onClick={() => setSearchQuery('')} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-900">
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Cart Drawer */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={closeAll} className="fixed inset-0 z-40 bg-black/30 backdrop-blur-xs" />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-md bg-white border-l border-slate-200 flex flex-col shadow-2xl"
            >
              <CartDrawerContent onClose={closeAll} />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}

function CartDrawerContent({ onClose }: { onClose: () => void }) {
  const { items, removeItem, updateQuantity } = useCartStore()
  const subtotal = useCartStore((s) => s.items.reduce((acc, i) => acc + i.unitPrice * i.quantity, 0))
  const shipping = subtotal >= 5000 ? 0 : 250
  const total = subtotal + shipping

  return (
    <>
      <div className="flex items-center justify-between p-6 border-b border-slate-100">
        <h2 className="font-display font-bold text-xl text-slate-900">Shopping Cart ({items.length})</h2>
        <button onClick={onClose} className="p-2 rounded-lg hover:bg-slate-100 text-slate-500">
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {items.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full gap-3 text-center">
            <ShoppingBag className="w-12 h-12 text-slate-300 mb-2" />
            <p className="text-slate-700 font-medium">Your cart is empty</p>
            <p className="text-slate-400 text-sm">Start customizing your custom apparel piece</p>
            <Link
              href="/collections"
              onClick={onClose}
              className="mt-4 px-6 py-2.5 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 transition-colors"
            >
              Explore Collection
            </Link>
          </div>
        ) : (
          items.map((item) => (
            <div key={item.id} className="flex gap-4 p-4 rounded-xl border border-slate-100 bg-slate-50/50">
              <div className="w-16 h-16 rounded-lg bg-slate-100 flex-shrink-0 overflow-hidden flex items-center justify-center text-3xl">
                👕
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-slate-900 text-sm truncate">{item.productName}</p>
                <p className="text-slate-500 text-xs mt-0.5">{item.color} · Size {item.size}</p>
                <div className="flex items-center justify-between mt-3">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="w-6 h-6 rounded bg-slate-200 text-slate-700 text-xs font-bold flex items-center justify-center"
                    >
                      −
                    </button>
                    <span className="text-slate-900 text-xs font-semibold">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="w-6 h-6 rounded bg-slate-200 text-slate-700 text-xs font-bold flex items-center justify-center"
                    >
                      +
                    </button>
                  </div>
                  <span className="text-slate-900 font-bold text-sm">
                    PKR {(item.unitPrice * item.quantity).toLocaleString()}
                  </span>
                </div>
              </div>
              <button onClick={() => removeItem(item.id)} className="text-slate-400 hover:text-red-500 self-start">
                <X className="w-4 h-4" />
              </button>
            </div>
          ))
        )}
      </div>

      {items.length > 0 && (
        <div className="p-6 border-t border-slate-100 bg-slate-50 space-y-4">
          <div className="space-y-2 text-sm">
            <div className="flex justify-between text-slate-600">
              <span>Subtotal</span>
              <span>PKR {subtotal.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-slate-600">
              <span>Shipping</span>
              <span className={shipping === 0 ? 'text-emerald-600 font-semibold' : ''}>
                {shipping === 0 ? 'FREE' : `PKR ${shipping}`}
              </span>
            </div>
            <div className="flex justify-between font-bold text-slate-900 border-t border-slate-200 pt-2 text-base">
              <span>Total</span>
              <span>PKR {total.toLocaleString()}</span>
            </div>
          </div>
          <Link
            href="/checkout"
            onClick={onClose}
            className="flex items-center justify-center w-full py-3.5 rounded-xl bg-slate-900 text-white font-semibold hover:bg-slate-800 transition-colors shadow-sm"
          >
            Checkout Now
          </Link>
        </div>
      )}
    </>
  )
}
