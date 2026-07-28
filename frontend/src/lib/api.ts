/**
 * Stitchify API Client
 * ─────────────────────────────────────────────
 * Centralized HTTP client for communicating with the Spring Boot backend.
 * Base URL: http://localhost:8080/api/v1
 *
 * Usage:
 *   import { api } from '@/lib/api'
 *   const products = await api.products.list({ category: 'shirts' })
 */

const BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:8080/api/v1'

// ── Generic fetch wrapper ──────────────────────────────────────────────────

type RequestOptions = {
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'
  body?: unknown
  token?: string
  params?: Record<string, string | number | boolean | undefined | null>
}

async function request<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const { method = 'GET', body, token, params } = options

  // Build URL with query params
  const url = new URL(`${BASE_URL}${path}`)
  if (params) {
    Object.entries(params).forEach(([key, val]) => {
      if (val !== undefined && val !== null && val !== '') {
        url.searchParams.set(key, String(val))
      }
    })
  }

  const headers: HeadersInit = { 'Content-Type': 'application/json' }
  if (token) headers['Authorization'] = `Bearer ${token}`

  const res = await fetch(url.toString(), {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  })

  if (!res.ok) {
    let errorMessage = `API Error ${res.status}: ${res.statusText}`
    try {
      const errJson = await res.json()
      errorMessage = errJson?.message ?? errJson?.error ?? errorMessage
    } catch {
      // ignore parse error
    }
    throw new Error(errorMessage)
  }

  const json = await res.json()
  return json.data as T
}

// ── Token helpers (read from localStorage) ─────────────────────────────────

function getToken(): string | undefined {
  if (typeof window === 'undefined') return undefined
  return localStorage.getItem('stitchify-access-token') ?? undefined
}

// ── Auth ────────────────────────────────────────────────────────────────────

export interface AuthResponse {
  accessToken: string
  refreshToken: string
  expiresIn: number
  user: {
    id: string
    name: string
    email: string
    role: string
    avatar?: string
  }
}

const auth = {
  login: (email: string, password: string) =>
    request<AuthResponse>('/auth/login', { method: 'POST', body: { email, password } }),

  register: (name: string, email: string, password: string) =>
    request<AuthResponse>('/auth/register', { method: 'POST', body: { name, email, password } }),

  refresh: (refreshToken: string) =>
    request<AuthResponse>('/auth/refresh', { method: 'POST', body: { refreshToken } }),

  me: () =>
    request<AuthResponse['user']>('/auth/me', { token: getToken() }),
}

// ── Products ─────────────────────────────────────────────────────────────────

export interface ApiProduct {
  id: string
  slug: string
  name: string
  tagline: string
  description: string
  category: string
  price: number
  compareAtPrice?: number
  currency: string
  material: string
  sizes: string[]
  colors: Array<{ name: string; hex: string; stock: number }>
  images: string[]
  designAreas: Array<{ id: string; label: string; width: number; height: number; posX: number; posY: number }>
  rating: number
  reviewCount: number
  stock: number
  tags: string[]
  isFeatured: boolean
  isNew: boolean
  isBestseller: boolean
  createdAt: string
}

const products = {
  list: (params?: { category?: string; search?: string; sort?: string; page?: number; size?: number }) =>
    request<ApiProduct[]>('/products', { params }),

  bySlug: (slug: string) =>
    request<ApiProduct>(`/products/${slug}`),

  designAreas: () =>
    request<ApiProduct['designAreas']>('/products/design-areas'),

  reviews: (productId: string) =>
    request<unknown[]>(`/products/${productId}/reviews`),

  create: (body: unknown) =>
    request<ApiProduct>('/products', {
      method: 'POST',
      token: getToken(),
      body,
    }),

  delete: (id: string) =>
    request<void>(`/products/${id}`, {
      method: 'DELETE',
      token: getToken(),
    }),

  clearAll: () =>
    request<void>('/products', {
      method: 'DELETE',
      token: getToken(),
    }),

  uploadImage: async (file: File): Promise<string> => {
    const formData = new FormData()
    formData.append('file', file)
    const token = getToken()
    const headers: HeadersInit = {}
    if (token) headers['Authorization'] = `Bearer ${token}`

    const res = await fetch(`${BASE_URL}/uploads/products`, {
      method: 'POST',
      headers,
      body: formData,
    })

    if (!res.ok) {
      let errorMessage = `Upload error ${res.status}`
      try {
        const errJson = await res.json()
        errorMessage = errJson?.message ?? errJson?.error ?? errorMessage
      } catch {
        // ignore
      }
      throw new Error(errorMessage)
    }

    const json = await res.json()
    return json.data.url as string
  },
}

