'use client'

import { useState, useMemo, useEffect } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Search, X, Star, ArrowRight, Sparkles, Flame } from 'lucide-react'
import { useProductStore } from '@/store/productStore'
import type { ProductCategory } from '@/types/product'
import { formatPrice, resolveImageUrl, cn } from '@/lib/utils'
import { staggerContainer, fadeInUp } from '@/lib/animations'

const CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'shirts', label: 'Shirts' },
  { id: 'hoodies', label: 'Hoodies' },
  { id: 'polos', label: 'Polos' },
  { id: 'pants', label: 'Pants' },
  { id: 'joggers', label: 'Joggers' },
  { id: 'caps', label: 'Caps' },
]

const SORT_OPTIONS = [
  { id: 'popular', label: 'Most Popular' },
  { id: 'newest', label: 'Newest' },
  { id: 'price-asc', label: 'Price: Low to High' },
  { id: 'price-desc', label: 'Price: High to Low' },
  { id: 'rating', label: 'Best Rated' },
]

const PRODUCT_EMOJI: Record<string, string> = {
  shirts: '👕', hoodies: '🧥', polos: '👚', pants: '👖', joggers: '👖', caps: '🧢',
}

export default function CollectionsClient() {
  const { products, fetchProducts, isLoading } = useProductStore()
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState<'all' | ProductCategory>('all')
  const [sort, setSort] = useState('popular')

  // Fetch from real backend on mount
  useEffect(() => {
    fetchProducts()
  }, [fetchProducts])

  const filtered = useMemo(() => {
    let result = [...products]
    if (category !== 'all') result = result.filter((p) => p.category === category)
    if (search) result = result.filter((p) => p.name.toLowerCase().includes(search.toLowerCase()) || p.tags.some((t) => t.includes(search.toLowerCase())))
    switch (sort) {
      case 'newest': result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()); break
      case 'price-asc': result.sort((a, b) => a.price - b.price); break
      case 'price-desc': result.sort((a, b) => b.price - a.price); break
      case 'rating': result.sort((a, b) => b.rating - a.rating); break
      default: result.sort((a, b) => b.reviewCount - a.reviewCount)
    }
    return result
  }, [category, products, search, sort])

  return (
    <div className="min-h-screen pt-16 bg-white">
      {/* Header */}
      <div className="relative py-20 px-6 border-b border-slate-100 overflow-hidden bg-slate-50">
        <div className="absolute inset-0 bg-mesh opacity-80" />
        <div className="max-w-7xl mx-auto relative">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <h1 className="font-display font-bold text-5xl sm:text-6xl text-slate-950 leading-tight">
              The <span className="text-gradient">Collection</span>
            </h1>
            <p className="text-slate-600 text-lg mt-3 max-w-xl">
              Premium blanks, ready for your imagination. Every piece is a canvas.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-10">
        {/* Controls */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search products..."
              className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-11 pr-4 py-3 text-slate-900 placeholder:text-slate-400 text-sm focus:outline-none focus:border-slate-900 transition-colors shadow-xs"
            />
            {search && (
              <button onClick={() => setSearch('')} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-900">
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Sort */}
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-700 text-sm focus:outline-none focus:border-slate-900 cursor-pointer shadow-xs font-medium"
          >
            {SORT_OPTIONS.map((o) => (
              <option key={o.id} value={o.id} className="bg-white text-slate-900">{o.label}</option>
            ))}
          </select>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap gap-2 mb-8">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setCategory(cat.id as typeof category)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 ${category === cat.id
                ? 'bg-slate-900 text-white shadow-sm'
                : 'bg-slate-100 border border-slate-200 text-slate-700 hover:text-slate-900 hover:bg-slate-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Results count */}
        <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-6">{filtered.length} products available</p>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-24 bg-slate-50 rounded-3xl border border-slate-200">
            <div className="text-6xl mb-4">🔍</div>
            <p className="text-slate-600 font-semibold text-lg">No products found</p>
            <button onClick={() => { setSearch(''); setCategory('all') }} className="mt-4 text-indigo-600 hover:text-indigo-700 font-semibold text-sm">Clear filters</button>
          </div>
        ) : (
          <motion.div
            variants={staggerContainer}
            initial="initial"
            animate="animate"
            className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            {filtered.map((product, i) => (
              <motion.div
                key={product.id}
                variants={fadeInUp}
                custom={i}
              >
                <div className="group relative overflow-hidden rounded-2xl bg-white border border-slate-200/80 hover:border-slate-400 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                  <Link href={`/products/${product.slug}`} className="absolute inset-0 z-0" aria-label={product.name} />
                  <div className="relative aspect-square bg-slate-100 overflow-hidden pointer-events-none">
                    <img
                      src={resolveImageUrl(product.images[0])}
                      alt={`${product.name} Front`}
                      className={cn(
                        'w-full h-full object-contain p-2 transition-all duration-500',
                        product.images[1] ? 'group-hover:opacity-0 scale-100' : 'group-hover:scale-105'
                      )}
                    />
                    {product.images[1] && (
                      <img
                        src={resolveImageUrl(product.images[1])}
                        alt={`${product.name} Back`}
                        className="w-full h-full object-contain p-2 absolute inset-0 opacity-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                      />
                    )}

                    {/* Badges */}
                    <div className="absolute top-3 left-3 flex gap-1.5 z-20">
                      {product.isNew && <span className="px-2.5 py-1 rounded-full bg-slate-900 text-white text-[11px] font-bold shadow-xs">NEW</span>}
                      {product.images[1] && (
                        <span className="px-2.5 py-1 rounded-full bg-slate-900/90 backdrop-blur-xs text-white text-[10px] font-bold shadow-xs border border-slate-700">
                          Front & Back
                        </span>
                      )}
                      {product.isBestseller && (
                        <span className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-500 text-white text-[11px] font-bold shadow-xs">
                          <Flame className="w-3 h-3" /> HOT
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Quick Customize hover btn */}
                  <div className="absolute bottom-28 left-3 right-3 z-20 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                    <Link
                      href={`/customize/${product.slug}`}
                      className="flex items-center justify-center gap-1.5 w-full py-2.5 rounded-xl bg-slate-900 text-white text-xs font-semibold shadow-lg hover:bg-slate-800 transition-colors"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-indigo-400" /> Customize
                    </Link>
                  </div>

                  <div className="p-4 bg-white">
                    <p className="text-slate-400 text-xs uppercase tracking-wider font-semibold">{product.category}</p>
                    <h3 className="font-semibold text-slate-950 text-sm mt-0.5 leading-tight group-hover:text-slate-700 transition-colors">{product.name}</h3>
                    <div className="flex items-center gap-1 mt-1.5">
                      <Star className="w-3 h-3 text-amber-500 fill-amber-400" />
                      <span className="text-slate-600 text-xs font-medium">{product.rating} ({product.reviewCount})</span>
                    </div>
                    <div className="flex items-center gap-1.5 mt-2">
                      {product.colors.slice(0, 5).map((c) => (
                        <div key={c.hex} className="w-3.5 h-3.5 rounded-full border border-slate-300" style={{ background: c.hex }} />
                      ))}
                    </div>
                    <div className="flex items-center justify-between mt-3 pt-3 border-t border-slate-100">
                      <div className="flex items-center gap-1.5">
                        <span className="font-bold text-slate-950">{formatPrice(product.price, product.currency)}</span>
                        {product.compareAtPrice && (
                          <span className="text-slate-400 text-xs line-through">{formatPrice(product.compareAtPrice, product.currency)}</span>
                        )}
                      </div>
                      <div className="w-7 h-7 rounded-lg bg-slate-100 flex items-center justify-center group-hover:bg-slate-900 group-hover:text-white transition-all">
                        <ArrowRight className="w-3.5 h-3.5 text-slate-600 group-hover:text-white transition-colors" />
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </div>
  )
}
