// ============================================================
// Cart Types
// ============================================================

import type { ProductSize } from './product'
import type { AnyLayer } from './design'

export interface CartItem {
  id: string          // unique cart item id
  productId: string
  productName: string
  productSlug: string
  productImage: string
  size: ProductSize
  color: string
  colorHex: string
  quantity: number
  unitPrice: number
  customization?: {
    layers: AnyLayer[]
    previewImage?: string
    hasCustomization: boolean
  }
  addedAt: string
}

export interface CartState {
  items: CartItem[]
  couponCode?: string
  couponDiscount?: number
}

export interface CartSummary {
  itemCount: number
  subtotal: number
  shippingCost: number
  discount: number
  total: number
}
