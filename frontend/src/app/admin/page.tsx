import type { Metadata } from 'next'
import AdminDashboardClient from '@/features/admin/AdminDashboardClient'

export const metadata: Metadata = {
  title: 'Super Admin Dashboard | Stitchify Control',
  description: 'Manage products, catalog designs, and customer orders in real-time.',
}

export default function AdminPage() {
  return <AdminDashboardClient />
}
