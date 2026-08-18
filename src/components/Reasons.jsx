/* ──────────────────────────────────────────────────────────────────────────
   4. REASONS.

   A real list, so it's really numbered — but 1–8, not 01–08. The zero
   padding is what makes numbered lists look templated.

   Each reason lands as two small events rather than one block appearing: the
   numeral rises out from behind the margin — the envelope's move, reused at
   small scale — and the sentence follows it a beat later. Eight of those in
   sequence becomes a rhythm. The numeral gets the movement; the sentence
   stays quiet, because two things competing for attention is one too many.
   ────────────────────────────────────────────────────────────────────────── */

import { useRef } from 'react'
import { motion } from 'framer-motion'
import config from '../config.js'
import Folio from './Folio.jsx'
import { MaskLines } from './MaskText.jsx'
import { SECTION_X } from '../lib/layout.js'
import { useReveal } from '../hooks/useReveal.js'
import { useReducedMotion } from '../hooks/useReducedMotion.js'

const EASE = [0.16, 1, 0.3, 1]

/* The list item only orchestrates — it never moves anything itself. */
const ITEM = {
  hidden: {},
  show: { transition: { staggerChildren: 0.17, delayChildren: 0.04 } },
}

/* 112%, not 100% — the mask leaves a little slack underneath for descenders,
   and the numeral has to start below that or its top edge shows. */
const RISE = {
  hidden: { y: '112%' },
  show: { y: 0, transition: { duration: 1.15, ease: EASE } },
}

const SOFT = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 1.05, ease: EASE } },
}

export default function Reasons() {
  const { reasons } = config
  const root = useRef(null)
  const reduced = useReducedMotion()

  useReveal(root, { each: true, y: 30, start: 'top 82%' })

  /* With reduced motion nothing is orchestrated at all: no variants means no
     child is ever waiting to be released, so everything renders at rest. */
  const orchestrate = reduced
    ? {}
    : {
        variants: ITEM,
        initial: 'hidden',
        whileInView: 'show',
        viewport: { once: true, amount: 0.55 },
      }

  return (
    <section
      ref={root}
      className={`relative bg-blush/35 pb-28 pt-24 md:pb-40 md:pt-32 ${SECTION_X}`}
    >
      <Folio mark={reasons.folio} eyebrow={reasons.eyebrow} />

      <MaskLines
        text={reasons.heading}
        className="t-display mb-20 max-w-[14ch] text-[clamp(2.1rem,8.5vw,4.25rem)] md:mb-32"
      />

      <ol className="max-w-[62ch]">
        {reasons.items.map((reason, i) => (
          <motion.li
            key={i}
            {...orchestrate}
            className="grid grid-cols-[3.25rem_1fr] items-baseline gap-x-5 py-9 md:grid-cols-[7rem_1fr] md:gap-x-10 md:py-14"
          >
            {/* Baseline alignment, not a nudged margin: it sits the numeral on
                the first line's baseline at any type size, so the figure hangs
                in the margin the way a printed one does. That only works
                because .mask-rise clips with clip-path — an overflow:hidden
                mask would throw the baseline away and the numerals would
                drift.

                aria-hidden — the <ol> already numbers this for a screen
                reader, and hearing "1. one." is worse than nothing. */}
            <span aria-hidden className="reason-num mask-rise md:text-right">
              <motion.span variants={reduced ? undefined : RISE} className="block">
                {i + 1}
              </motion.span>
            </span>

            <motion.p
              variants={reduced ? undefined : SOFT}
              className="t-letter max-w-[38ch]"
            >
              {reason}
            </motion.p>
          </motion.li>
        ))}
      </ol>

      {reasons.coda ? (
        <p
          data-reveal
          className="t-caption mt-8 max-w-[34ch] pl-[4.5rem] text-lg md:mt-14 md:pl-[9.5rem]"
        >
          {reasons.coda}
        </p>
      ) : null}
    </section>
  )
}
