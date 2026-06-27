'use client'
import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle, CreditCard, Banknote, Truck, Store, ArrowLeft, Package, MessageCircle } from 'lucide-react'
import { toast } from 'sonner'
import { useCartStore } from '@/store/cart-store'
import { useNotificationStore } from '@/store/notification-store'
import { formatNGN, generateOrderId } from '@/lib/utils'
import { LAGOS_AREAS, CONTACT_INFO } from '@/lib/constants'
import type { Order } from '@/types'

const schema = z.object({
  firstName: z.string().min(2, 'First name required'),
  lastName: z.string().min(2, 'Last name required'),
  phone: z.string().min(10, 'Valid Nigerian phone number required (e.g. 0803 000 0000)'),
  email: z.string().email('Valid email required').optional().or(z.literal('')),
  orderType: z.enum(['delivery', 'pickup']),
  area: z.string().optional(),
  address: z.string().optional(),
  landmark: z.string().optional(),
  paymentMethod: z.enum(['card', 'transfer', 'cash']),
  cardNumber: z.string().optional(),
  expiry: z.string().optional(),
  cvv: z.string().optional(),
  notes: z.string().optional(),
})
type FormData = z.infer<typeof schema>

const STATUS_STEPS = [
  { label: 'Order Placed', icon: CheckCircle },
  { label: 'Preparing', icon: Package },
  { label: 'Out for Delivery', icon: Truck },
  { label: 'Delivered', icon: CheckCircle },
]

