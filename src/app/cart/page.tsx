import type { Metadata } from 'next'
import { Navbar } from '@/components/common/Navbar'
import { Footer } from '@/components/common/Footer'
import CartPageClient from '@/features/cart/CartPageClient'

export const metadata: Metadata = {
  title: 'Your Cart',
  description: 'Review your customized items and proceed to checkout.',
}

export default function CartPage() {
  return (
    <>
      <Navbar />
      <main>
        <CartPageClient />
      </main>
      <Footer />
    </>
  )
}
