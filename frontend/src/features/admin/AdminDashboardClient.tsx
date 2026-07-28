'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard, ShoppingBag, Palette, PackageCheck, LogOut, Plus, Trash2,
  Edit, CheckCircle2, Clock, Truck, ShieldAlert, DollarSign, Search, X, Sparkles,
  ArrowUpRight, Eye, RefreshCw, ShieldCheck, Upload, AlertCircle, Loader2
} from 'lucide-react'
import { useAuthStore } from '@/store/authStore'
import { useProductStore } from '@/store/productStore'
import { useDesignStore } from '@/store/designStore'
import { useOrderStore } from '@/store/orderStore'
import type { Product, ProductCategory, ProductSize } from '@/types/product'
import type { Design, DesignCategory } from '@/types/design'
import type { Order, OrderStatus } from '@/types/order'
import { formatPrice, cn, resolveImageUrl } from '@/lib/utils'
import { api } from '@/lib/api'
import { toast } from 'sonner'
import Link from 'next/link'

type AdminTab = 'overview' | 'products' | 'designs' | 'orders'

export default function AdminDashboardClient() {
  const router = useRouter()
  const { isAuthenticated, logout } = useAuthStore()
  const [activeTab, setActiveTab] = useState<AdminTab>('overview')

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/admin/login')
    }
  }, [isAuthenticated, router])

  if (!isAuthenticated) return null

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans">
      {/* ─── Top Navigation Header ───────────────────────────────────────────── */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-40 shadow-xs">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-slate-900 flex items-center justify-center font-bold text-white shadow-sm">
              S
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-display font-bold text-lg text-slate-950 tracking-tight">STITCHIFY</span>
                <span className="px-2 py-0.5 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 text-[10px] font-mono font-bold uppercase">
                  Super Admin
                </span>
              </div>
              <p className="text-[11px] text-slate-500">Control & Catalog Center</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/"
              target="_blank"
              className="hidden sm:flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 text-slate-700 hover:text-slate-950 hover:bg-slate-200 text-xs font-semibold transition-colors border border-slate-200"
            >
              View Live Site <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>

            <button
              onClick={() => {
                logout()
                toast.info('Logged out from Super Admin panel')
                router.push('/admin/login')
              }}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 hover:bg-rose-100 text-xs font-semibold transition-all"
            >
              <LogOut className="w-3.5 h-3.5" /> Logout
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="max-w-7xl mx-auto px-6 flex gap-2 border-t border-slate-100">
          {[
            { id: 'overview' as const, label: 'Overview', icon: LayoutDashboard },
            { id: 'products' as const, label: 'Products', icon: ShoppingBag },
            { id: 'designs' as const, label: 'Custom Designs', icon: Palette },
            { id: 'orders' as const, label: 'Customer Orders', icon: PackageCheck },
          ].map((tab) => {
            const Icon = tab.icon
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  'flex items-center gap-2 px-4 py-3 text-xs font-bold border-b-2 transition-all',
                  activeTab === tab.id
                    ? 'border-slate-900 text-slate-950 bg-slate-50/80'
                    : 'border-transparent text-slate-500 hover:text-slate-900'
                )}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            )
          })}
        </div>
      </header>

      {/* ─── Main Content Area ──────────────────────────────────────────────── */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-6">
        {activeTab === 'overview' && <OverviewSection onNavigate={setActiveTab} />}
        {activeTab === 'products' && <ProductsSection />}
        {activeTab === 'designs' && <DesignsSection />}
        {activeTab === 'orders' && <OrdersSection />}
      </main>
    </div>
  )
}

// ─── 1. OVERVIEW SECTION ─────────────────────────────────────────────────────

