import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { defaultEnquiry, nav } from '../../data'
import Logo from '../ui/Logo'
import EnquiryButton from '../ui/EnquiryButton'

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  useEffect(() => { setOpen(false) }, [pathname])
  const solid = scrolled || open || pathname !== '/'
  const link = ({ isActive }) =>
    `py-1 text-[15px] font-medium transition-colors hover:text-brand-light ${solid ? 'text-ink' : 'text-white'} ${isActive ? 'border-b-2 border-brand-light' : 'border-b-2 border-transparent'}`
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors ${solid ? 'bg-white shadow-sm' : 'bg-transparent'}`}>
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
        <Link to="/" aria-label="TripMotion home" className={`min-w-0 shrink ${solid ? 'text-ink' : 'text-white'}`}><Logo /></Link>
        <div className="hidden items-center gap-7 md:flex">
          <nav className="flex items-center gap-7">
            {nav.map((n) => <NavLink key={n.to} to={n.to} end={n.to === '/'} className={link}>{n.label}</NavLink>)}
          </nav>
          <EnquiryButton
            text={defaultEnquiry}
            className={`px-5 py-2 text-sm ${solid ? 'bg-brand text-white hover:bg-brand-dark' : 'border-2 border-white/80 text-white hover:bg-white hover:text-ink'}`}
          >
            Get a quote
          </EnquiryButton>
        </div>
        <button aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)} className={`shrink-0 md:hidden ${solid ? 'text-ink' : 'text-white'}`}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav className="flex flex-col border-t border-line bg-white px-5 py-3 md:hidden">
          {nav.map((n) => <NavLink key={n.to} to={n.to} end={n.to === '/'} className="py-3 font-medium text-ink">{n.label}</NavLink>)}
          <EnquiryButton text={defaultEnquiry} className="my-3 w-full bg-brand text-white">Get a quote</EnquiryButton>
        </nav>
      )}
    </header>
  )
}