export default function CheckoutPage() {
  const { items, subtotal, deliveryFee, tax, total, promoDiscount, clearCart } = useCartStore()
  const { addOrderNotification } = useNotificationStore()
  const [hydrated, setHydrated] = useState(false)
  const [orderPlaced, setOrderPlaced] = useState(false)
  const [orderId, setOrderId] = useState('')
  const [orderTotal, setOrderTotal] = useState(0)
  const [customerName, setCustomerName] = useState('')

  useEffect(() => { useCartStore.persist.rehydrate(); setHydrated(true) }, [])

  const { register, handleSubmit, watch, formState: { errors, isSubmitting } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { orderType: 'delivery', paymentMethod: 'cash' },
  })
  const orderType = watch('orderType')
  const paymentMethod = watch('paymentMethod')

  const onSubmit = async (data: FormData) => {
    await new Promise(r => setTimeout(r, 1500))
    const id = generateOrderId()
    const tot = total()
    const name = `${data.firstName} ${data.lastName}`
    setOrderId(id)
    setOrderTotal(tot)
    setCustomerName(name)

    // Create order and push to notification store (simulates restaurant receiving it)
    const newOrder: Order = {
      id,
      customer: name,
      phone: data.phone,
      items: items.map(i => i.name),
      total: Math.round(tot),
      status: 'new',
      time: new Date().toLocaleTimeString('en-NG', { hour: '2-digit', minute: '2-digit' }),
      type: data.orderType === 'delivery' ? 'delivery' : data.orderType === 'pickup' ? 'pickup' : 'dine-in',
      area: data.area,
      createdAt: new Date(),
    }
    addOrderNotification(newOrder)

    setOrderPlaced(true)
    clearCart()
    toast.success('🎉 Order sent to Naija Kitchen! Preparing now…')
  }

  const sub = subtotal()
  const fee = deliveryFee()
  const taxes = tax()
  const tot = total()

  if (!hydrated) return null

  if (items.length === 0 && !orderPlaced) {
    return (
      <div className="min-h-screen bg-[#FAF7F2] pt-20 flex items-center justify-center">
        <div className="text-center">
          <p className="text-5xl mb-4">🍲</p>
          <h2 className="font-['Cormorant_Garamond',Georgia,serif] text-3xl font-semibold text-[#1C1C1E] mb-3">Your cart is empty</h2>
          <Link href="/menu" className="text-[#C9A84C] hover:underline text-sm">Browse our menu →</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#FAF7F2] pt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <AnimatePresence mode="wait">
          {orderPlaced ? (
            <motion.div key="success" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="max-w-xl mx-auto">
              <div className="bg-white rounded-3xl p-8 shadow-sm text-center mb-6">
                <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle size={44} className="text-green-500" />
                </div>
                <h1 className="font-['Cormorant_Garamond',Georgia,serif] text-3xl font-semibold text-[#1C1C1E] mb-2">Order Confirmed! 🎉</h1>
                <p className="text-gray-500 mb-1">Your order has been sent to Naija Kitchen.</p>
                <p className="text-gray-400 text-sm mb-4">Our kitchen team has been notified and is preparing your meal.</p>
                <p className="text-[#C9A84C] font-bold text-xl mb-6">{orderId}</p>

                {/* Status steps */}
                <div className="flex items-center justify-between mb-8 px-2">
                  {STATUS_STEPS.map((step, i) => (
                    <div key={step.label} className="flex flex-col items-center gap-1 flex-1 relative">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center z-10 ${i === 0 ? 'bg-green-500 text-white' : i === 1 ? 'bg-[#C9A84C] text-white' : 'bg-gray-100 text-gray-400'}`}>
                        <step.icon size={14} />
                      </div>
                      {i < STATUS_STEPS.length - 1 && (
                        <div className={`absolute top-4 left-1/2 w-full h-0.5 ${i < 1 ? 'bg-[#C9A84C]' : 'bg-gray-200'}`} />
                      )}
                      <span className="text-xs text-gray-500 mt-1 text-center leading-tight">{step.label}</span>
                    </div>
                  ))}
                </div>

                <div className="bg-[#FAF7F2] rounded-2xl p-4 text-left mb-4 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Customer</span>
                    <span className="font-semibold text-[#1C1C1E]">{customerName}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Estimated time</span>
                    <span className="font-semibold text-[#1C1C1E]">30–45 minutes</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Order total</span>
                    <span className="font-bold text-[#C9A84C]">{formatNGN(orderTotal)}</span>
                  </div>
                </div>

                {/* WhatsApp CTA */}
                <a
                  href={`https://wa.me/${CONTACT_INFO.whatsapp}?text=Hi! I just placed order ${orderId}. Please confirm.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-3 bg-green-500 text-white text-sm font-semibold rounded-full hover:bg-green-600 transition-colors mb-3"
                >
                  <MessageCircle size={16} />
                  Confirm via WhatsApp
                </a>

                <div className="flex gap-3">
                  <Link href="/menu" className="flex-1 py-3 border border-gray-200 text-[#1C1C1E] text-sm font-semibold rounded-full hover:bg-gray-50 transition-colors text-center">
                    Order Again
                  </Link>
                  <Link href="/dashboard-preview" className="flex-1 py-3 bg-[#1C1C1E] text-white text-sm font-semibold rounded-full hover:bg-[#C9A84C] hover:text-[#1C1C1E] transition-colors text-center">
                    View Dashboard
                  </Link>
                </div>
              </div>

              {/* Demo note */}
              <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 text-center">
                <p className="text-xs text-amber-700 font-medium">🎯 Demo: Open the <Link href="/dashboard-preview" className="underline font-bold">Admin Dashboard</Link> to see this order appear in real-time with a notification.</p>
              </div>
            </motion.div>
          ) : (
            <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <div className="flex items-center gap-4 mb-8">
                <Link href="/cart" className="flex items-center gap-2 text-gray-500 hover:text-[#1C1C1E] transition-colors text-sm">
                  <ArrowLeft size={16} /> Back to Cart
                </Link>
              </div>

              <h1 className="font-['Cormorant_Garamond',Georgia,serif] text-4xl md:text-5xl font-semibold text-[#1C1C1E] mb-8">Checkout</h1>

              <form onSubmit={handleSubmit(onSubmit)}>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  <div className="lg:col-span-2 space-y-6">

                    {/* Customer Info */}
                    <div className="bg-white rounded-2xl p-6 shadow-sm">
                      <h2 className="font-semibold text-[#1C1C1E] mb-5">Your Information</h2>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wide mb-1.5">First Name *</label>
                          <input {...register('firstName')} placeholder="Emeka" className="w-full px-4 py-3 bg-[#FAF7F2] border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#C9A84C]" />
                          {errors.firstName && <p className="text-red-500 text-xs mt-1">{errors.firstName.message}</p>}
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wide mb-1.5">Last Name *</label>
                          <input {...register('lastName')} placeholder="Okafor" className="w-full px-4 py-3 bg-[#FAF7F2] border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#C9A84C]" />
                          {errors.lastName && <p className="text-red-500 text-xs mt-1">{errors.lastName.message}</p>}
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
                      </div>
                    </div>

                    {/* Order Type */}
                    <div className="bg-white rounded-2xl p-6 shadow-sm">
                      <h2 className="font-semibold text-[#1C1C1E] mb-5">Delivery or Pickup?</h2>
                      <div className="grid grid-cols-2 gap-4 mb-5">
                        {([
                          { value: 'delivery', label: 'Delivery', icon: Truck, desc: 'To your location' },
                          { value: 'pickup', label: 'Pickup', icon: Store, desc: 'Collect at restaurant' },
                        ] as const).map(({ value, label, icon: Icon, desc }) => (
                          <label key={value} className="cursor-pointer">
                            <input {...register('orderType')} type="radio" value={value} className="sr-only" />
                            <div className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all ${orderType === value ? 'border-[#C9A84C] bg-[#C9A84C]/5' : 'border-gray-200 hover:border-gray-300'}`}>
                              <Icon size={22} className={orderType === value ? 'text-[#C9A84C]' : 'text-gray-400'} />
                              <span className={`font-semibold text-sm ${orderType === value ? 'text-[#1C1C1E]' : 'text-gray-600'}`}>{label}</span>
                              <span className="text-xs text-gray-400">{desc}</span>
                            </div>
                          </label>
                        ))}
                      </div>

                      {orderType === 'delivery' && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wide mb-1.5">Area / Neighbourhood *</label>
                            <select {...register('area')} className="w-full px-4 py-3 bg-[#FAF7F2] border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#C9A84C] text-gray-700">
                              <option value="">Select area</option>
                              {LAGOS_AREAS.map(a => <option key={a} value={a}>{a}</option>)}
                            </select>
                          </div>
                          <div>
                            <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wide mb-1.5">Street Address</label>
                            <input {...register('address')} placeholder="12 Admiralty Way" className="w-full px-4 py-3 bg-[#FAF7F2] border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#C9A84C]" />
                          </div>
                          <div className="sm:col-span-2">
                            <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wide mb-1.5">Landmark (helps our rider)</label>
                            <input {...register('landmark')} placeholder="e.g. Beside Chicken Republic, opposite Zenith Bank" className="w-full px-4 py-3 bg-[#FAF7F2] border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#C9A84C]" />
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Payment */}
                    <div className="bg-white rounded-2xl p-6 shadow-sm">
                      <h2 className="font-semibold text-[#1C1C1E] mb-5">Payment Method</h2>
                      <div className="grid grid-cols-3 gap-3 mb-5">
                        {([
                          { value: 'cash', label: 'Pay on Delivery', icon: Banknote },
                          { value: 'transfer', label: 'Bank Transfer', icon: Banknote },
                          { value: 'card', label: 'Card', icon: CreditCard },
                        ] as const).map(({ value, label, icon: Icon }) => (
                          <label key={value} className="cursor-pointer">
                            <input {...register('paymentMethod')} type="radio" value={value} className="sr-only" />
                            <div className={`flex flex-col items-center gap-1.5 p-3 rounded-xl border-2 transition-all text-center ${paymentMethod === value ? 'border-[#C9A84C] bg-[#C9A84C]/5' : 'border-gray-200'}`}>
                              <Icon size={18} className={paymentMethod === value ? 'text-[#C9A84C]' : 'text-gray-400'} />
                              <span className="text-xs font-medium">{label}</span>
                            </div>
                          </label>
                        ))}
                      </div>

                      {paymentMethod === 'cash' && (
                        <div className="bg-green-50 rounded-xl p-4 text-sm text-green-700">
                          💵 Please have exact change ready. Our rider will collect payment on delivery.
                        </div>
                      )}
                      {paymentMethod === 'transfer' && (
                        <div className="bg-blue-50 rounded-xl p-4 text-sm text-blue-700 space-y-1">
                          <p className="font-semibold">Bank Transfer Details:</p>
                          <p>Bank: Naija Kitchen — GTBank</p>
                          <p>Account No: <strong>0123456789</strong></p>
                          <p>Use your order ID as payment reference.</p>
                        </div>
                      )}
                      {paymentMethod === 'card' && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div className="sm:col-span-2">
                            <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wide mb-1.5">Card Number</label>
                            <input {...register('cardNumber')} placeholder="4242 4242 4242 4242" maxLength={19} className="w-full px-4 py-3 bg-[#FAF7F2] border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#C9A84C]" />
                          </div>
                          <div>
                            <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wide mb-1.5">Expiry</label>
                            <input {...register('expiry')} placeholder="MM / YY" className="w-full px-4 py-3 bg-[#FAF7F2] border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#C9A84C]" />
                          </div>
                          <div>
                            <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wide mb-1.5">CVV</label>
                            <input {...register('cvv')} placeholder="•••" maxLength={4} type="password" className="w-full px-4 py-3 bg-[#FAF7F2] border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#C9A84C]" />
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Notes */}
                    <div className="bg-white rounded-2xl p-6 shadow-sm">
                      <h2 className="font-semibold text-[#1C1C1E] mb-4">Special Instructions</h2>
                      <textarea {...register('notes')} placeholder="e.g. Extra pepper, no onion, extra soup, call on arrival…" rows={3} className="w-full px-4 py-3 bg-[#FAF7F2] border border-gray-200 rounded-xl text-sm resize-none focus:outline-none focus:border-[#C9A84C]" />
                    </div>
                  </div>

                  {/* Summary */}
                  <div>
                    <div className="bg-white rounded-2xl p-6 shadow-sm sticky top-24">
                      <h2 className="font-['Cormorant_Garamond',Georgia,serif] text-xl font-semibold text-[#1C1C1E] mb-5">Order Summary</h2>
                      <div className="space-y-3 mb-5">
                        {items.map(item => (
                          <div key={item.id} className="flex gap-3">
                            <div className="relative w-12 h-12 rounded-lg overflow-hidden shrink-0">
                              <Image src={item.image} alt={item.name} fill className="object-cover" sizes="48px" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-xs font-semibold text-[#1C1C1E] truncate">{item.name}</p>
                              <p className="text-xs text-gray-400">×{item.quantity}</p>
                            </div>
                            <span className="text-xs font-bold text-[#C9A84C] shrink-0">{formatNGN(item.price * item.quantity)}</span>
                          </div>
                        ))}
                      </div>
                      <div className="border-t border-gray-100 pt-4 space-y-2 mb-5">
                        <div className="flex justify-between text-sm text-gray-600"><span>Subtotal</span><span>{formatNGN(sub)}</span></div>
                        {promoDiscount > 0 && <div className="flex justify-between text-sm text-green-600"><span>Discount</span><span>-{formatNGN(sub * promoDiscount)}</span></div>}
                        <div className="flex justify-between text-sm text-gray-600"><span>Delivery</span><span>{fee === 0 ? <span className="text-green-600">Free</span> : formatNGN(fee)}</span></div>
                        <div className="flex justify-between text-sm text-gray-600"><span>VAT (7.5%)</span><span>{formatNGN(taxes)}</span></div>
                      </div>
                      <div className="flex justify-between font-bold text-[#1C1C1E] text-lg border-t border-gray-100 pt-4 mb-6">
                        <span>Total</span><span className="text-[#C9A84C]">{formatNGN(tot)}</span>
                      </div>
                      <button type="submit" disabled={isSubmitting} className="w-full py-4 bg-[#C9A84C] text-[#1C1C1E] font-bold text-sm rounded-full hover:bg-[#A08030] transition-colors disabled:opacity-60">
                        {isSubmitting ? 'Placing Order…' : `Place Order — ${formatNGN(tot)}`}
                      </button>

                      {/* Promo hint */}
                      <p className="text-xs text-gray-400 text-center mt-3">
                        Have a promo code? Apply it in the <Link href="/cart" className="text-[#C9A84C] underline">cart</Link>.
                      </p>
                    </div>
                  </div>
                </div>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
