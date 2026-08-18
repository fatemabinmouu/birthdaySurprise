/* ──────────────────────────────────────────────────────────────────────────
   2. THE LETTER — set like a page of a magazine: one drop cap, a narrow
   measure, generous leading.

   The words arrive a few at a time rather than the whole line at once, at
   roughly the speed someone writes. It's the difference between text
   appearing and text being written to her.

   The drop cap is a real floated element, not ::first-letter — partly so it
   can be animated, and partly because ::first-letter can't reach inside the
   word spans the reveal needs.
   ────────────────────────────────────────────────────────────────────────── */

import { Fragment, useRef } from 'react'
import { motion } from 'framer-motion'
import config from '../config.js'
import Folio from './Folio.jsx'
import Flourish from './Flourish.jsx'
import { MaskChars, MaskLines } from './MaskText.jsx'
import { SECTION_X } from '../lib/layout.js'
import { useReveal, useWordReveal } from '../hooks/useReveal.js'
import { useReducedMotion } from '../hooks/useReducedMotion.js'

export default function Letter() {
  const { letter, sender, senderRole } = config
  const root = useRef(null)
  const reduced = useReducedMotion()

  /* Two passes over the same section: the structural bits fade up one at a
     time, the letter body lays itself down word by word. */
  useReveal(root, { each: true, y: 22, start: 'top 88%' })
  useWordReveal(root)

  /* Which rendered line is the first real one — it carries the drop cap. */
  const firstTextIndex = letter.lines.findIndex((l) => l.trim() !== '')

  return (
    <section
      ref={root}
      className={`relative pb-28 pt-24 md:pb-40 md:pt-32 ${SECTION_X}`}
    >
      <Folio mark={letter.folio} eyebrow={letter.eyebrow} />

      {/* Heading sits wider than the body copy — the asymmetry is the point. */}
      <MaskLines
        text={letter.heading}
        className="t-display mb-14 max-w-[16ch] text-[clamp(2.1rem,8.5vw,4.25rem)] md:mb-20"
      />

      {/* The measure: ~44 characters. Anything wider stops feeling like a
          letter and starts feeling like documentation. */}
      <div className="max-w-[44ch] md:ml-[8%] lg:ml-[14%]">
        {letter.salutation ? (
          <p data-reveal className="t-caption mb-7 text-xl md:mb-9 md:text-2xl">
            {letter.salutation}
          </p>
        ) : null}

        {letter.lines.map((line, i) => {
          if (line.trim() === '') {
            return <div key={i} aria-hidden className="h-7 md:h-9" />
          }

          const isFirst = i === firstTextIndex

          return (
            <p key={i} data-ink className="t-letter">
              {isFirst ? (
                <>
                  {/* The cap arrives just ahead of the words, so it reads as
                      the pen touching down. Transforms don't affect float
                      layout, so nothing shifts as it scales up. */}
                  <motion.span
                    className="drop-cap-letter"
                    initial={reduced ? false : { opacity: 0, scale: 0.7, y: 6 }}
                    whileInView={{ opacity: 1, scale: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.05 }}
                    transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                  >
                    {line.charAt(0)}
                  </motion.span>
                  <Words text={line.slice(1)} />
                </>
              ) : (
                <Words text={line} />
              )}
            </p>
          )
        })}

        {/* Closing, then the signature written a letter at a time. */}
        <div data-reveal className="mt-16 md:mt-20">
          <p className="t-caption text-lg">{letter.closing}</p>
          <MaskChars
            as="p"
            text={sender}
            stagger={0.05}
            className="t-display-sm mt-2 text-2xl md:text-3xl"
          />
          {senderRole ? <p className="t-folio mt-4">{senderRole}</p> : null}
          <Flourish className="mt-4 h-9 w-44 text-rose md:h-11 md:w-56" width={1.7} />
        </div>
      </div>
    </section>
  )
}

/* One span per word. inline-block so it can be moved on its own, with real
   spaces between them so the line still breaks wherever it wants to. */
function Words({ text }) {
  const words = text.split(' ').filter((w) => w !== '')

  return words.map((word, i) => (
    <Fragment key={i}>
      <span data-word className="inline-block">
        {word}
      </span>{' '}
    </Fragment>
  ))
}
