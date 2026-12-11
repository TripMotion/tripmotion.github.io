import { Link } from 'react-router-dom'
import { getDestination } from '../../data'
import Price from './Price'
import Reveal from './Reveal'

export default function PackageRow({ p, index = 0 }) {
  const dest = getDestination(p.destination)
  return (
    <Reveal
      as="article"
      delay={index * 110}
      className="grid items-start gap-5 border-t-2 border-ink py-8 sm:grid-cols-[9rem_1fr] sm:items-center sm:gap-6 md:grid-cols-[10rem_1fr_auto] md:gap-10"
    >
      <div className="w-28 overflow-hidden rounded-t-full bg-line sm:w-full">
        <img src={p.image} alt={p.title} loading="lazy" className="aspect-[3/4] w-full object-cover transition duration-700 hover:scale-105" />
      </div>
      <div className="min-w-0">
        <p className="text-sm font-semibold text-sea">{p.badge} · {dest?.name}</p>
        <h3 className="mt-1 text-2xl md:text-3xl">{p.title}</h3>
        <p className="mt-2 text-slate-600">{p.summary}</p>
        <p className="mt-3 text-sm text-ink">{p.duration}, {p.groupSize.toLowerCase()}</p>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-4 sm:col-span-2 md:col-span-1 md:flex-col md:items-end">
        <Price value={p.price} />
        <Link to={`/packages/${p.slug}`} className="btn-shine inline-flex items-center justify-center rounded-full bg-brand px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-ink">
          See the plan
        </Link>
      </div>
    </Reveal>
  )
}
