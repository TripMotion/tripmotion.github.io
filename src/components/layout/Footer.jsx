import { Link } from 'react-router-dom'
import { Calendar, Camera, MapPin } from 'lucide-react'
import { nav, site } from '../../data'
import { instagramLink } from '../../lib/contact'
import Logo from '../ui/Logo'

export default function Footer() {
  const c = site.contact
  const instagram = instagramLink()
  return (
    <footer className="bg-ink text-white/75">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:py-16 md:grid-cols-3">
        <div className="min-w-0">
          <Logo className="text-white" />
          <p className="mt-4 max-w-xs text-[15px]">{site.tagline}</p>
          <p className="mt-3 max-w-xs text-[13px] text-white/50">Agra · Fatehpur Sikri · Mathura · Vrindavan</p>
        </div>
        <ul className="space-y-2 text-[15px]">
          {nav.map((n) => <li key={n.to}><Link to={n.to} className="transition-colors hover:text-brand-light">{n.label}</Link></li>)}
        </ul>
        <ul className="min-w-0 space-y-2 text-[15px]">
          {c.phone && <li className="break-words">{c.phone}</li>}
          {c.email && <li className="break-words">{c.email}</li>}
          {instagram && (
            <li>
              <a href={instagram} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 transition-colors hover:text-brand-light">
                <Camera size={15} /> Instagram
              </a>
            </li>
          )}
          <li className="flex items-start gap-2"><MapPin size={15} className="mt-0.5 shrink-0" /><span>{c.location}</span></li>
          <li className="flex items-start gap-2"><Calendar size={15} className="mt-0.5 shrink-0" /><span>{c.hours}</span></li>
        </ul>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-sm">
        <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
        <p className="mt-1 text-xs text-white/40">Photos via Wikimedia Commons (CC BY-SA) and Unsplash.</p>
      </div>
    </footer>
  )
}
