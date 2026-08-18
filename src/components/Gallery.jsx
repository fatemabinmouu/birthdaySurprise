/* ──────────────────────────────────────────────────────────────────────────
   3. THE GALLERY.

   Phone: a horizontal snap strip that bleeds off the right edge, so it's
   obvious there's more to swipe. Desktop: an asymmetric twelve-column grid
   with varied widths and vertical offsets — composed, not tiled.

   Tapping a photograph flies it out to full screen. Only photographs that
   actually have a file are tappable; there'd be nothing to open otherwise.
   ────────────────────────────────────────────────────────────────────────── */

import { useRef, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import config from '../config.js'
import Folio from './Folio.jsx'
import PhotoFrame from './PhotoFrame.jsx'
import Lightbox from './Lightbox.jsx'
import { MaskLines } from './MaskText.jsx'
import { SECTION_X } from '../lib/layout.js'
import { useReveal } from '../hooks/useReveal.js'

/* Desktop placement, cycling every six photographs. */
const PLACEMENT = [
  'lg:col-span-5 lg:col-start-1 lg:mt-0',
  'lg:col-span-6 lg:col-start-7 lg:mt-28',
  'lg:col-span-4 lg:col-start-2 lg:mt-10',
  'lg:col-span-5 lg:col-start-7 lg:mt-36',
  'lg:col-span-6 lg:col-start-1 lg:mt-6',
  'lg:col-span-4 lg:col-start-8 lg:mt-24',
]

export default function Gallery() {
  const { gallery } = config
  const root = useRef(null)

  /* Position within the openable photographs, or null when nothing is open.
     Keeping the original index on each shot is what lets the full-screen
     view share a layoutId with the right frame in the grid. */
  const [pos, setPos] = useState(null)
  const shots = gallery.items
    .map((item, i) => ({ ...item, i }))
    .filter((item) => Boolean(item.src))

  useReveal(root, { each: true, y: 30, start: 'top 88%' })

  return (
    <section
      ref={root}
      className={`relative pb-28 pt-16 md:pb-40 md:pt-24 ${SECTION_X}`}
    >
      <Folio mark={gallery.folio} eyebrow={gallery.eyebrow} />

      <MaskLines
        text={gallery.heading}
        className="t-display mb-5 max-w-[18ch] text-[clamp(2.1rem,8.5vw,4.25rem)]"
      />

      {/* Only worth saying once there's something to open. */}
      {gallery.hint && shots.length > 0 ? (
        <p data-reveal className="t-folio mb-14 md:mb-20">
          {gallery.hint}
        </p>
      ) : (
        <div className="mb-14 md:mb-20" />
      )}

      {/* The strip bleeds off the right edge on a phone, so it's obvious
          there's more to swipe. Negative margins here mirror the section's
          right padding at each breakpoint. */}
      <div
        data-lenis-prevent
        className="no-bar -mr-6 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 pr-6 md:-mr-12 md:pr-12 lg:mr-0 lg:grid lg:grid-cols-12 lg:gap-x-8 lg:gap-y-0 lg:overflow-visible lg:pb-0 lg:pr-0"
      >
        {gallery.items.map((item, i) => (
          <div
            key={i}
            data-reveal
            className={`w-[74vw] shrink-0 snap-center sm:w-[56vw] lg:w-auto ${
              PLACEMENT[i % PLACEMENT.length]
            }`}
          >
            <PhotoFrame
              index={i}
              src={item.src}
              label={item.label}
              caption={item.caption}
              alt={item.alt}
              ratio={item.ratio}
              onOpen={(index) => {
                const at = shots.findIndex((s) => s.i === index)
                if (at >= 0) setPos(at)
              }}
            />
          </div>
        ))}
      </div>

      <AnimatePresence>
        {pos !== null && (
          <Lightbox
            key="lightbox"
            shots={shots}
            pos={pos}
            onMove={setPos}
            onClose={() => setPos(null)}
          />
        )}
      </AnimatePresence>
    </section>
  )
}
