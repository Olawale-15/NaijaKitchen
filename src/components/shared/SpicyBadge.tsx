import { Flame } from 'lucide-react'
import { getSpicyLabel } from '@/lib/utils'
import { cn } from '@/lib/utils'

interface SpicyBadgeProps {
  level: 0 | 1 | 2 | 3
  className?: string
}

const colors = [
  'text-green-600 bg-green-50',
  'text-yellow-700 bg-yellow-50',
  'text-orange-600 bg-orange-50',
  'text-red-600 bg-red-50',
]

export default function SpicyBadge({ level, className }: SpicyBadgeProps) {
  return (
    <span className={cn('inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full', colors[level], className)}>
      <Flame size={11} />
      {getSpicyLabel(level)}
    </span>
  )
}
