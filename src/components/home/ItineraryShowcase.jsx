import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Check, Clock, Sparkles } from 'lucide-react'
import { packages } from '../../data'
import Section from '../ui/Section'
import Heading from '../ui/Heading'
import Reveal from '../ui/Reveal'
import EnquiryButton from '../ui/EnquiryButton'
import Price from '../ui/Price'

const groupByDay = (itinerary) => {
  const days = [...new Set(itinerary.map((s) => s.day))]
  return days.map((day) => ({ day, stops: itinerary.filter((s) => s.day === day) }))
}

export default function ItineraryShowcase() {
  const [active, setActive] = useState(0)
  const p = packages[active]
  const days = groupByDay(p.itinerary)

  return (
    <Section id="itineraries" tone="cream">
      <Reveal>
        <Heading
          title="Three ways to see it all"
          text="Pick your pace. Every route starts in Agra and ends with stories you'll retell. Tap a tab to walk the days."
        />
      </Reveal>

      <Reveal delay={80}>
        <div className="mb-10 flex gap-3 overflow-x-auto pb-2" role="tablist" aria-label="Choose an itinerary">
          {packages.map((item, i) => (
            <button
              key={item.slug}
              role="tab"
              aria-selected={active === i}
              onClick={() => setActive(i)}
              className={`shrink-0 rounded-full border-2 px-5 py-2.5 text-left transition-all duration-300 ${
                active === i
                  ? 'border-ink bg-ink text-white shadow-lg'
                  : 'border-line bg-white text-ink hover:-translate-y-0.5 hover:border-brand'
              }`}
            >
              <span className="block text-sm font-bold">{item.badge}</span>
              <span className={`block text-xs ${active === i ? 'text-white/70' : 'text-slate-500'}`}>{item.shortTitle}</span>
            </button>
          ))}
        </div>
      </Reveal>

      <div key={p.slug} className="fade-up grid gap-8 lg:grid-cols-[1.5fr_0.85fr] lg:gap-10">
        <div className="min-w-0 space-y-8 sm:space-y-10">
          {days.map((group, dayIndex) => (
            <div key={group.day}>
              <div className="mb-5 flex items-center gap-3 sm:gap-4">
                <span className="shrink-0 rounded-full bg-brand px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] text-white sm:px-4">{group.day}</span>
                <span className="h-px min-w-0 flex-1 bg-line" />
                <span className="shrink-0 text-[11px] font-semibold uppercase tracking-widest text-sea sm:text-xs">{group.stops.length} stops</span>
              </div>
              <ol className="relative space-y-6 border-l-2 border-brand/25 pl-5 sm:space-y-7 sm:pl-7">
                {group.stops.map((stop, i) => (
                  <li key={stop.title} className="fade-up relative" style={{ '--delay': `${dayIndex * 90 + i * 70}ms` }}>
                    <span className="timeline-dot absolute -left-[27px] top-1.5 h-3.5 w-3.5 rounded-full border-[3px] border-white bg-brand-light sm:-left-[35px] sm:h-4 sm:w-4" />
                    <div className="flex flex-col gap-0.5 sm:flex-row sm:flex-wrap sm:items-baseline sm:gap-x-3">
                      <span className="shrink-0 font-display text-sm text-sea">{stop.time}</span>
                      <h3 className="min-w-0 text-lg font-bold leading-snug sm:text-xl">{stop.title}</h3>
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed">{stop.text}</p>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>

        <aside className="card-lift h-fit min-w-0 rounded-3xl bg-white p-6 shadow-xl ring-1 ring-ink/5 sm:p-7 lg:sticky lg:top-24">
          <div className="flex items-center gap-2 text-sea">
            <Sparkles size={17} className="shrink-0" />
            <span className="text-xs font-bold uppercase tracking-[0.2em]">{p.badge} itinerary</span>
          </div>
          <h3 className="mt-3 text-2xl">{p.title}</h3>
          <p className="mt-3 text-sm">{p.summary}</p>
          <p className="mt-4 flex items-center gap-2 text-sm font-semibold text-ink"><Clock size={16} className="text-brand" />{p.duration}</p>

          <div className="mt-6">
            <p className="text-xs font-bold uppercase tracking-widest text-slate-500">Places covered</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {p.highlights.map((h) => (
                <li key={h} className="inline-flex max-w-full items-start gap-1.5 rounded-full bg-mist px-3 py-1.5 text-xs font-medium text-ink">
                  <Check size={13} className="mt-0.5 shrink-0 text-brand" />
                  <span className="min-w-0">{h}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-7 border-t border-line pt-6">
            <p className="text-xs font-bold uppercase tracking-widest text-slate-500">Indicative price</p>
            <div className="mt-1"><Price value={p.price} /></div>
            <p className="mt-2 text-xs text-slate-500">Exact quote sent on WhatsApp for your dates and group size.</p>
          </div>

          <div className="mt-6 flex flex-col gap-3">
            <EnquiryButton
              text={`Hi TripMotion! Please quote "${p.title}" for me.`}
              className="btn-shine w-full bg-brand text-white hover:bg-brand-dark"
            >
              Get a quotation
            </EnquiryButton>
            <Link to={`/packages/${p.slug}`} className="inline-flex items-center justify-center gap-1 rounded-full border-2 border-brand px-6 py-2.5 text-sm font-semibold text-brand transition hover:bg-brand hover:text-white">
              Full itinerary <ArrowUpRight size={16} />
            </Link>
          </div>
        </aside>
      </div>
    </Section>
  )
}
