'use client'

import { useProductStore } from '@/store/productStore'
import ProductDetailClient from './ProductDetailClient'
import Link from 'next/link'
import { ShoppingBag } from 'lucide-react'

export default function ProductPageWrapper({ slug }: { slug: string }) {
  const { getProductBySlug } = useProductStore()
  const product = getProductBySlug(slug)

  if (!product) {
    return (
      <div className="min-h-screen pt-24 flex flex-col items-center justify-center text-center px-6 bg-white">
        <div className="w-16 h-16 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-400 mb-4">
          <ShoppingBag className="w-8 h-8" />
        </div>
        <h1 className="font-display font-bold text-3xl text-slate-900">Product Not Found</h1>
        <p className="text-slate-500 text-sm mt-2 max-w-sm">
          The apparel piece you are looking for does not exist or has been removed by admin.
        </p>
        <Link
          href="/collections"
          className="mt-6 px-6 py-3 rounded-xl bg-slate-900 text-white font-semibold text-sm hover:bg-slate-800 transition-colors"
        >
          Browse All Collections
        </Link>
      </div>
    )
  }

  return <ProductDetailClient product={product} />
}
