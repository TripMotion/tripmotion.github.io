const places = [
  'Taj Mahal', 'Agra Fort', 'Fatehpur Sikri', 'Buland Darwaza',
  'Mathura', 'Vishram Ghat', 'Banke Bihari', 'Vrindavan',
]

export default function Marquee() {
  const row = [...places, ...places]
  return (
    <div className="marquee overflow-hidden border-y border-white/10 bg-brand py-3 text-white" aria-label="Places we cover">
      <div className="marquee-track">
        {row.map((place, i) => (
          <span key={`${place}-${i}`} className="mx-4 flex shrink-0 items-center gap-4 whitespace-nowrap font-display text-base sm:mx-7 sm:gap-7 sm:text-lg">
            {place}<span className="text-brand-light" aria-hidden="true">✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}