function OverviewSection({ onNavigate }: { onNavigate: (tab: AdminTab) => void }) {
  const { products } = useProductStore()
  const { designs } = useDesignStore()
  const { orders } = useOrderStore()

  const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0)
  const pendingOrders = orders.filter((o) => o.status === 'pending' || o.status === 'processing')

  return (
    <div className="space-y-8">
      {/* Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-xs">
          <div className="flex items-center justify-between mb-3">
            <span className="text-slate-400 text-xs font-bold uppercase tracking-wider">Total Products</span>
            <div className="w-9 h-9 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center">
              <ShoppingBag className="w-4 h-4 text-slate-900" />
            </div>
          </div>
          <p className="font-display font-bold text-3xl text-slate-950">{products.length}</p>
          <p className="text-slate-500 text-xs mt-1">Live apparel blanks & merchandise</p>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-xs">
          <div className="flex items-center justify-between mb-3">
            <span className="text-slate-400 text-xs font-bold uppercase tracking-wider">Studio Graphics</span>
            <div className="w-9 h-9 rounded-xl bg-indigo-50 border border-indigo-200 flex items-center justify-center">
              <Palette className="w-4 h-4 text-indigo-600" />
            </div>
          </div>
          <p className="font-display font-bold text-3xl text-slate-950">{designs.length}</p>
          <p className="text-slate-500 text-xs mt-1">Customizer design catalog items</p>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-xs">
          <div className="flex items-center justify-between mb-3">
            <span className="text-slate-400 text-xs font-bold uppercase tracking-wider">Total Orders</span>
            <div className="w-9 h-9 rounded-xl bg-cyan-50 border border-cyan-200 flex items-center justify-center">
              <PackageCheck className="w-4 h-4 text-cyan-700" />
            </div>
          </div>
          <p className="font-display font-bold text-3xl text-slate-950">{orders.length}</p>
          <p className="text-indigo-600 text-xs mt-1 font-semibold">{pendingOrders.length} pending processing</p>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-xs">
          <div className="flex items-center justify-between mb-3">
            <span className="text-slate-400 text-xs font-bold uppercase tracking-wider">Total Revenue</span>
            <div className="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center">
              <DollarSign className="w-4 h-4 text-emerald-700" />
            </div>
          </div>
          <p className="font-display font-bold text-3xl text-emerald-700">PKR {totalRevenue.toLocaleString()}</p>
          <p className="text-slate-500 text-xs mt-1">Gross sales from customer orders</p>
        </div>
      </div>

      {/* Quick Action Banner */}
      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-indigo-300 text-xs font-semibold uppercase tracking-wider mb-2">
            <Sparkles className="w-3.5 h-3.5" /> Control Hub
          </div>
          <h3 className="font-display font-bold text-2xl text-white">Super Admin Management</h3>
          <p className="text-slate-300 text-sm mt-1 max-w-xl">
            Add new products, upload custom artwork vectors, and fulfill customer orders in real-time.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => onNavigate('products')}
            className="flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-slate-950 text-xs font-bold hover:bg-slate-100 transition-all shadow-sm"
          >
            <Plus className="w-4 h-4" /> Add Product
          </button>
          <button
            onClick={() => onNavigate('designs')}
            className="flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold transition-all border border-slate-700"
          >
            <Palette className="w-4 h-4 text-indigo-400" /> Add Design
          </button>
        </div>
      </div>

      {/* Recent Orders Preview */}
      <div className="p-6 rounded-2xl bg-white border border-slate-200/80 shadow-xs">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h3 className="font-bold text-lg text-slate-950">Recent Customer Orders</h3>
            <p className="text-slate-500 text-xs">Customer orders placed on the website</p>
          </div>
          <button
            onClick={() => onNavigate('orders')}
            className="text-xs font-semibold text-slate-900 hover:text-indigo-600 transition-colors"
          >
            View All ({orders.length}) →
          </button>
        </div>

        {orders.length === 0 ? (
          <p className="text-slate-400 text-sm py-8 text-center">No customer orders placed yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="text-slate-500 border-b border-slate-200 uppercase tracking-wider font-mono bg-slate-50">
                <tr>
                  <th className="py-3 px-3">Order #</th>
                  <th className="py-3 px-3">Customer</th>
                  <th className="py-3 px-3">Items</th>
                  <th className="py-3 px-3">Total</th>
                  <th className="py-3 px-3">Status</th>
                  <th className="py-3 px-3">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {orders.slice(0, 5).map((o) => (
                  <tr key={o.id} className="hover:bg-slate-50/80">
                    <td className="py-3.5 px-3 font-mono font-bold text-slate-900">{o.orderNumber}</td>
                    <td className="py-3.5 px-3">
                      <div className="font-semibold text-slate-900">{o.shippingAddress.name}</div>
                      <div className="text-slate-500 text-[11px]">{o.shippingAddress.city}</div>
                    </td>
                    <td className="py-3.5 px-3 text-slate-700">
                      {o.items.length} item{o.items.length !== 1 ? 's' : ''}
                    </td>
                    <td className="py-3.5 px-3 font-bold text-slate-950">PKR {o.total.toLocaleString()}</td>
                    <td className="py-3.5 px-3">
                      <span className={cn('px-2.5 py-1 rounded-full text-[11px] font-semibold capitalize border', getStatusBadge(o.status))}>
                        {o.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-3 text-slate-500">{new Date(o.createdAt).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}

// ─── 2. PRODUCTS MANAGEMENT SECTION ─────────────────────────────────────────

function ProductsSection() {
  const { products, addProduct, updateProduct, deleteProduct, clearProducts } = useProductStore()
  const [showAddModal, setShowAddModal] = useState(false)
  const [editingProduct, setEditingProduct] = useState<Product | null>(null)
  const [search, setSearch] = useState('')

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()) || p.category.includes(search.toLowerCase())
  )

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-display font-bold text-2xl text-slate-950">Product Catalog Management</h2>
          <p className="text-slate-500 text-xs">Add, edit, or remove blank garments shown to customers</p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-all shadow-sm"
          >
            <Plus className="w-4 h-4" /> Add New Product
          </button>
          {products.length > 0 && (
            <button
              onClick={() => {
                if (confirm('Clear all products from catalog?')) {
                  clearProducts()
                  toast.success('Product catalog cleared!')
                }
              }}
              className="p-2.5 rounded-xl bg-white hover:bg-slate-100 text-rose-600 border border-slate-200 transition-colors shadow-xs flex items-center gap-1.5 text-xs font-bold"
              title="Clear All Products"
            >
              <Trash2 className="w-4 h-4" /> Clear All
            </button>
          )}
        </div>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Filter products by name or category..."
          className="w-full bg-white border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-slate-900 transition-colors shadow-xs"
        />
      </div>

      {/* Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((product) => (
          <div key={product.id} className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-xs flex flex-col justify-between hover:border-slate-400 transition-all">
            <div>
              <div className="aspect-square rounded-xl bg-slate-100 overflow-hidden mb-3 relative flex items-center justify-center p-2 group cursor-pointer">
                <img
                  src={resolveImageUrl(product.images[0])}
                  alt={`${product.name} Front`}
                  className={cn(
                    'w-full h-full object-contain drop-shadow-md transition-opacity duration-300',
                    product.images[1] ? 'group-hover:opacity-0' : ''
                  )}
                />
                {product.images[1] && (
                  <img
                    src={resolveImageUrl(product.images[1])}
                    alt={`${product.name} Back`}
                    className="w-full h-full object-contain drop-shadow-md absolute inset-0 p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  />
                )}
                <div className="absolute top-2 left-2 flex items-center gap-1.5">
                  <span className="px-2.5 py-0.5 rounded-full bg-white/90 backdrop-blur-xs text-slate-900 text-[10px] font-mono uppercase font-bold border border-slate-200 shadow-xs">
                    {product.category}
                  </span>
                  {product.images[1] && (
                    <span className="px-2 py-0.5 rounded-full bg-slate-900 text-white text-[9px] font-bold shadow-xs">
                      Front & Back
                    </span>
                  )}
                </div>
              </div>

              <h3 className="font-bold text-slate-900 text-sm leading-tight">{product.name}</h3>
              <p className="text-slate-500 text-xs mt-1 line-clamp-2">{product.description}</p>

              <div className="flex items-center justify-between mt-3 pt-3 border-t border-slate-100">
                <span className="font-bold text-slate-950 text-sm">PKR {product.price.toLocaleString()}</span>
                <span className="text-slate-500 text-xs">{product.colors.length} colors · {product.sizes.join(', ')}</span>
              </div>
            </div>

            <div className="flex items-center gap-2 mt-4 pt-3 border-t border-slate-100">
              <button
                onClick={() => setEditingProduct(product)}
                className="flex-1 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold flex items-center justify-center gap-1 transition-colors border border-slate-200"
              >
                <Edit className="w-3.5 h-3.5" /> Edit
              </button>
              <button
                onClick={async () => {
                  if (confirm(`Delete "${product.name}"?`)) {
                    await deleteProduct(product.id)
                    toast.success('Product deleted')
                  }
                }}
                className="p-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-xs transition-colors"
                title="Delete Product"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Add Modal */}
      <AnimatePresence>
        {showAddModal && (
          <ProductFormModal
            onClose={() => setShowAddModal(false)}
            onSubmit={async (data) => {
              await addProduct(data)
              toast.success('New product saved to database successfully!')
              setShowAddModal(false)
            }}
          />
        )}
      </AnimatePresence>

      {/* Edit Modal */}
      <AnimatePresence>
        {editingProduct && (
          <ProductFormModal
            initialData={editingProduct}
            onClose={() => setEditingProduct(null)}
            onSubmit={async (data) => {
              updateProduct(editingProduct.id, data)
              toast.success('Product updated successfully!')
              setEditingProduct(null)
            }}
          />
        )}
      </AnimatePresence>
    </div>
  )
}

function ProductFormModal({
  initialData,
  onClose,
  onSubmit,
}: {
  initialData?: Product
  onClose: () => void
  onSubmit: (data: Omit<Product, 'id' | 'createdAt'>) => Promise<void> | void
}) {
  const [name, setName] = useState(initialData?.name ?? '')
  const [slug, setSlug] = useState(initialData?.slug ?? '')
  const [category, setCategory] = useState<ProductCategory>(initialData?.category ?? 'shirts')
  const [price, setPrice] = useState(initialData?.price ?? 2999)
  const [compareAtPrice, setCompareAtPrice] = useState(initialData?.compareAtPrice ?? 3999)
  const [description, setDescription] = useState(initialData?.description ?? '')
  const [tagline, setTagline] = useState(initialData?.tagline ?? '')
  const [frontImageUrl, setFrontImageUrl] = useState(initialData?.images[0] ?? '')
  const [backImageUrl, setBackImageUrl] = useState(initialData?.images[1] ?? '')
  const [isUploadingFront, setIsUploadingFront] = useState(false)
  const [isUploadingBack, setIsUploadingBack] = useState(false)
  const [validationError, setValidationError] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleFileUpload = async (type: 'front' | 'back', file: File) => {
    setValidationError(null)

    if (!file) {
      setValidationError(`Please select a ${type} shirt image file.`)
      return
    }

    const allowedTypes = ['image/png', 'image/webp', 'image/jpeg', 'image/jpg']
    if (!allowedTypes.includes(file.type.toLowerCase())) {
      setValidationError(`Unsupported format for ${type} image. Please upload a PNG or WEBP file.`)
      return
    }

    const maxSizeBytes = 10 * 1024 * 1024 // 10MB limit
    if (file.size > maxSizeBytes) {
      setValidationError(`The ${type} image file size exceeds the 10 MB limit.`)
      return
    }

    if (type === 'front') setIsUploadingFront(true)
    else setIsUploadingBack(true)

    try {
      const uploadedUrl = await api.products.uploadImage(file)
      if (type === 'front') {
        setFrontImageUrl(uploadedUrl)
        toast.success('Front shirt image uploaded!')
      } else {
        setBackImageUrl(uploadedUrl)
        toast.success('Back shirt image uploaded!')
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : `Failed to upload ${type} shirt image`
      setValidationError(msg)
      toast.error(msg)
    } finally {
      if (type === 'front') setIsUploadingFront(false)
      else setIsUploadingBack(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!frontImageUrl || !backImageUrl) {
      setValidationError('Validation Error: You MUST upload BOTH Front and Back shirt images before adding a product.')
      return
    }

    setIsSubmitting(true)
    const productSlug = slug || name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '')

    try {
      await onSubmit({
        name,
        slug: productSlug,
        category,
        price: Number(price),
        compareAtPrice: Number(compareAtPrice) || undefined,
        currency: 'PKR',
        description,
        tagline: tagline || `${category.toUpperCase()} • Premium Quality`,
        images: [frontImageUrl, backImageUrl],
        colors: initialData?.colors ?? [
          { name: 'Obsidian Black', hex: '#121212', stock: 100 },
          { name: 'Pure White', hex: '#F9FAFB', stock: 100 },
        ],
        sizes: initialData?.sizes ?? ['S', 'M', 'L', 'XL'],
        tags: initialData?.tags ?? ['streetwear', category, 'premium'],
        designAreas: initialData?.designAreas ?? [
          { id: 'front', label: 'Front Chest' },
          { id: 'back', label: 'Full Back' },
        ],
        rating: initialData?.rating ?? 5.0,
        reviewCount: initialData?.reviewCount ?? 12,
        stock: initialData?.stock ?? 100,
        isFeatured: true,
        isNew: true,
        isBestseller: false,
      })
    } catch (err) {
      console.error(err)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs">
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="w-full max-w-xl bg-white border border-slate-200 rounded-3xl p-6 shadow-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-4 border-b border-slate-100 pb-3">
          <h3 className="font-bold text-lg text-slate-950">{initialData ? 'Edit Product' : 'Add New Product'}</h3>
          <button onClick={onClose} className="p-1 rounded-lg text-slate-400 hover:text-slate-900"><X className="w-5 h-5" /></button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div>
            <label className="block text-slate-700 font-semibold mb-1">Product Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value)
                if (!slug) setSlug(e.target.value.toLowerCase().replace(/[^a-z0-9]+/g, '-'))
              }}
              required
              placeholder="e.g. Heavyweight Oversized Tee"
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900 focus:outline-none focus:border-slate-900"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-slate-700 font-semibold mb-1">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as ProductCategory)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900 focus:outline-none focus:border-slate-900"
              >
                <option value="shirts">Shirts</option>
                <option value="hoodies">Hoodies</option>
                <option value="polos">Polos</option>
                <option value="pants">Pants</option>
                <option value="joggers">Joggers</option>
                <option value="caps">Caps</option>
              </select>
            </div>

            <div>
              <label className="block text-slate-700 font-semibold mb-1">Price (PKR)</label>
              <input
                type="number"
                value={price}
                onChange={(e) => setPrice(Number(e.target.value))}
                required
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900 focus:outline-none focus:border-slate-900"
              />
            </div>
          </div>

          {/* Dual Shirt Image Upload Area with Required Validation */}
          <div className="space-y-3">
            <label className="block text-slate-800 font-bold uppercase tracking-wider text-[11px]">
              Garment Product Images <span className="text-rose-500 font-bold">* Both Required</span>
            </label>

            <div className="grid grid-cols-2 gap-3">
              {/* Option 1: Front Shirt Image */}
              <div>
                <label className="block text-slate-600 font-semibold mb-1">1. Front Shirt Image (Required)</label>
                <div
                  className={cn(
                    'border-2 border-dashed rounded-2xl p-3 text-center transition-all bg-slate-50 relative cursor-pointer min-h-[140px] flex flex-col items-center justify-center',
                    !frontImageUrl && validationError ? 'border-rose-400 bg-rose-50/40' : 'border-slate-300 hover:border-slate-900'
                  )}
                  onClick={() => {
                    const input = document.createElement('input')
                    input.type = 'file'
                    input.accept = 'image/png,image/webp,image/jpeg,image/jpg'
                    input.onchange = (e) => {
                      const file = (e.target as HTMLInputElement).files?.[0]
                      if (file) handleFileUpload('front', file)
                    }
                    input.click()
                  }}
                >
                  {isUploadingFront ? (
                    <div className="py-4 flex flex-col items-center justify-center gap-1.5 text-indigo-600 font-semibold text-xs">
                      <Loader2 className="w-5 h-5 animate-spin" />
                      <span>Uploading Front...</span>
                    </div>
                  ) : frontImageUrl ? (
                    <div className="flex flex-col items-center gap-1.5">
                      <div className="w-20 h-20 rounded-xl bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:8px_8px] bg-slate-100 border border-slate-200 overflow-hidden flex items-center justify-center p-1.5 shadow-xs">
                        <img src={resolveImageUrl(frontImageUrl)} alt="Front Shirt" className="w-full h-full object-contain drop-shadow-md" />
                      </div>
                      <span className="text-[10px] text-emerald-600 font-bold flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" /> Front Uploaded
                      </span>
                    </div>
                  ) : (
                    <div className="py-2 flex flex-col items-center gap-1">
                      <Upload className="w-6 h-6 text-slate-400" />
                      <p className="text-slate-900 font-bold text-[11px]">Upload Front Shirt</p>
                      <p className="text-slate-400 text-[9px]">PNG/WEBP · Max 10MB</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Option 2: Back Shirt Image */}
              <div>
                <label className="block text-slate-600 font-semibold mb-1">2. Back Shirt Image (Required)</label>
                <div
                  className={cn(
                    'border-2 border-dashed rounded-2xl p-3 text-center transition-all bg-slate-50 relative cursor-pointer min-h-[140px] flex flex-col items-center justify-center',
                    !backImageUrl && validationError ? 'border-rose-400 bg-rose-50/40' : 'border-slate-300 hover:border-slate-900'
                  )}
                  onClick={() => {
                    const input = document.createElement('input')
                    input.type = 'file'
                    input.accept = 'image/png,image/webp,image/jpeg,image/jpg'
                    input.onchange = (e) => {
                      const file = (e.target as HTMLInputElement).files?.[0]
                      if (file) handleFileUpload('back', file)
                    }
                    input.click()
                  }}
                >
                  {isUploadingBack ? (
                    <div className="py-4 flex flex-col items-center justify-center gap-1.5 text-indigo-600 font-semibold text-xs">
                      <Loader2 className="w-5 h-5 animate-spin" />
                      <span>Uploading Back...</span>
                    </div>
                  ) : backImageUrl ? (
                    <div className="flex flex-col items-center gap-1.5">
                      <div className="w-20 h-20 rounded-xl bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:8px_8px] bg-slate-100 border border-slate-200 overflow-hidden flex items-center justify-center p-1.5 shadow-xs">
                        <img src={resolveImageUrl(backImageUrl)} alt="Back Shirt" className="w-full h-full object-contain drop-shadow-md" />
                      </div>
                      <span className="text-[10px] text-emerald-600 font-bold flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" /> Back Uploaded
                      </span>
                    </div>
                  ) : (
                    <div className="py-2 flex flex-col items-center gap-1">
                      <Upload className="w-6 h-6 text-slate-400" />
                      <p className="text-slate-900 font-bold text-[11px]">Upload Back Shirt</p>
                      <p className="text-slate-400 text-[9px]">PNG/WEBP · Max 10MB</p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {validationError && (
              <div className="flex items-center gap-1.5 text-rose-600 text-[11px] font-semibold mt-1.5 p-2 bg-rose-50 rounded-xl border border-rose-200">
                <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
                <span>{validationError}</span>
              </div>
            )}
          </div>

          <div>
            <label className="block text-slate-700 font-semibold mb-1">Description</label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
              placeholder="Detailed description of apparel piece..."
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900 focus:outline-none focus:border-slate-900 resize-none"
            />
          </div>

          <div className="flex gap-2 pt-2">
            <button type="button" onClick={onClose} disabled={isSubmitting} className="flex-1 py-2.5 rounded-xl bg-slate-100 text-slate-700 font-semibold hover:bg-slate-200">Cancel</button>
            <button type="submit" disabled={isUploadingFront || isUploadingBack || isSubmitting} className="flex-1 py-2.5 rounded-xl bg-slate-900 text-white font-bold hover:bg-slate-800 shadow-sm disabled:opacity-50">
              {isSubmitting ? 'Saving to Database...' : 'Save Product'}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  )
}

// ─── 3. DESIGNS MANAGEMENT SECTION ──────────────────────────────────────────

function DesignsSection() {
  const { designs, addDesign, deleteDesign, clearDesigns } = useDesignStore()
  const [showAddModal, setShowAddModal] = useState(false)
  const [search, setSearch] = useState('')

  const filtered = designs.filter((d) =>
    d.name.toLowerCase().includes(search.toLowerCase()) || d.category.includes(search.toLowerCase())
  )

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-display font-bold text-2xl text-slate-950">Custom Studio Graphics Catalog</h2>
          <p className="text-slate-500 text-xs">Manage artwork prints available in the 3D Customizer Studio</p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-all shadow-sm"
          >
            <Plus className="w-4 h-4" /> Add Studio Design
          </button>
          {designs.length > 0 && (
            <button
              onClick={() => {
                if (confirm('Clear all graphics from catalog?')) {
                  clearDesigns()
                  toast.success('Design catalog cleared!')
                }
              }}
              className="p-2.5 rounded-xl bg-white hover:bg-slate-100 text-rose-600 border border-slate-200 transition-colors shadow-xs flex items-center gap-1.5 text-xs font-bold"
              title="Clear All Designs"
            >
              <Trash2 className="w-4 h-4" /> Clear All
            </button>
          )}
        </div>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Filter graphics by name or category..."
          className="w-full bg-white border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-slate-900 transition-colors shadow-xs"
        />
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {filtered.map((design) => (
          <div key={design.id} className="p-3 rounded-2xl bg-white border border-slate-200/80 shadow-xs flex flex-col justify-between group hover:border-slate-400 transition-all">
            <div>
              <div className="aspect-square rounded-xl bg-slate-100 overflow-hidden mb-2 relative flex items-center justify-center p-2 border border-slate-200/60">
                <div className="w-10 h-10 rounded-lg bg-indigo-50 text-indigo-600 font-bold text-xs flex items-center justify-center border border-indigo-200">
                  ✦
                </div>
                {design.isPremium && (
                  <span className="absolute top-1.5 right-1.5 px-1.5 py-0.5 rounded bg-amber-400 text-slate-950 text-[9px] font-bold shadow-xs">
                    PRO
                  </span>
                )}
              </div>
              <p className="font-bold text-slate-900 text-xs truncate">{design.name}</p>
              <p className="text-slate-500 text-[10px] uppercase font-mono mt-0.5">{design.category}</p>
            </div>

            <button
              onClick={() => {
                if (confirm(`Delete graphic "${design.name}"?`)) {
                  deleteDesign(design.id)
                  toast.success('Design graphic deleted')
                }
              }}
              className="mt-3 w-full py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 text-[11px] font-semibold flex items-center justify-center gap-1 transition-colors border border-rose-200"
            >
              <Trash2 className="w-3 h-3" /> Remove
            </button>
          </div>
        ))}
      </div>

      {/* Add Design Modal */}
      <AnimatePresence>
        {showAddModal && (
          <DesignFormModal
            onClose={() => setShowAddModal(false)}
            onSubmit={(data) => {
              addDesign(data)
              toast.success('New custom design added!')
              setShowAddModal(false)
            }}
          />
        )}
      </AnimatePresence>
    </div>
  )
}

function DesignFormModal({
  onClose,
  onSubmit,
}: {
  onClose: () => void
  onSubmit: (data: Omit<Design, 'id' | 'createdAt' | 'usageCount'>) => void
}) {
  const [name, setName] = useState('')
  const [category, setCategory] = useState<DesignCategory>('anime')
  const [imageUrl, setImageUrl] = useState('/designs/anime/samurai-moon.png')
  const [isPremium, setIsPremium] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit({
      name,
      category,
      imageUrl,
      previewUrl: imageUrl,
      tags: [category, name.toLowerCase()],
      isPremium,
    })
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs">
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="w-full max-w-md bg-white border border-slate-200 rounded-3xl p-6 shadow-2xl">
        <div className="flex items-center justify-between mb-4 border-b border-slate-100 pb-3">
          <h3 className="font-bold text-lg text-slate-950">Add Studio Design Graphic</h3>
          <button onClick={onClose} className="p-1 rounded-lg text-slate-400 hover:text-slate-900"><X className="w-5 h-5" /></button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div>
            <label className="block text-slate-700 font-semibold mb-1">Graphic Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              placeholder="e.g. Cyber Samurai Crest"
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900 focus:outline-none focus:border-slate-900"
            />
          </div>

          <div>
            <label className="block text-slate-700 font-semibold mb-1">Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as DesignCategory)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900 focus:outline-none focus:border-slate-900"
            >
              <option value="anime">Anime</option>
              <option value="gaming">Gaming</option>
              <option value="cars">Cars</option>
              <option value="sports">Sports</option>
              <option value="minimal">Minimal</option>
              <option value="streetwear">Streetwear</option>
              <option value="cyberpunk">Cyberpunk</option>
              <option value="luxury">Luxury</option>
              <option value="abstract">Abstract</option>
              <option value="vintage">Vintage</option>
            </select>
          </div>

          <div>
            <label className="block text-slate-700 font-semibold mb-1">Image URL / Path</label>
            <input
              type="text"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              required
              placeholder="/designs/anime/samurai-moon.png"
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900 focus:outline-none focus:border-slate-900"
            />
          </div>

          <div className="flex items-center gap-2 pt-2">
            <input
              type="checkbox"
              id="isPremium"
              checked={isPremium}
              onChange={(e) => setIsPremium(e.target.checked)}
              className="rounded bg-slate-100 border-slate-300 text-slate-900 focus:ring-0"
            />
            <label htmlFor="isPremium" className="text-slate-700 font-medium">Mark as Premium Pro Graphic</label>
          </div>

          <div className="flex gap-2 pt-3">
            <button type="button" onClick={onClose} className="flex-1 py-2.5 rounded-xl bg-slate-100 text-slate-700 font-semibold hover:bg-slate-200">Cancel</button>
            <button type="submit" className="flex-1 py-2.5 rounded-xl bg-slate-900 text-white font-bold hover:bg-slate-800 shadow-sm">Add Graphic</button>
          </div>
        </form>
      </motion.div>
    </div>
  )
}

// ─── 4. ORDERS MANAGEMENT SECTION ───────────────────────────────────────────

function OrdersSection() {
  const { orders, updateOrderStatus, deleteOrder } = useOrderStore()
  const [filterStatus, setFilterStatus] = useState<string>('all')

  const filtered = orders.filter((o) => (filterStatus === 'all' ? true : o.status === filterStatus))

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-display font-bold text-2xl text-slate-950">Customer Order Details & Fulfillment</h2>
          <p className="text-slate-500 text-xs">Review all incoming customer orders, shipping details, and change status</p>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        {['all', 'pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled'].map((status) => (
          <button
            key={status}
            onClick={() => setFilterStatus(status)}
            className={cn(
              'px-3.5 py-1.5 rounded-xl text-xs font-semibold capitalize transition-all border',
              filterStatus === status
                ? 'bg-slate-900 border-slate-900 text-white shadow-xs'
                : 'bg-white border-slate-200 text-slate-600 hover:text-slate-900'
            )}
          >
            {status} ({orders.filter((o) => (status === 'all' ? true : o.status === status)).length})
          </button>
        ))}
      </div>

      {/* Orders List */}
      <div className="space-y-4">
        {filtered.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-2xl border border-slate-200/80">
            <p className="text-slate-500 text-sm">No orders matching status filter "{filterStatus}".</p>
          </div>
        ) : (
          filtered.map((order) => (
            <div key={order.id} className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-xs space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-slate-950 text-sm">{order.orderNumber}</span>
                    <span className={cn('px-2.5 py-0.5 rounded-full text-[11px] font-bold capitalize border', getStatusBadge(order.status))}>
                      {order.status}
                    </span>
                  </div>
                  <p className="text-slate-500 text-xs mt-0.5">Placed on {new Date(order.createdAt).toLocaleString()}</p>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-slate-500 text-xs font-medium">Update Status:</span>
                  <select
                    value={order.status}
                    onChange={(e) => {
                      updateOrderStatus(order.id, e.target.value as OrderStatus)
                      toast.success(`Order ${order.orderNumber} status updated to ${e.target.value}`)
                    }}
                    className="bg-slate-50 border border-slate-200 text-slate-900 text-xs rounded-lg px-3 py-1.5 focus:outline-none focus:border-slate-900 cursor-pointer font-semibold"
                  >
                    <option value="pending">Pending</option>
                    <option value="confirmed">Confirmed</option>
                    <option value="processing">Processing (Printing)</option>
                    <option value="shipped">Shipped</option>
                    <option value="delivered">Delivered</option>
                    <option value="cancelled">Cancelled</option>
                  </select>

                  <button
                    onClick={() => {
                      if (confirm(`Delete order record ${order.orderNumber}?`)) {
                        deleteOrder(order.id)
                        toast.success('Order record removed')
                      }
                    }}
                    className="p-2 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs border border-rose-200 transition-colors"
                    title="Delete Order"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Order Content */}
              <div className="grid md:grid-cols-3 gap-6 text-xs">
                {/* Customer Details */}
                <div className="p-3.5 rounded-xl bg-slate-50 space-y-1.5 border border-slate-200/60">
                  <p className="text-slate-400 font-bold uppercase tracking-wider text-[10px]">Customer Info</p>
                  <p className="text-slate-950 font-bold">{order.shippingAddress.name}</p>
                  <p className="text-slate-700">📞 {order.shippingAddress.phone}</p>
                  <p className="text-slate-700">📍 {order.shippingAddress.street}, {order.shippingAddress.city}, {order.shippingAddress.country}</p>
                  {order.notes && <p className="text-amber-800 font-medium text-[11px] pt-1">Notes: {order.notes}</p>}
                </div>

                {/* Ordered Items */}
                <div className="md:col-span-2 space-y-2">
                  <p className="text-slate-400 font-bold uppercase tracking-wider text-[10px]">Order Items ({order.items.length})</p>
                  {order.items.map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200/60">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-slate-200 flex items-center justify-center text-xl">
                          {item.customization ? '🎨' : '👕'}
                        </div>
                        <div>
                          <p className="text-slate-900 font-semibold">{item.productName}</p>
                          <p className="text-slate-500 text-[11px]">Size: {item.size} · Color: {item.color} · Qty: {item.quantity}</p>
                          {item.customization && (
                            <p className="text-indigo-600 text-[10px] font-mono font-medium mt-0.5">
                              ✨ Custom Print Layers: {item.customization.layers.map((l) => l.name).join(', ')}
                            </p>
                          )}
                        </div>
                      </div>
                      <span className="font-bold text-slate-950">PKR {(item.unitPrice * item.quantity).toLocaleString()}</span>
                    </div>
                  ))}
                  <div className="flex justify-between items-center pt-2 font-bold text-sm text-slate-950 border-t border-slate-100">
                    <span>Total Amount:</span>
                    <span className="text-indigo-700">PKR {order.total.toLocaleString()} ({order.paymentMethod.toUpperCase()})</span>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

function getStatusBadge(status: OrderStatus) {
  switch (status) {
    case 'pending': return 'bg-amber-50 text-amber-700 border-amber-200'
    case 'confirmed': return 'bg-blue-50 text-blue-700 border-blue-200'
    case 'processing': return 'bg-indigo-50 text-indigo-700 border-indigo-200'
    case 'shipped': return 'bg-cyan-50 text-cyan-700 border-cyan-200'
    case 'delivered': return 'bg-emerald-50 text-emerald-700 border-emerald-200'
    case 'cancelled': return 'bg-rose-50 text-rose-700 border-rose-200'
    default: return 'bg-slate-100 text-slate-700 border-slate-200'
  }
}
