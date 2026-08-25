import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'

/**
 * The fixed aurora layer behind every section: a drifting blob field, a
 * parallaxing grid and a film-grain overlay.
 */
export function Backdrop() {
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll()

  const rawY = useTransform(scrollYProgress, [0, 1], ['0%', '14%'])
  const gridY = useSpring(rawY, { stiffness: 60, damping: 24, restDelta: 0.001 })

  return (
    <div className="backdrop" aria-hidden="true">
      <motion.div className="backdrop__grid" style={reduced ? undefined : { y: gridY }} />
      <div className="blob blob--1" />
      <div className="blob blob--2" />
      <div className="blob blob--3" />
      <div className="noise" />
    </div>
  )
}
