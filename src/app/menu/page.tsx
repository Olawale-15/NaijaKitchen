'use client'
import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Search, SlidersHorizontal, X } from 'lucide-react'
import FoodCard from '@/components/menu/FoodCard'
import { menuItems } from '@/data/menu'
import { MENU_CATEGORIES, SORT_OPTIONS } from '@/lib/constants'

export default function MenuPage() {
  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState<string>('All')
  const [sortBy, setSortBy] = useState('popular')

  const filtered = useMemo(() => {
    let items = [...menuItems]
    if (search) {
      const q = search.toLowerCase()
      items = items.filter(i => i.name.toLowerCase().includes(q) || i.description.toLowerCase().includes(q) || i.category.toLowerCase().includes(q) || i.tags.some(t => t.toLowerCase().includes(q)))
    }
    if (activeCategory !== 'All') items = items.filter(i => i.category === activeCategory)
    switch (sortBy) {
      case 'price-asc': items.sort((a, b) => a.price - b.price); break
      case 'price-desc': items.sort((a, b) => b.price - a.price); break
      case 'rating': items.sort((a, b) => b.rating - a.rating); break
      case 'prep-time': items.sort((a, b) => a.preparationTime - b.preparationTime); break
      default: items.sort((a, b) => b.reviewCount - a.reviewCount)
    }
    return items
  }, [search, activeCategory, sortBy])

  return (
    <div className="min-h-screen bg-[#FAF7F2] pt-20">
      <div className="bg-[#1C1C1E] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-[#C9A84C] text-sm font-semibold uppercase tracking-[0.2em] mb-3">Explore</p>
          <h1 className="font-['Cormorant_Garamond',Georgia,serif] text-5xl md:text-6xl font-semibold text-white">Our Menu</h1>
          <p className="mt-4 text-white/50 max-w-xl mx-auto">From Amala & Ewedu to Party Jollof — authentic Nigerian cooking made with love and fresh ingredients.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input type="text" placeholder="Search Jollof, Egusi, Suya, Amala…" value={search} onChange={e => setSearch(e.target.value)} className="w-full pl-11 pr-10 py-3 bg-white border border-gray-200 rounded-full text-sm focus:outline-none focus:border-[#C9A84C] shadow-sm" />
            {search && <button onClick={() => setSearch('')} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"><X size={15} /></button>}
          </div>
          <div className="flex items-center gap-2">
            <SlidersHorizontal size={16} className="text-gray-500" />
            <select value={sortBy} onChange={e => setSortBy(e.target.value)} className="py-3 px-4 bg-white border border-gray-200 rounded-full text-sm focus:outline-none focus:border-[#C9A84C] shadow-sm text-gray-700">
              {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          </div>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-3 mb-8">
          {MENU_CATEGORIES.map(cat => (
            <button key={cat} onClick={() => setActiveCategory(cat)} className={`shrink-0 px-5 py-2 rounded-full text-sm font-medium transition-all ${activeCategory === cat ? 'bg-[#1C1C1E] text-white' : 'bg-white border border-gray-200 text-gray-600 hover:border-[#C9A84C] hover:text-[#C9A84C]'}`}>
              {cat}
            </button>
          ))}
        </div>

        <p className="text-sm text-gray-500 mb-6">
          {filtered.length} dish{filtered.length !== 1 ? 'es' : ''} found
          {activeCategory !== 'All' && ` in ${activeCategory}`}
          {search && ` for "${search}"`}
        </p>

        {filtered.length === 0 ? (
          <div className="text-center py-24">
            <p className="text-4xl mb-4">🍲</p>
            <p className="font-semibold text-[#1C1C1E] text-lg">No dishes found</p>
            <p className="text-gray-500 mt-1 text-sm">Try searching for Jollof, Egusi, Suya, or Amala</p>
            <button onClick={() => { setSearch(''); setActiveCategory('All') }} className="mt-4 px-6 py-2.5 bg-[#1C1C1E] text-white text-sm rounded-full hover:bg-[#C9A84C] hover:text-[#1C1C1E] transition-colors">
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((item, i) => (
              <motion.div key={item.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: Math.min(i * 0.05, 0.4) }}>
                <FoodCard item={item} />
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
