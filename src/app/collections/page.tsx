import type { Metadata } from 'next'
import { Navbar } from '@/components/common/Navbar'
import { Footer } from '@/components/common/Footer'
import CollectionsClient from '@/features/collections/CollectionsClient'

export const metadata: Metadata = {
  title: 'Collections',
  description: 'Browse our premium clothing collection — shirts, hoodies, polos, pants and more. All customizable.',
}

export default function CollectionsPage() {
  return (
    <>
      <Navbar />
      <main>
        <CollectionsClient />
      </main>
      <Footer />
    </>
  )
}
