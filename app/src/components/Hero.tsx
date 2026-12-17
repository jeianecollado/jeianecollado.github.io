import { motion, useReducedMotion } from 'framer-motion'
import { profile, socials } from '../data/content'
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
            className="eyebrow"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.3, ease }}
          >
            Hello!
          </motion.p>

          <h1 className="hero__title">
            <span className="hero__line">
              <motion.span
                style={{ display: 'block' }}
                initial={{ y: '108%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.95, delay: 0.4, ease }}
              >
                I&rsquo;m <span className="grad-text">{profile.name}</span>
              </motion.span>
            </span>
          </h1>

          <motion.p
            className="hero__role-title"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6, ease }}
          >
            {profile.title}
          </motion.p>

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
              href="#contact"
              className="btn btn--solid"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              Let&rsquo;s talk
              <Icon name="arrowRight" size={16} />
            </motion.a>
            <motion.a
              href="#work"
              className="btn btn--outline"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              View my work
            </motion.a>
          </motion.div>

          <motion.div
            className="hero__socials"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.05 }}
          >
            {socials.map((social) => (
              <a
                key={social.label}
                className="social-dot"
                href={social.href}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={social.label}
              >
                <Icon name={social.icon} size={16} />
              </a>
            ))}
            <a className="social-dot" href={`mailto:${profile.email}`} aria-label="Email">
              <Icon name="mail" size={16} />
            </a>
            <span className="hero__status">
              <span className="pill__dot" />
              {profile.badge}
            </span>
          </motion.div>
        </div>

        <motion.div
          className="hero__portrait"
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.5, ease }}
        >
          <span className="hero__blob" aria-hidden="true" />
          <div className="ring">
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
