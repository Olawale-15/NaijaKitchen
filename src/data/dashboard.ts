// Static seed data for dashboard display (live orders/reservations come from notification-store)
export const dashboardStats = {
  todayRevenue: 284600,
  weeklyRevenue: 1842000,
  monthlyRevenue: 7640000,
  totalOrders: 1247,
  todayOrders: 48,
  pendingOrders: 11,
  totalReservations: 318,
  todayReservations: 22,
  avgOrderValue: 6800,
  customerSatisfaction: 4.9,
}

export const topDishes = [
  { name: 'Party Jollof Rice', orders: 412, revenue: 1854000, trend: '+18%' },
  { name: 'Amala, Ewedu & Gbegiri', orders: 387, revenue: 1935000, trend: '+12%' },
  { name: 'Egusi Soup', orders: 341, revenue: 1875500, trend: '+9%' },
  { name: 'Suya Platter', orders: 298, revenue: 1937000, trend: '+21%' },
  { name: 'Ofada Rice & Ayamase', orders: 241, revenue: 1566500, trend: '+7%' },
]

export const weeklyRevenueChart = [
  { day: 'Mon', revenue: 198000 },
  { day: 'Tue', revenue: 245000 },
  { day: 'Wed', revenue: 221000 },
  { day: 'Thu', revenue: 310000 },
  { day: 'Fri', revenue: 482000 },
  { day: 'Sat', revenue: 591000 },
  { day: 'Sun', revenue: 284600 },
]
