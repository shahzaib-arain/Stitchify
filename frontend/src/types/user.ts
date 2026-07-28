// ============================================================
// User & Auth Types
// ============================================================

export interface User {
  id: string
  email: string
  name: string
  avatar?: string
  phone?: string
  role: 'customer' | 'admin'
  createdAt: string
}

export interface Address {
  id: string
  userId: string
  label: string  // e.g. "Home", "Office"
  name: string
  phone: string
  street: string
  city: string
  postalCode: string
  country: string
  isDefault: boolean
}

export interface WishlistItem {
  id: string
  productId: string
  addedAt: string
}

export interface SavedDesign {
  id: string
  name: string
  productId: string
  productName: string
  thumbnail: string
  layers: import('./design').AnyLayer[]
  selectedColor: string
  createdAt: string
}
