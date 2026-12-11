import { Link } from 'react-router-dom'
import { ArrowDown, Play } from 'lucide-react'
import { img, site, defaultEnquiry } from '../../data'
import EnquiryButton from '../ui/EnquiryButton'
import RouteMap from './RouteMap'

const petals = [
  { left: '8%', dur: '15s', delay: '0s', size: 7 },
  { left: '22%', dur: '19s', delay: '3s', size: 5 },
  { left: '38%', dur: '14s', delay: '7s', size: 9 },
  { left: '55%', dur: '21s', delay: '1s', size: 6 },
  { left: '71%', dur: '17s', delay: '5s', size: 8 },
  { left: '86%', dur: '20s', delay: '9s', size: 5 },
  { left: '46%', dur: '23s', delay: '12s', size: 6 },
  { left: '94%', dur: '16s', delay: '2s', size: 7 },
]

export default function Hero() {
  return (
    <section className="relative flex min-h-[100svh] items-end overflow-hidden bg-ink text-white">
      <img
        src={img('taj', 2000)}
        alt=""
        className="hero-zoom absolute inset-0 h-full w-full object-cover"
        fetchPriority="high"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/95 via-ink/65 to-ink/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-ink/40" />

      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {petals.map((petal, i) => (
          <span
            key={i}
            className="petal absolute bottom-0 rounded-full bg-brand-light/80 blur-[0.4px]"
            style={{
              left: petal.left,
              width: petal.size,
              height: petal.size,
              '--dur': petal.dur,
              '--delay': petal.delay,
            }}
          />
        ))}
      </div>

      <div className="relative mx-auto grid w-full max-w-6xl items-end gap-10 px-5 pb-20 pt-28 sm:pb-24 sm:pt-32 lg:grid-cols-[1.25fr_0.75fr] lg:gap-12">
        <div className="min-w-0">
          <p className="hero-rise flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.2em] text-brand-light sm:text-xs sm:tracking-[0.28em]" style={{ '--delay': '100ms' }}>
            <span className="h-px w-8 shrink-0 bg-brand-light sm:w-10" />
            <span className="min-w-0">Agra · Fatehpur Sikri · Mathura · Vrindavan</span>
          </p>
          <h1 className="hero-rise mt-6 max-w-3xl text-white" style={{ '--delay': '220ms' }}>
            The Taj, the forts, <span className="text-brand-light">& Krishna&apos;s lanes.</span>
          </h1>
          <p className="hero-rise mt-6 max-w-xl text-base text-white/90 sm:text-lg" style={{ '--delay': '340ms' }}>{site.description}</p>
          <div className="hero-rise mt-8 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:gap-4" style={{ '--delay': '460ms' }}>
            <Link to="/packages" className="btn-shine inline-flex items-center justify-center gap-2 rounded-full bg-brand-light px-7 py-3.5 font-semibold text-ink transition hover:bg-white sm:px-8">
              <Play size={17} fill="currentColor" />Explore itineraries
            </Link>
            <EnquiryButton
              text={defaultEnquiry}
              className="btn-shine w-full border-2 border-white/80 text-white hover:bg-white hover:text-ink sm:w-auto"
            >
              Get a WhatsApp quote
            </EnquiryButton>
          </div>
          <div className="hero-rise mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/80 sm:mt-10 sm:gap-x-8 sm:gap-y-3" style={{ '--delay': '580ms' }}>
            <span><b className="text-brand-light">1</b> day tour</span>
            <span><b className="text-brand-light">2</b> days / 1 night</span>
            <span><b className="text-brand-light">3</b> days / 2 nights</span>
          </div>
        </div>
        <div className="hero-rise hidden lg:block" style={{ '--delay': '500ms' }}>
          <RouteMap />
        </div>
      </div>

      <div className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-white/60 md:flex" aria-hidden="true">
        <span className="text-[10px] font-bold uppercase tracking-[0.3em]">Scroll</span>
        <ArrowDown size={18} className="scroll-cue" />
      </div>
    </section>
  )
}
