import { Link } from 'react-router-dom'
import { ArrowUpRight, MapPin } from 'lucide-react'
import { img } from '../../data'
import Section from '../ui/Section'
import Heading from '../ui/Heading'
import Reveal from '../ui/Reveal'
import Carousel from '../ui/Carousel'

const moments = [
  { key: 'taj', image: img('taj', 1400), place: 'Agra', title: 'Sunrise at the Taj', text: 'Watch marble change colour as the city wakes up.', slug: 'agra-city-day-tour' },
  { key: 'agraFort', image: img('agraFort', 1400), place: 'Agra', title: 'Agra Fort, up close', text: 'Red sandstone ramparts, palaces and river views.', slug: 'agra-city-day-tour' },
  { key: 'fatehpur', image: img('fatehpur', 1400), place: 'Fatehpur Sikri', title: 'Akbar’s royal city', text: 'Walk the courtyards of a Mughal capital frozen in time.', slug: 'agra-fatehpur-sikri-2d1n' },
  { key: 'mathura', image: img('mathura', 1400), place: 'Mathura', title: 'Ghats of Braj', text: 'River light, temple bells and evening aarti at Vishram Ghat.', slug: 'agra-fatehpur-sikri-mathura-vrindavan-3d2n' },
  { key: 'vrindavan', image: img('vrindavan', 1400), place: 'Vrindavan', title: 'Temple-town devotion', text: 'Prem Mandir’s glow and the spirit of Krishna country.', slug: 'agra-fatehpur-sikri-mathura-vrindavan-3d2n' },
  { key: 'temple', image: img('temple', 1400), place: 'Vrindavan', title: 'Sacred lanes & temples', text: 'Colour, music and the warm bustle of Braj.', slug: 'agra-fatehpur-sikri-mathura-vrindavan-3d2n' },
]

export default function MomentsCarousel() {
  return (
    <Section tone="cream" className="overflow-hidden">
      <Reveal>
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <Heading
            className="mb-0"
            title="Moments on the road"
            text="A few frames from the route. Swipe through and pick the vibe you want."
          />
          <Link to="/packages" className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-brand underline decoration-brand-light decoration-2 underline-offset-4">
            See all itineraries <ArrowUpRight size={15} />
          </Link>
        </div>
      </Reveal>

      <Reveal delay={120} className="mt-10">
        <Carousel
          ariaLabel="Trip moments"
          items={moments}
          autoPlay
          interval={3000}
          itemClassName="w-[84%] sm:w-[58%] lg:w-[calc(33.333%-14px)]"
          renderItem={(m) => (
            <article className="group relative overflow-hidden rounded-3xl bg-ink shadow-lg ring-1 ring-ink/10">
              <img src={m.image} alt={m.title} loading="lazy" className="aspect-[4/5] w-full object-cover transition duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/25 to-transparent" />
              <div className="absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100 bg-[radial-gradient(circle_at_top,rgba(245,165,36,0.22),transparent_45%)]" />
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-brand-light">
                  <MapPin size={13} />{m.place}
                </p>
                <h3 className="mt-2 text-2xl text-white">{m.title}</h3>
                <p className="mt-2 max-w-xs text-sm text-white/80">{m.text}</p>
                <Link to={`/packages/${m.slug}`} className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-white underline decoration-brand-light decoration-2 underline-offset-4">
                  View this route <ArrowUpRight size={14} />
                </Link>
              </div>
            </article>
          )}
        />
      </Reveal>
    </Section>
  )
}
