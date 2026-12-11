import { Link, useParams } from 'react-router-dom'
import { ArrowRight, Check, Clock, MapPin, Sparkles, Users, X } from 'lucide-react'
import { getDestination, getPackage } from '../data'
import PageHero from '../components/ui/PageHero'
import Section from '../components/ui/Section'
import Price from '../components/ui/Price'
import EnquiryButton from '../components/ui/EnquiryButton'
import Reveal from '../components/ui/Reveal'
import Carousel from '../components/ui/Carousel'
import NotFound from './NotFound'

const List = ({ title, items, Icon, color }) => (
  <div>
    <h3 className="text-lg">{title}</h3>
    <ul className="mt-3 space-y-2 text-sm">
      {items.map((i) => <li key={i} className="flex items-start gap-2"><Icon size={16} className={`mt-0.5 shrink-0 ${color}`} />{i}</li>)}
    </ul>
  </div>
)

export default function PackageDetails() {
  const p = getPackage(useParams().slug)
  if (!p) return <NotFound />
  const dest = getDestination(p.destination)
  const quoteText = `Hi TripMotion! Please quote "${p.title}" (${p.duration}) for me.`

  return (
    <>
      <PageHero title={p.title} text={p.summary} image={p.image} badge={p.badge} />
      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_330px]">
          <div>
            <Reveal>
              <div className="flex flex-wrap items-center gap-3">
                <h2 className="text-2xl">Day-by-day itinerary</h2>
                <span className="rounded-full bg-brand-light/20 px-3 py-1 text-xs font-bold uppercase tracking-wider text-sea">{p.duration}</span>
              </div>
              <p className="mt-3 text-sm text-slate-600">Best for: {p.bestFor}</p>
            </Reveal>

            {p.gallery?.length > 0 && (
              <Reveal delay={80} className="mt-8">
                <Carousel
                  ariaLabel={`${p.title} photos`}
                  items={p.gallery.map((src, i) => ({ key: `${p.slug}-${i}`, src }))}
                  autoPlay
                  interval={3200}
                  itemClassName="w-[88%] sm:w-[72%]"
                  renderItem={(item) => (
                    <div className="overflow-hidden rounded-2xl bg-line shadow-sm ring-1 ring-ink/5">
                      <img src={item.src} alt={`${p.title} view`} loading="lazy" className="aspect-[16/10] w-full object-cover transition duration-700 hover:scale-[1.02]" />
                    </div>
                  )}
                />
              </Reveal>
            )}

            <ol className="mt-8 space-y-10">
              {[...new Set(p.itinerary.map((s) => s.day))].map((day) => (
                <li key={day} className="relative">
                  <div className="mb-5 flex items-center gap-3">
                    <span className="shrink-0 rounded-full bg-ink px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-white">{day}</span>
                    <span className="h-px flex-1 bg-line" />
                  </div>
                  <ul className="space-y-6 border-l-2 border-brand/25 pl-5 sm:space-y-7 sm:pl-7">
                    {p.itinerary.filter((s) => s.day === day).map((s, i) => (
                      <Reveal as="li" key={s.title} delay={i * 80} className="fade-up relative">
                        <span className="timeline-dot absolute -left-[27px] top-1.5 h-3.5 w-3.5 rounded-full border-[3px] border-white bg-brand-light sm:-left-[35px]" />
                        <div className="flex flex-col gap-0.5 sm:flex-row sm:flex-wrap sm:items-baseline sm:gap-x-3">
                          <span className="shrink-0 font-display text-sm text-sea">{s.time}</span>
                          <h3 className="min-w-0 text-lg font-bold leading-snug sm:text-xl">{s.title}</h3>
                        </div>
                        <p className="mt-1.5 text-sm leading-relaxed">{s.text}</p>
                      </Reveal>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>

            <Reveal className="mt-14">
              <div className="rounded-2xl bg-cream p-5 sm:p-6">
                <div className="flex items-center gap-2 text-sea"><Sparkles size={17} className="shrink-0" /><h3 className="text-lg">Must-see list</h3></div>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {p.highlights.map((h) => (
                    <li key={h} className="inline-flex max-w-full items-start gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-medium text-ink ring-1 ring-ink/10">
                      <Check size={13} className="mt-0.5 shrink-0 text-brand" />
                      <span className="min-w-0">{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <div className="mt-12 grid gap-8 sm:grid-cols-2">
              <Reveal><List title="Inclusions" items={p.inclusions} Icon={Check} color="text-green-600" /></Reveal>
              <Reveal delay={100}><List title="Exclusions" items={p.exclusions} Icon={X} color="text-red-500" /></Reveal>
            </div>
          </div>

          <Reveal delay={120} className="h-fit min-w-0">
            <aside className="card-lift rounded-2xl border border-slate-200 bg-white p-5 shadow-lg sm:p-6 lg:sticky lg:top-24">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-sea">{p.badge}</p>
              <Price value={p.price} />
              <p className="mt-1 text-xs text-slate-500">Final price quoted on WhatsApp for your dates.</p>
              <ul className="mt-5 space-y-3 border-t border-line pt-5 text-sm text-ink">
                <li className="flex items-start gap-2"><Clock size={16} className="mt-0.5 shrink-0 text-brand" /><span>{p.duration}</span></li>
                <li className="flex items-start gap-2"><Users size={16} className="mt-0.5 shrink-0 text-brand" /><span>{p.groupSize}</span></li>
                <li className="flex items-start gap-2"><MapPin size={16} className="mt-0.5 shrink-0 text-brand" /><span>{dest?.name}, {dest?.state}</span></li>
              </ul>
              <div className="mt-6 flex flex-col gap-3">
                <EnquiryButton text={quoteText} className="btn-shine w-full bg-brand text-white hover:bg-brand-dark">
                  Get a quotation
                </EnquiryButton>
                <Link to={`/contact?package=${p.slug}`} className="inline-flex items-center justify-center gap-1 rounded-full border-2 border-brand px-7 py-3 text-sm font-semibold text-brand transition hover:bg-brand hover:text-white">
                  Send an enquiry <ArrowRight size={15} />
                </Link>
              </div>
            </aside>
          </Reveal>
        </div>
      </Section>
    </>
  )
}
