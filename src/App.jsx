import { useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'

import Envelope from './components/Envelope.jsx'
import Letter from './components/Letter.jsx'
import Gallery from './components/Gallery.jsx'
import Reasons from './components/Reasons.jsx'
import Counter from './components/Counter.jsx'
import Wish from './components/Wish.jsx'
import Finale from './components/Finale.jsx'
import MusicToggle from './components/MusicToggle.jsx'

import { unlockScroll, useSmoothScroll } from './hooks/useSmoothScroll.js'

export default function App() {
  useSmoothScroll()

  /* opened  — she's tapped the envelope (fired inside the gesture, so audio
                is allowed to start)
     entered — the title has finished arriving, page is hers to scroll */
  const [opened, setOpened] = useState(false)
  const [entered, setEntered] = useState(false)

  /* How far through she is. The spring is what turns a scroll position into
     something that reads as ink filling the margin rather than a progress bar
     snapping about. */
  const { scrollYProgress } = useScroll()
  const read = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 30,
    restDelta: 0.001,
  })

  function handleOpen() {
    setOpened(true)
  }

  function handleRevealed() {
    setEntered(true)
    unlockScroll()
  }

  return (
    <>
      {/* Paper grain over everything. You'd only notice it if it were gone. */}
      <div aria-hidden className="grain" />

      {/* The margin rail — one hairline down the page, doubling as how far
          she's read. Arrives with the content rather than sitting over the
          envelope. The translucency lives in the colours, so both layers can
          animate to a plain opacity of 1. */}
      <AnimatePresence>
        {entered && (
          <motion.div
            aria-hidden
            className="rail"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.div className="rail-fill" style={{ scaleY: read }} />
          </motion.div>
        )}
      </AnimatePresence>

      <main>
        <Envelope onOpen={handleOpen} onRevealed={handleRevealed} />
        <Letter />
        <Gallery />
        <Reasons />
        <Counter />
        <Wish />
        <Finale />
      </main>

      <MusicToggle armed={opened} />
    </>
  )
}
