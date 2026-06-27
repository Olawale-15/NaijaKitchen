import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatNGN(amount: number): string {
  return `₦${amount.toLocaleString('en-NG')}`
}

// alias kept for backward compatibility
export const formatUSD = formatNGN
export const formatPrice = formatNGN
export const formatCurrencyNGN = formatNGN

export function generateOrderId(): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
  let result = 'NK-'
  for (let i = 0; i < 6; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return result
}

export function slugify(text: string): string {
  return text.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]+/g, '')
}

export function getSpicyLabel(level: number): string {
  const labels = ['Mild', 'Medium', 'Hot', 'Extra Hot']
  return labels[level] || 'Mild'
}

export function getSpicyColor(level: number): string {
  const colors = ['text-green-600', 'text-yellow-600', 'text-orange-600', 'text-red-600']
  return colors[level] || 'text-green-600'
}

export function timeAgo(date: Date): string {
  const seconds = Math.floor((new Date().getTime() - date.getTime()) / 1000)
  if (seconds < 60) return 'Just now'
  if (seconds < 3600) return `${Math.floor(seconds / 60)} min ago`
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`
  return `${Math.floor(seconds / 86400)}d ago`
}
