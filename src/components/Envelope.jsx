/* ──────────────────────────────────────────────────────────────────────────
   1. LANDING — the envelope.

   A real object: paper body, folded flap, wax seal you actually break. It
   arrives, it breathes while it waits, and it tilts very slightly toward the
   cursor on desktop.

   One tap runs the sequence:

     the monogram fades      the wax gives
     the seal splits in two  and the halves fall away
     the envelope flinches   because something just broke
     petals                  once, and never again
     the flap swings back
     the card rises and tilts toward her
     the whole object expands past the camera and dissolves
     — and the title is behind it, already coming up out of the page

   Three nested wrappers around the button, each owning exactly one
   transform: arrival, flinch, and idle-plus-tilt. Stacking them on one node
   makes Framer fight itself over `y`. Each wrapper keeps preserve-3d so the
   stage's perspective still reaches the flap and the card.
   ────────────────────────────────────────────────────────────────────────── */

import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion'
import config from '../config.js'
import Petals from './Petals.jsx'
import { MaskLine } from './MaskText.jsx'
import { SECTION_X } from '../lib/layout.js'
import { useReducedMotion } from '../hooks/useReducedMotion.js'

const EASE = [0.16, 1, 0.3, 1]
const FALL = [0.4, 0, 1, 1] // gravity, roughly — for the broken wax

/* Stages: 0 sealed · 1 wax broken · 2 flap open · 3 card risen · 4 title */
const SCHEDULE = [
  [1, 0],
  [2, 520],
  [3, 1150],
  [4, 2150],
]
const PETALS_AT = 260
const REVEALED_AT = 3000

