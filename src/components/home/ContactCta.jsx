import { Link } from 'react-router-dom'
import { Camera } from 'lucide-react'
import { defaultEnquiry } from '../../data'
import { instagramLink } from '../../lib/contact'
import EnquiryButton from '../ui/EnquiryButton'
import Reveal from '../ui/Reveal'

export default function ContactCta() {
  const instagram = instagramLink()
  return (
    <section className="relative overflow-hidden bg-brand py-20 text-white md:py-24">
      <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-brand-light/10 blur-3xl" aria-hidden="true" />
      <div className="absolute -bottom-32 left-10 h-72 w-72 rounded-full bg-white/5 blur-3xl" aria-hidden="true" />
      <Reveal className="relative mx-auto max-w-6xl px-5">
        <p className="text-xs font-bold uppercase tracking-[0.28em] text-brand-light">Your trip, your pace</p>
        <h2 className="mt-4 max-w-2xl text-white">Send the reel. We&apos;ll send the itinerary.</h2>
        <p className="mt-4 max-w-xl text-white/85">Tell us your dates and group size on WhatsApp. You&apos;ll get a clear quotation for the 1-day, 2D/1N or 3D/2N route — no back-and-forth guesswork.</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
          <EnquiryButton text={defaultEnquiry} className="btn-shine w-full bg-brand-light text-ink hover:bg-white sm:w-auto">
            Ask for a quotation
          </EnquiryButton>
          <Link to="/contact" className="btn-shine inline-flex items-center justify-center rounded-full border-2 border-white/80 px-7 py-3 font-semibold transition hover:bg-white hover:text-ink">
            Send an enquiry
          </Link>
          {instagram && (
            <a href={instagram} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-white/40 px-7 py-3 font-semibold transition hover:border-brand-light hover:text-brand-light">
              <Camera size={18} /> DM us on Instagram
            </a>
          )}
        </div>
      </Reveal>
    </section>
  )
}
