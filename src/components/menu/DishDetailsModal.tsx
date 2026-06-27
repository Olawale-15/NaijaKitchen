'use client'
import { useState } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Plus, Minus, ShoppingCart, Clock, Star, ChefHat } from 'lucide-react'
import { toast } from 'sonner'
import type { MenuItem, Extra } from '@/types'
import { useCartStore } from '@/store/cart-store'
import { formatNGN } from '@/lib/utils'
import SpicyBadge from '@/components/shared/SpicyBadge'

export default function DishDetailsModal({ item, open, onClose }: { item: MenuItem; open: boolean; onClose: () => void }) {
  const [quantity, setQuantity] = useState(1)
  const [selectedExtras, setSelectedExtras] = useState<Extra[]>([])
  const [instructions, setInstructions] = useState('')
  const { addItem } = useCartStore()

  const toggleExtra = (extra: Extra) =>
    setSelectedExtras(prev => prev.some(e => e.id === extra.id) ? prev.filter(e => e.id !== extra.id) : [...prev, extra])

  const extrasTotal = selectedExtras.reduce((sum, e) => sum + e.price, 0)
  const lineTotal = (item.price + extrasTotal) * quantity

  const handleAdd = () => {
    addItem(item, quantity, selectedExtras, instructions)
    toast.success(`${item.name} added to cart! 🍛`)
    onClose()
    setQuantity(1); setSelectedExtras([]); setInstructions('')
  }

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-4">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
          <motion.div initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 60 }} transition={{ type: 'spring', damping: 25, stiffness: 300 }} className="relative bg-[#FAF7F2] rounded-t-3xl sm:rounded-3xl w-full sm:max-w-2xl max-h-[92vh] overflow-y-auto">
            <button onClick={onClose} className="absolute top-4 right-4 z-10 w-9 h-9 bg-white rounded-full flex items-center justify-center shadow-md hover:bg-gray-100 transition-colors">
              <X size={18} />
            </button>

            <div className="relative h-56 sm:h-72">
              <Image src={item.image} alt={item.name} fill className="object-cover rounded-t-3xl" sizes="(max-width: 768px) 100vw, 672px" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent rounded-t-3xl" />
              {item.featured && <span className="absolute top-4 left-4 bg-[#C9A84C] text-[#1C1C1E] text-xs font-bold px-3 py-1.5 rounded-full">Chef's Featured</span>}
            </div>

            <div className="p-6">
              <div className="flex items-start justify-between gap-4 mb-3">
                <h2 className="font-['Cormorant_Garamond',Georgia,serif] text-2xl sm:text-3xl font-semibold text-[#1C1C1E]">{item.name}</h2>
                <span className="text-[#C9A84C] font-bold text-2xl shrink-0">{formatNGN(item.price)}</span>
              </div>

              <div className="flex flex-wrap gap-3 mb-4">
                <div className="flex items-center gap-1.5 text-sm text-gray-600">
                  <Star size={13} className="fill-[#C9A84C] text-[#C9A84C]" />
                  <span className="font-semibold">{item.rating}</span>
                  <span className="text-gray-400">({item.reviewCount} reviews)</span>
                </div>
                <div className="flex items-center gap-1.5 text-sm text-gray-600">
                  <Clock size={13} /><span>{item.preparationTime} min</span>
                </div>
                {item.spicyLevel > 0 && <SpicyBadge level={item.spicyLevel} />}
              </div>

              {item.chef && (
                <div className="flex items-center gap-2 mb-4 text-sm text-[#C9A84C]">
                  <ChefHat size={14} /><span>{item.chef}</span>
                </div>
              )}

              <p className="text-gray-600 leading-relaxed mb-5">{item.description}</p>

              <div className="mb-5">
                <h4 className="font-semibold text-sm text-[#1C1C1E] mb-2">Ingredients</h4>
                <div className="flex flex-wrap gap-2">
                  {item.ingredients.map(ing => (
                    <span key={ing} className="bg-white border border-gray-200 text-gray-600 text-xs px-3 py-1 rounded-full">{ing}</span>
                  ))}
                </div>
              </div>

              {item.extras.length > 0 && (
                <div className="mb-5">
                  <h4 className="font-semibold text-sm text-[#1C1C1E] mb-3">Add Extras / Upgrades</h4>
                  <div className="space-y-2">
                    {item.extras.map(extra => {
                      const selected = selectedExtras.some(e => e.id === extra.id)
                      return (
                        <label key={extra.id} className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer transition-colors ${selected ? 'border-[#C9A84C] bg-[#C9A84C]/5' : 'border-gray-200 bg-white hover:border-gray-300'}`}>
                          <div className="flex items-center gap-3">
                            <div className={`w-4 h-4 rounded border-2 flex items-center justify-center ${selected ? 'border-[#C9A84C] bg-[#C9A84C]' : 'border-gray-300'}`}>
                              {selected && <div className="w-2 h-2 bg-white rounded-sm" />}
                            </div>
                            <span className="text-sm text-[#1C1C1E]">{extra.name}</span>
                          </div>
                          <span className="text-sm font-semibold text-[#C9A84C]">{extra.price > 0 ? `+${formatNGN(extra.price)}` : 'Free'}</span>
                          <input type="checkbox" className="sr-only" checked={selected} onChange={() => toggleExtra(extra)} />
                        </label>
                      )
                    })}
                  </div>
                </div>
              )}

              <div className="mb-6">
                <h4 className="font-semibold text-sm text-[#1C1C1E] mb-2">Special Instructions</h4>
                <textarea value={instructions} onChange={e => setInstructions(e.target.value)} placeholder="Extra pepper? No onion? Let us know…" className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-700 resize-none h-20 focus:outline-none focus:border-[#C9A84C] placeholder:text-gray-400" />
              </div>

              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-full px-2 py-1">
                  <button onClick={() => setQuantity(q => Math.max(1, q - 1))} className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors">
                    <Minus size={14} />
                  </button>
                  <span className="w-6 text-center font-semibold text-sm">{quantity}</span>
                  <button onClick={() => setQuantity(q => q + 1)} className="w-8 h-8 rounded-full bg-[#1C1C1E] text-white hover:bg-[#C9A84C] flex items-center justify-center transition-colors">
                    <Plus size={14} />
                  </button>
                </div>
                <button onClick={handleAdd} className="flex-1 bg-[#1C1C1E] text-white py-3 rounded-full font-semibold text-sm hover:bg-[#C9A84C] hover:text-[#1C1C1E] transition-colors flex items-center justify-center gap-2">
                  <ShoppingCart size={16} />
                  Add to Cart — {formatNGN(lineTotal)}
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
