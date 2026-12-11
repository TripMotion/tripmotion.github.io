import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Camera, Check, Clock, Copy, MapPin } from 'lucide-react'
import { defaultEnquiry, packages, site } from '../data'
import { instagramLink, quotationLink, quotationMessage, whatsappConfigured } from '../lib/contact'
import PageHero from '../components/ui/PageHero'
import Section from '../components/ui/Section'
import EnquiryButton from '../components/ui/EnquiryButton'
import Reveal from '../components/ui/Reveal'

const field = 'w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-ink outline-none focus:border-brand focus:ring-2 focus:ring-brand/20'
const label = 'block text-xs font-bold uppercase tracking-wider text-slate-500'

export default function Contact() {
  const [params] = useSearchParams()
  const preselected = packages.find((p) => p.slug === params.get('package'))?.title ?? ''
  const [f, setF] = useState({ name: '', phone: '', email: '', package: preselected, date: '', travellers: '', message: '' })
  const [sent, setSent] = useState(false)
  const [copied, setCopied] = useState(false)
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })

  const details = {
    packageTitle: f.package,
    name: f.name,
    phone: f.phone,
    guestEmail: f.email,
    date: f.date,
    travellers: f.travellers,
    message: f.message,
  }
  const href = quotationLink(details)
  const preview = quotationMessage(details)
  const instagram = instagramLink()

  const submit = (e) => {
    e.preventDefault()
    setSent(true)
    if (href) window.open(href, '_blank', 'noopener')
  }

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(preview)
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  return (
    <>
      <PageHero title="Get a quotation" text="Tell us the dates and the places. We'll reply with a clear, private itinerary and price." />
      <Section>
        <div className="grid gap-12 md:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <div className="space-y-6">
              <EnquiryButton text={defaultEnquiry} className="bg-brand text-white hover:bg-brand-dark">
                Chat on WhatsApp
              </EnquiryButton>
              <div className="rounded-2xl bg-cream p-6">
                <h2 className="text-xl">What happens next?</h2>
                <ul className="mt-4 space-y-3 text-sm">
                  <li className="flex gap-3"><span className="font-display text-brand-light">1</span>We read your plan and suggest the best of the three routes.</li>
                  <li className="flex gap-3"><span className="font-display text-brand-light">2</span>You get a quote with inclusions, timings and hotel options.</li>
                  <li className="flex gap-3"><span className="font-display text-brand-light">3</span>Confirm on WhatsApp and your driver details follow.</li>
                </ul>
              </div>
              <ul className="space-y-3 text-sm text-ink">
                <li className="flex items-center gap-3"><MapPin size={18} className="text-brand" />{site.contact.location}</li>
                <li className="flex items-center gap-3"><Clock size={18} className="text-brand" />{site.contact.hours}</li>
                {instagram && (
                  <li className="flex items-center gap-3"><Camera size={18} className="text-brand" />
                    <a href={instagram} target="_blank" rel="noreferrer" className="underline decoration-brand-light decoration-2 underline-offset-4">Follow on Instagram</a>
                  </li>
                )}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={120}>
            {sent ? (
              <div role="status" className="h-fit min-w-0 rounded-2xl bg-brand/10 p-6 sm:p-8">
                <h2 className="text-2xl">Your request is ready.</h2>
                <p className="mt-3 text-sm">
                  {whatsappConfigured || site.contact.email
                    ? 'Finish sending it in the window that just opened.'
                    : 'Our WhatsApp line is being connected. Copy the request below and send it to us directly.'}
                </p>
                <pre className="mt-5 overflow-x-auto whitespace-pre-wrap break-words rounded-xl bg-white p-4 font-sans text-sm text-ink ring-1 ring-ink/10">{preview}</pre>
                <button onClick={copy} className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full border-2 border-brand px-5 py-2 text-sm font-semibold text-brand transition hover:bg-brand hover:text-white sm:w-auto">
                  {copied ? <Check size={16} /> : <Copy size={16} />}{copied ? 'Copied' : 'Copy request'}
                </button>
              </div>
            ) : (
              <form onSubmit={submit} className="card-lift flex min-w-0 flex-col gap-4 rounded-2xl bg-white p-5 shadow-lg ring-1 ring-ink/5 sm:p-8">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-sea">Quotation request</p>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className={label}>Your name<input required placeholder="Name" value={f.name} onChange={set('name')} className={`mt-2 ${field}`} /></label>
                  <label className={label}>WhatsApp number<input required placeholder="+91 …" value={f.phone} onChange={set('phone')} className={`mt-2 ${field}`} /></label>
                </div>
                <label className={label}>Email (optional)<input type="email" placeholder="you@example.com" value={f.email} onChange={set('email')} className={`mt-2 ${field}`} /></label>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className={label}>Interested in
                    <select value={f.package} onChange={set('package')} className={`mt-2 ${field}`}>
                      <option value="">Custom itinerary</option>
                      {packages.map((p) => <option key={p.slug} value={p.title}>{p.title}</option>)}
                    </select>
                  </label>
                  <label className={label}>Travel date<input type="date" value={f.date} onChange={set('date')} className={`mt-2 ${field}`} /></label>
                </div>
                <label className={label}>Travellers<input placeholder="e.g. 2 adults" value={f.travellers} onChange={set('travellers')} className={`mt-2 ${field}`} /></label>
                <label className={label}>Anything else?<textarea rows="4" placeholder="Sunrise Taj? Fatehpur Sikri? Vrindavan aarti? Tell us…" value={f.message} onChange={set('message')} className={`mt-2 ${field}`} /></label>
                <button type="submit" className="btn-shine mt-2 w-full rounded-full bg-brand px-8 py-3 font-semibold text-white transition hover:bg-brand-dark sm:w-auto">
                  Send quotation request
                </button>
                <p className="text-xs text-slate-500">Your details open directly in WhatsApp so nothing gets lost in a form.</p>
              </form>
            )}
          </Reveal>
        </div>
      </Section>
    </>
  )
}
