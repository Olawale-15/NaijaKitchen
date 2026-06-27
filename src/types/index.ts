export interface MenuItem {
  id: string
  name: string
  slug: string
  description: string
  category: MenuCategory
  price: number
  rating: number
  reviewCount: number
  preparationTime: number
  image: string
  gallery: string[]
  ingredients: string[]
  tags: string[]
  featured: boolean
  spicyLevel: 0 | 1 | 2 | 3
  available: boolean
  extras: Extra[]
  calories?: number
  chef?: string
}

export type MenuCategory =
  | 'Rice Dishes'
  | 'Soups'
  | 'Swallows'
  | 'Local Specials'
  | 'Grills & Protein'
  | 'Small Chops'
  | 'Breakfast'
  | 'Drinks'
  | 'Combos'

export interface Extra {
  id: string
  name: string
  price: number
}

export interface CartItem extends MenuItem {
  quantity: number
  selectedExtras: Extra[]
  specialInstructions?: string
}

export interface Testimonial {
  id: string
  name: string
  role: string
  avatar: string
  content: string
  rating: number
  date: string
}

export interface Chef {
  id: string
  name: string
  title: string
  bio: string
  image: string
  speciality: string
  experience: number
  signature: string
}

export interface Reservation {
  id: string
  name: string
  email: string
  phone: string
  date: string
  time: string
  guests: number
  seating: 'Indoor' | 'Outdoor' | 'VIP'
  occasion?: string
  requests?: string
  status: 'confirmed' | 'pending' | 'cancelled'
  createdAt: Date
}

export interface Order {
  id: string
  customer: string
  phone?: string
  items: string[]
  total: number
  status: 'new' | 'pending' | 'preparing' | 'ready' | 'delivered' | 'cancelled'
  time: string
  type: 'dine-in' | 'delivery' | 'pickup'
  area?: string
  createdAt: Date
}

export interface Notification {
  id: string
  type: 'order' | 'reservation' | 'payment' | 'info'
  title: string
  message: string
  read: boolean
  createdAt: Date
}

export interface Offer {
  id: string
  title: string
  description: string
  discount: string
  image: string
  validUntil: string
  code?: string
  tag: string
}
