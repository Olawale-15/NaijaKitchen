'use client'
import { useEffect, useRef, useState } from 'react'

const stats = [
  { value: 15, suffix: '+', label: 'Years Cooking Naija Food' },
  { value: 50000, suffix: '+', label: 'Happy Nigerians Fed' },
  { value: 200, suffix: '+', label: 'Meals Served Daily' },
  { value: 3, suffix: '', label: 'Expert Nigerian Chefs' },
]

function AnimatedCounter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const started = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true
        let start = 0
        const step = Math.ceil(target / (1800 / 16))
        const timer = setInterval(() => {
          start = Math.min(start + step, target)
          setCount(start)
          if (start >= target) clearInterval(timer)
        }, 16)
      }
    }, { threshold: 0.5 })
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [target])

  return <span ref={ref}>{count >= 1000 ? `${Math.floor(count / 1000)}K` : count}{suffix}</span>
}

export default function StatsSection() {
  return (
    <section className="py-16 bg-[#C9A84C]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
        {stats.map(({ value, suffix, label }) => (
          <div key={label}>
            <p className="font-['Cormorant_Garamond',Georgia,serif] text-4xl md:text-5xl font-bold text-[#1C1C1E] mb-1">
              <AnimatedCounter target={value} suffix={suffix} />
            </p>
            <p className="text-[#1C1C1E]/60 text-sm font-medium">{label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
