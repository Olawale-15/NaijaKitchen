'use client'
import { useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Plus, Minus, Trash2, ShoppingBag } from 'lucide-react'
import { useCartStore } from '@/store/cart-store'
import { formatNGN } from '@/lib/utils'

export default function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, subtotal, total, itemCount } = useCartStore()

  useEffect(() => { useCartStore.persist.rehydrate() }, [])

  const sub = subtotal()
  const tot = total()
  const count = itemCount()

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[200]">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={closeCart} className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
          <motion.div initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', damping: 30, stiffness: 300 }} className="absolute right-0 top-0 bottom-0 w-full sm:w-[420px] bg-[#FAF7F2] flex flex-col shadow-2xl">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <div>
                <h2 className="font-['Cormorant_Garamond',Georgia,serif] text-2xl font-semibold text-[#1C1C1E]">Your Order</h2>
                <p className="text-sm text-gray-500">{count} item{count !== 1 ? 's' : ''}</p>
              </div>
              <button onClick={closeCart} className="w-9 h-9 bg-white rounded-full flex items-center justify-center shadow hover:bg-gray-100 transition-colors">
                <X size={18} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center gap-4">
                  <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center">
                    <ShoppingBag size={32} className="text-gray-400" />
                  </div>
                  <div>
                    <p className="font-semibold text-[#1C1C1E] text-lg">Your cart is empty</p>
                    <p className="text-sm text-gray-500 mt-1">Add Jollof, Amala, Suya…</p>
                  </div>
                  <button onClick={closeCart} className="mt-2 px-6 py-2.5 bg-[#1C1C1E] text-white text-sm font-medium rounded-full hover:bg-[#C9A84C] hover:text-[#1C1C1E] transition-colors">
                    Browse Menu
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {items.map(item => (
                    <div key={item.id} className="flex gap-4 bg-white rounded-xl p-3 shadow-sm">
                      <div className="relative w-16 h-16 rounded-lg overflow-hidden shrink-0">
                        <Image src={item.image} alt={item.name} fill className="object-cover" sizes="64px" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold text-sm text-[#1C1C1E] truncate">{item.name}</h4>
                        {item.selectedExtras.length > 0 && (
                          <p className="text-xs text-gray-400 mt-0.5">+ {item.selectedExtras.map(e => e.name).join(', ')}</p>
                        )}
                        <div className="flex items-center justify-between mt-2">
                          <div className="flex items-center gap-2">
                            <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="w-6 h-6 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors">
                              <Minus size={10} />
                            </button>
                            <span className="text-sm font-semibold w-4 text-center">{item.quantity}</span>
                            <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="w-6 h-6 rounded-full bg-[#1C1C1E] text-white hover:bg-[#C9A84C] flex items-center justify-center transition-colors">
                              <Plus size={10} />
                            </button>
                          </div>
                          <span className="text-sm font-bold text-[#C9A84C]">
                            {formatNGN((item.price + item.selectedExtras.reduce((s, e) => s + e.price, 0)) * item.quantity)}
                          </span>
                        </div>
                      </div>
                      <button onClick={() => removeItem(item.id)} className="text-gray-400 hover:text-red-500 transition-colors self-start mt-1">
                        <Trash2 size={15} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t border-gray-200 p-6 bg-white">
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>Subtotal</span><span>{formatNGN(sub)}</span>
                  </div>
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>Delivery</span>
                    <span className={sub >= 15000 ? 'text-green-600' : ''}>{sub >= 15000 ? 'Free' : formatNGN(1500)}</span>
                  </div>
                </div>
                <div className="flex justify-between font-bold text-[#1C1C1E] text-lg mb-4">
                  <span>Total</span><span>{formatNGN(tot)}</span>
                </div>
                <Link href="/checkout" onClick={closeCart} className="block w-full py-3.5 bg-[#C9A84C] text-[#1C1C1E] font-bold text-sm text-center rounded-full hover:bg-[#A08030] transition-colors">
                  Proceed to Checkout
                </Link>
                <Link href="/cart" onClick={closeCart} className="block w-full py-2.5 text-center text-sm text-gray-500 hover:text-[#1C1C1E] transition-colors mt-2">
                  View Full Cart
                </Link>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
