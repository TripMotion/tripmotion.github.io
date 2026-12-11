import { Star } from 'lucide-react'
import { testimonials } from '../../data'
import Section from '../ui/Section'
import Heading from '../ui/Heading'
import Reveal from '../ui/Reveal'
import Carousel from '../ui/Carousel'

function Card({ t }) {
  return (
    <figure className="card-lift h-full rounded-2xl border border-slate-200 bg-white p-6">
      <div className="flex gap-1">{Array.from({ length: t.rating || 5 }, (_, i) => <Star key={i} size={16} className="fill-amber-400 text-amber-400" />)}</div>
      <blockquote className="mt-3 text-sm leading-relaxed">“{t.text}”</blockquote>
      <figcaption className="mt-4 text-sm font-semibold text-ink">{t.name}<span className="font-normal text-slate-500"> · {t.place}</span></figcaption>
    </figure>
  )
}

// Renders nothing until genuine reviews are added to data/testimonials.js
export default function Testimonials() {
  if (!testimonials.length) return null
  return (
    <Section id="testimonials" tone="cream">
      <Reveal><Heading title="What our guests say" /></Reveal>
      <Reveal delay={100} className="md:hidden">
        <Carousel
          ariaLabel="Guest reviews"
          items={testimonials.map((t) => ({ ...t, key: `${t.name}-${t.place}` }))}
          itemClassName="w-[88%] sm:w-[70%]"
          renderItem={(t) => <Card t={t} />}
        />
      </Reveal>
      <div className="hidden gap-6 md:grid md:grid-cols-3">
        {testimonials.map((t, i) => (
          <Reveal key={`${t.name}-${t.place}`} delay={i * 120}><Card t={t} /></Reveal>
        ))}
      </div>
    </Section>
  )
}
