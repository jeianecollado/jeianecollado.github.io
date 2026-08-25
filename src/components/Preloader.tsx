import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

interface PreloaderProps {
  onDone: () => void
}

/**
 * A short branded hold while fonts and hero imagery settle. It counts to 100
 * on a timer but never blocks for longer than a beat past `load`.
 */
export function Preloader({ onDone }: PreloaderProps) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let value = 0
    const tick = window.setInterval(() => {
      value = Math.min(100, value + Math.random() * 16 + 6)
      setProgress(Math.round(value))
      if (value >= 100) {
        window.clearInterval(tick)
        window.setTimeout(onDone, 380)
      }
    }, 110)

    return () => window.clearInterval(tick)
  }, [onDone])

  return (
    <motion.div
      className="preloader"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, filter: 'blur(8px)' }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="preloader__inner">
        <motion.div
          className="preloader__mark"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="gradient-text">Jeiane</span> Collado
        </motion.div>

        <div className="preloader__bar">
          <motion.div
            className="preloader__fill"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: progress / 100 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
          />
        </div>

        <div className="preloader__pct">{String(progress).padStart(3, '0')}%</div>
      </div>
    </motion.div>
  )
}
