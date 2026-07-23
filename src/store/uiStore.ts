'use client'

import { create } from 'zustand'

interface UIStore {
  // Nav
  isNavOpen: boolean
  isSearchOpen: boolean
  isCartOpen: boolean

  // Theme
  isDarkMode: boolean

  // Notifications
  notifications: Notification[]

  // Actions
  toggleNav: () => void
  toggleSearch: () => void
  toggleCart: () => void
  closeAll: () => void
  toggleDarkMode: () => void
  addNotification: (notification: Omit<Notification, 'id'>) => void
  removeNotification: (id: string) => void
}

interface Notification {
  id: string
  type: 'success' | 'error' | 'info' | 'warning'
  title: string
  message?: string
}

export const useUIStore = create<UIStore>((set) => ({
  isNavOpen: false,
  isSearchOpen: false,
  isCartOpen: false,
  isDarkMode: true, // default dark
  notifications: [],

  toggleNav: () => set((s) => ({ isNavOpen: !s.isNavOpen, isCartOpen: false, isSearchOpen: false })),
  toggleSearch: () => set((s) => ({ isSearchOpen: !s.isSearchOpen, isNavOpen: false, isCartOpen: false })),
  toggleCart: () => set((s) => ({ isCartOpen: !s.isCartOpen, isNavOpen: false, isSearchOpen: false })),
  closeAll: () => set({ isNavOpen: false, isSearchOpen: false, isCartOpen: false }),

  toggleDarkMode: () => set((s) => ({ isDarkMode: !s.isDarkMode })),

  addNotification: (notification) =>
    set((s) => ({
      notifications: [
        ...s.notifications,
        { ...notification, id: crypto.randomUUID() },
      ],
    })),

  removeNotification: (id) =>
    set((s) => ({
      notifications: s.notifications.filter((n) => n.id !== id),
    })),
}))
