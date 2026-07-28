'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Package, Heart, Bookmark, Settings, MapPin, User, Bell, Shield, ChevronRight, Star, Sparkles } from 'lucide-react'
import { cn, formatPrice } from '@/lib/utils'
import { useOrderStore } from '@/store/orderStore'

type ProfileTab = 'orders' | 'wishlist' | 'designs' | 'account' | 'addresses' | 'settings'

const TABS: { id: ProfileTab; icon: React.ComponentType<{ className?: string }>; label: string }[] = [
  { id: 'orders', icon: Package, label: 'Orders' },
  { id: 'wishlist', icon: Heart, label: 'Wishlist' },
  { id: 'designs', icon: Bookmark, label: 'Saved Designs' },
  { id: 'account', icon: User, label: 'Account' },
  { id: 'addresses', icon: MapPin, label: 'Addresses' },
  { id: 'settings', icon: Settings, label: 'Settings' },
]

const STATUS_STYLES: Record<string, string> = {
  pending: 'bg-amber-50 text-amber-700 border-amber-200',
  confirmed: 'bg-blue-50 text-blue-700 border-blue-200',
  processing: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  shipped: 'bg-cyan-50 text-cyan-700 border-cyan-200',
  delivered: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  cancelled: 'bg-rose-50 text-rose-700 border-rose-200',
}

function OrdersTab() {
  const { orders } = useOrderStore()

  if (orders.length === 0) {
    return (
      <div className="text-center py-12 bg-white rounded-2xl border border-slate-200 shadow-xs">
        <Package className="w-10 h-10 text-slate-300 mx-auto mb-3" />
        <p className="font-bold text-slate-900 text-base">No Orders Placed Yet</p>
        <p className="text-slate-500 text-xs mt-1">When you place an order, it will appear here.</p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {orders.map((order) => (
        <div key={order.id} className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-xs hover:border-slate-400 transition-all">
          <div className="flex items-start justify-between mb-3">
            <div>
              <p className="font-bold text-slate-900">{order.items[0]?.productName ?? 'Custom Apparel'}</p>
              <p className="text-slate-500 text-xs font-mono mt-0.5">{order.orderNumber}</p>
            </div>
            <span className={cn('px-3 py-1 rounded-full text-xs font-bold border capitalize', STATUS_STYLES[order.status])}>
              {order.status}
            </span>
          </div>
          <div className="flex items-center justify-between pt-2 border-t border-slate-100">
            <div className="flex items-center gap-4 text-slate-500 text-sm font-medium">
              <span>{order.items.length} item{order.items.length !== 1 ? 's' : ''}</span>
              <span>·</span>
              <span>{new Date(order.createdAt).toLocaleDateString()}</span>
            </div>
            <span className="font-bold text-slate-950">{formatPrice(order.total, 'PKR')}</span>
          </div>
        </div>
      ))}
    </div>
  )
}

function WishlistTab() {
  return (
    <div className="grid sm:grid-cols-2 gap-4">
      {['Oversized Drop Shoulder Tee', 'Premium Pullover Hoodie'].map((name) => (
        <div key={name} className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-xs flex items-center gap-4">
          <div className="w-16 h-16 rounded-xl bg-slate-100 flex items-center justify-center text-3xl flex-shrink-0">👕</div>
          <div className="flex-1 min-w-0">
            <p className="text-slate-900 font-semibold text-sm truncate">{name}</p>
            <div className="flex items-center gap-1 mt-1">
              <Star className="w-3 h-3 text-amber-500 fill-amber-400" />
              <span className="text-slate-600 text-xs font-medium">4.8</span>
            </div>
          </div>
          <Sparkles className="w-5 h-5 text-indigo-600 flex-shrink-0" />
        </div>
      ))}
      <div className="col-span-full text-center py-4 text-slate-400 text-sm">No more items in wishlist</div>
    </div>
  )
}

function SavedDesignsTab() {
  return (
    <div>
      <div className="grid sm:grid-cols-2 gap-4">
        {['Dragon Samurai', 'Minimal Lines'].map((name) => (
          <div key={name} className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-xs">
            <div className="aspect-video rounded-xl bg-slate-100 flex items-center justify-center text-5xl mb-3 border border-slate-200/60">🎨</div>
            <p className="text-slate-900 font-semibold text-sm">{name}</p>
            <p className="text-slate-500 text-xs mt-0.5">Oversized Tee · Obsidian Black</p>
          </div>
        ))}
      </div>
      <p className="text-center text-slate-400 text-sm mt-6">Save designs from the Customizer to see them here</p>
    </div>
  )
}

function AccountTab() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-5 p-6 rounded-2xl bg-white border border-slate-200/80 shadow-xs">
        <div className="w-16 h-16 rounded-2xl bg-slate-900 flex items-center justify-center text-white text-2xl font-bold flex-shrink-0">
          U
        </div>
        <div>
          <h3 className="font-display font-bold text-xl text-slate-950">Customer Account</h3>
          <p className="text-slate-500 text-sm">user@example.com</p>
          <p className="text-slate-400 text-xs mt-1 font-medium">Guest Checkout Available (No Login Required)</p>
        </div>
      </div>
      {[
        { label: 'Full Name', value: 'Customer User', icon: User },
        { label: 'Email', value: 'user@example.com', icon: Bell },
        { label: 'Phone', value: '+92 300 1234567', icon: Shield },
      ].map(({ label, value, icon: Icon }) => (
        <div key={label} className="flex items-center justify-between p-4 rounded-xl bg-white border border-slate-200/80 hover:border-slate-400 transition-all cursor-pointer group shadow-xs">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center"><Icon className="w-4 h-4 text-slate-600" /></div>
            <div>
              <p className="text-slate-400 text-xs font-semibold">{label}</p>
              <p className="text-slate-900 text-sm font-semibold">{value}</p>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-slate-900 transition-colors" />
        </div>
      ))}
    </div>
  )
}

export default function ProfileClient() {
  const [activeTab, setActiveTab] = useState<ProfileTab>('orders')

  const content: Record<ProfileTab, React.ReactNode> = {
    orders: <OrdersTab />,
    wishlist: <WishlistTab />,
    designs: <SavedDesignsTab />,
    account: <AccountTab />,
    addresses: <div className="text-slate-400 text-center py-12 bg-white rounded-2xl border border-slate-200">No addresses saved yet.</div>,
    settings: <div className="text-slate-400 text-center py-12 bg-white rounded-2xl border border-slate-200">Settings coming soon.</div>,
  }

  return (
    <div className="min-h-screen pt-16 bg-slate-50">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="font-display font-bold text-4xl text-slate-950 mb-8">
          My Account & Activity
        </motion.h1>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar nav */}
          <div className="lg:col-span-1">
            <nav className="space-y-1 lg:sticky lg:top-24 bg-white p-3 rounded-2xl border border-slate-200/80 shadow-xs">
              {TABS.map(({ id, icon: Icon, label }) => (
                <button
                  key={id}
                  onClick={() => setActiveTab(id)}
                  className={cn(
                    'w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all',
                    activeTab === id
                      ? 'bg-slate-900 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  )}
                >
                  <Icon className="w-4 h-4" />
                  {label}
                </button>
              ))}
            </nav>
          </div>

          {/* Content */}
          <div className="lg:col-span-3">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.25 }}
              >
                {content[activeTab]}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  )
}
