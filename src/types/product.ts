// ============================================================
// Product Types
// ============================================================

export type ProductCategory =
  | 'shirts'
  | 'hoodies'
  | 'polos'
  | 'pants'
  | 'joggers'
  | 'caps'

export type ProductSize = 'XS' | 'S' | 'M' | 'L' | 'XL' | '2XL' | '3XL' | 'XXL' | 'XXXL' | 'One Size'

export interface ProductColor {
  name: string
  hex: string
  stock?: number
}

export interface ProductDesignArea {
  id: string
  label: string
  width?: number
  height?: number
  position?: { x: number; y: number }
  /** UV coordinates on the 3D model */
  uvRegion?: { x: number; y: number; width: number; height: number }
}

export interface ProductReview {
  id: string
  userId: string
  userName: string
  userAvatar?: string
  rating: number // 1-5
  comment: string
  createdAt: string
  verified: boolean
}

export interface Product {
  id: string
  slug: string
  name: string
  tagline: string
  description: string
  category: ProductCategory
  price: number
  compareAtPrice?: number
  currency: string
  sizes: ProductSize[]
  colors: ProductColor[]
  images: string[]          // URLs
  modelPath?: string        // GLB path in /public/models/
  designAreas: ProductDesignArea[]
  rating: number
  reviewCount: number
  stock?: number
  tags: string[]
  isFeatured: boolean
  isNew: boolean
  isBestseller: boolean
  createdAt: string
}

export interface ProductFilters {
  category?: ProductCategory
  minPrice?: number
  maxPrice?: number
  sizes?: ProductSize[]
  colors?: string[]
  sortBy?: 'price-asc' | 'price-desc' | 'rating' | 'newest' | 'popular'
  search?: string
}
