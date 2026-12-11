import { Link } from 'react-router-dom'
import { ArrowRight, Check } from 'lucide-react'
import { defaultEnquiry, destinations } from '../data'
import EnquiryButton from '../components/ui/EnquiryButton'
import PageHero from '../components/ui/PageHero'
import Section from '../components/ui/Section'
import Reveal from '../components/ui/Reveal'

export default function Destinations() {
  return (
    <>
      <PageHero title="Places we love" text="Three stops on one road — marble monuments, a lost capital and the temples of Braj." image={destinations[0].image} />
      <Section>
        <div className="space-y-24">
          {destinations.map((d, i) => (
            <Reveal key={d.slug} as="article" delay={i * 80} className="grid items-center gap-10 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
              <div className={`group mx-auto w-full max-w-sm overflow-hidden rounded-t-full bg-line ${i % 2 ? 'md:order-2' : ''}`}>
                <img src={d.image} alt={d.name} loading="lazy" className="aspect-[3/4] w-full object-cover transition duration-700 group-hover:scale-105" />
              </div>
              <div>
                <p className="font-semibold text-sea">{d.state} · {d.drive}</p>
                <h2 className="mt-1">{d.name}: {d.tagline.toLowerCase()}</h2>
                <p className="mt-4">{d.summary}</p>
                <ul className="mt-6 grid max-w-md grid-cols-1 gap-x-6 gap-y-2 border-t-2 border-ink pt-5 text-[15px] text-ink sm:grid-cols-2">
                  {d.highlights.map((h) => <li key={h} className="flex items-start gap-2"><Check size={16} className="mt-0.5 shrink-0 text-brand" /><span>{h}</span></li>)}
                </ul>
                <p className="mt-5 text-[15px]">Best time to visit: <b className="text-ink">{d.bestTime}</b></p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Link to={`/packages?destination=${d.slug}`} className="btn-shine inline-flex items-center gap-2 rounded-full bg-brand px-7 py-3 font-semibold text-white transition hover:bg-ink">
                    See itineraries <ArrowRight size={16} />
                  </Link>
                  <EnquiryButton
                    text={`Hi TripMotion! I'd like a quote that includes ${d.name}.`}
                    className="border-2 border-brand px-6 py-2.5 text-sm text-brand hover:bg-brand hover:text-white"
                  >
                    Get a quote
                  </EnquiryButton>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-16 text-center">
          <EnquiryButton text={defaultEnquiry} className="bg-brand text-white hover:bg-brand-dark">Plan a custom route</EnquiryButton>
        </Reveal>
      </Section>
    </>
  )
}
