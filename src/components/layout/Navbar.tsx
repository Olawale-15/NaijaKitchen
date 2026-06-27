'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { ShoppingCart, Menu, X, UtensilsCrossed } from 'lucide-react'
import { useCartStore } from '@/store/cart-store'
import { cn } from '@/lib/utils'

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/menu', label: 'Menu' },
  { href: '/reservations', label: 'Reservations' },
  { href: '/specials', label: 'Specials' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const pathname = usePathname()
  const { itemCount, toggleCart } = useCartStore()
  const count = itemCount()
  const isHome = pathname === '/'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={cn('fixed top-0 left-0 right-0 z-50 transition-all duration-300', scrolled || !isHome ? 'bg-[#1C1C1E]/95 backdrop-blur-md shadow-lg' : 'bg-transparent')}>
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-full bg-[#C9A84C] flex items-center justify-center">
              <UtensilsCrossed size={15} className="text-[#1C1C1E]" />
            </div>
            <span className="font-['Cormorant_Garamond',Georgia,serif] text-xl md:text-2xl font-semibold text-white tracking-wide">
              Naija<span className="text-[#C9A84C]">Kitchen</span>
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map(link => (
              <Link key={link.href} href={link.href} className={cn('text-sm font-medium tracking-wide transition-colors duration-200', pathname === link.href ? 'text-[#C9A84C]' : 'text-white/80 hover:text-[#C9A84C]')}>
                {link.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <button onClick={toggleCart} className="relative p-2 text-white/80 hover:text-[#C9A84C] transition-colors" aria-label="Open cart">
              <ShoppingCart size={22} />
              {count > 0 && (
                <motion.span key={count} initial={{ scale: 0.5 }} animate={{ scale: 1 }} className="absolute -top-1 -right-1 w-5 h-5 bg-[#C9A84C] text-[#1C1C1E] text-xs font-bold rounded-full flex items-center justify-center">
                  {count}
                </motion.span>
              )}
            </button>
            <Link href="/reservations" className="hidden md:block px-4 py-2 bg-[#C9A84C] text-[#1C1C1E] text-sm font-semibold rounded-full hover:bg-[#E2C97E] transition-colors">
              Book Table
            </Link>
            <button className="md:hidden p-2 text-white/80 hover:text-[#C9A84C] transition-colors" onClick={() => setMobileOpen(!mobileOpen)}>
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.25 }} className="md:hidden bg-[#1C1C1E]/98 backdrop-blur-md border-t border-white/10 overflow-hidden">
            <div className="px-6 py-4 flex flex-col gap-4">
              {navLinks.map(link => (
                <Link key={link.href} href={link.href} onClick={() => setMobileOpen(false)} className={cn('text-base font-medium py-1 transition-colors', pathname === link.href ? 'text-[#C9A84C]' : 'text-white/80')}>
                  {link.label}
                </Link>
              ))}
              <Link href="/reservations" onClick={() => setMobileOpen(false)} className="mt-2 w-full py-3 bg-[#C9A84C] text-[#1C1C1E] text-sm font-semibold rounded-full text-center">
                Book a Table
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
