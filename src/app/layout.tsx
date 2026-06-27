import type { Metadata } from 'next'
import { Toaster } from 'sonner'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import CartDrawer from '@/components/cart/CartDrawer'
import './globals.css'

export const metadata: Metadata = {
  title: 'Naija Kitchen — Authentic Nigerian Meals, Delivered Fresh',
  description: 'Premium Nigerian restaurant serving authentic Jollof Rice, Amala & Ewedu, Egusi Soup, Suya, Ofada Rice, and more. Dine-in, delivery, and reservations across Lagos.',
  keywords: 'Nigerian restaurant, Jollof Rice, Amala, Egusi, Suya, Lagos restaurant, Nigerian food delivery',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased">
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <CartDrawer />
        <Toaster
          position="top-right"
          toastOptions={{
            style: { background: '#1C1C1E', color: '#FAF7F2', border: '1px solid #C9A84C' },
          }}
        />
      </body>
    </html>
  )
}
