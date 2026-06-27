'use client'
import { motion } from 'framer-motion'
import Image from 'next/image'
import { Quote } from 'lucide-react'
import StarRating from '@/components/shared/StarRating'
import { testimonials } from '@/data/testimonials'
import SectionHeading from '@/components/shared/SectionHeading'

export default function TestimonialsSection() {
  return (
    <section className="py-16 md:py-24 bg-[#FAF7F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Customer Reviews" title="What Our Guests Say" subtitle="Over 10,000 five-star reviews from Nigerians who found home in every plate." />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div key={t.id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-shadow relative">
              <Quote size={32} className="text-[#C9A84C]/20 absolute top-4 right-4" />
              <StarRating rating={t.rating} className="mb-4" />
              <p className="text-gray-600 text-sm leading-relaxed mb-6 italic">"{t.content}"</p>
              <div className="flex items-center gap-3">
                <div className="relative w-11 h-11 rounded-full overflow-hidden border-2 border-[#C9A84C]/20">
                  <Image src={t.avatar} alt={t.name} fill className="object-cover" sizes="44px" />
                </div>
                <div>
                  <p className="font-semibold text-sm text-[#1C1C1E]">{t.name}</p>
                  <p className="text-xs text-gray-400">{t.role}</p>
                </div>
                <span className="ml-auto text-xs text-gray-400">{t.date}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
