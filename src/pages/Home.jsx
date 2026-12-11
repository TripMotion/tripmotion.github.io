import Hero from '../components/home/Hero'
import Marquee from '../components/home/Marquee'
import TripStats from '../components/home/TripStats'
import MomentsCarousel from '../components/home/MomentsCarousel'
import PopularDestinations from '../components/home/PopularDestinations'
import FeaturedPackages from '../components/home/FeaturedPackages'
import ItineraryShowcase from '../components/home/ItineraryShowcase'
import ExperienceStrip from '../components/home/ExperienceStrip'
import WhyUs from '../components/home/WhyUs'
import HowItWorks from '../components/home/HowItWorks'
import Testimonials from '../components/home/Testimonials'
import ContactCta from '../components/home/ContactCta'

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <TripStats />
      <MomentsCarousel />
      <PopularDestinations />
      <FeaturedPackages />
      <ItineraryShowcase />
      <ExperienceStrip />
      <WhyUs />
      <HowItWorks />
      <Testimonials />
      <ContactCta />
    </>
  )
}
