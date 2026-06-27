'use client'
import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { CartItem, MenuItem, Extra } from '@/types'
import { DELIVERY_FEE, TAX_RATE, FREE_DELIVERY_THRESHOLD } from '@/lib/constants'

interface CartStore {
  items: CartItem[]
  promoCode: string
  promoDiscount: number
  isOpen: boolean
  addItem: (item: MenuItem, quantity?: number, extras?: Extra[], instructions?: string) => void
  removeItem: (id: string) => void
  updateQuantity: (id: string, quantity: number) => void
  clearCart: () => void
  applyPromo: (code: string) => boolean
  toggleCart: () => void
  closeCart: () => void
  itemCount: () => number
  subtotal: () => number
  deliveryFee: () => number
  tax: () => number
  total: () => number
}

const VALID_PROMO_CODES: Record<string, number> = {
  OWAMBE: 0.1,
  NAIJA10: 0.1,
  SAVE15: 0.15,
  WELCOME: 0.1,
  JOLLOF: 0.05,
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      promoCode: '',
      promoDiscount: 0,
      isOpen: false,

      addItem: (item, quantity = 1, extras = [], instructions = '') => {
        set(state => {
          const existingIndex = state.items.findIndex(i => i.id === item.id)
          if (existingIndex >= 0) {
            const updated = [...state.items]
            updated[existingIndex] = { ...updated[existingIndex], quantity: updated[existingIndex].quantity + quantity }
            return { items: updated }
          }
          return { items: [...state.items, { ...item, quantity, selectedExtras: extras, specialInstructions: instructions }] }
        })
      },

      removeItem: (id) => set(state => ({ items: state.items.filter(i => i.id !== id) })),

      updateQuantity: (id, quantity) => {
        if (quantity <= 0) { get().removeItem(id); return }
        set(state => ({ items: state.items.map(i => i.id === id ? { ...i, quantity } : i) }))
      },

      clearCart: () => set({ items: [], promoCode: '', promoDiscount: 0 }),

      applyPromo: (code) => {
        const discount = VALID_PROMO_CODES[code.toUpperCase()]
        if (discount) { set({ promoCode: code.toUpperCase(), promoDiscount: discount }); return true }
        return false
      },

      toggleCart: () => set(state => ({ isOpen: !state.isOpen })),
      closeCart: () => set({ isOpen: false }),

      itemCount: () => get().items.reduce((sum, item) => sum + item.quantity, 0),

      subtotal: () => get().items.reduce((sum, item) => {
        const extrasTotal = item.selectedExtras.reduce((e, extra) => e + extra.price, 0)
        return sum + (item.price + extrasTotal) * item.quantity
      }, 0),

      deliveryFee: () => get().subtotal() >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE,
      tax: () => get().subtotal() * TAX_RATE,

      total: () => {
        const sub = get().subtotal()
        const discount = sub * get().promoDiscount
        return sub - discount + get().deliveryFee() + get().tax()
      },
    }),
    { name: 'naijjakitchen-cart', skipHydration: true }
  )
)
