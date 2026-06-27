import Link from 'next/link'
import { UtensilsCrossed, Instagram, Facebook, Twitter, MapPin, Phone, Mail, Clock, MessageCircle } from 'lucide-react'
import { OPENING_HOURS, CONTACT_INFO } from '@/lib/constants'

export default function Footer() {
  return (
    <footer className="bg-[#1C1C1E] text-white/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-full bg-[#C9A84C] flex items-center justify-center">
                <UtensilsCrossed size={15} className="text-[#1C1C1E]" />
              </div>
              <span className="font-['Cormorant_Garamond',Georgia,serif] text-2xl font-semibold text-white">
                Naija<span className="text-[#C9A84C]">Kitchen</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed mb-6 text-white/60">
              Authentic Nigerian meals crafted with love, fresh ingredients, and our grandmothers' secret recipes. From Amala to Jollof — this is home.
            </p>
            <div className="flex gap-3">
              {[Instagram, Facebook, Twitter].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 border border-white/20 rounded-full flex items-center justify-center hover:border-[#C9A84C] hover:text-[#C9A84C] transition-colors">
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-5 text-sm uppercase tracking-widest">Quick Links</h4>
            <ul className="space-y-3">
              {[['/', 'Home'], ['/menu', 'Menu'], ['/reservations', 'Reservations'], ['/specials', 'Specials'], ['/about', 'About Us'], ['/contact', 'Contact'], ['/dashboard-preview', 'Admin Preview']].map(([href, label]) => (
                <li key={href}><Link href={href} className="text-sm hover:text-[#C9A84C] transition-colors">{label}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-5 text-sm uppercase tracking-widest">Opening Hours</h4>
            <ul className="space-y-3">
              {OPENING_HOURS.map(({ day, hours }) => (
                <li key={day} className="text-sm">
                  <span className="text-white/90 block">{day}</span>
                  <span className="text-[#C9A84C]">{hours}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-5 text-sm uppercase tracking-widest">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex gap-3"><MapPin size={16} className="text-[#C9A84C] shrink-0 mt-0.5" /><span className="text-sm">{CONTACT_INFO.address}</span></li>
              <li className="flex gap-3"><Phone size={16} className="text-[#C9A84C] shrink-0" /><a href={`tel:${CONTACT_INFO.phone}`} className="text-sm hover:text-[#C9A84C] transition-colors">{CONTACT_INFO.phone}</a></li>
              <li className="flex gap-3"><MessageCircle size={16} className="text-[#C9A84C] shrink-0" /><a href={`https://wa.me/${CONTACT_INFO.whatsapp}`} target="_blank" rel="noopener noreferrer" className="text-sm hover:text-[#C9A84C] transition-colors">WhatsApp Us</a></li>
              <li className="flex gap-3"><Mail size={16} className="text-[#C9A84C] shrink-0" /><a href={`mailto:${CONTACT_INFO.email}`} className="text-sm hover:text-[#C9A84C] transition-colors">{CONTACT_INFO.email}</a></li>
            </ul>
            <div className="mt-6">
              <p className="text-sm text-white/70 mb-3">Subscribe for exclusive deals</p>
              <div className="flex gap-2">
                <input type="email" placeholder="Your email" className="flex-1 bg-white/10 border border-white/20 rounded-full px-4 py-2 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-[#C9A84C]" />
                <button className="px-4 py-2 bg-[#C9A84C] text-[#1C1C1E] text-sm font-semibold rounded-full hover:bg-[#E2C97E] transition-colors">Join</button>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 py-6 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-xs text-white/40">© {new Date().getFullYear()} Iqora Technology. All rights reserved. Lagos, Nigeria.</p>
          <div className="flex gap-6 text-xs text-white/40">
            <a href="#" className="hover:text-[#C9A84C] transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-[#C9A84C] transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-[#C9A84C] transition-colors">Allergen Info</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
