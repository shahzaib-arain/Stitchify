import type { Metadata } from 'next'
import { Navbar } from '@/components/common/Navbar'
import { Footer } from '@/components/common/Footer'
import { HeroSection } from '@/features/landing/HeroSection'
import { TrendingSection } from '@/features/landing/TrendingSection'
import { HowItWorksSection } from '@/features/landing/HowItWorksSection'
import { ReviewsSection } from '@/features/landing/ReviewsSection'
import { FAQSection } from '@/features/landing/FAQSection'

export const metadata: Metadata = {
  title: 'Stitchify — Design Your Story',
  description:
    'Premium AI-powered clothing customization. Design unique garments with our AI designer, live 3D preview, and premium quality printing.',
}

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <TrendingSection />
        <HowItWorksSection />
        <ReviewsSection />
        <FAQSection />
      </main>
      <Footer />
    </>
  )
}
