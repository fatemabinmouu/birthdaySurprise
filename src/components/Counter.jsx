/* ──────────────────────────────────────────────────────────────────────────
   5. THE COUNT.

   Days, not a live-ticking seconds odometer — that's the gimmick this section
   is deliberately avoiding. One number, counted up once, then left alone.
   The rule underneath draws itself in as the number settles, so the section
   assembles rather than appears.
   ────────────────────────────────────────────────────────────────────────── */

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import config from '../config.js'
import Folio from './Folio.jsx'
import { SECTION_X } from '../lib/layout.js'
import { useDraw, useReveal } from '../hooks/useReveal.js'
import { prefersReducedMotion } from '../hooks/useReducedMotion.js'
import { daysSince, formatLongDate, yearsAndDays } from '../lib/dates.js'

gsap.registerPlugin(ScrollTrigger)

export default function Counter() {
  const { counter } = config
  const root = useRef(null)
  const numberRef = useRef(null)

  useReveal(root, { y: 24, stagger: 0.1 })
  useDraw(root, { duration: 1.8, start: 'top 86%' })

  const total = daysSince(counter.date)
  const { years, days } = yearsAndDays(counter.date)

  useEffect(() => {
    const el = numberRef.current
    if (!el) return

    if (prefersReducedMotion()) {
      el.textContent = total.toLocaleString()
      return
    }

    const counted = { value: 0 }
    const ctx = gsap.context(() => {
      gsap.to(counted, {
        value: total,
        duration: 2.4,
        ease: 'expo.out',
        scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        onUpdate: () => {
          el.textContent = Math.round(counted.value).toLocaleString()
        },
      })
    })

    return () => ctx.revert()
  }, [total])

  const caption = String(counter.caption || '').replace('{date}', formatLongDate(counter.date))

  return (
    <section
      ref={root}
      className={`relative pb-28 pt-24 md:pb-36 md:pt-32 ${SECTION_X}`}
    >
      <Folio mark={counter.folio} eyebrow={counter.eyebrow} />

      <div data-reveal className="flex flex-wrap items-baseline gap-x-7 gap-y-2">
        <span
          ref={numberRef}
          className="t-display tabular text-[clamp(4rem,20vw,8.5rem)] text-ink"
        >
          0
        </span>

        <span className="pb-2">
          <span className="t-folio block">{counter.label}</span>
          <span className="t-caption mt-2 block text-base">
            {years} {years === 1 ? 'year' : 'years'}, {days} {days === 1 ? 'day' : 'days'}
          </span>
        </span>
      </div>

      {/* The rule is a child of the reveal, not the reveal itself: the reveal
          tween ends with clearProps on transform, which would wipe the scaleX
          the draw is holding. One transform per element, always. */}
      <div data-reveal className="mt-10 max-w-[52ch] md:mt-14">
        <div data-draw className="hairline" />
      </div>

      <p data-reveal className="t-caption mt-5 max-w-[40ch] text-lg">
        {caption}
      </p>
    </section>
  )
}
