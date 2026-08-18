/* ──────────────────────────────────────────────────────────────────────────
   7. THE FINALE.

   Her name, as large as the viewport will allow, written a letter at a time
   and then left to drift. The ink flourish returns one last time — the same
   stroke as the letter's closing, scaled up, so it reads as one hand rather
   than as an effect used twice.

   The sign-off deliberately drops the "your hubby" line the letter already
   carried. Saying it twice would make it a footer.
   ────────────────────────────────────────────────────────────────────────── */

import { useRef } from 'react'
import { motion } from 'framer-motion'
import config from '../config.js'
import Flourish from './Flourish.jsx'
import { MaskChars } from './MaskText.jsx'
import { SECTION_X } from '../lib/layout.js'
import { useParallax, useReveal } from '../hooks/useReveal.js'
import { useReducedMotion } from '../hooks/useReducedMotion.js'
import { formatLongDate } from '../lib/dates.js'

export default function Finale() {
  const { finale, sender, birthday } = config
  const root = useRef(null)
  const nameRef = useRef(null)
  const reduced = useReducedMotion()

  useReveal(root, { y: 26, stagger: 0.14, start: 'top 78%' })
  useParallax(nameRef, 90)

  return (
    <section
      ref={root}
      className={`screen relative flex flex-col justify-center overflow-hidden pb-20 pt-28 md:pb-24 ${SECTION_X}`}
    >
      <p data-reveal className="t-folio mb-12 md:mb-16">
        {finale.folio}
      </p>

      {finale.line ? (
        <p data-reveal className="t-caption mb-6 max-w-[28ch] text-xl md:mb-8 md:text-2xl">
          {finale.line}
        </p>
      ) : null}

      {/* Three elements, three jobs — the scroll parallax, the slow float and
          each letter's own rise. Stacking them on one node is how GSAP and
          Framer end up fighting over the same transform.

          No data-reveal here: the letters arrive on their own, and a fade over
          the top of them would only mute the thing that makes this land. */}
      <div ref={nameRef}>
        <motion.div
          animate={reduced ? { y: 0 } : { y: [0, -12, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        >
          <MaskChars
            as="h2"
            text={finale.name}
            stagger={0.09}
            duration={1.5}
            className="t-display -ml-[0.05em] block text-[clamp(5rem,30vw,14rem)] leading-[0.86] text-ink"
          />
        </motion.div>
      </div>

      {/* Pushed right on desktop so the finale doesn't collapse into one
          centred stack. */}
      <div data-reveal className="mt-16 md:mt-24 md:self-end md:text-right">
        <p className="t-caption text-lg">{finale.signOff}</p>
        <MaskChars
          as="p"
          text={sender}
          stagger={0.05}
          className="t-display-sm mt-2 text-[1.75rem] md:text-4xl"
        />
        <Flourish
          className="mt-2 h-12 w-52 text-rose md:ml-auto md:h-16 md:w-72"
          width={1.9}
          duration={2.3}
          delay={0.35}
        />
      </div>

      {/* Colophon. The one date on the page that never needed checking. */}
      {finale.dateline ? (
        <p data-reveal className="t-folio mt-20 md:mt-28">
          {formatLongDate(birthday)}
        </p>
      ) : null}
    </section>
  )
}
