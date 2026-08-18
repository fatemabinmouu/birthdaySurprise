/* ──────────────────────────────────────────────────────────────────────────
   6. MUSIC (optional).

   Starts muted — browsers block audio until there's a gesture, and startling
   someone with sound is rude. The button appears only after the envelope is
   open, and removes itself entirely if the audio file isn't there, so a
   missing mp3 never leaves a dead control on the page.
   ────────────────────────────────────────────────────────────────────────── */

import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import config from '../config.js'

export default function MusicToggle({ armed }) {
  const { music } = config
  const audioRef = useRef(null)
  const [on, setOn] = useState(false)
  const [broken, setBroken] = useState(false)

  /* Muted autoplay once the envelope is open: the track is already running
     and buffered, so unmuting is instant rather than a two-second wait. */
  useEffect(() => {
    const a = audioRef.current
    if (!a || !armed) return
    a.muted = true
    a.volume = music.volume ?? 0.35
    a.play().catch(() => {
      /* Blocked by the browser — the first tap on the toggle will start it. */
    })
  }, [armed, music.volume])

  async function toggle() {
    const a = audioRef.current
    if (!a) return

    if (on) {
      a.muted = true
      setOn(false)
      return
    }

    a.muted = false
    a.volume = music.volume ?? 0.35
    try {
      await a.play()
      setOn(true)
    } catch {
      setBroken(true)
    }
  }

  if (!music.enabled || !music.src) return null

  return (
    <>
      <audio
        ref={audioRef}
        src={music.src}
        loop
        preload="auto"
        playsInline
        onError={() => setBroken(true)}
      />

      <AnimatePresence>
        {armed && !broken && (
          <motion.button
            type="button"
            onClick={toggle}
            className="icon-btn music-btn"
            aria-pressed={on}
            aria-label={on ? 'Turn the music off' : 'Turn the music on'}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path
                d="M4 9.4h3.1L11.4 5.5v13L7.1 14.6H4z"
                stroke="currentColor"
                strokeWidth="1.3"
                strokeLinejoin="round"
              />
              {/* Sound waves when on, a soft cross when off. */}
              <motion.g
                animate={{ opacity: on ? 1 : 0 }}
                transition={{ duration: 0.3 }}
                stroke="currentColor"
                strokeWidth="1.3"
                strokeLinecap="round"
              >
                <path d="M14.7 9.3a4.3 4.3 0 0 1 0 5.4" />
                <path d="M17.3 6.9a8 8 0 0 1 0 10.2" />
              </motion.g>
              <motion.g
                animate={{ opacity: on ? 0 : 1 }}
                transition={{ duration: 0.3 }}
                stroke="currentColor"
                strokeWidth="1.3"
                strokeLinecap="round"
              >
                <path d="M15.2 9.9l4.4 4.2" />
                <path d="M19.6 9.9l-4.4 4.2" />
              </motion.g>
            </svg>
          </motion.button>
        )}
      </AnimatePresence>
    </>
  )
}
