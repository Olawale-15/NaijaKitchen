'use client'
import { motion } from 'framer-motion'
import { UtensilsCrossed, ShoppingCart, Truck, ThumbsUp } from 'lucide-react'

const steps = [
  { icon: UtensilsCrossed, title: 'Browse Our Menu', description: 'Explore 40+ authentic Nigerian dishes — from Jollof Rice and Egusi to Suya, Nkwobi, and more.' },
  { icon: ShoppingCart, title: 'Place Your Order', description: 'Add meals to your cart, choose your protein and swallow, add special instructions, and check out in seconds.' },
  { icon: Truck, title: 'We Cook & Deliver', description: 'Our chefs fire up your order immediately. Fresh, hot delivery to your door or ready for pickup in 30–45 minutes.' },
  { icon: ThumbsUp, title: 'Enjoy & Repeat', description: 'Savour every bite of authentic Nigerian cooking. Leave a review and earn loyalty points for your next order.' },
]

export default function HowItWorks() {
  return (
    <section className="py-16 md:py-24 bg-[#FAF7F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="text-[#C9A84C] text-sm font-semibold uppercase tracking-[0.2em] mb-3">Simple Process</p>
          <h2 className="font-['Cormorant_Garamond',Georgia,serif] text-4xl md:text-5xl font-semibold text-[#1C1C1E]">How It Works</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          <div className="hidden lg:block absolute top-10 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-transparent via-[#C9A84C] to-transparent" />
          {steps.map(({ icon: Icon, title, description }, i) => (
            <motion.div key={title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }} className="flex flex-col items-center text-center relative">
              <div className="w-20 h-20 bg-[#1C1C1E] rounded-full flex items-center justify-center mb-5 relative z-10 shadow-lg">
                <Icon size={28} className="text-[#C9A84C]" />
              </div>
              <h3 className="font-semibold text-[#1C1C1E] text-lg mb-2">{title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed max-w-xs">{description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
