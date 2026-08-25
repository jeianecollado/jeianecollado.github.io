import { useEffect, useState } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'

/**
 * A three-layer pointer: an instant dot, a lagging ring that grows over
 * interactive elements, and a wide ambient glow. Hidden on touch devices and
 * when the visitor prefers reduced motion.
 */
export function Cursor() {
  const reduced = useReducedMotion()
  const [enabled, setEnabled] = useState(false)
  const [hot, setHot] = useState(false)

  const x = useMotionValue(-200)
  const y = useMotionValue(-200)

  const ringX = useSpring(x, { stiffness: 380, damping: 30, mass: 0.4 })
  const ringY = useSpring(y, { stiffness: 380, damping: 30, mass: 0.4 })
  const glowX = useSpring(x, { stiffness: 55, damping: 20, mass: 0.9 })
  const glowY = useSpring(y, { stiffness: 55, damping: 20, mass: 0.9 })

  useEffect(() => {
    if (reduced) return
    const fine = window.matchMedia('(pointer: fine)')
    if (!fine.matches) return

    setEnabled(true)

    const move = (event: PointerEvent) => {
      x.set(event.clientX)
      y.set(event.clientY)

      const target = event.target as Element | null
      setHot(Boolean(target?.closest('a, button, [data-cursor="hot"]')))
    }

    window.addEventListener('pointermove', move)
    return () => window.removeEventListener('pointermove', move)
  }, [reduced, x, y])

  if (!enabled) return null

  return (
    <>
      <motion.div className="cursor-glow" style={{ x: glowX, y: glowY }} aria-hidden="true" />
      <motion.div className="cursor-dot" style={{ x, y }} aria-hidden="true" />
      <motion.div
        className="cursor-ring"
        style={{ x: ringX, y: ringY }}
        animate={{
          scale: hot ? 1.75 : 1,
          opacity: hot ? 0.95 : 0.5,
          borderColor: hot ? 'rgba(34, 211, 238, 0.9)' : 'rgba(255, 255, 255, 0.35)',
        }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        aria-hidden="true"
      />
    </>
  )
}
