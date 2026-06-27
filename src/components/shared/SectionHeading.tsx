import { cn } from '@/lib/utils'

interface SectionHeadingProps {
  eyebrow?: string
  title: string
  subtitle?: string
  centered?: boolean
  light?: boolean
  className?: string
}

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  centered = true,
  light = false,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn(centered && 'text-center', 'mb-12', className)}>
      {eyebrow && (
        <p className="text-[#C9A84C] text-sm font-semibold uppercase tracking-[0.2em] mb-3">
          {eyebrow}
        </p>
      )}
      <h2
        className={cn(
          'font-["Cormorant_Garamond",Georgia,serif] text-4xl md:text-5xl font-semibold leading-tight',
          light ? 'text-white' : 'text-[#1C1C1E]'
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p className={cn('mt-4 text-base md:text-lg max-w-2xl leading-relaxed', centered && 'mx-auto', light ? 'text-white/60' : 'text-gray-500')}>
          {subtitle}
        </p>
      )}
    </div>
  )
}
