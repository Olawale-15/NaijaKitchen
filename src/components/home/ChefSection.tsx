'use client'
import { motion } from 'framer-motion'
import Image from 'next/image'
import { ChefHat, Award } from 'lucide-react'
import { chefs } from '@/data/chefs'
import SectionHeading from '@/components/shared/SectionHeading'

export default function ChefSection() {
  return (
    <section className="py-16 md:py-24 bg-[#1C1C1E]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="The Kitchen Team" title="Our Nigerian Master Chefs" subtitle="Decades of experience in Yoruba, Igbo, and Nigerian coastal cuisines — cooking from the heart." light />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {chefs.map((chef, i) => (
            <motion.div key={chef.id} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }} className="group">
              <div className="relative h-80 rounded-2xl overflow-hidden mb-5">
                <Image src={chef.image} alt={chef.name} fill className="object-cover transition-transform duration-500 group-hover:scale-105" sizes="(max-width: 768px) 100vw, 33vw" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1C1C1E]/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="text-xs font-semibold text-[#C9A84C] bg-[#C9A84C]/10 border border-[#C9A84C]/30 px-3 py-1 rounded-full">{chef.speciality}</span>
                </div>
              </div>
              <div>
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="font-['Cormorant_Garamond',Georgia,serif] text-2xl font-semibold text-white">{chef.name}</h3>
                    <p className="text-[#C9A84C] text-sm">{chef.title}</p>
                  </div>
                  <div className="flex items-center gap-1 text-white/50 text-xs"><Award size={13} className="text-[#C9A84C]" />{chef.experience}yr</div>
                </div>
                <p className="text-white/50 text-sm leading-relaxed line-clamp-3">{chef.bio}</p>
                <div className="mt-3 flex items-center gap-2">
                  <ChefHat size={13} className="text-[#C9A84C]" />
                  <span className="text-xs text-white/40">Signature: <span className="text-[#C9A84C]">{chef.signature}</span></span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