export default function Envelope({ onOpen, onRevealed }) {
  const { envelope } = config
  const reduced = useReducedMotion()

  const [stage, setStage] = useState(0)
  const [petals, setPetals] = useState(false)
  const [cue, setCue] = useState(false)
  const timers = useRef([])

  /* Desktop-only pointer tilt. Touch devices get the breathing idle instead. */
  const [canHover, setCanHover] = useState(false)
  useEffect(() => {
    setCanHover(window.matchMedia('(hover: hover) and (pointer: fine)').matches)
  }, [])

  const tiltSrcX = useMotionValue(0)
  const tiltSrcY = useMotionValue(0)
  const rotateX = useSpring(tiltSrcX, { stiffness: 90, damping: 18 })
  const rotateY = useSpring(tiltSrcY, { stiffness: 90, damping: 18 })

  function handlePointerMove(e) {
    if (!canHover || stage > 0 || reduced) return
    const r = e.currentTarget.getBoundingClientRect()
    const nx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2)
    const ny = (e.clientY - (r.top + r.height / 2)) / (r.height / 2)
    tiltSrcY.set(Math.max(-1, Math.min(1, nx)) * 7)
    tiltSrcX.set(Math.max(-1, Math.min(1, ny)) * -5)
  }

  function handlePointerLeave() {
    tiltSrcX.set(0)
    tiltSrcY.set(0)
  }

  function open() {
    if (stage > 0) return

    /* Fires inside the tap, which is what lets audio start at all. */
    onOpen?.()

    if (reduced) {
      setStage(4)
      onRevealed?.()
      setCue(true)
      return
    }

    SCHEDULE.forEach(([next, at]) => {
      timers.current.push(setTimeout(() => setStage(next), at))
    })
    timers.current.push(setTimeout(() => setPetals(true), PETALS_AT))
    timers.current.push(
      setTimeout(() => {
        onRevealed?.()
        setCue(true)
      }, REVEALED_AT),
    )
  }

  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  /* Retire the scroll cue the moment she starts scrolling. */
  useEffect(() => {
    if (!cue) return
    const onScroll = () => {
      if (window.scrollY > 40) setCue(false)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [cue])

  const broken = stage >= 1
  const flapOpen = stage >= 2
  const cardUp = stage >= 3
  const showTitle = stage >= 4

  return (
    <section className="screen relative flex items-center overflow-hidden">
      {petals && <Petals />}

      {/* ── The envelope ── */}
      <AnimatePresence>
        {!showTitle && (
          <motion.div
            key="stage"
            className="env-stage absolute inset-0 grid place-items-center px-6"
            /* Expanding past the camera rather than shrinking away: the title
               is already rising underneath, so this reads as going *through*
               the envelope instead of throwing it away. Opacity and scale
               only — a filter here would flatten the 3D context the flap and
               card are still sitting in, and you'd see them pop. */
            exit={{ opacity: 0, scale: 1.14 }}
            transition={{ duration: 0.9, ease: EASE }}
          >
            {/* 1 — arrival. Runs once, on mount. */}
            <motion.div
              style={{ transformStyle: 'preserve-3d' }}
              initial={reduced ? false : { y: -34, rotate: -1.6, scale: 0.965, opacity: 0 }}
              animate={{ y: 0, rotate: 0, scale: 1, opacity: 1 }}
              transition={{ duration: 1.5, delay: 0.15, ease: EASE }}
            >
              {/* 2 — the flinch when the wax gives. */}
              <motion.div
                style={{ transformStyle: 'preserve-3d' }}
                animate={broken && !reduced ? { x: [0, -3.5, 3.5, -2.5, 1.5, 0] } : { x: 0 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
              >
                {/* 3 — idle breathing, plus the pointer tilt. */}
                <motion.button
                  type="button"
                  onClick={open}
                  onPointerMove={handlePointerMove}
                  onPointerLeave={handlePointerLeave}
                  aria-label={`Break the seal and open your birthday letter, ${config.recipient}`}
                  className="env cursor-pointer rounded-sm"
                  style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
                  animate={reduced || stage > 0 ? { y: 0 } : { y: [0, -7, 0] }}
                  transition={
                    reduced || stage > 0
                      ? { duration: 0.4 }
                      : { duration: 5.5, repeat: Infinity, ease: 'easeInOut' }
                  }
                  whileTap={stage === 0 ? { scale: 0.985 } : undefined}
                >
                  <span className="env-inside" />

                  {/* The card rises out and tips toward her as it comes. */}
                  <motion.span
                    className="env-card block"
                    initial={false}
                    animate={
                      cardUp
                        ? { y: '-46%', scale: 1.04, rotateX: -9 }
                        : { y: '0%', scale: 1, rotateX: 0 }
                    }
                    transition={{ duration: 1.05, ease: EASE }}
                  >
                    <span className="absolute inset-x-[14%] top-[24%] flex flex-col gap-[0.55rem]">
                      {[100, 92, 96, 64].map((w, i) => (
                        <span
                          key={i}
                          className="block h-px bg-ink"
                          style={{ width: `${w}%`, opacity: 0.13 }}
                        />
                      ))}
                    </span>
                  </motion.span>

                  {/* Front pocket sits above the card, so the card reads as
                      emerging from inside rather than sliding on top. */}
                  <span className="env-front" />

                  <svg
                    className="env-crease"
                    viewBox="0 0 300 200"
                    preserveAspectRatio="none"
                    aria-hidden
                  >
                    <path
                      d="M0 60 L150 148 L300 60"
                      fill="none"
                      stroke="#2A2422"
                      strokeOpacity="0.13"
                      strokeWidth="1"
                      vectorEffect="non-scaling-stroke"
                    />
                    <path
                      d="M0 200 L150 148 L300 200"
                      fill="none"
                      stroke="#2A2422"
                      strokeOpacity="0.1"
                      strokeWidth="1"
                      vectorEffect="non-scaling-stroke"
                    />
                  </svg>

                  {/* Flap. Drops behind everything once it's swung open. */}
                  <motion.span
                    className="env-flap block"
                    style={{ zIndex: flapOpen ? 5 : 40 }}
                    initial={false}
                    animate={{ rotateX: flapOpen ? -168 : 0 }}
                    transition={{ duration: 1.05, ease: EASE }}
                  >
                    <span
                      className="absolute inset-0 block"
                      style={{ boxShadow: 'inset 0 -18px 22px -18px rgba(42,36,34,0.35)' }}
                    />
                  </motion.span>

                  {/* ── The wax seal ── */}
                  <span className="seal-wrap">
                    <motion.span
                      className="seal-half seal-half--l block"
                      initial={false}
                      animate={
                        broken
                          ? { x: -13, y: 30, rotate: -46, opacity: 0 }
                          : { x: 0, y: 0, rotate: 0, opacity: 1 }
                      }
                      transition={{ duration: 0.9, delay: broken ? 0.1 : 0, ease: FALL }}
                    />
                    <motion.span
                      className="seal-half seal-half--r block"
                      initial={false}
                      animate={
                        broken
                          ? { x: 14, y: 34, rotate: 41, opacity: 0 }
                          : { x: 0, y: 0, rotate: 0, opacity: 1 }
                      }
                      transition={{ duration: 0.9, delay: broken ? 0.14 : 0, ease: FALL }}
                    />
                    {/* The monogram goes first — the impression is the part
                        of a seal that doesn't survive being opened. */}
                    <motion.span
                      className="seal-mark"
                      initial={false}
                      animate={broken ? { opacity: 0, scale: 0.9 } : { opacity: 0.92, scale: 1 }}
                      transition={{ duration: 0.22, ease: 'easeOut' }}
                    >
                      {envelope.monogram}
                    </motion.span>
                  </span>
                </motion.button>
              </motion.div>
            </motion.div>

            {/* Invitation to tap. */}
            <motion.p
              className="t-folio absolute bottom-[14vh] left-1/2 -translate-x-1/2 whitespace-nowrap"
              initial={{ opacity: 0 }}
              animate={
                stage > 0
                  ? { opacity: 0 }
                  : reduced
                    ? { opacity: 0.75 }
                    : { opacity: [0.45, 0.85, 0.45] }
              }
              transition={
                stage > 0
                  ? { duration: 0.3 }
                  : { duration: 3.2, delay: 1.3, repeat: Infinity, ease: 'easeInOut' }
              }
            >
              {envelope.prompt}
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── The title ── */}
      <AnimatePresence>
        {showTitle && (
          <motion.div key="title" className={`relative z-10 w-full ${SECTION_X}`}>
            <motion.p
              className="t-folio mb-8 md:mb-12"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.9, delay: 1.25, ease: EASE }}
            >
              i. the envelope
            </motion.p>

            <h1 className="t-display text-ink">
              <MaskLine
                inView={false}
                delay={0.1}
                className="text-[clamp(1.6rem,6.6vw,3.1rem)] text-ink-soft"
              >
                {envelope.titleLine1}
              </MaskLine>
              <MaskLine
                inView={false}
                delay={0.34}
                className="-ml-[0.06em] mt-1 text-[clamp(4.75rem,26vw,12rem)] md:mt-3"
              >
                {envelope.titleLine2}
              </MaskLine>
            </h1>

            {envelope.subtitle ? (
              <motion.p
                className="t-caption mt-8 max-w-[26ch] text-[1.0625rem] md:mt-10 md:text-lg"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.1, delay: 1.05, ease: EASE }}
              >
                {envelope.subtitle}
              </motion.p>
            ) : null}
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Scroll cue ── */}
      <AnimatePresence>
        {cue && (
          <motion.div
            key="cue"
            className="absolute bottom-8 left-12 flex items-center gap-3 md:left-24 lg:left-[9rem] xl:left-[13vw]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: EASE }}
          >
            <span className="t-folio">{envelope.scrollCue}</span>
            <motion.span
              aria-hidden
              className="block h-px w-10 origin-left bg-ink-faint"
              animate={reduced ? { scaleX: 1 } : { scaleX: [0.3, 1, 0.3] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
