'use client'
import { create } from 'zustand'
import type { Notification, Order, Reservation } from '@/types'

interface NotificationStore {
  notifications: Notification[]
  orders: Order[]
  reservations: Reservation[]
  unreadCount: () => number

  addOrderNotification: (order: Order) => void
  addReservationNotification: (res: Reservation) => void
  markAllRead: () => void
  markRead: (id: string) => void
  clearNotifications: () => void
}

const seedOrders: Order[] = [
  {
    id: 'NK-A4KX92', customer: 'Chiamaka Obi', phone: '0803 924 0011',
    items: ['Party Jollof Rice', 'Peppered Chicken (Half)', 'Chapman'],
    total: 8200, status: 'delivered', time: '7:42 PM', type: 'dine-in',
    createdAt: new Date(Date.now() - 1000 * 60 * 55),
  },
  {
    id: 'NK-BJ7L01', customer: 'Emeka Nwosu', phone: '0806 111 2233',
    items: ['Amala, Ewedu & Gbegiri', 'Goat Meat Pepper Soup'],
    total: 12500, status: 'preparing', time: '8:15 PM', type: 'delivery', area: 'Lekki Phase 1',
    createdAt: new Date(Date.now() - 1000 * 60 * 22),
  },
  {
    id: 'NK-CM3P44', customer: 'Fatima Bello', phone: '0705 345 6789',
    items: ['Ofada Rice & Ayamase', 'Small Chops Platter', 'Zobo Drink'],
    total: 16700, status: 'ready', time: '8:30 PM', type: 'pickup',
    createdAt: new Date(Date.now() - 1000 * 60 * 8),
  },
  {
    id: 'NK-DT9Q87', customer: 'Adeola Fashola', phone: '0812 987 6543',
    items: ['Suya Platter', 'Fried Rice + Chicken', 'Bottled Water x2'],
    total: 13500, status: 'pending', time: '8:45 PM', type: 'dine-in',
    createdAt: new Date(Date.now() - 1000 * 60 * 3),
  },
]

const seedReservations: Reservation[] = [
  {
    id: 'R-001', name: 'Chief Adeyemi Balogun', email: 'adeyemi@example.com', phone: '0802 000 1111',
    date: '2024-07-15', time: '7:30 PM', guests: 8, seating: 'VIP', occasion: 'Birthday',
    status: 'confirmed', createdAt: new Date(Date.now() - 1000 * 60 * 120),
  },
  {
    id: 'R-002', name: 'Mrs. Ngozi Okonkwo', email: 'ngozi@example.com', phone: '0803 111 2222',
    date: '2024-07-15', time: '8:00 PM', guests: 4, seating: 'Indoor', occasion: 'Anniversary',
    status: 'confirmed', createdAt: new Date(Date.now() - 1000 * 60 * 90),
  },
  {
    id: 'R-003', name: 'Tunde Bakare', email: 'tunde@example.com', phone: '0705 222 3333',
    date: '2024-07-16', time: '7:00 PM', guests: 12, seating: 'VIP', occasion: 'Business Dinner',
    status: 'pending', createdAt: new Date(Date.now() - 1000 * 60 * 30),
  },
]

const seedNotifications: Notification[] = [
  {
    id: 'n1', type: 'order', read: true,
    title: 'New Order — NK-A4KX92',
    message: 'Chiamaka Obi ordered Jollof Rice + Peppered Chicken. Total: ₦8,200',
    createdAt: new Date(Date.now() - 1000 * 60 * 55),
  },
  {
    id: 'n2', type: 'reservation', read: true,
    title: 'VIP Reservation — 8 Guests',
    message: 'Chief Adeyemi Balogun booked VIP table for birthday on July 15 at 7:30 PM',
    createdAt: new Date(Date.now() - 1000 * 60 * 90),
  },
  {
    id: 'n3', type: 'order', read: false,
    title: 'New Order — NK-BJ7L01',
    message: 'Emeka Nwosu ordered Amala & Ewedu + Goat Meat Pepper Soup. Delivery to Lekki.',
    createdAt: new Date(Date.now() - 1000 * 60 * 22),
  },
  {
    id: 'n4', type: 'order', read: false,
    title: 'New Order — NK-DT9Q87',
    message: 'Adeola Fashola ordered Suya Platter + Fried Rice. Dine-in table for 2.',
    createdAt: new Date(Date.now() - 1000 * 60 * 3),
  },
]

export const useNotificationStore = create<NotificationStore>()((set, get) => ({
  notifications: seedNotifications,
  orders: seedOrders,
  reservations: seedReservations,

  unreadCount: () => get().notifications.filter(n => !n.read).length,

  addOrderNotification: (order) => {
    const notification: Notification = {
      id: `n-${Date.now()}`,
      type: 'order',
      title: `🛒 New Order — ${order.id}`,
      message: `${order.customer} ordered ${order.items.slice(0, 2).join(', ')}${order.items.length > 2 ? ` +${order.items.length - 2} more` : ''}. Total: ₦${order.total.toLocaleString()}`,
      read: false,
      createdAt: new Date(),
    }
    set(state => ({
      notifications: [notification, ...state.notifications],
      orders: [order, ...state.orders],
    }))
  },

  addReservationNotification: (res) => {
    const notification: Notification = {
      id: `n-${Date.now()}`,
      type: 'reservation',
      title: `📅 New Reservation — ${res.seating} Table`,
      message: `${res.name} booked ${res.seating} seating for ${res.guests} guest${res.guests > 1 ? 's' : ''} on ${res.date} at ${res.time}${res.occasion ? ` (${res.occasion})` : ''}`,
      read: false,
      createdAt: new Date(),
    }
    set(state => ({
      notifications: [notification, ...state.notifications],
      reservations: [res, ...state.reservations],
    }))
  },

  markRead: (id) =>
    set(state => ({ notifications: state.notifications.map(n => n.id === id ? { ...n, read: true } : n) })),

  markAllRead: () =>
    set(state => ({ notifications: state.notifications.map(n => ({ ...n, read: true })) })),

  clearNotifications: () => set({ notifications: [] }),
}))
