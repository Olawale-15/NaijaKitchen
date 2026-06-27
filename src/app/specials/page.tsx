import Image from 'next/image'
import Link from 'next/link'
import { Tag, Clock, ArrowRight } from 'lucide-react'
import { offers } from '@/data/offers'
import SectionHeading from '@/components/shared/SectionHeading'

export default function SpecialsPage() {
  return (
    <div className="min-h-screen bg-[#FAF7F2] pt-20">
      <div className="relative h-64 overflow-hidden">
        <Image src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1920&q=80" alt="Nigerian food spread" fill className="object-cover" sizes="100vw" priority />
        <div className="absolute inset-0 bg-[#1C1C1E]/70" />
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4">
          <p className="text-[#C9A84C] text-sm font-semibold uppercase tracking-[0.2em] mb-3">Exclusive Deals</p>
          <h1 className="font-['Cormorant_Garamond',Georgia,serif] text-5xl md:text-6xl font-semibold text-white">Specials & Offers</h1>
          <p className="text-white/60 mt-3">Real savings on your favourite Nigerian meals.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <SectionHeading eyebrow="Today's Best" title="Current Offers" subtitle="Use these promo codes at checkout or book directly. Some deals are available every day!" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {offers.map((offer) => (
            <div key={offer.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow group">
              <div className="relative h-52">
                <Image src={offer.image} alt={offer.title} fill className="object-cover transition-transform duration-500 group-hover:scale-105" sizes="(max-width: 768px) 100vw, 33vw" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute top-3 left-3"><span className="bg-[#C9A84C] text-[#1C1C1E] text-xs font-bold px-3 py-1.5 rounded-full">{offer.tag}</span></div>
                <div className="absolute bottom-3 left-3"><span className="text-white font-['Cormorant_Garamond',Georgia,serif] text-2xl font-semibold">{offer.discount}</span></div>
              </div>
              <div className="p-5">
                <h3 className="font-['Cormorant_Garamond',Georgia,serif] text-xl font-semibold text-[#1C1C1E] mb-2">{offer.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-4">{offer.description}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-xs text-gray-400"><Clock size={12} /><span>{offer.validUntil}</span></div>
                  {offer.code && (
                    <div className="flex items-center gap-1.5 bg-[#FAF7F2] border border-dashed border-[#C9A84C] px-3 py-1.5 rounded-lg">
                      <Tag size={11} className="text-[#C9A84C]" />
                      <span className="text-xs font-bold text-[#C9A84C]">{offer.code}</span>
                    </div>
                  )}
                </div>
              </div>
              <div className="px-5 pb-5">
                <Link href={offer.code ? '/menu' : '/reservations'} className="flex items-center justify-center gap-2 w-full py-3 bg-[#1C1C1E] text-white text-sm font-semibold rounded-full hover:bg-[#C9A84C] hover:text-[#1C1C1E] transition-colors group">
                  {offer.code ? 'Order Now' : 'Book Now'}<ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Loyalty club */}
        <div className="mt-16 bg-[#1C1C1E] rounded-3xl p-10 text-center">
          <p className="text-[#C9A84C] text-sm font-semibold uppercase tracking-[0.2em] mb-3">Exclusive Membership</p>
          <h2 className="font-['Cormorant_Garamond',Georgia,serif] text-4xl font-semibold text-white mb-4">Join the Naija Kitchen Loyalty Club</h2>
          <p className="text-white/50 max-w-xl mx-auto mb-8">Order regularly and earn points. Redeem for free meals, priority table reservations, and exclusive owambe event access. Nigeria's first premium restaurant loyalty programme.</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-2xl mx-auto mb-8">
            {[{ title: 'Earn Points', desc: '₦1,000 spent = 10 points' }, { title: 'Redeem Rewards', desc: 'Free Jollof, upgrades & more' }, { title: 'Priority Access', desc: 'VIP tables & event invites' }].map(({ title, desc }) => (
              <div key={title} className="bg-white/5 rounded-xl p-4">
                <p className="font-semibold text-white text-sm mb-1">{title}</p>
                <p className="text-white/40 text-xs">{desc}</p>
              </div>
            ))}
          </div>
          <button className="px-8 py-3.5 bg-[#C9A84C] text-[#1C1C1E] font-bold text-sm rounded-full hover:bg-[#E2C97E] transition-colors">
            Join Free — Start Earning Today
          </button>
        </div>
      </div>
    </div>
  )
}
