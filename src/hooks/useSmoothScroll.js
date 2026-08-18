/* ──────────────────────────────────────────────────────────────────────────
   Smooth scroll: Lenis driven by GSAP's ticker, with ScrollTrigger kept in
   sync. Single place to tune scroll feel, and a single place to debug it.

   Two kinds of hold:

   is-locked  the envelope. Full overflow:hidden — nothing has been scrolled
              yet, so there's no position to lose.
   is-held    a photograph open full screen. Only touch-action, never
              overflow — setting overflow:hidden on the root scroller
              mid-page can reset scrollTop, and coming back from a photo to
              the top of the site would be a bad surprise.
   ────────────────────────────────────────────────────────────────────────── */

import { useEffect } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { prefersReducedMotion } from './useReducedMotion.js'

gsap.registerPlugin(ScrollTrigger)

/* Module-level handle so the lock helpers work from anywhere without
   threading a ref through the tree. The *initial* lock is a class set in
   main.jsx, before React mounts — that way the page is never scrollable
   for a frame. */
let lenis = null

/* Called once, when the envelope has finished opening. */
export function unlockScroll() {
  document.documentElement.classList.remove('is-locked')
  lenis?.start()
  /* Section positions were measured while the page was locked and clipped.
     Re-measure now that it can actually scroll, or every trigger fires early.
     Twice: once after the style change lands, once after the envelope's exit
     animation has finished settling the layout. */
  requestAnimationFrame(() => ScrollTrigger.refresh())
  setTimeout(() => ScrollTrigger.refresh(), 300)
}

/* Hold the page where it is — for the full-screen photo view. */
export function pauseScroll() {
  document.documentElement.classList.add('is-held')
  lenis?.stop()
}

export function resumeScroll() {
  document.documentElement.classList.remove('is-held')
  lenis?.start()
}

export function useSmoothScroll() {
  useEffect(() => {
    /* Reduced motion: no scroll hijacking at all. Native scroll is honest. */
    if (prefersReducedMotion()) return

    lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      /* syncTouch stays off: native momentum scrolling feels far better on a
         phone than an interpolated version of it, and she'll open this on
         her phone. Lenis still drives ScrollTrigger on touch. */
      syncTouch: false,
      touchMultiplier: 1.3,
    })

    /* Start stopped if the page is still locked behind the envelope. */
    if (document.documentElement.classList.contains('is-locked')) lenis.stop()

    lenis.on('scroll', ScrollTrigger.update)

    const tick = (time) => lenis?.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    ScrollTrigger.refresh()

    return () => {
      gsap.ticker.remove(tick)
      lenis?.destroy()
      lenis = null
    }
  }, [])
}
