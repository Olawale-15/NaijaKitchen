import Image from 'next/image'
import { Award, Heart, Leaf, Users } from 'lucide-react'
import { chefs } from '@/data/chefs'
import SectionHeading from '@/components/shared/SectionHeading'

const timeline = [
  { year: '2009', title: 'Founded in Surulere', desc: 'Chef Biodun opens a 20-seat spot in Surulere with a dream to serve authentic Nigerian food at restaurant quality.' },
  { year: '2012', title: 'First Recognition', desc: 'Awarded Lagos\'s Best New Restaurant by City People Magazine. A turning point that put Naija Kitchen on the map.' },
  { year: '2015', title: 'Moved to Lekki', desc: 'Relocated to our current flagship location at 14 Admiralty Way, Lekki Phase 1, with 120 seats and a VIP dining room.' },
  { year: '2018', title: 'National Award', desc: 'Won the Nigeria Culinary Excellence Award for Best Traditional Cuisine two years running.' },
  { year: '2021', title: 'Online Ordering Launch', desc: 'Naija Kitchen goes digital — order your Jollof and Amala from anywhere in Lagos for delivery.' },
  { year: '2024', title: 'Today', desc: 'Serving 200+ meals daily, 50,000+ loyal customers, and proudly representing Nigerian cuisine at its finest.' },
]

const values = [
  { icon: Leaf, title: 'Farm-Fresh Ingredients', desc: 'We source yam, ugwu, fish, and spices directly from local Nigerian farms. Fresh every morning, no compromise.' },
  { icon: Heart, title: 'Cooked with Love', desc: 'Every pot of Egusi, every plate of Jollof is made with the care of a Nigerian mother. That\'s not marketing — that\'s our kitchen.' },
  { icon: Award, title: 'Culinary Excellence', desc: 'We benchmark our cooking against the best Nigerian restaurants and grandmothers in every state. We never settle.' },
  { icon: Users, title: 'Community First', desc: 'We employ Lagosians, buy from local farmers, and give back through food drives and community events every quarter.' },
]

