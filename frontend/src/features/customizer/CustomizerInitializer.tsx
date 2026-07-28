'use client'

import { useEffect } from 'react'
import { useCustomizerStore } from '@/store/customizerStore'
import { useProductStore } from '@/store/productStore'
import CustomizerClient from '@/features/customizer/CustomizerClient'

export default function CustomizerInitializer({ slug, tab }: { slug: string; tab?: string }) {
  const { setProduct, product } = useCustomizerStore()
  const { getProductBySlug } = useProductStore()

  useEffect(() => {
    const p = getProductBySlug(slug)
    if (p && (!product || product.slug !== slug)) {
      setProduct(p)
    }
  }, [slug, setProduct, product, getProductBySlug])

  return <CustomizerClient productSlug={slug} initialTab={tab} />
}
