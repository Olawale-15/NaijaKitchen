'use client'
import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { Tag, ArrowRight } from 'lucide-react'
import { offers } from '@/data/offers'

export default function SpecialOfferBanner() {
  const featured = offers.slice(0, 3)
  return (
    <section className="py-16 md:py-24 bg-[#FAF7F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-[#C9A84C] text-sm font-semibold uppercase tracking-[0.2em] mb-2">Exclusive Deals</p>
            <h2 className="font-['Cormorant_Garamond',Georgia,serif] text-4xl md:text-5xl font-semibold text-[#1C1C1E]">Today's Specials</h2>
          </div>
          <Link href="/specials" className="hidden sm:flex items-center gap-2 text-sm font-medium text-[#C9A84C] hover:gap-3 transition-all">
            View All Offers <ArrowRight size={16} />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featured.map((offer, i) => (
            <motion.div key={offer.id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="relative overflow-hidden rounded-2xl group cursor-pointer">
              <div className="relative h-64">
                <Image src={offer.image} alt={offer.title} fill className="object-cover transition-transform duration-500 group-hover:scale-105" sizes="(max-width: 768px) 100vw, 33vw" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1C1C1E]/90 via-[#1C1C1E]/30 to-transparent" />
              </div>
              <div className="absolute inset-0 p-5 flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="bg-[#C9A84C] text-[#1C1C1E] text-xs font-bold px-3 py-1.5 rounded-full">{offer.tag}</span>
                  {offer.code && (
                    <span className="bg-white/10 backdrop-blur-md text-white text-xs px-3 py-1.5 rounded-full flex items-center gap-1">
                      <Tag size={10} />{offer.code}
                    </span>
                  )}
                </div>
                <div>
                  <p className="text-[#C9A84C] font-bold text-xl mb-1">{offer.discount}</p>
                  <h3 className="text-white font-['Cormorant_Garamond',Georgia,serif] text-2xl font-semibold mb-1">{offer.title}</h3>
                  <p className="text-white/60 text-xs">{offer.validUntil}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        <div className="sm:hidden text-center mt-6">
          <Link href="/specials" className="text-sm font-medium text-[#C9A84C]">View All Offers →</Link>
        </div>
      </div>
    </section>
  )
}
