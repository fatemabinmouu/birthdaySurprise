/* ──────────────────────────────────────────────────────────────────────────
   MASK REVEALS

   The one technique the envelope's title used, extracted so the whole page
   can speak the same language. Type rises out from behind its own edge
   rather than fading in — a fade makes large serif type look like it's
   loading; a mask makes it look like it's arriving.

   MaskLine   one row, revealed on mount or in view
   MaskLines  a heading split on \n, each line staggered behind the last
   MaskChars  a word or name, one letter at a time — reserved for her name
              and the signature, where the extra patience is the point
   ────────────────────────────────────────────────────────────────────────── */

import { motion } from 'framer-motion'
import { useReducedMotion } from '../hooks/useReducedMotion.js'

const EASE = [0.16, 1, 0.3, 1]

/* .mask-rise lives in index.css — a clip-path rather than overflow:hidden, so
   baseline alignment survives and descenders get room that scales with the
   type. 112% is past the slack the clip leaves underneath, so a line waiting
   its turn is genuinely out of sight. */
const FROM = '112%'

/* ── One row ─────────────────────────────────────────────────────────────── */
export function MaskLine({
  children,
  className = '',
  delay = 0,
  duration = 1.35,
  inView = true,
}) {
  const reduced = useReducedMotion()

  const motionProps = reduced
    ? { initial: { y: 0 } }
    : inView
      ? {
          initial: { y: FROM },
          whileInView: { y: 0 },
          viewport: { once: true, amount: 0.35 },
        }
      : { initial: { y: FROM }, animate: { y: 0 } }

  return (
    <span className="mask-rise">
      <motion.span
        className={`block ${className}`}
        {...motionProps}
        transition={{ duration: reduced ? 0.01 : duration, delay: reduced ? 0 : delay, ease: EASE }}
      >
        {children}
      </motion.span>
    </span>
  )
}

/* ── A heading, line by line ─────────────────────────────────────────────── */
export function MaskLines({
  text,
  as: Tag = 'h2',
  className = '',
  delay = 0,
  stagger = 0.11,
  duration = 1.25,
}) {
  const lines = String(text).split('\n')

  return (
    <Tag className={className}>
      {lines.map((line, i) => (
        <MaskLine key={i} delay={delay + i * stagger} duration={duration}>
          {line}
        </MaskLine>
      ))}
    </Tag>
  )
}

/* ── A name, letter by letter ────────────────────────────────────────────
   Split into words first, so a long signature can wrap between words but
   never inside one. The letters are hidden from screen readers and the whole
   string is offered once instead — hearing "M. o. u." would be worse than
   hearing nothing. */
export function MaskChars({
  text,
  as: Tag = 'span',
  className = '',
  delay = 0,
  stagger = 0.055,
  duration = 1.1,
}) {
  const reduced = useReducedMotion()
  const words = String(text).split(' ')

  let index = -1 // running letter count, so the stagger carries across words

  return (
    <Tag className={className}>
      <span className="sr-only">{text}</span>

      <span aria-hidden className="inline-flex flex-wrap items-end">
        {words.map((word, w) => (
          <span key={w} className="inline-flex whitespace-nowrap">
            {Array.from(word).map((ch, c) => {
              index += 1
              const at = delay + index * stagger
              return (
                <span key={c} className="mask-rise">
                  <motion.span
                    className="block"
                    initial={reduced ? { y: 0 } : { y: FROM }}
                    whileInView={{ y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{
                      duration: reduced ? 0.01 : duration,
                      delay: reduced ? 0 : at,
                      ease: EASE,
                    }}
                  >
                    {ch}
                  </motion.span>
                </span>
              )
            })}
            {w < words.length - 1 ? (
              <span className="inline-block" style={{ width: '0.26em' }} />
            ) : null}
          </span>
        ))}
      </span>
    </Tag>
  )
}
