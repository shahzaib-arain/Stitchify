import type { Metadata } from 'next'
import { Navbar } from '@/components/common/Navbar'
import { Footer } from '@/components/common/Footer'
import ProductPageWrapper from '@/features/product/ProductPageWrapper'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const titleName = slug.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')
  return {
    title: `${titleName} | Stitchify`,
    description: `Customize your ${titleName} with Stitchify 3D Customizer Studio`,
  }
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params

  return (
    <>
      <Navbar />
      <main>
        <ProductPageWrapper slug={slug} />
      </main>
      <Footer />
    </>
  )
}