const galleryImages = [
  'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=80',
  'https://images.unsplash.com/photo-1559329007-40df8a9345d8?w=600&q=80',
  'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?w=600&q=80',
  'https://images.unsplash.com/photo-1574484284002-952d92456975?w=600&q=80',
  'https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=600&q=80',
  'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=600&q=80',
]

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#FAF7F2] pt-20">
      {/* Hero */}
      <div className="relative h-[60vh] overflow-hidden">
        <Image src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=80" alt="Naija Kitchen interior" fill className="object-cover" sizes="100vw" priority />
        <div className="absolute inset-0 bg-[#1C1C1E]/60" />
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4">
          <p className="text-[#C9A84C] text-sm font-semibold uppercase tracking-[0.2em] mb-3">Our Story</p>
          <h1 className="font-['Cormorant_Garamond',Georgia,serif] text-5xl md:text-7xl font-semibold text-white leading-tight">
            More Than a<br /><span className="italic text-[#C9A84C]">Restaurant</span>
          </h1>
        </div>
      </div>

      {/* Story */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-[#C9A84C] text-sm font-semibold uppercase tracking-[0.2em] mb-4">Who We Are</p>
              <h2 className="font-['Cormorant_Garamond',Georgia,serif] text-4xl md:text-5xl font-semibold text-[#1C1C1E] mb-6 leading-tight">
                Authentic Nigerian Food, Served with Pride
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>Naija Kitchen was born in 2009 from a single conviction: that authentic Nigerian food deserves the same respect, presentation, and passion as any cuisine in the world. Chef Biodun Adeyemi left a comfortable corporate job to pursue this dream — starting with 20 seats in Surulere and a grandmother's collection of handwritten recipes.</p>
                <p>Fifteen years on, we have become one of Lagos's most celebrated dining destinations. From Amala and Ewedu to Party Jollof Rice, Isi Ewu, and Catfish Pepper Soup — we cook everything from scratch with the same love and authenticity that made Nigerian food beloved across the world.</p>
                <p>Our team of chefs represents Yoruba, Igbo, and Hausa culinary traditions. Our suppliers are Lagos market traders and interstate farmers who have been partners since day one. Our guests are family — many of whom have been dining with us since 2009.</p>
              </div>
            </div>
            <div className="relative h-96 lg:h-[500px] rounded-3xl overflow-hidden shadow-2xl">
              <Image src="https://tse3.mm.bing.net/th/id/OIP.fYcwO8QMjkqFeEVY4uFDEwHaEp?rs=1&pid=ImgDetMain&o=7&rm=3" alt="Chef Biodun Adeyemi" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-[#C9A84C]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[{ value: '15+', label: 'Years of Service' }, { value: '50K+', label: 'Happy Customers' }, { value: '3', label: 'Expert Nigerian Chefs' }, { value: '12+', label: 'Awards Won' }].map(({ value, label }) => (
            <div key={label}>
              <p className="font-['Cormorant_Garamond',Georgia,serif] text-4xl md:text-5xl font-bold text-[#1C1C1E] mb-1">{value}</p>
              <p className="text-[#1C1C1E]/60 text-sm font-medium">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="py-16 md:py-24 bg-[#1C1C1E]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="What We Stand For" title="Our Core Values" light />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-[#C9A84C]/30 transition-all">
                <div className="w-12 h-12 bg-[#C9A84C]/10 rounded-xl flex items-center justify-center mb-4"><Icon size={22} className="text-[#C9A84C]" /></div>
                <h3 className="font-semibold text-white text-lg mb-2">{title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Our Journey" title="How We Got Here" />
          <div className="relative">
            <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[#C9A84C] to-transparent" />
            <div className="space-y-10">
              {timeline.map((item, i) => (
                <div key={item.year} className={`flex gap-8 ${i % 2 === 0 ? 'sm:flex-row' : 'sm:flex-row-reverse'} items-center`}>
                  <div className={`flex-1 ${i % 2 === 0 ? 'sm:text-right' : 'sm:text-left'} pl-12 sm:pl-0`}>
                    <span className="text-[#C9A84C] font-bold text-sm">{item.year}</span>
                    <h3 className="font-semibold text-[#1C1C1E] text-lg">{item.title}</h3>
                    <p className="text-gray-500 text-sm mt-1">{item.desc}</p>
                  </div>
                  <div className="relative shrink-0 hidden sm:flex">
                    <div className="w-4 h-4 bg-[#C9A84C] rounded-full border-4 border-[#FAF7F2] shadow" />
                  </div>
                  <div className="flex-1 hidden sm:block" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-16 md:py-24 bg-[#1C1C1E]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="The Experience" title="Inside Naija Kitchen" light />
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {galleryImages.map((src, i) => (
              <div key={i} className="relative rounded-2xl overflow-hidden" style={{ height: i === 0 ? '400px' : '190px' }}>
                <Image src={src} alt={`Gallery ${i + 1}`} fill className="object-cover hover:scale-105 transition-transform duration-500" sizes="(max-width: 768px) 50vw, 33vw" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Chefs */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="The Kitchen" title="Meet Our Chefs" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {chefs.map(chef => (
              <div key={chef.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow">
                <div className="relative h-64">
                  <Image src={chef.image} alt={chef.name} fill className="object-cover" sizes="(max-width: 768px) 100vw, 33vw" />
                </div>
                <div className="p-6">
                  <h3 className="font-['Cormorant_Garamond',Georgia,serif] text-2xl font-semibold text-[#1C1C1E]">{chef.name}</h3>
                  <p className="text-[#C9A84C] text-sm mb-3">{chef.title}</p>
                  <p className="text-gray-500 text-sm leading-relaxed">{chef.bio.slice(0, 140)}…</p>
                  <p className="text-xs text-gray-400 mt-3">Signature: <span className="text-[#C9A84C] font-medium">{chef.signature}</span></p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
