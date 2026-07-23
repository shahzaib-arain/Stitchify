import type { ProductReview } from '@/types/product'

export interface Testimonial {
  id: string
  name: string
  handle: string
  text: string
  rating: number
  avatar: string
}

export const mockReviews: ProductReview[] = []
export const mockTestimonials: Testimonial[] = []
