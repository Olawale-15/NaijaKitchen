'use client'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion } from 'framer-motion'
import { MapPin, Phone, Mail, Clock, Instagram, Facebook, Twitter, CheckCircle, MessageCircle } from 'lucide-react'
import { toast } from 'sonner'
import { CONTACT_INFO, OPENING_HOURS } from '@/lib/constants'

const schema = z.object({
  name: z.string().min(2, 'Name required'),
  email: z.string().email('Valid email required').optional().or(z.literal('')),
  phone: z.string().min(10, 'Nigerian phone number required'),
  subject: z.string().min(3, 'Subject required'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
})
type FormData = z.infer<typeof schema>

const faqs = [
  { q: 'Do you cater for events and owambe parties?', a: 'Absolutely! We handle catering for events of all sizes — from intimate birthday dinners to full owambe parties. Call or WhatsApp us for a custom package.' },
  { q: 'Can I customise my order (extra pepper, no onion, etc.)?', a: 'Yes! Use the special instructions field when ordering online, or mention it when calling. We do our best to accommodate all requests.' },
  { q: 'What areas do you deliver to in Lagos?', a: 'We deliver across Lekki, Victoria Island, Ikoyi, Ajah, Yaba, Surulere, Ikeja, Maryland, and more. Check the checkout page for your specific area.' },
  { q: 'Do you have a loyalty programme?', a: 'Yes — the Naija Kitchen Loyalty Club. Earn points on every order and redeem for free meals, upgrades, and VIP table access.' },
  { q: 'How do I book for a large group?', a: 'For groups of 10+, please call or WhatsApp us directly so we can reserve the right space and prepare a custom menu for your group.' },
]

export default function ContactPage() {
  const [sent, setSent] = useState(false)
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormData>({ resolver: zodResolver(schema) })

  const onSubmit = async () => {
    await new Promise(r => setTimeout(r, 1000))
    setSent(true)
    toast.success('Message sent! We\'ll reply within a few hours. 🙏')
  }

  return (
    <div className="min-h-screen bg-[#FAF7F2] pt-20">
      <div className="bg-[#1C1C1E] py-16 text-center px-4">
        <p className="text-[#C9A84C] text-sm font-semibold uppercase tracking-[0.2em] mb-3">Get in Touch</p>
        <h1 className="font-['Cormorant_Garamond',Georgia,serif] text-5xl md:text-6xl font-semibold text-white">Contact Us</h1>
        <p className="mt-4 text-white/50 max-w-md mx-auto">Questions, catering enquiries, or just want to say hello? We're always here for you.</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Info */}
          <div className="space-y-5">
            {[
              { icon: MapPin, label: 'Visit Us', value: CONTACT_INFO.address },
              { icon: Phone, label: 'Call Us', value: CONTACT_INFO.phone, href: `tel:${CONTACT_INFO.phone}` },
              { icon: Mail, label: 'Email Us', value: CONTACT_INFO.email, href: `mailto:${CONTACT_INFO.email}` },
            ].map(({ icon: Icon, label, value, href }) => (
              <div key={label} className="bg-white rounded-2xl p-5 shadow-sm flex gap-4">
                <div className="w-11 h-11 bg-[#C9A84C]/10 rounded-xl flex items-center justify-center shrink-0">
                  <Icon size={20} className="text-[#C9A84C]" />
                </div>
                <div>
                  <p className="font-semibold text-sm text-[#1C1C1E] mb-0.5">{label}</p>
                  {href ? <a href={href} className="text-sm text-gray-500 hover:text-[#C9A84C] transition-colors">{value}</a> : <p className="text-sm text-gray-500">{value}</p>}
                </div>
              </div>
            ))}

            {/* WhatsApp */}
            <a href={`https://wa.me/${CONTACT_INFO.whatsapp}`} target="_blank" rel="noopener noreferrer" className="bg-green-500 rounded-2xl p-5 shadow-sm flex gap-4 hover:bg-green-600 transition-colors">
              <div className="w-11 h-11 bg-white/20 rounded-xl flex items-center justify-center shrink-0">
                <MessageCircle size={20} className="text-white" />
              </div>
              <div>
                <p className="font-semibold text-sm text-white mb-0.5">WhatsApp Us</p>
                <p className="text-green-100 text-sm">Chat for quick orders & bookings</p>
              </div>
            </a>

            {/* Hours */}
            <div className="bg-white rounded-2xl p-5 shadow-sm">
              <div className="flex gap-4 mb-3">
                <div className="w-11 h-11 bg-[#C9A84C]/10 rounded-xl flex items-center justify-center shrink-0">
                  <Clock size={20} className="text-[#C9A84C]" />
                </div>
                <p className="font-semibold text-sm text-[#1C1C1E] self-center">Opening Hours</p>
              </div>
              {OPENING_HOURS.map(({ day, hours }) => (
                <div key={day} className="flex justify-between text-xs py-1.5 border-t border-gray-50">
                  <span className="text-gray-500">{day}</span>
                  <span className="font-medium text-[#1C1C1E]">{hours}</span>
                </div>
              ))}
            </div>

            {/* Social */}
            <div className="bg-[#1C1C1E] rounded-2xl p-5">
              <p className="font-semibold text-white mb-4 text-sm">Follow Naija Kitchen</p>
              <div className="flex gap-3">
                {[Instagram, Facebook, Twitter].map((Icon, i) => (
                  <a key={i} href="#" className="w-10 h-10 border border-white/20 rounded-full flex items-center justify-center text-white/60 hover:border-[#C9A84C] hover:text-[#C9A84C] transition-colors">
                    <Icon size={16} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Form + map + FAQ */}
          <div className="lg:col-span-2">
            {sent ? (
              <div className="bg-white rounded-3xl p-10 shadow-sm text-center">
                <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-5">
                  <CheckCircle size={32} className="text-green-500" />
                </div>
                <h2 className="font-['Cormorant_Garamond',Georgia,serif] text-2xl font-semibold text-[#1C1C1E] mb-2">Message Received! 🙏</h2>
                <p className="text-gray-500 text-sm">We typically respond within 2–4 hours. For urgent matters, please WhatsApp us directly.</p>
                <button onClick={() => setSent(false)} className="mt-6 px-6 py-2.5 bg-[#1C1C1E] text-white text-sm font-semibold rounded-full hover:bg-[#C9A84C] hover:text-[#1C1C1E] transition-colors">
                  Send Another Message
                </button>
              </div>
            ) : (
              <div className="bg-white rounded-3xl p-8 shadow-sm">
                <h2 className="font-['Cormorant_Garamond',Georgia,serif] text-2xl font-semibold text-[#1C1C1E] mb-6">Send a Message</h2>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wide mb-1.5">Name *</label>
                      <input {...register('name')} placeholder="Chiamaka Okafor" className="w-full px-4 py-3 bg-[#FAF7F2] border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#C9A84C]" />
                      {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wide mb-1.5">Phone *</label>
                      <input {...register('phone')} type="tel" placeholder="0803 000 0000" className="w-full px-4 py-3 bg-[#FAF7F2] border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#C9A84C]" />
                      {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>}
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wide mb-1.5">Subject *</label>
                    <input {...register('subject')} placeholder="Catering enquiry, reservation, feedback…" className="w-full px-4 py-3 bg-[#FAF7F2] border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#C9A84C]" />
                    {errors.subject && <p className="text-red-500 text-xs mt-1">{errors.subject.message}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wide mb-1.5">Message *</label>
                    <textarea {...register('message')} rows={5} placeholder="Tell us what's on your mind…" className="w-full px-4 py-3 bg-[#FAF7F2] border border-gray-200 rounded-xl text-sm resize-none focus:outline-none focus:border-[#C9A84C]" />
                    {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message.message}</p>}
                  </div>
                  <button type="submit" disabled={isSubmitting} className="w-full py-4 bg-[#C9A84C] text-[#1C1C1E] font-bold text-sm rounded-full hover:bg-[#A08030] transition-colors disabled:opacity-60">
                    {isSubmitting ? 'Sending…' : 'Send Message'}
                  </button>
                </form>
              </div>
            )}

            {/* Map */}
            <div className="mt-6 bg-gray-100 rounded-3xl h-48 flex items-center justify-center text-gray-400 text-sm shadow-sm">
              <div className="text-center">
                <MapPin size={28} className="mx-auto mb-2 text-[#C9A84C]" />
                <p className="font-medium text-[#1C1C1E]">14 Admiralty Way, Lekki Phase 1, Lagos</p>
                <p className="text-xs mt-1">Interactive map loads here</p>
              </div>
            </div>

            {/* FAQ */}
            <div className="mt-8">
              <h2 className="font-['Cormorant_Garamond',Georgia,serif] text-2xl font-semibold text-[#1C1C1E] mb-5">Frequently Asked Questions</h2>
              <div className="space-y-3">
                {faqs.map((faq, i) => (
                  <div key={i} className="bg-white rounded-2xl shadow-sm overflow-hidden">
                    <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full flex items-center justify-between px-5 py-4 text-left">
                      <span className="font-semibold text-sm text-[#1C1C1E]">{faq.q}</span>
                      <span className={`text-[#C9A84C] font-bold text-lg transition-transform ${openFaq === i ? 'rotate-45' : ''}`}>+</span>
                    </button>
                    {openFaq === i && (
                      <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="px-5 pb-4">
                        <p className="text-sm text-gray-500">{faq.a}</p>
                      </motion.div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
