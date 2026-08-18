/* ──────────────────────────────────────────────────────────────────────────
   6. THE WISH.

   The second thing on this page she can actually do, and the last thing
   before the finale. One candle, drawn rather than illustrated, standing on
   a rule that draws itself in. She taps it, the flame is snuffed, the smoke
   climbs, and the line underneath arrives.

   It only happens once. The tap that matters is the first one — offering it
   again would turn a moment into a toy.

   The flame's flicker and its snuff are CSS, not JS: two nested groups, one
   transform each, so the endless keyframes and the one-off transition never
   overwrite one another. Reduced motion then flattens both for free.
   ────────────────────────────────────────────────────────────────────────── */

import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import config from '../config.js'
import Folio from './Folio.jsx'
import { MaskLine, MaskLines } from './MaskText.jsx'
import { SECTION_X } from '../lib/layout.js'
import { useDraw, useReveal } from '../hooks/useReveal.js'
import { useReducedMotion } from '../hooks/useReducedMotion.js'
import { formatDayMonth } from '../lib/dates.js'

export default function Wish() {
  const { wish, birthday } = config
  const root = useRef(null)
  const reduced = useReducedMotion()
  const [out, setOut] = useState(false)

  useReveal(root, { each: true, y: 24, start: 'top 86%' })
  useDraw(root, { duration: 1.6, start: 'top 84%' })

  /* The granted line adds height to the middle of the page, which moves every
     scroll trigger below it. Measure again once it has settled, or the finale
     reveals at the wrong moment. */
  useEffect(() => {
    if (!out) return
    const t = setTimeout(() => ScrollTrigger.refresh(), 1000)
    return () => clearTimeout(t)
  }, [out])

  return (
    <section
      ref={root}
      className={`relative pb-28 pt-24 md:pb-40 md:pt-32 ${SECTION_X}`}
    >
      <Folio mark={wish.folio} eyebrow={wish.eyebrow} />

      <div className="md:flex md:items-end md:justify-between md:gap-16">
        <div className="md:max-w-[20ch]">
          <MaskLines
            text={wish.heading}
            className="t-display max-w-[14ch] text-[clamp(2.1rem,8.5vw,4.25rem)]"
          />
          <p data-reveal className="t-caption mt-5 text-lg">
            {formatDayMonth(birthday)}
          </p>
        </div>

        {/* Right-leaning on a phone too, so this doesn't collapse into one
            centred column like every other birthday page. */}
        <div className="ml-auto mt-16 w-[14rem] shrink-0 md:ml-0 md:mt-0 md:w-[17rem]">
          <button
            type="button"
            onClick={() => setOut(true)}
            disabled={out}
            aria-label={out ? 'The candle is out' : wish.prompt}
            className="block w-full text-left disabled:cursor-default"
          >
            <Candle out={out} reduced={reduced} className="ml-[14%] block w-[7.5rem] md:w-[9rem]" />
          </button>

          {/* The surface it stands on. Its own element, because the reveal
              above it ends by clearing transforms and would wipe the draw. */}
          <div data-reveal>
            <div data-draw className="hairline" />
          </div>

          <p className="t-folio mt-5 h-3">{out ? '' : wish.prompt}</p>
        </div>
      </div>

      {/* Announced when it appears — she may be using a screen reader, and
          this is the reply to something she just did. */}
      <div role="status" className="mt-14 max-w-[38ch] md:mt-20 md:max-w-[42ch]">
        {out ? (
          <MaskLine
            inView={false}
            delay={reduced ? 0 : 0.6}
            duration={1.3}
            className="t-display-sm text-[1.4rem] leading-[1.45] md:text-[1.7rem]"
          >
            {wish.granted}
          </MaskLine>
        ) : null}
      </div>
    </section>
  )
}

/* ── The candle ───────────────────────────────────────────────────────────
   Line art, not an illustration: the same hairline weight as the rules and
   folio marks elsewhere, so it belongs to the page. The glow is three flat
   tints stacked, not a gradient — there isn't one gradient on this site and
   this wasn't the place to start.

   The body runs past the bottom of the viewBox on purpose, so the candle
   meets the rule underneath it with no seam. */
function Candle({ out, reduced, className = '' }) {
  return (
    <svg viewBox="0 0 120 300" fill="none" aria-hidden="true" className={className}>
      <g className={`glow ${out ? 'is-out' : ''}`}>
        <circle cx="60" cy="74" r="42" fill="var(--color-gold)" opacity="0.045" />
        <circle cx="60" cy="74" r="29" fill="var(--color-gold)" opacity="0.05" />
        <circle cx="60" cy="74" r="18" fill="var(--color-gold)" opacity="0.06" />
      </g>

      {/* Wax */}
      <path d="M47.5 113 L44 301 L76 301 L72.5 113 Z" fill="var(--color-paper-2)" />
      <path
        d="M48 116 C 45.8 124, 47.4 132, 49.2 137 C 51.2 131, 51.8 123, 50.4 116 Z"
        fill="var(--color-paper-2)"
        stroke="var(--color-ink-faint)"
        strokeWidth="1"
      />
      <path
        d="M47.5 113 L44 301"
        stroke="var(--color-ink-faint)"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M72.5 113 L76 301"
        stroke="var(--color-ink-faint)"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <ellipse
        cx="60"
        cy="113"
        rx="12.5"
        ry="3.6"
        fill="#fdfaf7"
        stroke="var(--color-ink-faint)"
        strokeWidth="1.2"
      />
      <path
        d="M51.5 114.5 C 55 118, 65 118, 68.5 114.5"
        stroke="var(--color-ink-faint)"
        strokeWidth="0.9"
        strokeLinecap="round"
        opacity="0.7"
      />

      {/* Wick */}
      <path
        d="M60 113 C 60 106, 59.2 101, 60 97"
        stroke="var(--color-ink)"
        strokeWidth="1.6"
        strokeLinecap="round"
      />

      {/* Smoke — drawn from the wick upward, then gone. Mounted only for the
          blow-out, so the draw always starts from nothing. */}
      {out && !reduced ? (
        <motion.path
          d="M60 95 C 55 84, 66 77, 58 64 C 51 52, 63 45, 59 31"
          stroke="var(--color-ink-faint)"
          strokeWidth="1.6"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: [0, 0.55, 0.5, 0] }}
          transition={{
            pathLength: { duration: 2.2, ease: [0.33, 1, 0.68, 1], delay: 0.18 },
            opacity: { duration: 2.9, times: [0, 0.18, 0.6, 1], delay: 0.18 },
          }}
        />
      ) : null}

      {/* Flame. Outer group snuffs, inner group flickers. */}
      <g className={`flame-snuff ${out ? 'is-out' : ''}`}>
        <g className="flame-flicker">
          <path
            d="M60 97 C 49.5 88, 47.5 73, 60 51 C 72.5 73, 70.5 88, 60 97 Z"
            fill="var(--color-gold)"
            opacity="0.9"
          />
          <path
            d="M60 95 C 54.5 88.5, 53.5 78, 60 65 C 66.5 78, 65.5 88.5, 60 95 Z"
            fill="var(--color-paper)"
            opacity="0.6"
          />
        </g>
      </g>
    </svg>
  )
}
