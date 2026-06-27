'use client'
import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import {
  TrendingUp, ShoppingBag, CalendarDays, DollarSign, Users, Clock,
  ChefHat, CheckCircle, AlertCircle, XCircle, BarChart3, ArrowUpRight,
  ArrowLeft, Eye, Bell, X, Package
} from 'lucide-react'
import { dashboardStats, topDishes, weeklyRevenueChart } from '@/data/dashboard'
import { menuItems } from '@/data/menu'
import { formatNGN, timeAgo } from '@/lib/utils'
import { useNotificationStore } from '@/store/notification-store'
import type { Order } from '@/types'

const statusColor: Record<Order['status'], string> = {
  new: 'bg-purple-100 text-purple-700',
  pending: 'bg-yellow-100 text-yellow-700',
  preparing: 'bg-blue-100 text-blue-700',
  ready: 'bg-indigo-100 text-indigo-700',
  delivered: 'bg-green-100 text-green-700',
  cancelled: 'bg-red-100 text-red-700',
}

const statusIcon: Record<Order['status'], typeof CheckCircle> = {
  new: AlertCircle,
  pending: AlertCircle,
  preparing: Clock,
  ready: ChefHat,
  delivered: CheckCircle,
  cancelled: XCircle,
}

export default function DashboardPreview() {
  const [activeTab, setActiveTab] = useState<'overview' | 'orders' | 'reservations' | 'menu'>('overview')
  const [notifOpen, setNotifOpen] = useState(false)
  const { notifications, orders, reservations, unreadCount, markAllRead, markRead } = useNotificationStore()

  const unread = unreadCount()
  const maxRevenue = Math.max(...weeklyRevenueChart.map(d => d.revenue))

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      {/* Top bar */}
      <div className="bg-[#1C1C1E] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/" className="text-white/50 hover:text-white transition-colors text-sm flex items-center gap-1">
              <ArrowLeft size={14} /> Back to Site
            </Link>
            <span className="text-white/20">|</span>
            <span className="text-[#C9A84C] font-semibold text-sm">Naija Kitchen — Admin</span>
            <span className="bg-[#C9A84C]/20 text-[#C9A84C] text-xs px-2 py-0.5 rounded-full">Demo Preview</span>
          </div>

          {/* Notification bell */}
          <div className="relative">
            <button onClick={() => setNotifOpen(!notifOpen)} className="relative p-2 text-white/70 hover:text-white transition-colors">
              <Bell size={20} />
              {unread > 0 && (
                <motion.span key={unread} initial={{ scale: 0.5 }} animate={{ scale: 1 }} className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
                  {unread}
                </motion.span>
              )}
            </button>

            <AnimatePresence>
              {notifOpen && (
                <motion.div initial={{ opacity: 0, y: -8, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -8, scale: 0.95 }} transition={{ duration: 0.15 }}
                  className="absolute right-0 top-10 w-80 sm:w-96 bg-white rounded-2xl shadow-2xl border border-gray-100 z-50 overflow-hidden">
                  <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
                    <span className="font-semibold text-sm text-[#1C1C1E]">Notifications {unread > 0 && <span className="ml-1 bg-red-500 text-white text-xs px-1.5 py-0.5 rounded-full">{unread}</span>}</span>
                    <div className="flex gap-2">
                      {unread > 0 && <button onClick={markAllRead} className="text-xs text-[#C9A84C] hover:underline">Mark all read</button>}
                      <button onClick={() => setNotifOpen(false)}><X size={16} className="text-gray-400" /></button>
                    </div>
                  </div>
                  <div className="max-h-80 overflow-y-auto divide-y divide-gray-50">
                    {notifications.length === 0 && (
                      <div className="py-8 text-center text-gray-400 text-sm">No notifications</div>
                    )}
                    {notifications.map(n => (
                      <div key={n.id} onClick={() => markRead(n.id)} className={`px-4 py-3 cursor-pointer hover:bg-gray-50 transition-colors ${!n.read ? 'bg-amber-50/50' : ''}`}>
                        <div className="flex items-start gap-3">
                          <span className="text-lg mt-0.5">{n.type === 'order' ? '🛒' : n.type === 'reservation' ? '📅' : n.type === 'payment' ? '💳' : 'ℹ️'}</span>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between gap-2">
                              <p className={`text-sm font-semibold truncate ${!n.read ? 'text-[#1C1C1E]' : 'text-gray-600'}`}>{n.title}</p>
                              {!n.read && <span className="w-2 h-2 bg-[#C9A84C] rounded-full shrink-0" />}
                            </div>
                            <p className="text-xs text-gray-500 mt-0.5 line-clamp-2">{n.message}</p>
                            <p className="text-xs text-gray-400 mt-1">{timeAgo(n.createdAt)}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-start justify-between mb-8 flex-wrap gap-4">
          <div>
            <h1 className="font-['Cormorant_Garamond',Georgia,serif] text-3xl font-semibold text-[#1C1C1E]">Restaurant Dashboard</h1>
            <p className="text-gray-500 text-sm mt-1">Welcome back! Here's what's happening at Naija Kitchen.</p>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span>Live Updates Active</span>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 bg-white rounded-xl p-1 shadow-sm mb-8 w-fit overflow-x-auto">
          {(['overview', 'orders', 'reservations', 'menu'] as const).map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)} className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition-all whitespace-nowrap ${activeTab === tab ? 'bg-[#1C1C1E] text-white shadow-sm' : 'text-gray-500 hover:text-[#1C1C1E]'}`}>
              {tab === 'orders' ? `Orders (${orders.length})` : tab === 'reservations' ? `Reservations (${reservations.length})` : tab}
            </button>
          ))}
        </div>

        {/* ── OVERVIEW ── */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* Stat cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: "Today's Revenue", value: formatNGN(dashboardStats.todayRevenue), icon: DollarSign, trend: '+12%', color: 'text-green-600' },
                { label: "Today's Orders", value: `${orders.length}`, icon: ShoppingBag, trend: `+${orders.filter(o => o.status === 'new').length} new`, color: 'text-blue-600' },
                { label: 'Reservations', value: `${reservations.length}`, icon: CalendarDays, trend: 'Today', color: 'text-purple-600' },
                { label: 'Avg Order Value', value: formatNGN(dashboardStats.avgOrderValue), icon: TrendingUp, trend: '+8%', color: 'text-amber-600' },
              ].map(({ label, value, icon: Icon, trend, color }) => (
                <div key={label} className="bg-white rounded-2xl p-5 shadow-sm">
                  <div className="flex items-start justify-between mb-3">
                    <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center"><Icon size={20} className="text-gray-600" /></div>
                    <span className={`text-xs font-semibold flex items-center gap-0.5 ${color}`}><ArrowUpRight size={12} />{trend}</span>
                  </div>
                  <p className="font-bold text-2xl text-[#1C1C1E]">{value}</p>
                  <p className="text-gray-500 text-xs mt-0.5">{label}</p>
                </div>
              ))}
            </div>

            {/* New orders alert */}
            {orders.filter(o => o.status === 'new').length > 0 && (
              <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="bg-purple-50 border border-purple-200 rounded-2xl p-4 flex items-center gap-4">
                <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center shrink-0">
                  <Package size={18} className="text-purple-600" />
                </div>
                <div>
                  <p className="font-semibold text-purple-900 text-sm">
                    🛒 {orders.filter(o => o.status === 'new').length} New Order{orders.filter(o => o.status === 'new').length > 1 ? 's' : ''} Received!
                  </p>
                  <p className="text-purple-600 text-xs mt-0.5">
                    {orders.filter(o => o.status === 'new').map(o => o.customer).join(', ')} — tap Orders tab to view
                  </p>
                </div>
                <button onClick={() => setActiveTab('orders')} className="ml-auto px-4 py-2 bg-purple-600 text-white text-xs font-semibold rounded-full hover:bg-purple-700 transition-colors shrink-0">
                  View Orders
                </button>
              </motion.div>
            )}

            {/* Chart + top dishes */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-sm">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-semibold text-[#1C1C1E]">Weekly Revenue (₦)</h3>
                  <span className="text-xs text-gray-400 flex items-center gap-1"><BarChart3 size={13} /> This Week</span>
                </div>
                <div className="flex items-end gap-3 h-40">
                  {weeklyRevenueChart.map(({ day, revenue }) => (
                    <div key={day} className="flex-1 flex flex-col items-center gap-1.5">
                      <span className="text-xs font-semibold text-gray-600">{(revenue / 1000).toFixed(0)}k</span>
                      <div className="w-full bg-gradient-to-t from-[#C9A84C] to-[#E2C97E] rounded-t-lg transition-all duration-500 hover:from-[#1C1C1E] hover:to-[#2C2C2E]" style={{ height: `${(revenue / maxRevenue) * 100}%` }} />
                      <span className="text-xs text-gray-400">{day}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-4 pt-4 border-t border-gray-100 flex justify-between text-sm">
                  <div>
                    <span className="text-gray-500">Weekly Total</span>
                    <span className="font-bold text-[#1C1C1E] ml-2">{formatNGN(weeklyRevenueChart.reduce((s, d) => s + d.revenue, 0))}</span>
                  </div>
                  <span className="text-green-600 font-semibold text-xs flex items-center gap-1"><ArrowUpRight size={12} />+18% vs last week</span>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-sm">
                <h3 className="font-semibold text-[#1C1C1E] mb-5">🔥 Top Nigerian Dishes</h3>
                <div className="space-y-4">
                  {topDishes.map((dish, i) => (
                    <div key={dish.name}>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-medium text-[#1C1C1E] truncate flex-1 mr-2">
                          <span className="text-gray-400 mr-1">#{i + 1}</span>{dish.name}
                        </span>
                        <span className="text-xs text-green-600 font-semibold shrink-0">{dish.trend}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="flex-1 bg-gray-100 rounded-full h-1.5">
                          <div className="bg-[#C9A84C] h-1.5 rounded-full" style={{ width: `${(dish.orders / topDishes[0].orders) * 100}%` }} />
                        </div>
                        <span className="text-xs text-gray-400 shrink-0">{dish.orders}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Recent orders */}
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <div className="flex items-center justify-between mb-5">
                <h3 className="font-semibold text-[#1C1C1E]">Recent Orders</h3>
                <button onClick={() => setActiveTab('orders')} className="text-xs text-[#C9A84C] font-medium hover:underline">View All</button>
              </div>
              <div className="space-y-3">
                {orders.slice(0, 5).map(order => {
                  const StatusIcon = statusIcon[order.status]
                  return (
                    <div key={order.id} className={`flex items-center gap-4 py-2.5 px-3 rounded-xl border transition-colors ${order.status === 'new' ? 'border-purple-200 bg-purple-50/50' : 'border-transparent hover:bg-gray-50'}`}>
                      {order.status === 'new' && <span className="w-2 h-2 bg-purple-500 rounded-full shrink-0 animate-pulse" />}
                      <span className="text-xs font-mono font-bold text-[#C9A84C] w-24 shrink-0">{order.id}</span>
                      <span className="text-sm text-[#1C1C1E] flex-1 truncate">{order.customer}</span>
                      <span className="text-xs text-gray-400 hidden sm:block">{order.phone}</span>
                      <span className="text-sm font-bold">{formatNGN(order.total)}</span>
                      <span className={`text-xs px-2.5 py-1 rounded-full font-medium flex items-center gap-1 ${statusColor[order.status]}`}>
                        <StatusIcon size={11} />{order.status}
                      </span>
                      <span className="text-xs text-gray-400 shrink-0">{timeAgo(order.createdAt)}</span>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        )}

        {/* ── ORDERS TAB ── */}
        {activeTab === 'orders' && (
          <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
            <div className="p-6 border-b border-gray-100 flex items-center justify-between">
              <h3 className="font-semibold text-[#1C1C1E]">All Orders</h3>
              <div className="flex items-center gap-3">
                {orders.filter(o => o.status === 'new').length > 0 && (
                  <span className="bg-purple-100 text-purple-700 text-xs font-semibold px-3 py-1 rounded-full">
                    {orders.filter(o => o.status === 'new').length} New
                  </span>
                )}
                <span className="text-sm text-gray-500">{orders.length} total orders</span>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    {['', 'Order ID', 'Customer', 'Phone', 'Items', 'Total', 'Type', 'Area', 'Time', 'Status'].map(h => (
                      <th key={h} className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wide px-4 py-3">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {orders.map(order => {
                    const StatusIcon = statusIcon[order.status]
                    return (
                      <tr key={order.id} className={`border-t border-gray-50 transition-colors ${order.status === 'new' ? 'bg-purple-50/40' : 'hover:bg-gray-50'}`}>
                        <td className="px-4 py-3">{order.status === 'new' && <span className="w-2 h-2 bg-purple-500 rounded-full block animate-pulse" />}</td>
                        <td className="px-4 py-3 text-xs font-mono font-bold text-[#C9A84C]">{order.id}</td>
                        <td className="px-4 py-3 text-sm font-medium text-[#1C1C1E]">{order.customer}</td>
                        <td className="px-4 py-3 text-xs text-gray-500">{order.phone || '—'}</td>
                        <td className="px-4 py-3 text-xs text-gray-500 max-w-[180px] truncate">{order.items.join(', ')}</td>
                        <td className="px-4 py-3 text-sm font-bold text-[#C9A84C]">{formatNGN(order.total)}</td>
                        <td className="px-4 py-3"><span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full capitalize">{order.type}</span></td>
                        <td className="px-4 py-3 text-xs text-gray-500">{order.area || '—'}</td>
                        <td className="px-4 py-3 text-xs text-gray-500">{timeAgo(order.createdAt)}</td>
                        <td className="px-4 py-3">
                          <span className={`text-xs px-2.5 py-1 rounded-full font-medium flex items-center gap-1 w-fit ${statusColor[order.status]}`}>
                            <StatusIcon size={11} />{order.status}
                          </span>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ── RESERVATIONS TAB ── */}
        {activeTab === 'reservations' && (
          <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
            <div className="p-6 border-b border-gray-100 flex items-center justify-between">
              <h3 className="font-semibold text-[#1C1C1E]">Reservations</h3>
              <span className="text-sm text-gray-500">{reservations.length} total</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    {['ID', 'Guest', 'Phone', 'Date', 'Time', 'Guests', 'Seating', 'Occasion', 'Received', 'Status'].map(h => (
                      <th key={h} className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wide px-4 py-3">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {reservations.map(r => (
                    <tr key={r.id} className="border-t border-gray-50 hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-3 text-xs font-mono font-bold text-[#C9A84C]">{r.id}</td>
                      <td className="px-4 py-3 text-sm font-medium text-[#1C1C1E]">{r.name}</td>
                      <td className="px-4 py-3 text-xs text-gray-500">{r.phone}</td>
                      <td className="px-4 py-3 text-sm text-gray-600">{r.date}</td>
                      <td className="px-4 py-3 text-sm text-gray-600">{r.time}</td>
                      <td className="px-4 py-3 text-sm"><span className="flex items-center gap-1"><Users size={13} className="text-gray-400" />{r.guests}</span></td>
                      <td className="px-4 py-3"><span className={`text-xs px-2 py-1 rounded-full ${r.seating === 'VIP' ? 'bg-[#C9A84C]/10 text-[#A08030] font-semibold' : 'bg-gray-100 text-gray-600'}`}>{r.seating}</span></td>
                      <td className="px-4 py-3 text-xs text-gray-500">{r.occasion || '—'}</td>
                      <td className="px-4 py-3 text-xs text-gray-400">{timeAgo(r.createdAt)}</td>
                      <td className="px-4 py-3">
                        <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${r.status === 'confirmed' ? 'bg-green-100 text-green-700' : r.status === 'pending' ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'}`}>
                          {r.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ── MENU TAB ── */}
        {activeTab === 'menu' && (
          <div>
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-semibold text-[#1C1C1E]">Menu Items ({menuItems.length})</h3>
              <button className="px-4 py-2 bg-[#1C1C1E] text-white text-xs font-semibold rounded-full hover:bg-[#C9A84C] hover:text-[#1C1C1E] transition-colors">+ Add Item</button>
            </div>
            <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      {['Item', 'Category', 'Price', 'Rating', 'Reviews', 'Status', 'Actions'].map(h => (
                        <th key={h} className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wide px-5 py-3">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {menuItems.map(item => (
                      <tr key={item.id} className="border-t border-gray-50 hover:bg-gray-50 transition-colors">
                        <td className="px-5 py-3">
                          <div className="flex items-center gap-3">
                            <div className="relative w-9 h-9 rounded-lg overflow-hidden shrink-0">
                              <Image src={item.image} alt={item.name} fill className="object-cover" sizes="36px" />
                            </div>
                            <span className="text-sm font-medium text-[#1C1C1E] truncate max-w-[160px]">{item.name}</span>
                          </div>
                        </td>
                        <td className="px-5 py-3 text-xs text-gray-500">{item.category}</td>
                        <td className="px-5 py-3 text-sm font-bold text-[#C9A84C]">{formatNGN(item.price)}</td>
                        <td className="px-5 py-3 text-sm">⭐ {item.rating}</td>
                        <td className="px-5 py-3 text-sm text-gray-600">{item.reviewCount}</td>
                        <td className="px-5 py-3">
                          <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${item.available ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                            {item.available ? 'Available' : 'Unavailable'}
                          </span>
                        </td>
                        <td className="px-5 py-3">
                          <button className="text-[#C9A84C] hover:text-[#A08030] transition-colors"><Eye size={15} /></button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
