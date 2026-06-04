import { Hero } from '@/components/home/Hero'
import { FeaturedDishes } from '@/components/home/FeaturedDishes'
import { AboutSnippet } from '@/components/home/AboutSnippet'
import { ChefSpotlight } from '@/components/home/ChefSpotlight'
import { Testimonials } from '@/components/home/Testimonials'
import { ReservationCTA } from '@/components/home/ReservationCTA'

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedDishes />
      <AboutSnippet />
      <ChefSpotlight />
      <Testimonials />
      <ReservationCTA />
    </>
  )
}
