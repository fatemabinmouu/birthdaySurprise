/* ──────────────────────────────────────────────────────────────────────────
   The ink motif.

   One hand-drawn stroke that self-draws when it scrolls into view. It appears
   exactly twice on the page — under the letter's closing, and enlarged as the
   signature at the finale — so it reads as one hand rather than as an effect
   sprinkled everywhere.
   ────────────────────────────────────────────────────────────────────────── */

import { motion } from 'framer-motion'
import { useReducedMotion } from '../hooks/useReducedMotion.js'

const PATH =
  'M6 40 C 26 40, 30 12, 52 15 C 70 17.5, 56 44, 84 42 C 118 39.5, 138 18, 176 22 C 208 25.5, 214 43, 250 39 C 274 36, 292 26, 314 10'

export default function Flourish({
  className = '',
  width = 2,
  duration = 1.9,
  delay = 0.15,
}) {
  const reduced = useReducedMotion()

  return (
    <svg
      viewBox="0 0 320 56"
      fill="none"
      aria-hidden="true"
      className={`block ${className}`}
      preserveAspectRatio="xMinYMid meet"
    >
      <motion.path
        d={PATH}
        stroke="currentColor"
        strokeWidth={width}
        strokeLinecap="round"
        initial={reduced ? false : { pathLength: 0, opacity: 0 }}
        whileInView={reduced ? undefined : { pathLength: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{
          pathLength: { duration, ease: [0.33, 1, 0.68, 1], delay },
          opacity: { duration: 0.2, delay },
        }}
      />
    </svg>
  )
}
