/* ──────────────────────────────────────────────────────────────────────────
   Petals. Fires exactly once, when the envelope opens, and never again.
   The positions are hand-set rather than random so the fall reads as
   composed — a few clustered near the seal, the rest spread wide.
   ────────────────────────────────────────────────────────────────────────── */

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useReducedMotion } from '../hooks/useReducedMotion.js'

/* left %, size px, delay s, fall duration s, horizontal drift px, spin deg, tone */
const PETALS = [
  [50, 15, 0.0, 3.4, -70, 220, '#C08A82'],
  [47, 11, 0.06, 3.9, 46, -180, '#EBD9D1'],
  [54, 13, 0.1, 3.6, 92, 260, '#E4CBC3'],
  [43, 9, 0.16, 4.3, -120, -140, '#F0DCD5'],
  [58, 16, 0.2, 3.3, 130, 200, '#C08A82'],
  [36, 12, 0.28, 4.0, -150, 170, '#E4CBC3'],
  [64, 10, 0.34, 4.4, 165, -230, '#EBD9D1'],
  [28, 14, 0.4, 3.7, -190, 150, '#C9A46B'],
  [72, 13, 0.46, 4.1, 118, -190, '#E4CBC3'],
  [20, 10, 0.54, 4.5, -95, 240, '#EBD9D1'],
  [80, 15, 0.6, 3.8, 78, 180, '#C08A82'],
  [12, 12, 0.68, 4.2, -58, -160, '#F0DCD5'],
  [88, 11, 0.74, 4.6, 40, 210, '#E4CBC3'],
  [6, 13, 0.82, 4.0, 68, -200, '#C9A46B'],
  [94, 9, 0.9, 4.4, -84, 230, '#EBD9D1'],
  [66, 12, 0.98, 4.2, -40, -170, '#C08A82'],
]

const SHAPE = 'M12 0 C18.5 7 18.5 16 12 24 C5.5 16 5.5 7 12 0'

export default function Petals() {
  const reduced = useReducedMotion()
  const [done, setDone] = useState(false)

  useEffect(() => {
    /* Longest delay + longest fall, plus a little slack. */
    const t = setTimeout(() => setDone(true), 6000)
    return () => clearTimeout(t)
  }, [])

  if (reduced || done) return null

  const fall = typeof window === 'undefined' ? 900 : window.innerHeight + 140

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-40 overflow-hidden">
      {PETALS.map(([left, size, delay, duration, drift, spin, tone], i) => (
        <motion.svg
          key={i}
          viewBox="0 0 24 24"
          width={size}
          height={size * 1.35}
          style={{ position: 'absolute', left: `${left}%`, top: 0 }}
          initial={{ y: -60, x: 0, rotate: 0, opacity: 0 }}
          animate={{
            y: fall,
            x: drift,
            rotate: spin,
            opacity: [0, 0.9, 0.9, 0],
          }}
          transition={{
            duration,
            delay,
            ease: 'linear',
            opacity: { duration, delay, times: [0, 0.12, 0.72, 1] },
          }}
        >
          <path d={SHAPE} fill={tone} />
        </motion.svg>
      ))}
    </div>
  )
}
