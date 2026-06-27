'use client'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import FoodCard from '@/components/menu/FoodCard'
import SectionHeading from '@/components/shared/SectionHeading'
import { featuredItems } from '@/data/menu'

export default function FeaturedDishes() {
  return (
    <section className="py-16 md:py-24 bg-[#FAF7F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Chef's Selection" title="Featured Nigerian Dishes" subtitle="Handpicked by our chefs — the dishes that define the Naija Kitchen experience." />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {featuredItems.slice(0, 6).map((item, i) => (
            <motion.div key={item.id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
              <FoodCard item={item} />
            </motion.div>
          ))}
        </div>
        <div className="text-center">
          <Link href="/menu" className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#1C1C1E] text-white font-semibold text-sm rounded-full hover:bg-[#C9A84C] hover:text-[#1C1C1E] transition-colors group">
            View Full Menu <ChevronRight size={16} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  )
}
