'use client'
import { motion } from 'framer-motion'
import { Leaf, Award, Clock, ChefHat, Sparkles, Heart } from 'lucide-react'

const features = [
  { icon: Leaf, title: 'Farm-Fresh Ingredients', description: 'We source our yam, vegetables, fish, and spices directly from Nigerian farms and markets. Nothing frozen, nothing artificial.' },
  { icon: Award, title: 'Award-Winning Kitchen', description: 'Recognised as Lagos\'s Best Nigerian Restaurant 2022 & 2023. Our Egusi Soup and Jollof Rice have won national culinary awards.' },
  { icon: Clock, title: '30-Minute Delivery', description: 'Fresh, hot, and on time across Lekki, VI, Ikoyi, Yaba, and surrounding areas. We respect your hunger and your schedule.' },
  { icon: ChefHat, title: 'Master Nigerian Chefs', description: 'Our chefs have decades of experience in Yoruba, Igbo, and Hausa cuisines. They cook like your grandmother — but at scale.' },
  { icon: Sparkles, title: 'Premium Ambiance', description: 'A beautifully designed space that celebrates Nigerian culture. Warm lighting, local art, and a vibe that feels like home but looks like a luxury.' },
  { icon: Heart, title: 'Genuine Naija Hospitality', description: 'From the moment you walk in or order online, we treat you like family. Because in Nigeria, that\'s how it\'s done.' },
]

export default function WhyChooseUs() {
  return (
    <section className="py-16 md:py-24 bg-[#1C1C1E]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="text-[#C9A84C] text-sm font-semibold uppercase tracking-[0.2em] mb-3">Our Promise</p>
          <h2 className="font-['Cormorant_Garamond',Georgia,serif] text-4xl md:text-5xl font-semibold text-white">Why Naija Kitchen?</h2>
          <p className="mt-4 text-white/50 max-w-xl mx-auto">We do not just serve food. We serve culture, memory, and authentic Nigerian flavour at a level that restaurants rarely achieve.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map(({ icon: Icon, title, description }, i) => (
            <motion.div key={title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-[#C9A84C]/30 transition-all group">
              <div className="w-12 h-12 bg-[#C9A84C]/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-[#C9A84C]/20 transition-colors">
                <Icon size={22} className="text-[#C9A84C]" />
              </div>
              <h3 className="font-semibold text-white text-lg mb-2">{title}</h3>
              <p className="text-white/50 text-sm leading-relaxed">{description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
