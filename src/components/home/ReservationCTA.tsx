'use client'
import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { CalendarDays, MessageCircle } from 'lucide-react'
import { CONTACT_INFO } from '@/lib/constants'

export default function ReservationCTA() {
  return (
    <section className="relative py-24 overflow-hidden">
      <div className="absolute inset-0">
        <Image src="https://images.unsplash.com/photo-1559329007-40df8a9345d8?w=1920&q=80" alt="Naija Kitchen dining" fill className="object-cover" sizes="100vw" />
        <div className="absolute inset-0 bg-[#1C1C1E]/75" />
      </div>
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <p className="text-[#C9A84C] text-sm font-semibold uppercase tracking-[0.2em] mb-3">Reserve Your Seat</p>
          <h2 className="font-['Cormorant_Garamond',Georgia,serif] text-4xl md:text-6xl font-semibold text-white mb-6 leading-tight">
            Your Table Awaits
          </h2>
          <p className="text-white/60 text-lg mb-10 max-w-xl mx-auto">
            Hosting an owambe? A birthday dinner? A business lunch? Book your table at Naija Kitchen and we'll make it unforgettable.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/reservations" className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#C9A84C] text-[#1C1C1E] font-semibold rounded-full hover:bg-[#E2C97E] transition-colors">
              <CalendarDays size={18} /> Book a Table
            </Link>
            <a href={`https://wa.me/${CONTACT_INFO.whatsapp}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-white/30 text-white font-semibold rounded-full hover:border-[#C9A84C] hover:text-[#C9A84C] transition-colors">
              <MessageCircle size={18} /> WhatsApp Us
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
