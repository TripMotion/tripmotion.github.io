const stops = {
  'Fatehpur Sikri': [92, 168],
  Agra: [248, 232],
  Mathura: [238, 108],
  Vrindavan: [318, 70],
}

// Fatehpur Sikri sits west of Agra, on the Jaipur road — not on the way to Braj.
// So the map shows a return loop from Agra, plus the separate road north to Mathura and Vrindavan.
const spurOut = 'M248 232 Q170 196 92 168'
const spurBack = 'M92 168 Q150 222 248 232'
const toMathura = 'M248 232 Q288 174 238 108'
const toVrindavan = 'M238 108 Q288 96 318 70'

const dist = [
  ['40 km each way', 150, 240],
  ['60 km', 300, 176],
  ['15 km', 292, 84],
]

export default function RouteMap() {
  return (
    <figure className="mx-auto max-w-md rounded-t-[10rem] rounded-b-3xl bg-white/95 p-5 pt-10 text-ink shadow-2xl ring-1 ring-ink/10 backdrop-blur sm:p-8 sm:pt-14">
      <svg viewBox="0 0 390 300" role="img" aria-label="Authentic route: Agra to Fatehpur Sikri and back, then Agra to Mathura 60 km, then Vrindavan 15 km" className="h-auto w-full">
        {/* Side trip: Agra ↔ Fatehpur Sikri */}
        <path d={spurOut} pathLength="1" className="route-line" fill="none" stroke="#b26a00" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="1" opacity=".8" />
        <path d={spurBack} pathLength="1" className="route-line" fill="none" stroke="#b26a00" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="1" opacity=".55" />

        {/* Main road: Agra → Mathura → Vrindavan */}
        <path d={toMathura} pathLength="1" className="route-line" fill="none" stroke="#26336f" strokeWidth="3" strokeLinecap="round" strokeDasharray="1" />
        <path d={toVrindavan} pathLength="1" className="route-line" fill="none" stroke="#26336f" strokeWidth="3" strokeLinecap="round" strokeDasharray="1" />

        {dist.map(([label, x, y]) => (
          <text key={label} x={x} y={y} textAnchor="middle" fontSize="10.5" fill="#b26a00" fontFamily="Figtree, sans-serif" fontWeight="700">{label}</text>
        ))}

        {Object.entries(stops).map(([name, [x, y]], i) => (
          <g key={name} className="route-stop" style={{ animationDelay: `${0.35 + i * 0.45}s` }}>
            <circle cx={x} cy={y} r="10" fill="#f5a524" stroke="#0f1535" strokeWidth="3" />
            <text x={x} y={y - (name === 'Agra' ? -28 : 21)} textAnchor="middle" fontSize={name.length > 8 ? 12 : 17} fontFamily="'Young Serif', serif" fill="#0f1535">{name}</text>
          </g>
        ))}

        {/* A separate shuttle loops Agra–Fatehpur Sikri and back, while the main trip continues to Braj */}
        <circle className="route-traveler" r="5" fill="#f5a524" stroke="#0f1535" strokeWidth="2">
          <animateMotion dur="6s" repeatCount="indefinite" path={`${spurOut} ${spurBack}`} />
        </circle>
        <circle className="route-traveler" r="5.5" fill="#26336f" stroke="#f5a524" strokeWidth="2" style={{ animationDelay: '2.6s' }}>
          <animateMotion dur="7s" repeatCount="indefinite" path={`${toMathura} ${toVrindavan}`} />
        </circle>
      </svg>
      <figcaption className="mt-3 text-center text-xs leading-relaxed text-slate-600 sm:text-sm">
        Agra ↔ Fatehpur Sikri is a side trip. The Braj road runs north to Mathura, then Vrindavan.
      </figcaption>
    </figure>
  )
}
