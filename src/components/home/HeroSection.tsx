'use client'
import { motion } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, Star, Flame, Clock } from 'lucide-react'

const badges = [
  { icon: Flame, text: 'Authentic Naija Meals' },
  { icon: Clock, text: '30-Min Delivery' },
  { icon: Star, text: '4.9★ Rated Lagos' },
]

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-[#1C1C1E]">
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1920&q=80"
          alt="Naija Kitchen food spread"
          fill className="object-cover opacity-35" priority sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1C1C1E] via-[#1C1C1E]/85 to-transparent" />
      </div>

      <motion.div
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute right-4 md:right-16 top-1/2 -translate-y-1/2 hidden sm:block"
      >
        <div className="relative w-72 h-72 md:w-[400px] md:h-[400px] rounded-full overflow-hidden border-4 border-[#C9A84C]/30 shadow-2xl">
          <Image
            src="https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=800&q=80"
            alt="Party Jollof Rice"
            fill className="object-cover scale-110"
            sizes="(max-width: 768px) 288px, 400px"
          />
        </div>
      </motion.div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <div className="max-w-2xl">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="flex items-center gap-2 mb-6">
            <div className="h-px w-8 bg-[#C9A84C]" />
            <span className="text-[#C9A84C] text-sm font-semibold uppercase tracking-[0.2em]">Lagos' Finest Nigerian Kitchen</span>
          </motion.div>

          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.7 }} className="font-['Cormorant_Garamond',Georgia,serif] text-5xl sm:text-6xl md:text-7xl font-semibold text-white leading-[1.05] mb-6">
            Taste the
            <span className="block italic text-[#C9A84C]">Rich Flavour</span>
            of Home
          </motion.h1>

          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }} className="text-white/70 text-lg leading-relaxed mb-10 max-w-lg">
            From smoky Party Jollof to silky Amala & Ewedu — authentic Nigerian cooking made with love, fresh ingredients, and our grandmothers' secret recipes.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }} className="flex flex-col sm:flex-row gap-4 mb-12">
            <Link href="/menu" className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#C9A84C] text-[#1C1C1E] font-semibold rounded-full hover:bg-[#E2C97E] transition-all hover:gap-3 group">
              Order Now
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <Link href="/reservations" className="inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-white/30 text-white font-semibold rounded-full hover:border-[#C9A84C] hover:text-[#C9A84C] transition-all">
              Book a Table
            </Link>
          </motion.div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="flex gap-8">
            {[
              { value: '15+', label: 'Years Cooking' },
              { value: '50K+', label: 'Happy Nigerians Fed' },
              { value: '4.9★', label: 'Lagos Rating' },
            ].map(({ value, label }) => (
              <div key={label}>
                <p className="text-2xl font-bold text-white font-['Cormorant_Garamond',Georgia,serif]">{value}</p>
                <p className="text-xs text-white/50 mt-0.5">{label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.7 }} className="absolute bottom-8 right-4 md:right-16 hidden md:flex flex-col gap-3">
        {badges.map(({ icon: Icon, text }, i) => (
          <motion.div key={text} animate={{ y: [0, -4, 0] }} transition={{ duration: 3, repeat: Infinity, delay: i * 0.5 }} className="flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 text-white rounded-full px-4 py-2 text-sm font-medium">
            <Icon size={14} className="text-[#C9A84C]" />
            {text}
          </motion.div>
        ))}
      </motion.div>

      <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 2, repeat: Infinity }} className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-white/40 text-xs uppercase tracking-widest">Scroll</span>
        <div className="w-5 h-8 border-2 border-white/20 rounded-full flex items-start justify-center p-1">
          <div className="w-1 h-2 bg-[#C9A84C] rounded-full" />
        </div>
      </motion.div>
    </section>
  )
}
