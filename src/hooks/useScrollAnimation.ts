import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

interface ScrollAnimationOptions {
  from?: gsap.TweenVars
  to?: gsap.TweenVars
  trigger?: string
  start?: string
  end?: string
  scrub?: boolean | number
}

export function useScrollAnimation<T extends HTMLElement>(
  options: ScrollAnimationOptions = {}
) {
  const ref = useRef<T>(null)

  useEffect(() => {
    if (!ref.current) return

    const {
      from = { opacity: 0, y: 60 },
      to = { opacity: 1, y: 0, duration: 1, ease: 'power3.out' },
      start = 'top 85%',
      end = 'bottom 20%',
    } = options

    const ctx = gsap.context(() => {
      gsap.fromTo(ref.current!, from, {
        ...to,
        scrollTrigger: {
          trigger: ref.current,
          start,
          end,
          toggleActions: 'play none none reverse',
        },
      })
    })

    return () => ctx.revert()
  }, [])

  return ref
}

export function useStaggerAnimation<T extends HTMLElement>(
  childSelector: string,
  options: { stagger?: number; from?: gsap.TweenVars; to?: gsap.TweenVars } = {}
) {
  const ref = useRef<T>(null)

  useEffect(() => {
    if (!ref.current) return

    const {
      stagger = 0.1,
      from = { opacity: 0, y: 40 },
      to = { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
    } = options

    const children = ref.current.querySelectorAll(childSelector)
    if (children.length === 0) return

    const ctx = gsap.context(() => {
      gsap.fromTo(children, from, {
        ...to,
        stagger,
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
      })
    })

    return () => ctx.revert()
  }, [])

  return ref
}
