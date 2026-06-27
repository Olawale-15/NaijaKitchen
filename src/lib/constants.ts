export const DELIVERY_FEE = 1500
export const TAX_RATE = 0.075
export const FREE_DELIVERY_THRESHOLD = 15000

export const RESTAURANT_NAME = 'Naija Kitchen'
export const RESTAURANT_TAGLINE = 'Authentic Nigerian Meals, Delivered Fresh'

export const OPENING_HOURS = [
  { day: 'Monday – Friday', hours: '8:00 AM – 10:00 PM' },
  { day: 'Saturday', hours: '8:00 AM – 11:00 PM' },
  { day: 'Sunday', hours: '10:00 AM – 9:00 PM' },
]

export const CONTACT_INFO = {
  phone: '+2348058345211',
  whatsapp: '+2348160234656',
  email: 'hello@naijjakitchen.com',
  address: '14 Admiralty Way, Lekki Phase 1, Lagos',
}

export const SOCIAL_LINKS = {
  instagram: '#',
  facebook: '#',
  twitter: '#',
  tiktok: '#',
}

export const MENU_CATEGORIES = [
  'All',
  'Rice Dishes',
  'Soups',
  'Swallows',
  'Local Specials',
  'Grills & Protein',
  'Small Chops',
  'Breakfast',
  'Drinks',
  'Combos',
] as const

export const SORT_OPTIONS = [
  { label: 'Most Popular', value: 'popular' },
  { label: 'Price: Low to High', value: 'price-asc' },
  { label: 'Price: High to Low', value: 'price-desc' },
  { label: 'Highest Rated', value: 'rating' },
  { label: 'Fastest Prep', value: 'prep-time' },
] as const

export const TIME_SLOTS = [
  '12:00 PM', '12:30 PM', '1:00 PM', '1:30 PM',
  '2:00 PM', '2:30 PM', '3:00 PM', '5:00 PM',
  '5:30 PM', '6:00 PM', '6:30 PM', '7:00 PM',
  '7:30 PM', '8:00 PM', '8:30 PM', '9:00 PM',
]

export const LAGOS_AREAS = [
  'Lekki', 'Victoria Island', 'Ikoyi', 'Ajah', 'Sangotedo',
  'Yaba', 'Surulere', 'Ikeja', 'Maryland', 'Gbagada',
  'Ogudu', 'Ojodu Berger', 'Magodo', 'Ketu', 'Mile 12',
  'Lagos Island', 'Apapa', 'Festac', 'Satellite Town', 'Other',
]
