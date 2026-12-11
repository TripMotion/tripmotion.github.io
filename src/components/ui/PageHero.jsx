export default function PageHero({ title, text, image, badge }) {
  return (
    <section className="relative flex min-h-[38vh] items-end overflow-hidden bg-ink pt-24 text-white sm:min-h-[46vh]">
      {image && <img src={image} alt="" className="hero-zoom absolute inset-0 h-full w-full object-cover opacity-45" />}
      <div className="absolute inset-0 bg-gradient-to-r from-ink/95 via-ink/60 to-ink/20 sm:via-ink/55 sm:to-ink/10" />
      <div className="relative mx-auto w-full max-w-6xl px-5 pb-10 sm:pb-14">
        {badge && <p className="hero-rise mb-4 inline-block rounded-full bg-brand-light px-4 py-1 text-xs font-bold uppercase tracking-widest text-ink">{badge}</p>}
        <h1 className="hero-rise max-w-3xl text-white [overflow-wrap:anywhere]" style={{ '--delay': '120ms' }}>{title}</h1>
        {text && <p className="hero-rise mt-4 max-w-xl text-base text-white/85 sm:text-lg" style={{ '--delay': '220ms' }}>{text}</p>}
      </div>
    </section>
  )
}
