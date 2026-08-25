import type { PointerEvent } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import { profile, socials } from '../data/content'
import { useTypewriter } from '../hooks/useTypewriter'
import { Icon } from './Icon'

const ease = [0.22, 1, 0.36, 1] as const

export function Hero() {
  const reduced = useReducedMotion()
  const role = useTypewriter(profile.roles, { enabled: !reduced })

  // Portrait tilt driven by pointer position over the hero.
  const px = useMotionValue(0)
  const py = useMotionValue(0)
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [8, -8]), {
    stiffness: 140,
    damping: 18,
  })
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-10, 10]), {
    stiffness: 140,
    damping: 18,
  })

  const handleMove = (event: PointerEvent<HTMLDivElement>) => {
    if (reduced) return
    const bounds = event.currentTarget.getBoundingClientRect()
    px.set((event.clientX - bounds.left) / bounds.width - 0.5)
    py.set((event.clientY - bounds.top) / bounds.height - 0.5)
  }

  const handleLeave = () => {
    px.set(0)
    py.set(0)
  }

  const words = profile.name.split(' ')

  return (
    <section id="home" className="hero">
      <div className="shell hero__grid">
        <div>
          <motion.p
            className="hero__badge"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35, ease }}
          >
            <span className="hero__dot" />
            Butuan City, Philippines &middot; Open to work
          </motion.p>

          <h1 className="hero__title">
            {words.map((word, index) => (
              <span key={word} style={{ overflow: 'hidden', display: 'block' }}>
                <motion.span
                  style={{ display: 'block' }}
                  initial={{ y: '110%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.9, delay: 0.45 + index * 0.11, ease }}
                  className={index === words.length - 1 ? 'gradient-text' : undefined}
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            className="hero__role"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.85, ease }}
          >
            <span aria-live="polite">{role}</span>
            <span className="hero__caret" aria-hidden="true" />
          </motion.p>

          <motion.p
            className="hero__intro"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.95, ease }}
          >
            {profile.intro}
          </motion.p>

          <motion.div
            className="hero__actions"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.05, ease }}
          >
            <motion.a
              href="#work"
              className="btn btn--primary"
              whileHover={{ y: -3, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              View my work
              <Icon name="arrowRight" size={17} />
            </motion.a>
            <motion.a
              href="#contact"
              className="btn btn--ghost"
              whileHover={{ y: -3, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Get in touch
              <Icon name="mail" size={17} />
            </motion.a>
          </motion.div>

          <motion.div
            className="hero__socials"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 1.2, ease }}
          >
            <span>Find me</span>
            {socials.map((social) => (
              <a
                key={social.label}
                className="icon-btn"
                href={social.href}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={social.label}
              >
                <Icon name={social.icon} size={17} />
              </a>
            ))}
          </motion.div>
        </div>

        <motion.div
          className="hero__portrait"
          onPointerMove={handleMove}
          onPointerLeave={handleLeave}
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.95, delay: 0.4, ease }}
          style={{ perspective: 900 }}
        >
          <span className="hero__glow" aria-hidden="true" />

          <motion.div
            className="hero__ring"
            animate={reduced ? undefined : { rotate: 360 }}
            transition={{ duration: 46, repeat: Infinity, ease: 'linear' }}
          />

          <motion.div className="hero__portrait-frame" style={{ rotateX, rotateY }}>
            <img src={profile.hero} alt={`Portrait of ${profile.name}`} />
          </motion.div>

          <motion.div
            className="hero__chip hero__chip--1"
            animate={reduced ? undefined : { y: [0, -11, 0] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <span className="hero__chip-icon">
              <Icon name="cap" size={16} />
            </span>
            <span>
              <strong>Caraga State University</strong>
              <small>BS Information Systems</small>
            </span>
          </motion.div>

          <motion.div
            className="hero__chip hero__chip--2"
            animate={reduced ? undefined : { y: [0, 12, 0] }}
            transition={{ duration: 6.4, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
          >
            <span className="hero__chip-icon">
              <Icon name="badge" size={16} />
            </span>
            <span>
              <strong>3 certificates</strong>
              <small>HTML &middot; CSS &middot; JS</small>
            </span>
          </motion.div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        className="hero__scroll"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.4 }}
        aria-label="Scroll to about"
      >
        <span className="hero__scroll-track" aria-hidden="true" />
        Scroll
      </motion.a>
    </section>
  )
}
