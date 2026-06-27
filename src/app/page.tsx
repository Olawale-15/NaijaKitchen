import HeroSection from '@/components/home/HeroSection'
import FeaturedDishes from '@/components/home/FeaturedDishes'
import WhyChooseUs from '@/components/home/WhyChooseUs'
import StatsSection from '@/components/home/StatsSection'
import HowItWorks from '@/components/home/HowItWorks'
import ChefSection from '@/components/home/ChefSection'
import TestimonialsSection from '@/components/home/TestimonialsSection'
import SpecialOfferBanner from '@/components/home/SpecialOfferBanner'
import ReservationCTA from '@/components/home/ReservationCTA'
import NewsletterSection from '@/components/home/NewsletterSection'

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <FeaturedDishes />
      <WhyChooseUs />
      <HowItWorks />
      <ChefSection />
      <SpecialOfferBanner />
      <TestimonialsSection />
      <ReservationCTA />
      <NewsletterSection />
    </>
  )
}
