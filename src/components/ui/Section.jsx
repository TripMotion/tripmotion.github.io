const tones = { white: '', mist: 'bg-mist', cream: 'bg-cream' }

export default function Section({ id, tone = 'white', className = '', children }) {
  return (
    <section id={id} className={`overflow-x-clip py-16 sm:py-20 md:py-28 ${tones[tone] ?? ''} ${className}`}>
      <div className="mx-auto max-w-6xl px-5">{children}</div>
    </section>
  )
}
