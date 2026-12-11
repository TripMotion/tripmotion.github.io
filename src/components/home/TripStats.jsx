import { Clock3, MapPinned, MessageCircle, ShieldCheck } from 'lucide-react'
import Section from '../ui/Section'
import Reveal from '../ui/Reveal'

const stats = [
  { icon: MapPinned, value: '4', label: 'Iconic stops', note: 'Agra, Sikri, Mathura, Vrindavan' },
  { icon: Clock3, value: '3', label: 'Curated routes', note: 'Day trip to 3D/2N trail' },
  { icon: ShieldCheck, value: '100%', label: 'Private trips', note: 'Your pace, your people' },
  { icon: MessageCircle, value: 'Fast', label: 'WhatsApp quotes', note: 'Clear plan, no guesswork' },
]

export default function TripStats() {
  return (
    <Section className="py-10 sm:py-12 md:py-14">
      <Reveal>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map(({ icon: Icon, value, label, note }) => (
            <div key={label} className="card-lift rounded-2xl border border-line bg-white/80 p-5 shadow-sm backdrop-blur">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-brand/8 text-brand">
                  <Icon size={20} />
                </div>
                <div className="min-w-0">
                  <div className="flex items-baseline gap-2">
                    <p className="font-display text-3xl leading-none text-ink">{value}</p>
                    <p className="text-sm font-semibold text-ink">{label}</p>
                  </div>
                  <p className="mt-2 text-sm text-slate-600">{note}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Reveal>
    </Section>
  )
}
