import { Camera, Compass, MoonStar, Sunrise } from 'lucide-react'
import Section from '../ui/Section'
import Heading from '../ui/Heading'
import Reveal from '../ui/Reveal'

const items = [
  { icon: Sunrise, title: 'Golden-hour starts', text: 'Sunrise Taj and sunset river views planned around the best light.' },
  { icon: Compass, title: 'Local route sense', text: 'Gate timing, detours and pacing handled by people who know the road.' },
  { icon: Camera, title: 'Photo-worthy stops', text: 'The iconic frames, plus quieter corners most rush tours skip.' },
  { icon: MoonStar, title: 'Culture after dark', text: 'Aarti, bazaars and evening walks when the day calls for it.' },
]

export default function ExperienceStrip() {
  return (
    <Section tone="mist">
      <Reveal>
        <Heading
          title="Built for modern travellers"
          text="Less tourist chaos, more good moments. The details are handled before you ask."
        />
      </Reveal>
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {items.map(({ icon: Icon, title, text }, i) => (
          <Reveal key={title} delay={i * 90}>
            <div className="card-lift group h-full rounded-3xl bg-white p-6 shadow-sm ring-1 ring-ink/5">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-light/15 text-sea transition-transform duration-500 group-hover:-translate-y-1">
                <Icon size={22} />
              </div>
              <h3 className="mt-5 text-xl font-bold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed">{text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
