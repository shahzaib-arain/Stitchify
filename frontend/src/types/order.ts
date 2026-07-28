// ============================================================
// Order Types
// ============================================================

import type { ProductSize } from './product'
import type { AnyLayer } from './design'

export type OrderStatus =
  | 'pending'
  | 'confirmed'
  | 'processing'
  | 'shipped'
  | 'delivered'
  | 'cancelled'

export interface OrderItem {
  id: string
  productId: string
  productName: string
  productSlug: string
  size: ProductSize
  color: string
  colorHex: string
  quantity: number
  unitPrice: number
  customization?: {
    layers: AnyLayer[]
    previewImage?: string
  }
}

export interface Order {
  id: string
  orderNumber: string
  userId: string
  status: OrderStatus
  items: OrderItem[]
  subtotal: number
  shippingCost: number
  discount: number
  total: number
  couponCode?: string
  shippingAddress: {
    name: string
    phone: string
    street: string
    city: string
    postalCode: string
    country: string
  }
  paymentMethod: 'cod'
  notes?: string
  createdAt: string
  updatedAt: string
  estimatedDelivery?: string
}

export interface CheckoutFormData {
  name: string
  phone: string
  email: string
  street: string
  city: string
  postalCode: string
  country: string
  notes?: string
}
