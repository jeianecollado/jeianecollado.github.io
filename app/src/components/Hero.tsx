import { motion, useReducedMotion } from 'framer-motion'
import { profile } from '../data/content'
import { useTypewriter } from '../hooks/useTypewriter'
import { CodeEditor } from './CodeEditor'
import { Icon } from './Icon'

const ease = [0.22, 1, 0.36, 1] as const

export function Hero() {
  const reduced = useReducedMotion()
  const role = useTypewriter(profile.roles, { enabled: !reduced })

  return (
    <section id="home" className="hero">
      <div className="hero__bloom" aria-hidden="true" />

      <div className="shell hero__inner hero__grid">
        <div className="hero__copy">
          <motion.p
            className="pill"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.3, ease }}
          >
            <span className="pill__dot" />
            {profile.badge}
          </motion.p>

          <h1 className="hero__title">
            {profile.headline.map((line, index) => (
              <span className="hero__line" key={line}>
                <motion.span
                  style={{ display: 'block' }}
                  className={index === 1 ? 'fade-text' : undefined}
                  initial={{ y: '108%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.95, delay: 0.4 + index * 0.1, ease }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            className="hero__sub"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.72, ease }}
          >
            {profile.intro}
          </motion.p>

          <motion.p
            className="hero__role"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.85 }}
          >
            <span aria-live="polite">{role}</span>
            <span className="hero__caret" aria-hidden="true" />
          </motion.p>

          <motion.div
            className="hero__actions"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.92, ease }}
          >
            <motion.a
              href="#work"
              className="btn btn--solid"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              View my work
              <Icon name="arrowRight" size={16} />
            </motion.a>
            <motion.a
              href="#contact"
              className="btn btn--outline"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              <Icon name="mail" size={16} />
              Get in touch
            </motion.a>
          </motion.div>
        </div>

        <motion.div
          className="hero__portrait"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.5, ease }}
        >
          <div className="about__shot">
            <img src={profile.portrait} alt={profile.name} fetchPriority="high" />
          </div>
        </motion.div>
      </div>

      <motion.div
        className="shell editor-wrap"
        initial={{ opacity: 0, y: 44 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 1, ease }}
      >
        <CodeEditor />
      </motion.div>
    </section>
  )
}
