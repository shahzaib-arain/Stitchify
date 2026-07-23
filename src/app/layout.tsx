import type { Metadata } from 'next'
import { Inter, Space_Grotesk } from 'next/font/google'
import './globals.css'
import { QueryProvider } from '@/lib/queryClient'
import { Toaster } from 'sonner'

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-space-grotesk',
})

export const metadata: Metadata = {
  title: {
    default: 'Stitchify — Design Your Story',
    template: '%s | Stitchify',
  },
  description:
    'Premium AI-powered clothing customization platform. Design your own shirts, hoodies, and more with our 3D live preview and AI design generator.',
  keywords: [
    'custom clothing',
    'AI design',
    'custom t-shirts',
    'clothing customization',
    'print on demand',
    'streetwear',
  ],
  openGraph: {
    title: 'Stitchify — Design Your Story',
    description:
      'Premium AI-powered clothing customization. 3D live preview, AI design generator, and premium quality.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Stitchify — Design Your Story',
    description:
      'Premium AI-powered clothing customization. 3D live preview, AI design generator.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} dark`}
    >
      <body className={`${inter.className} antialiased`}>
        <QueryProvider>
          {children}
          <Toaster
            position="bottom-right"
            theme="dark"
            toastOptions={{
              style: {
                background: 'rgba(17, 17, 24, 0.9)',
                backdropFilter: 'blur(20px)',
                border: '1px solid rgba(255,255,255,0.1)',
                color: '#f8f8f2',
              },
            }}
          />
        </QueryProvider>
      </body>
    </html>
  )
}
