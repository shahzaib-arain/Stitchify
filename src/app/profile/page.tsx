import type { Metadata } from 'next'
import { Navbar } from '@/components/common/Navbar'
import { Footer } from '@/components/common/Footer'
import ProfileClient from '@/features/profile/ProfileClient'

export const metadata: Metadata = {
  title: 'My Profile',
  description: 'Manage your orders, wishlist, and account settings',
}

export default function ProfilePage() {
  return (
    <>
      <Navbar />
      <main>
        <ProfileClient />
      </main>
      <Footer />
    </>
  )
}
