import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'

export type UserRole = 'customer' | 'super_admin'

export interface AdminUser {
  username: string
  name: string
  role: UserRole
}

interface AuthState {
  isAuthenticated: boolean
  user: AdminUser | null
  login: (username: string, password: string) => boolean
  logout: () => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      isAuthenticated: false,
      user: null,

      login: (username: string, password: string) => {
        // Default Super Admin credentials
        if (
          (username.toLowerCase() === 'admin' && password === 'admin123') ||
          (username.toLowerCase() === 'superadmin' && password === 'admin123')
        ) {
          set({
            isAuthenticated: true,
            user: {
              username,
              name: 'Super Admin',
              role: 'super_admin',
            },
          })
          return true
        }
        return false
      },

      logout: () => {
        set({
          isAuthenticated: false,
          user: null,
        })
      },
    }),
    {
      name: 'stitchify-auth-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
)
