import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

export default function Carousel({ items, renderItem, ariaLabel, className = '', itemClassName = '', autoPlay = false, interval = 3200 }) {
  const ref = useRef(null)
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  const scrollTo = (i) => {
    const el = ref.current
    if (!el) return
    const clamped = Math.max(0, Math.min(i, items.length - 1))
    const child = el.children[clamped]
    if (child) el.scrollTo({ left: child.offsetLeft - el.offsetLeft, behavior: 'smooth' })
  }

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const onScroll = () => {
      const kids = [...el.children]
      if (!kids.length) return
      const mid = el.scrollLeft + el.clientWidth * 0.35
      let nearest = 0
      let best = Infinity
      kids.forEach((kid, i) => {
        const d = Math.abs(kid.offsetLeft - mid)
        if (d < best) { best = d; nearest = i }
      })
      setIndex(nearest)
    }
    el.addEventListener('scroll', onScroll, { passive: true })
    return () => el.removeEventListener('scroll', onScroll)
  }, [items.length])

  useEffect(() => {
    if (!autoPlay || paused || items.length < 2) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) return
    const id = window.setInterval(() => {
      const el = ref.current
      if (!el) return
      const kids = [...el.children]
      if (!kids.length) return
      const mid = el.scrollLeft + el.clientWidth * 0.35
      let nearest = 0
      let best = Infinity
      kids.forEach((kid, i) => {
        const d = Math.abs(kid.offsetLeft - mid)
        if (d < best) { best = d; nearest = i }
      })
      const next = nearest >= items.length - 1 ? 0 : nearest + 1
      const child = kids[next]
      if (child) el.scrollTo({ left: child.offsetLeft - el.offsetLeft, behavior: 'smooth' })
    }, interval)
    return () => window.clearInterval(id)
  }, [autoPlay, paused, items.length, interval])

  return (
    <div className={className} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocusCapture={() => setPaused(true)} onBlurCapture={() => setPaused(false)}>
      <div className="mb-5 flex items-center justify-end gap-2">
        <button
          type="button"
          aria-label="Previous"
          onClick={() => scrollTo(index - 1)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-white text-ink transition hover:border-brand hover:text-brand"
        >
          <ChevronLeft size={20} />
        </button>
        <button
          type="button"
          aria-label="Next"
          onClick={() => scrollTo(index + 1)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-white text-ink transition hover:border-brand hover:text-brand"
        >
          <ChevronRight size={20} />
        </button>
      </div>

      <div
        ref={ref}
        aria-label={ariaLabel}
        className="no-scrollbar -mx-1 flex snap-x snap-mandatory gap-5 overflow-x-auto px-1 pb-2 scroll-smooth"
      >
        {items.map((item, i) => (
          <div key={item.key ?? i} className={`snap-start ${itemClassName}`}>
            {renderItem(item, i)}
          </div>
        ))}
      </div>

      <div className="mt-5 flex justify-center gap-2">
        {items.map((item, i) => (
          <button
            key={item.key ?? i}
            type="button"
            aria-label={`Go to slide ${i + 1}`}
            onClick={() => scrollTo(i)}
            className={`h-2.5 rounded-full transition-all ${i === index ? 'w-7 bg-brand' : 'w-2.5 bg-line hover:bg-brand/40'}`}
          />
        ))}
      </div>
    </div>
  )
}
