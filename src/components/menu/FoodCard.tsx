'use client'
import { useState } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { ShoppingCart, Heart, Clock, Star, Eye } from 'lucide-react'
import { toast } from 'sonner'
import type { MenuItem } from '@/types'
import { useCartStore } from '@/store/cart-store'
import { formatNGN } from '@/lib/utils'
import SpicyBadge from '@/components/shared/SpicyBadge'
import DishDetailsModal from './DishDetailsModal'

export default function FoodCard({ item }: { item: MenuItem }) {
  const [liked, setLiked] = useState(false)
  const [modalOpen, setModalOpen] = useState(false)
  const { addItem } = useCartStore()

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation()
    addItem(item, 1)
    toast.success(`${item.name} added! 🍛`)
  }

  return (
    <>
      <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.25 }} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300 flex flex-col">
        <div className="relative h-52 overflow-hidden group cursor-pointer" onClick={() => setModalOpen(true)}>
          <Image src={item.image} alt={item.name} fill className="object-cover transition-transform duration-500 group-hover:scale-110" sizes="(max-width: 768px) 100vw, 33vw" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            {item.featured && <span className="bg-[#C9A84C] text-[#1C1C1E] text-xs font-bold px-2.5 py-1 rounded-full">Featured</span>}
            {item.tags[0] && <span className="bg-white/90 text-[#1C1C1E] text-xs font-medium px-2.5 py-1 rounded-full">{item.tags[0]}</span>}
          </div>

          <button onClick={e => { e.stopPropagation(); setLiked(!liked) }} className="absolute top-3 right-3 w-8 h-8 bg-white/90 rounded-full flex items-center justify-center hover:bg-white transition-colors">
            <Heart size={14} className={liked ? 'fill-red-500 text-red-500' : 'text-gray-500'} />
          </button>

          <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <div className="bg-white/90 text-[#1C1C1E] text-sm font-medium px-4 py-2 rounded-full flex items-center gap-2">
              <Eye size={14} /> View Details
            </div>
          </div>

          <div className="absolute bottom-3 left-3 flex items-center gap-1 text-white text-xs">
            <Clock size={12} /><span>{item.preparationTime} min</span>
          </div>
        </div>

        <div className="p-4 flex flex-col flex-1">
          <div className="flex items-start justify-between gap-2 mb-1.5">
            <h3 className="font-['Cormorant_Garamond',Georgia,serif] font-semibold text-[#1C1C1E] text-lg leading-tight cursor-pointer hover:text-[#C9A84C] transition-colors" onClick={() => setModalOpen(true)}>
              {item.name}
            </h3>
            <span className="text-[#C9A84C] font-bold text-lg shrink-0">{formatNGN(item.price)}</span>
          </div>

          <p className="text-gray-500 text-sm leading-relaxed line-clamp-2 mb-3 flex-1">{item.description}</p>

          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-1.5">
              <Star size={13} className="fill-[#C9A84C] text-[#C9A84C]" />
              <span className="text-sm font-semibold text-[#1C1C1E]">{item.rating}</span>
              <span className="text-xs text-gray-400">({item.reviewCount})</span>
            </div>
            {item.spicyLevel > 0 && <SpicyBadge level={item.spicyLevel} />}
          </div>

          <div className="flex gap-2">
            <button onClick={() => setModalOpen(true)} className="flex-1 py-2 border border-[#C9A84C] text-[#C9A84C] text-sm font-medium rounded-full hover:bg-[#C9A84C] hover:text-white transition-colors">
              Details
            </button>
            <button onClick={handleQuickAdd} className="flex-1 py-2 bg-[#1C1C1E] text-white text-sm font-medium rounded-full hover:bg-[#C9A84C] hover:text-[#1C1C1E] transition-colors flex items-center justify-center gap-2">
              <ShoppingCart size={14} /> Add
            </button>
          </div>
        </div>
      </motion.div>

      <DishDetailsModal item={item} open={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  )
}
