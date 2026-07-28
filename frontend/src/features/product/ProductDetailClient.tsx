'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Star, Heart, Share2, Sparkles, ShoppingCart, Check, Truck, RotateCcw, RotateCw, Shield } from 'lucide-react'
import type { Product } from '@/types/product'
import type { ProductSize } from '@/types/product'
import { formatPrice, cn, resolveImageUrl } from '@/lib/utils'
import { useCartStore } from '@/store/cartStore'
import { useUIStore } from '@/store/uiStore'
import { mockReviews } from '@/mock/reviews'
import { toast } from 'sonner'
import Apparel3DViewerDynamic from '@/components/3d/Apparel3DViewerDynamic'

interface ProductDetailClientProps {
  product: Product
}

const PRODUCT_EMOJI: Record<string, string> = {
  shirts: '👕', hoodies: '🧥', polos: '👚', pants: '👖', joggers: '👖', caps: '🧢',
}

export default function ProductDetailClient({ product }: ProductDetailClientProps) {
  const [selectedColor, setSelectedColor] = useState(product.colors[0])
  const [selectedSize, setSelectedSize] = useState<ProductSize | null>(product.sizes[0] ?? null)
  const [wishlist, setWishlist] = useState(false)
  const { addItem } = useCartStore()

  const handleAddToCart = () => {
    if (!selectedSize) { toast.error('Please select a size first'); return }
    addItem({
      productId: product.id,
      productName: product.name,
      productSlug: product.slug,
      productImage: product.images[0] ?? '',
      size: selectedSize,
      color: selectedColor.name,
      colorHex: selectedColor.hex,
      quantity: 1,
      unitPrice: product.price,
    })
    toast.success('Added to cart! 🎉')
    useUIStore.getState().toggleCart()
  }

  const [show360, setShow360] = useState(false)
  const [selectedImgIndex, setSelectedImgIndex] = useState(0)

  return (
    <div className="min-h-screen pt-16 bg-white">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* ─── Left: Product Visual / 360 View ────────────────────────────────────────── */}
          <div className="lg:sticky lg:top-24">
            <div className="relative rounded-3xl overflow-hidden bg-slate-50 aspect-square border border-slate-200/80 shadow-lg flex items-center justify-center p-4">
              {show360 ? (
                <div className="w-full h-full p-2">
                  <Apparel3DViewerDynamic
                    colorHex={selectedColor.hex}
                    category={product.category}
                    frontImageUrl={resolveImageUrl(product?.images?.[0])}
                    backImageUrl={resolveImageUrl(product?.images?.[1])}
                  />
                </div>
              ) : (
                <img
                  src={resolveImageUrl(product.images[selectedImgIndex] || product.images[0])}
                  alt={`${product.name} ${selectedImgIndex === 1 ? 'Back' : 'Front'}`}
                  className="w-full h-full object-contain drop-shadow-lg"
                />
              )}

              {/* 360 Toggle Button */}
              <button
                onClick={() => setShow360(!show360)}
                className="absolute bottom-4 left-4 z-20 flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold shadow-md hover:bg-slate-800 transition-colors"
              >
                <RotateCw className="w-4 h-4 text-indigo-400" />
                {show360 ? 'View Studio Photo' : 'Interactive 360° 3D View'}
              </button>

              {/* Wishlist */}
              <button
                onClick={() => { setWishlist(!wishlist); toast.success(wishlist ? 'Removed from wishlist' : 'Added to wishlist!') }}
                className="absolute top-4 right-4 p-3 rounded-xl bg-white border border-slate-200 text-slate-600 hover:text-slate-900 transition-all shadow-xs"
              >
                <Heart className={cn('w-5 h-5', wishlist && 'fill-rose-500 text-rose-500')} />
              </button>
            </div>

            {/* Real Uploaded Front & Back Image Thumbnails */}
            <div className="flex gap-3 mt-4">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => { setSelectedImgIndex(idx); setShow360(false) }}
                  className={cn(
                    'flex-1 aspect-square rounded-2xl bg-slate-50 border-2 overflow-hidden flex items-center justify-center p-2 transition-all cursor-pointer relative group',
                    selectedImgIndex === idx && !show360 ? 'border-slate-900 shadow-sm' : 'border-slate-200 hover:border-slate-400'
                  )}
                >
                  <img src={resolveImageUrl(img)} alt={`View ${idx === 0 ? 'Front' : 'Back'}`} className="w-full h-full object-contain drop-shadow-sm" />
                  <span className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded bg-slate-900/80 text-white text-[9px] font-bold">
                    {idx === 0 ? 'Front' : 'Back'}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* ─── Right: Product Info ─────────────────────────────────────────── */}
          <div className="space-y-8">
            {/* Header */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <p className="text-violet-400 text-sm font-medium uppercase tracking-wider mb-2">{product.category}</p>
              <h1 className="font-display font-bold text-4xl sm:text-5xl text-white leading-tight">{product.name}</h1>
              <p className="text-white/40 text-lg mt-2">{product.tagline}</p>

              {/* Rating */}
              <div className="flex items-center gap-3 mt-4">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={cn('w-4 h-4', i < Math.floor(product.rating) ? 'text-yellow-400 fill-yellow-400' : 'text-white/20')} />
                  ))}
                </div>
                <span className="text-white/60 text-sm">{product.rating} ({product.reviewCount} reviews)</span>
              </div>
            </motion.div>

            {/* Price */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
              <div className="flex items-baseline gap-3">
                <span className="font-display font-bold text-4xl text-white">{formatPrice(product.price, product.currency)}</span>
                {product.compareAtPrice && (
                  <>
                    <span className="text-white/30 text-xl line-through">{formatPrice(product.compareAtPrice, product.currency)}</span>
                    <span className="px-2.5 py-1 rounded-full bg-red-500/20 text-red-400 text-sm font-bold">
                      -{Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)}% OFF
                    </span>
                  </>
                )}
              </div>
            </motion.div>

            {/* Color selector */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
              <div className="flex items-center justify-between mb-3">
                <p className="text-white/70 font-medium text-sm">Color</p>
                <p className="text-white/40 text-sm">{selectedColor.name}</p>
              </div>
              <div className="flex flex-wrap gap-3">
                {product.colors.map((color) => (
                  <button
                    key={color.hex}
                    onClick={() => setSelectedColor(color)}
                    title={color.name}
                    className={cn(
                      'w-10 h-10 rounded-xl border-2 transition-all hover:scale-110',
                      selectedColor.hex === color.hex ? 'border-white scale-110 shadow-lg' : 'border-white/20'
                    )}
                    style={{ background: color.hex }}
                  />
                ))}
              </div>
            </motion.div>

            {/* Size selector */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
              <div className="flex items-center justify-between mb-3">
                <p className="text-white/70 font-medium text-sm">Size</p>
                <button className="text-violet-400 text-xs hover:text-violet-300">Size Guide</button>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={cn(
                      'px-5 py-2.5 rounded-xl font-bold text-sm border transition-all',
                      selectedSize === size
                        ? 'bg-violet-600 border-violet-500 text-white shadow-lg shadow-violet-500/25'
                        : 'border-white/12 text-white/40 hover:text-white hover:border-white/25'
                    )}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }} className="space-y-3">
              <Link
                href={`/customize/${product.slug}`}
                className="flex items-center justify-center gap-3 w-full py-4 rounded-2xl bg-gradient-to-r from-violet-600 to-violet-500 text-white font-semibold text-lg hover:from-violet-500 hover:to-cyan-500 transition-all duration-300 shadow-xl shadow-violet-500/30 hover:-translate-y-0.5"
              >
                <Sparkles className="w-5 h-5" />
                Customize This Product
              </Link>
              <button
                onClick={handleAddToCart}
                className="flex items-center justify-center gap-3 w-full py-4 rounded-2xl border border-white/12 text-white font-semibold hover:bg-white/6 hover:border-white/25 transition-all"
              >
                <ShoppingCart className="w-5 h-5" />
                {selectedSize ? 'Add to Cart' : 'Select Size First'}
              </button>
            </motion.div>

            {/* Trust badges */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { icon: Truck, label: '72hr Delivery' },
                  { icon: RotateCcw, label: '7-Day Returns' },
                  { icon: Shield, label: 'Quality Assured' },
                ].map(({ icon: Icon, label }) => (
                  <div key={label} className="flex flex-col items-center gap-2 p-3 rounded-xl bg-white/4 border border-white/6 text-center">
                    <Icon className="w-5 h-5 text-violet-400" />
                    <span className="text-white/50 text-xs">{label}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Description */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}>
              <h3 className="font-semibold text-white mb-3">About This Product</h3>
              <p className="text-white/40 leading-relaxed text-sm">{product.description}</p>
              <div className="flex flex-wrap gap-2 mt-4">
                {product.tags.map((tag) => (
                  <span key={tag} className="px-3 py-1 rounded-full bg-white/6 border border-white/8 text-white/40 text-xs">
                    #{tag}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Reviews */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
              <h3 className="font-semibold text-white mb-4">Reviews ({product.reviewCount})</h3>
              <div className="space-y-4">
                {mockReviews.slice(0, 3).map((review) => (
                  <div key={review.id} className="p-4 rounded-xl bg-white/4 border border-white/6">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-600 to-cyan-500 flex items-center justify-center text-white text-xs font-bold">
                          {review.userName[0]}
                        </div>
                        <div>
                          <p className="text-white text-sm font-medium">{review.userName}</p>
                          {review.verified && <p className="text-green-400 text-xs flex items-center gap-1"><Check className="w-3 h-3" /> Verified</p>}
                        </div>
                      </div>
                      <div className="flex gap-0.5">
                        {[...Array(review.rating)].map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
                        ))}
                      </div>
                    </div>
                    <p className="text-white/50 text-sm leading-relaxed">{review.comment}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}
