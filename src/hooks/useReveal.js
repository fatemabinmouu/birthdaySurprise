/* ──────────────────────────────────────────────────────────────────────────
   Scroll reveals.

   useReveal(ref)             → staggers every [data-reveal] inside ref
   useReveal(ref, {each:1})   → each element gets its own trigger, so they
                                arrive one at a time rather than as a group
   useWordReveal(ref)         → inside every [data-ink] block, staggers the
                                [data-word] spans — the letter being written
   useDraw(ref)               → every [data-draw] rule draws left to right
   useParallax(ref, distance) → slow drift tied to scroll position
   ────────────────────────────────────────────────────────────────────────── */

import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { prefersReducedMotion } from './useReducedMotion.js'

gsap.registerPlugin(ScrollTrigger)

export function useReveal(ref, options = {}) {
  const {
    selector = '[data-reveal]',
    y = 26,
    duration = 1.1,
    stagger = 0.09,
    start = 'top 84%',
    each = false, // one trigger per element instead of one for the group
  } = options

  useEffect(() => {
    const root = ref.current
    if (!root) return

    const targets = gsap.utils.toArray(root.querySelectorAll(selector))
    if (!targets.length) return

    /* Reduced motion: clear the CSS-hidden state and leave it be. */
    if (prefersReducedMotion()) {
      gsap.set(targets, { opacity: 1, y: 0 })
      return
    }

    const ctx = gsap.context(() => {
      const from = { y, autoAlpha: 0 }
      const to = {
        y: 0,
        autoAlpha: 1,
        duration,
        ease: 'expo.out',
        clearProps: 'transform',
      }

      if (each) {
        targets.forEach((el) => {
          gsap.set(el, from)
          gsap.to(el, { ...to, scrollTrigger: { trigger: el, start, once: true } })
        })
      } else {
        gsap.set(targets, from)
        gsap.to(targets, {
          ...to,
          stagger,
          scrollTrigger: { trigger: root, start, once: true },
        })
      }
    }, root)

    return () => ctx.revert()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
}

/* ── The letter being written ────────────────────────────────────────────
   Each [data-ink] block gets its own trigger and lays its words down in
   sequence. The stagger is deliberately tight — this should read as writing
   speed, not as a list of words being introduced one at a time. */
export function useWordReveal(ref, options = {}) {
  const {
    y = 12,
    duration = 0.85,
    stagger = 0.021,
    start = 'top 86%',
  } = options

  useEffect(() => {
    const root = ref.current
    if (!root) return

    const blocks = gsap.utils.toArray(root.querySelectorAll('[data-ink]'))
    if (!blocks.length) return

    if (prefersReducedMotion()) {
      gsap.set(root.querySelectorAll('[data-word]'), { opacity: 1, y: 0 })
      return
    }

    const ctx = gsap.context(() => {
      blocks.forEach((block) => {
        const words = block.querySelectorAll('[data-word]')
        if (!words.length) return

        gsap.set(words, { y, autoAlpha: 0 })
        gsap.to(words, {
          y: 0,
          autoAlpha: 1,
          duration,
          ease: 'expo.out',
          stagger,
          clearProps: 'transform',
          scrollTrigger: { trigger: block, start, once: true },
        })
      })
    }, root)

    return () => ctx.revert()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
}

/* ── Rules that draw themselves ──────────────────────────────────────────
   Structure arriving as structure. Pure scaleX, so it costs nothing. */
export function useDraw(ref, options = {}) {
  const { duration = 1.5, start = 'top 88%' } = options

  useEffect(() => {
    const root = ref.current
    if (!root || prefersReducedMotion()) return

    const rules = gsap.utils.toArray(root.querySelectorAll('[data-draw]'))
    if (!rules.length) return

    const ctx = gsap.context(() => {
      rules.forEach((el) => {
        gsap.fromTo(
          el,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration,
            ease: 'expo.out',
            transformOrigin: 'left center',
            scrollTrigger: { trigger: el, start, once: true },
          },
        )
      })
    }, root)

    return () => ctx.revert()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
}

/* Slow vertical drift tied to scroll position. Used sparingly — the finale
   only. `distance` is in pixels of total travel. */
export function useParallax(ref, distance = 60) {
  useEffect(() => {
    const el = ref.current
    if (!el || prefersReducedMotion()) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { y: -distance / 2 },
        {
          y: distance / 2,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        },
      )
    })

    return () => ctx.revert()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [distance])
}
