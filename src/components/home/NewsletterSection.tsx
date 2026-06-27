'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, CheckCircle } from 'lucide-react'
import { toast } from 'sonner'

export default function NewsletterSection() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return
    setSubmitted(true)
    toast.success('Welcome to the Naija Kitchen family! 🍛')
  }

  return (
    <section className="py-20 bg-[#1C1C1E]">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <div className="w-12 h-12 bg-[#C9A84C]/10 rounded-full flex items-center justify-center mx-auto mb-5">
            <Mail size={22} className="text-[#C9A84C]" />
          </div>
          <h2 className="font-['Cormorant_Garamond',Georgia,serif] text-3xl md:text-4xl font-semibold text-white mb-3">Stay in the Know</h2>
          <p className="text-white/50 mb-8">Get exclusive promo codes, seasonal menu drops, and event invites before everyone else.</p>
          {submitted ? (
            <div className="flex items-center justify-center gap-3 text-[#C9A84C]">
              <CheckCircle size={22} />
              <span className="font-medium">You're in — welcome to the Naija Kitchen family!</span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex gap-3 max-w-md mx-auto">
              <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Enter your email address" required className="flex-1 bg-white/10 border border-white/20 text-white rounded-full px-5 py-3 text-sm placeholder:text-white/40 focus:outline-none focus:border-[#C9A84C]" />
              <button type="submit" className="px-6 py-3 bg-[#C9A84C] text-[#1C1C1E] text-sm font-semibold rounded-full hover:bg-[#E2C97E] transition-colors shrink-0">Subscribe</button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  )
}
