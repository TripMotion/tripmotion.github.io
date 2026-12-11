import { Link } from 'react-router-dom'
import { ArrowUpRight, Clock } from 'lucide-react'
import { featuredPackages, getDestination } from '../../data'
import Section from '../ui/Section'
import Heading from '../ui/Heading'
import Reveal from '../ui/Reveal'
import EnquiryButton from '../ui/EnquiryButton'
import Carousel from '../ui/Carousel'

function PackageCard({ p }) {
  const dest = getDestination(p.destination)
  return (
    <article className="card-lift group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-md ring-1 ring-ink/5">
      <div className="relative overflow-hidden">
        <img src={p.image} alt={p.title} loading="lazy" className="aspect-[16/10] w-full object-cover transition duration-700 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/35 via-transparent to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />
        <span className="absolute left-4 top-4 rounded-full bg-brand-light px-3 py-1 text-xs font-bold uppercase tracking-wider text-ink">{p.badge}</span>
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="text-xs font-bold uppercase tracking-widest text-sea">{dest?.name}</p>
        <h3 className="mt-2 text-xl font-bold">{p.shortTitle}</h3>
        <p className="mt-2 text-sm">{p.summary}</p>
        <p className="mt-4 flex items-center gap-2 text-sm font-semibold text-ink"><Clock size={15} className="shrink-0 text-brand" />{p.duration}</p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <Link to={`/packages/${p.slug}`} className="inline-flex items-center justify-center gap-1 rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-ink">
            View plan <ArrowUpRight size={15} />
          </Link>
          <EnquiryButton
            text={`Hi TripMotion! Please quote "${p.title}" for me.`}
            className="w-full border-2 border-brand px-5 py-2.5 text-sm text-brand hover:bg-brand hover:text-white sm:w-auto"
          >
            Get a quote
          </EnquiryButton>
        </div>
      </div>
    </article>
  )
}

export default function FeaturedPackages() {
  return (
    <Section id="quick-pick" tone="mist">
      <Reveal>
        <Heading title="Pick your pace" text="Same road, three depths of discovery. Every tour is private and fully customisable." />
      </Reveal>
      <Reveal delay={100}>
        <Carousel
          ariaLabel="Featured packages"
          items={featuredPackages.map((p) => ({ ...p, key: p.slug }))}
          autoPlay
          interval={3400}
          itemClassName="w-[86%] sm:w-[68%] md:w-[48%] lg:w-[calc(33.333%-14px)]"
          renderItem={(p) => <PackageCard p={p} />}
        />
      </Reveal>
    </Section>
  )
}