// ── Stickers / Designs ────────────────────────────────────────────────────────

export interface ApiSticker {
  id: string
  name: string
  category: string
  imageUrl: string
  previewUrl: string
  tags: string[]
  isPremium: boolean
  usageCount: number
  createdAt: string
}

const stickers = {
  list: (params?: { category?: string; search?: string }) =>
    request<ApiSticker[]>('/stickers', { params }),
}

// ── AI Generation ─────────────────────────────────────────────────────────────

export interface AiGenerateResponse {
  id: string
  imageUrl: string
  prompt: string
  style: string
  message: string
  provider: string
  createdAt: string
}

export interface PromptUsage {
  promptsUsed: number
  promptsLimit: number
  promptsRemaining: number
  limitReached: boolean
}

const ai = {
  generate: (prompt: string, style?: string, productType?: string) =>
    request<AiGenerateResponse>('/ai/generate', {
      method: 'POST',
      token: getToken(),
      body: { prompt, style, productType },
    }),

  usage: () =>
    request<PromptUsage>('/ai/usage', { token: getToken() }),
}

// ── Coupons ────────────────────────────────────────────────────────────────────

export interface CouponValidation {
  valid: boolean
  code: string
  discountPercentage?: number
  maxDiscount?: number
  message: string
}

const coupons = {
  validate: (code: string, cartTotal?: number) =>
    request<CouponValidation>(`/coupons/${encodeURIComponent(code)}/validate`, {
      params: { cartTotal },
    }),
}

// ── Orders ─────────────────────────────────────────────────────────────────────

export interface CreateOrderPayload {
  name: string
  phone: string
  email?: string
  street: string
  city: string
  postalCode: string
  country: string
  items: Array<{
    productId?: string
    productName: string
    productSlug?: string
    size: string
    color: string
    colorHex?: string
    quantity: number
    unitPrice: number
    customization?: unknown
  }>
  subtotal?: number
  shippingCost?: number
  discount?: number
  total?: number
  couponCode?: string
  paymentMethod?: string
  notes?: string
}

export interface ApiOrder {
  id: string
  orderNumber: string
  userId?: string
  status: string
  items: CreateOrderPayload['items']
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
  paymentMethod: string
  notes?: string
  adminRemarks?: string
  estimatedDelivery?: string
  createdAt: string
  updatedAt: string
}

const orders = {
  create: (payload: CreateOrderPayload) =>
    request<ApiOrder>('/orders', {
      method: 'POST',
      token: getToken(),
      body: payload,
    }),

  byOrderNumber: (orderNumber: string) =>
    request<ApiOrder>(`/orders/${orderNumber}`),

  myOrders: () =>
    request<ApiOrder[]>('/orders/my-orders', { token: getToken() }),
}

// ── Admin ──────────────────────────────────────────────────────────────────────

const admin = {
  overview: () =>
    request<unknown>('/admin/overview', { token: getToken() }),

  listOrders: (status?: string) =>
    request<ApiOrder[]>('/orders', { params: { status }, token: getToken() }),

  updateOrderStatus: (id: string, status: string, remarks?: string) =>
    request<ApiOrder>(`/orders/${id}/status`, {
      method: 'PATCH',
      token: getToken(),
      body: { status, remarks },
    }),
}

// ── Exports ────────────────────────────────────────────────────────────────────

export const api = { auth, products, stickers, ai, coupons, orders, admin }
export { getToken }
