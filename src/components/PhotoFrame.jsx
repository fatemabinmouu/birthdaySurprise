/* A single photograph in its frame.

   Falls back to a composed placeholder block when no `src` is set, so the
   page never looks broken while the real photos are still on your phone —
   and a placeholder isn't tappable, because there'd be nothing to open.

   The zoom is plain CSS rather than Framer. The photograph carries a
   layoutId so it can fly out to full screen when she taps it, and putting an
   animated scale on an ancestor of a layout-projected node is how you get a
   distorted flight. */

import { motion } from 'framer-motion'

const RATIOS = {
  portrait: '3 / 4',
  landscape: '4 / 3',
  square: '1 / 1',
}

export default function PhotoFrame({
  src,
  label,
  caption,
  alt,
  ratio = 'portrait',
  index = 0,
  onOpen,
}) {
  const openable = Boolean(src && onOpen)

  const frame = (
    <div className="frame" style={{ aspectRatio: RATIOS[ratio] || RATIOS.portrait }}>
      {src ? (
        <motion.div
          layoutId={`photo-${index}`}
          /* Framer's default layout transition is a spring, which overshoots.
             A photograph opening should arrive and stop. */
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="h-full w-full"
        >
          <img src={src} alt={alt || caption || ''} loading="lazy" decoding="async" />
        </motion.div>
      ) : (
        <span className="frame-empty">
          <span className="t-folio relative z-10">{label}</span>
        </span>
      )}

      {openable ? (
        <span className="photo-chip" aria-hidden>
          <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
            <path
              d="M6.5 1v11M1 6.5h11"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
          </svg>
        </span>
      ) : null}
    </div>
  )

  return (
    <figure className="group">
      {openable ? (
        <button
          type="button"
          onClick={() => onOpen(index)}
          className="block w-full cursor-pointer text-left"
          aria-label={alt || caption ? `Open photograph: ${alt || caption}` : 'Open photograph'}
        >
          {frame}
        </button>
      ) : (
        frame
      )}

      {caption ? (
        <figcaption className="t-caption mt-4 max-w-[34ch] text-[0.95rem]">{caption}</figcaption>
      ) : null}
    </figure>
  )
}
