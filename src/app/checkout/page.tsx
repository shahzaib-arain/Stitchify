import type { Metadata } from 'next'
import { Navbar } from '@/components/common/Navbar'
import CheckoutClient from '@/features/checkout/CheckoutClient'

export const metadata: Metadata = {
  title: 'Checkout',
  description: 'Complete your order',
}

export default function CheckoutPage() {
  return (
    <>
      <Navbar />
      <main>
        <CheckoutClient />
      </main>
    </>
  )
}
