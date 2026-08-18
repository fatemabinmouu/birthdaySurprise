/* ──────────────────────────────────────────────────────────────────────────
   A photograph, full screen.

   The frame she tapped and the full-screen version share a layoutId, so the
   photograph physically flies out of the grid and opens up rather than a new
   overlay appearing on top of it. That flight is the whole point of this
   component.

   Cream, not black. The site is one continuous sheet of paper and punching
   to a dark overlay would break the object — a print on a warm mat is also
   simply a better way to look at a photograph.

   Keyboard: Escape closes, arrows move. Touch: swipe. Handled with plain
   touch events rather than Framer's drag, because a drag transform on an
   ancestor of a layout-projected node is how you get a distorted flight.
   ────────────────────────────────────────────────────────────────────────── */

import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { pauseScroll, resumeScroll } from '../hooks/useSmoothScroll.js'

const SWIPE = 55 // px before a drag counts as "next"

export default function Lightbox({ shots, pos, onClose, onMove }) {
  const closeRef = useRef(null)
  const startX = useRef(null)
  const shot = shots[pos]

  const many = shots.length > 1
  const next = () => onMove((pos + 1) % shots.length)
  const prev = () => onMove((pos - 1 + shots.length) % shots.length)

  /* Hold the page, take focus, and give both back on the way out. */
  useEffect(() => {
    const returnTo = document.activeElement
    pauseScroll()
    closeRef.current?.focus()

    return () => {
      resumeScroll()
      if (returnTo instanceof HTMLElement) returnTo.focus()
    }
  }, [])

  /* No dependency array on purpose: re-binding every render is what keeps
     next/prev closed over the current position rather than the one this
     component first mounted with. Renders only happen when pos changes. */
  useEffect(() => {
    function onKey(e) {
      if (e.key === 'Escape') onClose()
      else if (e.key === 'ArrowRight' && many) next()
      else if (e.key === 'ArrowLeft' && many) prev()
    }
    /* Lenis is stopped, but a reduced-motion visitor has no Lenis at all —
       so the wheel still needs holding by hand. */
    function onWheel(e) {
      e.preventDefault()
    }

    window.addEventListener('keydown', onKey)
    window.addEventListener('wheel', onWheel, { passive: false })
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('wheel', onWheel)
    }
  })

  function onTouchStart(e) {
    startX.current = e.touches[0]?.clientX ?? null
  }

  function onTouchEnd(e) {
    if (startX.current === null || !many) return
    const dx = (e.changedTouches[0]?.clientX ?? startX.current) - startX.current
    startX.current = null
    if (dx < -SWIPE) next()
    else if (dx > SWIPE) prev()
  }

  if (!shot) return null

  return (
    <motion.div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label="Photograph"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <div className="flex items-center justify-between px-5 pt-5 md:px-9 md:pt-7">
        <span className="t-folio">the evidence</span>
        <button
          ref={closeRef}
          type="button"
          className="icon-btn"
          onClick={onClose}
          aria-label="Close photograph"
        >
          <svg width="15" height="15" viewBox="0 0 15 15" fill="none" aria-hidden>
            <path
              d="M1.5 1.5l12 12M13.5 1.5l-12 12"
              stroke="currentColor"
              strokeWidth="1.3"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>

      {/* min-h-0 so the image area can actually shrink inside the flex column
          instead of pushing the caption off the bottom of the screen. */}
      <div className="flex min-h-0 flex-1 items-center justify-center px-5 py-5 md:px-12">
        <motion.div
          layoutId={`photo-${shot.i}`}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex max-h-full max-w-full items-center justify-center"
        >
          <img className="lightbox-img" src={shot.src} alt={shot.alt || shot.caption || ''} />
        </motion.div>
      </div>

      <div className="flex items-end justify-between gap-6 px-5 pb-6 md:px-9 md:pb-8">
        <p className="t-caption max-w-[40ch] text-base md:text-lg">{shot.caption}</p>

        <div className="flex shrink-0 items-center gap-3">
          <span className="t-folio tabular mr-1">
            {pos + 1} / {shots.length}
          </span>
          <button
            type="button"
            className="icon-btn"
            onClick={prev}
            disabled={!many}
            aria-label="Previous photograph"
          >
            <svg width="15" height="15" viewBox="0 0 15 15" fill="none" aria-hidden>
              <path
                d="M9.5 2l-5 5.5 5 5.5"
                stroke="currentColor"
                strokeWidth="1.3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
          <button
            type="button"
            className="icon-btn"
            onClick={next}
            disabled={!many}
            aria-label="Next photograph"
          >
            <svg width="15" height="15" viewBox="0 0 15 15" fill="none" aria-hidden>
              <path
                d="M5.5 2l5 5.5-5 5.5"
                stroke="currentColor"
                strokeWidth="1.3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>
    </motion.div>
  )
}
