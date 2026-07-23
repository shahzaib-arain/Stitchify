import type { Metadata } from 'next'
import AdminLoginClient from '@/features/admin/AdminLoginClient'

export const metadata: Metadata = {
  title: 'Super Admin Login | Stitchify Portal',
  description: 'Access the Stitchify Super Admin Portal for product, design, and order management.',
}

export default function AdminLoginPage() {
  return <AdminLoginClient />
}
