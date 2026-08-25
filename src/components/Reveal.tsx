import type { ReactNode } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

type Direction = 'up' | 'down' | 'left' | 'right' | 'none'

interface RevealProps {
  children: ReactNode
  delay?: number
  duration?: number
  direction?: Direction
  distance?: number
  className?: string
  once?: boolean
  as?: 'div' | 'li' | 'section' | 'span'
}

const offsets: Record<Direction, { x: number; y: number }> = {
  up: { x: 0, y: 1 },
  down: { x: 0, y: -1 },
  left: { x: 1, y: 0 },
  right: { x: -1, y: 0 },
  none: { x: 0, y: 0 },
}

/**
 * Fades and slides its children into view the first time they are scrolled to.
 * Collapses to a plain fade when the visitor prefers reduced motion.
 */
export function Reveal({
  children,
  delay = 0,
  duration = 0.7,
  direction = 'up',
  distance = 26,
  className,
  once = true,
  as = 'div',
}: RevealProps) {
  const reduced = useReducedMotion()
  const offset = offsets[direction]

  const Component = motion[as]

  return (
    <Component
      className={className}
      initial={{
        opacity: 0,
        x: reduced ? 0 : offset.x * distance,
        y: reduced ? 0 : offset.y * distance,
      }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once, amount: 0.2, margin: '0px 0px -60px 0px' }}
      transition={{
        duration: reduced ? 0.3 : duration,
        delay: reduced ? 0 : delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </Component>
  )
}
