import { useEffect, useRef } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export default function CursorGlow() {
  const cursorX = useMotionValue(-100)
  const cursorY = useMotionValue(-100)
  const springX = useSpring(cursorX, { stiffness: 150, damping: 15 })
  const springY = useSpring(cursorY, { stiffness: 150, damping: 15 })
  const visible = useRef(false)
  const opacity = useMotionValue(0)

  useEffect(() => {
    const isTouchDevice = 'ontouchstart' in window
    if (isTouchDevice) return

    const move = (e: MouseEvent) => {
      cursorX.set(e.clientX)
      cursorY.set(e.clientY)
      if (!visible.current) {
        visible.current = true
        opacity.set(1)
      }
    }

    const leave = () => {
      visible.current = false
      opacity.set(0)
    }

    window.addEventListener('mousemove', move, { passive: true })
    document.addEventListener('mouseleave', leave)
    return () => {
      window.removeEventListener('mousemove', move)
      document.removeEventListener('mouseleave', leave)
    }
  }, [cursorX, cursorY, opacity])

  return (
    <motion.div
      className="pointer-events-none fixed top-0 left-0 z-[999] hidden md:block"
      style={{
        x: springX,
        y: springY,
        opacity,
        width: 500,
        height: 500,
        marginLeft: -250,
        marginTop: -250,
        background:
          'radial-gradient(circle, rgba(59,130,246,0.06) 0%, rgba(16,185,129,0.03) 30%, transparent 70%)',
        borderRadius: '50%',
      }}
    />
  )
}
