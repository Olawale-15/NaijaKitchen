'use client'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import { CalendarDays, Clock, Users, CheckCircle, MapPin, Phone, MessageCircle } from 'lucide-react'
import { toast } from 'sonner'
import { TIME_SLOTS, OPENING_HOURS, CONTACT_INFO } from '@/lib/constants'
import { generateOrderId } from '@/lib/utils'
import { useNotificationStore } from '@/store/notification-store'
import type { Reservation } from '@/types'

const schema = z.object({
  name: z.string().min(2, 'Full name is required'),
  email: z.string().email('Valid email required').optional().or(z.literal('')),
  phone: z.string().min(10, 'Nigerian phone number required (e.g. 0803 000 0000)'),
  guests: z.coerce.number().min(1).max(50),
  date: z.string().min(1, 'Date is required'),
  time: z.string().min(1, 'Time is required'),
  seating: z.enum(['Indoor', 'Outdoor', 'VIP']),
  occasion: z.string().optional(),
  requests: z.string().optional(),
})
type FormData = z.infer<typeof schema>

export default function ReservationsPage() {
  const [confirmed, setConfirmed] = useState(false)
  const [reservationId, setReservationId] = useState('')
  const [formData, setFormData] = useState<FormData | null>(null)
  const { addReservationNotification } = useNotificationStore()

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { seating: 'Indoor', guests: 2 },
  })

  const onSubmit = async (data: FormData) => {
    await new Promise(r => setTimeout(r, 1200))
    const id = `RES-${generateOrderId()}`
    setFormData(data)
    setReservationId(id)

    const reservation: Reservation = {
      id,
      name: data.name,
      email: data.email || '',
      phone: data.phone,
      date: data.date,
      time: data.time,
      guests: data.guests,
      seating: data.seating,
      occasion: data.occasion,
      requests: data.requests,
      status: 'confirmed',
      createdAt: new Date(),
    }
    addReservationNotification(reservation)

    setConfirmed(true)
    toast.success('Table reserved! Restaurant has been notified. 🍽️')
  }

  const today = new Date().toISOString().split('T')[0]

  return (
    <div className="min-h-screen bg-[#FAF7F2] pt-20">
      {/* Hero */}
      <div className="relative h-72 overflow-hidden">
        <Image src="https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?w=1920&q=80" alt="Naija Kitchen dining room" fill className="object-cover" sizes="100vw" />
        <div className="absolute inset-0 bg-[#1C1C1E]/70" />
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4">
          <p className="text-[#C9A84C] text-sm font-semibold uppercase tracking-[0.2em] mb-3">Reserve</p>
          <h1 className="font-['Cormorant_Garamond',Georgia,serif] text-5xl md:text-6xl font-semibold text-white">Book a Table</h1>
          <p className="text-white/60 mt-3 max-w-md">Secure your seat for an authentic Nigerian dining experience.</p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Sidebar */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h3 className="font-semibold text-[#1C1C1E] flex items-center gap-2 mb-4"><Clock size={16} className="text-[#C9A84C]" /> Opening Hours</h3>
              <ul className="space-y-2">
                {OPENING_HOURS.map(({ day, hours }) => (
                  <li key={day} className="flex justify-between text-sm">
                    <span className="text-gray-500">{day}</span>
                    <span className="font-medium text-[#1C1C1E]">{hours}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h3 className="font-semibold text-[#1C1C1E] flex items-center gap-2 mb-4"><MapPin size={16} className="text-[#C9A84C]" /> Our Location</h3>
              <p className="text-sm text-gray-500 mb-3">{CONTACT_INFO.address}</p>
              <div className="h-36 bg-gray-100 rounded-xl flex items-center justify-center text-sm text-gray-400">
                📍 Lekki Phase 1, Lagos
              </div>
            </div>

            <div className="bg-[#1C1C1E] rounded-2xl p-6">
              <h3 className="font-semibold text-white mb-2">Large Groups / Events?</h3>
              <p className="text-white/50 text-sm mb-4">Owambe? Birthday? Corporate? We handle up to 200 guests with custom menus.</p>
              <a href={`https://wa.me/${CONTACT_INFO.whatsapp}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-[#C9A84C] text-sm font-medium">
                <MessageCircle size={14} />
                Chat on WhatsApp
              </a>
            </div>

            {/* Demo hint */}
            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4">
              <p className="text-xs text-amber-700 font-medium">🎯 Demo tip: After booking, open the <strong>Admin Dashboard</strong> to see the reservation notification appear live.</p>
            </div>
          </div>

          {/* Form or success */}
          <div className="lg:col-span-2">
            <AnimatePresence mode="wait">
              {confirmed && formData ? (
                <motion.div key="success" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-white rounded-3xl p-8 shadow-sm text-center">
                  <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle size={40} className="text-green-500" />
                  </div>
                  <h2 className="font-['Cormorant_Garamond',Georgia,serif] text-3xl font-semibold text-[#1C1C1E] mb-2">Table Reserved! 🎉</h2>
                  <p className="text-gray-500 mb-8">Naija Kitchen has been notified and is expecting you.</p>

                  <div className="bg-[#FAF7F2] rounded-2xl p-6 text-left space-y-3 mb-8">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-500">Reservation ID</span>
                      <span className="text-sm font-bold text-[#C9A84C]">{reservationId}</span>
                    </div>
                    {[
                      ['Guest Name', formData.name],
                      ['Phone', formData.phone],
                      ['Date', formData.date],
                      ['Time', formData.time],
                      ['Guests', `${formData.guests} person${formData.guests > 1 ? 's' : ''}`],
                      ['Seating', formData.seating],
                      ...(formData.occasion ? [['Occasion', formData.occasion]] : []),
                    ].map(([label, value]) => (
                      <div key={label} className="flex justify-between">
                        <span className="text-sm text-gray-500">{label}</span>
                        <span className="text-sm font-medium text-[#1C1C1E]">{value}</span>
                      </div>
                    ))}
                  </div>

                  <a
                    href={`https://wa.me/${CONTACT_INFO.whatsapp}?text=Hi! I just booked a table. Reservation ID: ${reservationId}. Kindly confirm.`}
                    target="_blank" rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full py-3 bg-green-500 text-white text-sm font-semibold rounded-full hover:bg-green-600 transition-colors mb-4"
                  >
                    <MessageCircle size={16} /> Confirm via WhatsApp
                  </a>

                  <button onClick={() => setConfirmed(false)} className="px-8 py-3 bg-[#1C1C1E] text-white rounded-full text-sm font-semibold hover:bg-[#C9A84C] hover:text-[#1C1C1E] transition-colors">
                    Make Another Reservation
                  </button>
                </motion.div>
              ) : (
                <motion.form key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} onSubmit={handleSubmit(onSubmit)} className="bg-white rounded-3xl p-8 shadow-sm">
                  <h2 className="font-['Cormorant_Garamond',Georgia,serif] text-2xl font-semibold text-[#1C1C1E] mb-7">Reservation Details</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wide mb-1.5">Full Name *</label>
                      <input {...register('name')} placeholder="Chiamaka Okafor" className="w-full px-4 py-3 bg-[#FAF7F2] border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#C9A84C]" />
                      {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wide mb-1.5">Phone Number *</label>
                      <input {...register('phone')} type="tel" placeholder="0803 000 0000" className="w-full px-4 py-3 bg-[#FAF7F2] border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#C9A84C]" />
                      {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>}
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wide mb-1.5">Email (Optional)</label>
                      <input {...register('email')} type="email" placeholder="you@email.com" className="w-full px-4 py-3 bg-[#FAF7F2] border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#C9A84C]" />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wide mb-1.5">Date *</label>
                      <input {...register('date')} type="date" min={today} className="w-full px-4 py-3 bg-[#FAF7F2] border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#C9A84C]" />
                      {errors.date && <p className="text-red-500 text-xs mt-1">{errors.date.message}</p>}
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wide mb-1.5">Time *</label>
                      <select {...register('time')} className="w-full px-4 py-3 bg-[#FAF7F2] border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#C9A84C] text-gray-700">
                        <option value="">Select time</option>
                        {TIME_SLOTS.map(t => <option key={t} value={t}>{t}</option>)}
                      </select>
                      {errors.time && <p className="text-red-500 text-xs mt-1">{errors.time.message}</p>}
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wide mb-1.5">Number of Guests *</label>
                      <input {...register('guests')} type="number" min={1} max={50} className="w-full px-4 py-3 bg-[#FAF7F2] border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#C9A84C]" />
                      {errors.guests && <p className="text-red-500 text-xs mt-1">{errors.guests.message}</p>}
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wide mb-1.5">Seating Preference</label>
                      <div className="flex gap-2">
                        {(['Indoor', 'Outdoor', 'VIP'] as const).map(s => (
                          <label key={s} className="flex-1 cursor-pointer">
                            <input {...register('seating')} type="radio" value={s} className="sr-only" />
                            <span className="block text-center py-2.5 rounded-xl border border-gray-200 text-sm cursor-pointer hover:border-[#C9A84C] transition-colors text-gray-600">
                              {s === 'VIP' ? '⭐ VIP' : s}
                            </span>
                          </label>
                        ))}
                      </div>
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wide mb-1.5">Special Occasion</label>
                      <select {...register('occasion')} className="w-full px-4 py-3 bg-[#FAF7F2] border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#C9A84C] text-gray-700">
                        <option value="">None / Regular dining</option>
                        <option value="Birthday">🎂 Birthday</option>
                        <option value="Anniversary">💍 Anniversary</option>
                        <option value="Owambe / Party">🎉 Owambe / Party</option>
                        <option value="Business Dinner">🤝 Business Dinner</option>
                        <option value="Graduation">🎓 Graduation</option>
                        <option value="Proposal">💎 Proposal</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wide mb-1.5">Special Requests</label>
                      <textarea {...register('requests')} placeholder="Dietary needs, wheelchair access, surprise setup, extra pepper…" rows={3} className="w-full px-4 py-3 bg-[#FAF7F2] border border-gray-200 rounded-xl text-sm resize-none focus:outline-none focus:border-[#C9A84C]" />
                    </div>
                  </div>
                  <button type="submit" disabled={isSubmitting} className="mt-6 w-full py-4 bg-[#C9A84C] text-[#1C1C1E] font-bold text-sm rounded-full hover:bg-[#A08030] transition-colors disabled:opacity-60">
                    {isSubmitting ? 'Confirming…' : 'Confirm Reservation'}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  )
}
