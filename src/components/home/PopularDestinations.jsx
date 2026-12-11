import { Link } from 'react-router-dom'
import { destinations } from '../../data'
import Section from '../ui/Section'
import Heading from '../ui/Heading'
import DestinationCard from '../ui/DestinationCard'
import Reveal from '../ui/Reveal'
import Carousel from '../ui/Carousel'

export default function PopularDestinations() {
  return (
    <Section id="places">
      <Reveal>
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <Heading
            className="mb-0"
            title="Three stops, one unforgettable road"
            text="The Taj, an abandoned Mughal capital and the temple town of Krishna. Start anywhere — we will connect the dots."
          />
          <Link to="/destinations" className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-brand underline decoration-brand-light decoration-2 underline-offset-4">
            Explore each place
          </Link>
        </div>
      </Reveal>

      <Reveal delay={120} className="mt-10">
        <div className="md:hidden">
          <Carousel
            ariaLabel="Popular destinations"
            items={destinations.map((d) => ({ ...d, key: d.slug }))}
            autoPlay
            interval={2800}
            itemClassName="w-[82%] sm:w-[60%]"
            renderItem={(d) => <DestinationCard d={d} />}
          />
        </div>
        <div className="hidden items-start gap-12 md:grid md:grid-cols-3">
          {destinations.map((d) => (
            <DestinationCard key={d.slug} d={d} />
          ))}
        </div>
      </Reveal>
    </Section>
  )
}
