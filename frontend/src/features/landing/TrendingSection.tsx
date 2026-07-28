'use client'

import Link from 'next/link'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { ArrowRight, Star, Sparkles, Flame, PlusCircle } from 'lucide-react'
import { scrollReveal } from '@/lib/animations'
import { useProductStore } from '@/store/productStore'
import type { Product } from '@/types/product'
import { formatPrice } from '@/lib/utils'

function ProductCard({ product, index }: { product: Product; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-50px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <div className="group relative overflow-hidden rounded-2xl bg-white border border-slate-200/80 hover:border-slate-400 transition-all duration-300 hover:shadow-xl">
        <Link href={`/products/${product.slug}`} className="absolute inset-0 z-0" aria-label={product.name} />

        <div className="relative aspect-4/5 bg-slate-100 overflow-hidden pointer-events-none">
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
          />

          <div className="absolute top-3 left-3 flex gap-2 z-20">
            {product.isNew && (
              <span className="px-2.5 py-1 rounded-full bg-slate-900 text-white text-[11px] font-bold shadow-xs">
                NEW
              </span>
            )}
            {product.isBestseller && (
              <span className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-500 text-white text-[11px] font-bold shadow-xs">
                <Flame className="w-3 h-3" /> BESTSELLER
              </span>
            )}
          </div>
        </div>

        <div className="absolute bottom-28 left-4 right-4 z-20 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
          <Link
            href={`/customize/${product.slug}`}
            className="flex items-center justify-center gap-2 py-3 rounded-xl bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition-colors shadow-lg"
          >
            <Sparkles className="w-3.5 h-3.5 text-indigo-400" /> Customize Piece
          </Link>
        </div>

        <div className="p-5 bg-white">
          <p className="text-slate-400 text-[11px] uppercase tracking-wider font-semibold">{product.category}</p>
          <h3 className="font-semibold text-slate-900 text-base mt-1 leading-tight group-hover:text-slate-700 transition-colors">
            {product.name}
          </h3>

          <div className="flex items-center justify-between mt-3 mb-4">
            <div className="flex items-center gap-1">
              <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-400" />
              <span className="text-slate-700 text-xs font-bold">{product.rating}</span>
              <span className="text-slate-400 text-xs">({product.reviewCount})</span>
            </div>

            <div className="flex items-center gap-1">
              {product.colors.slice(0, 4).map((c) => (
                <div
                  key={c.hex}
                  className="w-3.5 h-3.5 rounded-full border border-slate-300"
                  style={{ background: c.hex }}
                />
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-slate-100">
            <div className="flex items-center gap-2">
              <span className="font-bold text-slate-900 text-base">
                {formatPrice(product.price, product.currency)}
              </span>
              {product.compareAtPrice && (
                <span className="text-slate-400 text-xs line-through">
                  {formatPrice(product.compareAtPrice, product.currency)}
                </span>
              )}
            </div>
            <div className="w-7 h-7 rounded-lg bg-slate-100 flex items-center justify-center group-hover:bg-slate-900 group-hover:text-white transition-all">
              <ArrowRight className="w-3.5 h-3.5 text-slate-600 group-hover:text-white" />
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export function TrendingSection() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })
  const { products } = useProductStore()
  const trending = products.slice(0, 4)

  return (
    <section className="py-24 px-6 bg-slate-50 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          variants={scrollReveal}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14"
        >
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-slate-400">Curated Canvas</span>
            <h2 className="font-display font-bold text-4xl sm:text-5xl text-slate-950 mt-2">
              Blank Canvas Essentials
            </h2>
            <p className="text-slate-600 mt-2 max-w-lg text-base">
              Premium GSM heavyweights ready for full front, back, and sleeve customization.
            </p>
          </div>
          <Link
            href="/collections"
            className="flex items-center gap-2 text-slate-900 hover:text-slate-700 font-semibold text-sm transition-colors group"
          >
            View Full Catalog
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>

        {trending.length === 0 ? (
          <div className="text-center py-16 px-6 bg-white rounded-3xl border border-slate-200 shadow-xs max-w-2xl mx-auto">
            <div className="w-14 h-14 rounded-2xl bg-indigo-50 border border-indigo-100 flex items-center justify-center mx-auto mb-4 text-indigo-600">
              <PlusCircle className="w-7 h-7" />
            </div>
            <h3 className="font-display font-bold text-2xl text-slate-950 mb-2">No Catalog Products Yet</h3>
            <p className="text-slate-500 text-sm max-w-md mx-auto mb-6">
              You have cleared all mock items. Super Admin can add products in the Admin Panel to display them live on your store.
            </p>
            <Link
              href="/admin"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-900 text-white font-bold text-sm hover:bg-slate-800 transition-colors shadow-sm"
            >
              Add Products in Super Admin Panel <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {trending.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
