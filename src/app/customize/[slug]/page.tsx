import type { Metadata } from 'next'
import { Navbar } from '@/components/common/Navbar'
import CustomizerInitializer from '@/features/customizer/CustomizerInitializer'

interface Props {
  params: Promise<{ slug: string }>
  searchParams: Promise<{ tab?: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const titleName = slug.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')
  return {
    title: `Customize ${titleName} | Studio`,
    description: `Design your own ${titleName} with our AI-powered 3D customizer`,
  }
}

export default async function CustomizePage({ params, searchParams }: Props) {
  const { slug } = await params
  const { tab } = await searchParams

  return (
    <>
      <Navbar />
      <CustomizerInitializer slug={slug} tab={tab} />
    </>
  )
}
