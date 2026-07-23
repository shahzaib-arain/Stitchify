'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { ShoppingBag, X, Sparkles, Tag, ArrowRight, Truck } from 'lucide-react'
import { useCartStore } from '@/store/cartStore'
import { formatPrice, cn } from '@/lib/utils'
import { toast } from 'sonner'

export default function CartPageClient() {
  const { items, removeItem, updateQuantity, couponCode, couponDiscount, applyCoupon, removeCoupon } = useCartStore()
  const subtotal = useCartStore((s) => s.items.reduce((acc, i) => acc + i.unitPrice * i.quantity, 0))
  const discountAmount = useCartStore((s) => s.couponDiscount ? Math.floor(s.items.reduce((acc, i) => acc + i.unitPrice * i.quantity, 0) * (s.couponDiscount ?? 0) / 100) : 0)
  const [couponInput, setCouponInput] = useState('')
  const shipping = subtotal >= 5000 ? 0 : 250
  const total = subtotal + shipping - discountAmount

  const handleCoupon = () => {
    applyCoupon(couponInput)
    const result = useCartStore.getState().couponCode
    if (result === couponInput.toUpperCase()) {
      toast.success(`Coupon applied! ${couponDiscount}% off`)
    } else {
      toast.error('Invalid coupon code')
    }
    setCouponInput('')
  }

  return (
    <div className="min-h-screen pt-16">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="font-display font-bold text-4xl text-white mb-2">Your Cart</h1>
          <p className="text-white/30">{items.length} {items.length === 1 ? 'item' : 'items'}</p>
        </motion.div>

        {items.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-32 text-center">
            <div className="w-24 h-24 rounded-3xl bg-surface-800 flex items-center justify-center mb-6">
              <ShoppingBag className="w-12 h-12 text-white/20" />
            </div>
            <h2 className="font-display font-bold text-2xl text-white mb-2">Your cart is empty</h2>
            <p className="text-white/30 mb-8">Add some amazing designs to get started</p>
            <Link href="/collections" className="flex items-center gap-2 px-8 py-3 rounded-2xl bg-violet-600 text-white font-semibold hover:bg-violet-500 transition-colors">
              Shop Now <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8 mt-10">
            {/* Items */}
            <div className="lg:col-span-2 space-y-4">
              <AnimatePresence>
                {items.map((item) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="flex gap-5 p-5 rounded-2xl bg-surface-800 border border-white/6"
                  >
                    {/* Product image */}
                    <div className="w-24 h-24 rounded-xl bg-surface-700 flex items-center justify-center flex-shrink-0 text-5xl">
                      {item.customization?.hasCustomization ? '🎨' : '👕'}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="font-semibold text-white">{item.productName}</h3>
                          <div className="flex items-center gap-3 mt-1">
                            <div className="flex items-center gap-1.5">
                              <div className="w-3.5 h-3.5 rounded-full border border-white/20" style={{ background: item.colorHex }} />
                              <span className="text-white/40 text-xs">{item.color}</span>
                            </div>
                            <span className="text-white/20 text-xs">·</span>
                            <span className="text-white/40 text-xs">Size {item.size}</span>
                            {item.customization?.hasCustomization && (
                              <span className="flex items-center gap-1 text-violet-400 text-xs">
                                <Sparkles className="w-3 h-3" /> Customized
                              </span>
                            )}
                          </div>
                        </div>
                        <button
                          onClick={() => removeItem(item.id)}
                          className="p-1.5 rounded-lg text-white/20 hover:text-red-400 hover:bg-red-400/10 transition-all ml-4"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between mt-4">
                        <div className="flex items-center gap-3 bg-surface-700 rounded-xl p-1">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="w-8 h-8 rounded-lg bg-surface-600 text-white hover:bg-surface-500 font-bold flex items-center justify-center transition-colors"
                          >
                            −
                          </button>
                          <span className="text-white font-semibold w-5 text-center">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="w-8 h-8 rounded-lg bg-surface-600 text-white hover:bg-surface-500 font-bold flex items-center justify-center transition-colors"
                          >
                            +
                          </button>
                        </div>
                        <span className="font-bold text-white text-lg">{formatPrice(item.unitPrice * item.quantity, 'PKR')}</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>

              {/* Continue shopping */}
              <Link href="/collections" className="flex items-center gap-2 text-violet-400 hover:text-violet-300 text-sm font-medium mt-2 transition-colors">
                ← Continue Shopping
              </Link>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 space-y-4">
                <div className="p-6 rounded-2xl bg-surface-800 border border-white/6">
                  <h2 className="font-display font-bold text-lg text-white mb-6">Order Summary</h2>

                  <div className="space-y-3 mb-6">
                    <div className="flex justify-between text-white/50 text-sm">
                      <span>Subtotal</span>
                      <span>{formatPrice(subtotal, 'PKR')}</span>
                    </div>
                    {discountAmount > 0 && (
                      <div className="flex justify-between text-green-400 text-sm">
                        <span>Coupon ({couponCode})</span>
                        <span>-{formatPrice(discountAmount, 'PKR')}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-white/50 text-sm">
                      <span>Shipping</span>
                      <span className={shipping === 0 ? 'text-green-400' : ''}>
                        {shipping === 0 ? 'FREE' : formatPrice(shipping, 'PKR')}
                      </span>
                    </div>
                    {subtotal < 5000 && (
                      <p className="text-white/25 text-xs">Add {formatPrice(5000 - subtotal, 'PKR')} more for free shipping</p>
                    )}
                    <div className="border-t border-white/8 pt-3 flex justify-between font-bold text-white">
                      <span>Total</span>
                      <span>{formatPrice(total, 'PKR')}</span>
                    </div>
                  </div>

                  {/* Coupon */}
                  {!couponCode ? (
                    <div className="flex gap-2 mb-6">
                      <div className="relative flex-1">
                        <Tag className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                        <input
                          value={couponInput}
                          onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                          onKeyDown={(e) => e.key === 'Enter' && handleCoupon()}
                          placeholder="COUPON CODE"
                          className="w-full bg-surface-700 border border-white/8 rounded-xl pl-10 pr-3 py-2.5 text-white placeholder:text-white/20 text-xs font-mono tracking-wider focus:outline-none focus:border-violet-500"
                        />
                      </div>
                      <button onClick={handleCoupon} className="px-4 py-2.5 rounded-xl bg-surface-600 text-white text-xs font-semibold hover:bg-surface-500 transition-colors">
                        Apply
                      </button>
                    </div>
                  ) : (
                    <div className="flex items-center justify-between mb-6 px-3 py-2.5 rounded-xl bg-green-500/10 border border-green-500/20">
                      <span className="text-green-400 text-sm font-medium">{couponCode} — {couponDiscount}% off</span>
                      <button onClick={removeCoupon} className="text-white/30 hover:text-white text-xs">Remove</button>
                    </div>
                  )}

                  <Link
                    href="/checkout"
                    className="flex items-center justify-center gap-2 w-full py-4 rounded-2xl bg-gradient-to-r from-violet-600 to-violet-500 text-white font-bold text-lg hover:from-violet-500 hover:to-cyan-500 transition-all duration-300 shadow-xl shadow-violet-500/25"
                  >
                    Proceed to Checkout
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                </div>

                {/* Delivery info */}
                <div className="flex items-center gap-3 p-4 rounded-xl bg-surface-800 border border-white/6">
                  <Truck className="w-5 h-5 text-violet-400 flex-shrink-0" />
                  <div>
                    <p className="text-white text-sm font-medium">72-Hour Delivery</p>
                    <p className="text-white/30 text-xs">In major cities • Cash on Delivery</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
