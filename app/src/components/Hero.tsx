import { motion, useReducedMotion } from 'framer-motion'
import { profile, socials } from '../data/content'
import { totals } from '../data/portfolio'
import { useTypewriter } from '../hooks/useTypewriter'
import { CodeEditor } from './CodeEditor'
import { Icon } from './Icon'

const ease = [0.22, 1, 0.36, 1] as const

/** The glass stat card beside the portrait. Counts come from the portfolio itself. */
const stats = [
  {
    icon: 'briefcase',
    value: `${Math.max(2, new Date().getFullYear() - 2024)}+`,
    label: 'Years remote experience',
  },
  { icon: 'folder', value: `${Math.floor(totals.pieces / 10) * 10}+`, label: 'Portfolio pieces' },
  { icon: 'layers', value: `${totals.clients}`, label: 'Projects showcased' },
  { icon: 'pin', value: '3', label: 'Countries served: US, AU, SG' },
]

export function Hero() {
  const reduced = useReducedMotion()
  const role = useTypewriter(profile.roles, { enabled: !reduced })

  return (
    <section id="home" className="hero">
      <div className="hero__bloom" aria-hidden="true" />

      <div className="shell hero__inner">
        <div className="hero__panel hero__grid">
          <div className="hero__copy">
            <motion.p
              className="hero__badge"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.3, ease }}
            >
              <span className="pill__dot" />
              {profile.badge}
            </motion.p>

            <h1 className="hero__title">
              <span className="hero__line">
                <motion.span
                  style={{ display: 'block' }}
                  initial={{ y: '108%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.95, delay: 0.4, ease }}
                >
                  <span className="hero__hi">Hi, I&rsquo;m</span>
                  <span className="grad-text">{profile.name}</span>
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
                href="#work"
                className="btn btn--solid"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                View my work
                <Icon name="external" size={15} />
              </motion.a>
              <motion.a
                href={profile.cv}
                download
                className="btn btn--outline"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                Download CV
                <Icon name="download" size={15} />
              </motion.a>
            </motion.div>

            <motion.a
              href="#about"
              className="hero__scroll"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 1.2 }}
            >
              <Icon name="mouse" size={22} />
              Scroll down
            </motion.a>
          </div>

          <div className="hero__visual">
            <motion.div
              className="hero__portrait"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.5, ease }}
            >
              <img src={profile.portrait} alt={profile.name} fetchPriority="high" />
            </motion.div>

            <motion.div
              className="hero__side"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.9, ease }}
            >
              <ul className="hero__stats">
                {stats.map((stat) => (
                  <li key={stat.label}>
                    <span className="hero__stat-icon">
                      <Icon name={stat.icon} size={16} />
                    </span>
                    <span>
                      <strong>{stat.value}</strong>
                      <small>{stat.label}</small>
                    </span>
                  </li>
                ))}
              </ul>

              <div className="hero__socials">
                {socials.map((social) => (
                  <a
                    key={social.label}
                    className="social-dot"
                    href={social.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label={social.label}
                  >
                    <Icon name={social.icon} size={17} />
                  </a>
                ))}
                <a className="social-dot" href={`mailto:${profile.email}`} aria-label="Email">
                  <Icon name="mail" size={17} />
                </a>
              </div>
            </motion.div>
          </div>
        </div>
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
