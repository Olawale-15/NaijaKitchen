'use client'
import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Minus, Trash2, ShoppingBag, Tag, ChevronRight, ArrowLeft } from 'lucide-react'
import { toast } from 'sonner'
import { useCartStore } from '@/store/cart-store'
import { formatNGN } from '@/lib/utils'
import { FREE_DELIVERY_THRESHOLD } from '@/lib/constants'

export default function CartPage() {
  const { items, removeItem, updateQuantity, clearCart, subtotal, deliveryFee, tax, total, promoCode, promoDiscount, applyPromo } = useCartStore()
  const [promoInput, setPromoInput] = useState('')
  const [promoError, setPromoError] = useState('')
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => { useCartStore.persist.rehydrate(); setHydrated(true) }, [])

  const handlePromo = () => {
    if (!promoInput) return
    const ok = applyPromo(promoInput)
    if (ok) { toast.success(`Promo code applied!`); setPromoError('') }
    else setPromoError('Invalid code. Try: OWAMBE, NAIJA10, SAVE15, JOLLOF')
  }

  const sub = subtotal()
  const fee = deliveryFee()
  const taxes = tax()
  const tot = total()
  if (!hydrated) return null

  return (
    <div className="min-h-screen bg-[#FAF7F2] pt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex items-center gap-4 mb-8">
          <Link href="/menu" className="flex items-center gap-2 text-gray-500 hover:text-[#1C1C1E] transition-colors text-sm">
            <ArrowLeft size={16} /> Continue Shopping
          </Link>
        </div>

        <h1 className="font-['Cormorant_Garamond',Georgia,serif] text-4xl md:text-5xl font-semibold text-[#1C1C1E] mb-8">Your Cart</h1>

        {items.length === 0 ? (
          <div className="text-center py-24">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <ShoppingBag size={40} className="text-gray-300" />
            </div>
            <h2 className="font-['Cormorant_Garamond',Georgia,serif] text-3xl font-semibold text-[#1C1C1E] mb-3">Your cart is empty</h2>
            <p className="text-gray-500 mb-8">No Jollof Rice yet? Let's fix that 🍛</p>
            <Link href="/menu" className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#1C1C1E] text-white font-semibold text-sm rounded-full hover:bg-[#C9A84C] hover:text-[#1C1C1E] transition-colors">
              Browse Menu <ChevronRight size={16} />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart items */}
            <div className="lg:col-span-2">
              <div className="flex justify-between items-center mb-5">
                <p className="text-sm text-gray-500">{items.length} item{items.length !== 1 ? 's' : ''}</p>
                <button onClick={() => { clearCart(); toast.success('Cart cleared') }} className="text-xs text-red-400 hover:text-red-600 transition-colors">Clear All</button>
              </div>

              <div className="space-y-4">
                <AnimatePresence>
                  {items.map(item => {
                    const extrasTotal = item.selectedExtras.reduce((s, e) => s + e.price, 0)
                    const lineTotal = (item.price + extrasTotal) * item.quantity
                    return (
                      <motion.div key={item.id} layout initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, x: -40 }} className="bg-white rounded-2xl p-4 shadow-sm flex gap-4">
                        <div className="relative w-20 h-20 rounded-xl overflow-hidden shrink-0">
                          <Image src={item.image} alt={item.name} fill className="object-cover" sizes="80px" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <h3 className="font-semibold text-[#1C1C1E] text-sm">{item.name}</h3>
                              <p className="text-xs text-gray-400 mt-0.5">{item.category}</p>
                              {item.selectedExtras.length > 0 && <p className="text-xs text-gray-400 mt-0.5">+ {item.selectedExtras.map(e => e.name).join(', ')}</p>}
                              {item.specialInstructions && <p className="text-xs text-gray-400 mt-0.5 italic">Note: {item.specialInstructions}</p>}
                            </div>
                            <button onClick={() => { removeItem(item.id); toast.success('Item removed') }} className="text-gray-300 hover:text-red-500 transition-colors shrink-0">
                              <Trash2 size={16} />
                            </button>
                          </div>
                          <div className="flex items-center justify-between mt-3">
                            <div className="flex items-center gap-2 bg-[#FAF7F2] rounded-full px-2 py-1">
                              <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="w-6 h-6 rounded-full bg-white shadow-sm flex items-center justify-center hover:bg-gray-100 transition-colors">
                                <Minus size={11} />
                              </button>
                              <span className="text-sm font-semibold w-5 text-center">{item.quantity}</span>
                              <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="w-6 h-6 rounded-full bg-[#1C1C1E] text-white flex items-center justify-center hover:bg-[#C9A84C] transition-colors">
                                <Plus size={11} />
                              </button>
                            </div>
                            <span className="font-bold text-[#C9A84C]">{formatNGN(lineTotal)}</span>
                          </div>
                        </div>
                      </motion.div>
                    )
                  })}
                </AnimatePresence>
              </div>
            </div>

            {/* Summary */}
            <div>
              <div className="bg-white rounded-2xl p-6 shadow-sm sticky top-24">
                <h2 className="font-['Cormorant_Garamond',Georgia,serif] text-xl font-semibold text-[#1C1C1E] mb-5">Order Summary</h2>

                {/* Promo */}
                <div className="mb-5">
                  <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wide mb-2">Promo Code</label>
                  {promoCode ? (
                    <div className="flex items-center gap-2 bg-green-50 border border-green-200 rounded-xl px-3 py-2.5">
                      <Tag size={14} className="text-green-600" />
                      <span className="text-sm font-semibold text-green-700">{promoCode}</span>
                      <span className="ml-auto text-xs text-green-600">-{(promoDiscount * 100).toFixed(0)}%</span>
                    </div>
                  ) : (
                    <div className="flex gap-2">
                      <input type="text" value={promoInput} onChange={e => { setPromoInput(e.target.value); setPromoError('') }} placeholder="e.g. OWAMBE" className="flex-1 px-3 py-2.5 bg-[#FAF7F2] border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#C9A84C]" />
                      <button onClick={handlePromo} className="px-4 py-2.5 bg-[#1C1C1E] text-white text-xs font-semibold rounded-xl hover:bg-[#C9A84C] hover:text-[#1C1C1E] transition-colors">Apply</button>
                    </div>
                  )}
                  {promoError && <p className="text-red-500 text-xs mt-1">{promoError}</p>}
                </div>

                {/* Breakdown */}
                <div className="space-y-3 border-t border-gray-100 pt-4 mb-4">
                  <div className="flex justify-between text-sm text-gray-600"><span>Subtotal</span><span>{formatNGN(sub)}</span></div>
                  {promoDiscount > 0 && <div className="flex justify-between text-sm text-green-600"><span>Discount ({(promoDiscount * 100).toFixed(0)}%)</span><span>-{formatNGN(sub * promoDiscount)}</span></div>}
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>Delivery</span>
                    <span className={fee === 0 ? 'text-green-600 font-medium' : ''}>{fee === 0 ? 'Free' : formatNGN(fee)}</span>
                  </div>
                  {fee === 0 ? <p className="text-xs text-green-600">🎉 Free delivery on orders over {formatNGN(FREE_DELIVERY_THRESHOLD)}!</p> : <p className="text-xs text-gray-400">Add {formatNGN(FREE_DELIVERY_THRESHOLD - sub)} more for free delivery</p>}
                  <div className="flex justify-between text-sm text-gray-600"><span>VAT (7.5%)</span><span>{formatNGN(taxes)}</span></div>
                </div>

                <div className="flex justify-between font-bold text-[#1C1C1E] text-lg border-t border-gray-100 pt-4 mb-6">
                  <span>Total</span><span className="text-[#C9A84C]">{formatNGN(tot)}</span>
                </div>

                <Link href="/checkout" className="block w-full py-4 bg-[#C9A84C] text-[#1C1C1E] font-bold text-sm text-center rounded-full hover:bg-[#A08030] transition-colors">
                  Proceed to Checkout
                </Link>
                <Link href="/menu" className="block w-full py-3 text-center text-sm text-gray-500 hover:text-[#1C1C1E] transition-colors mt-2">
                  Continue Shopping
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
