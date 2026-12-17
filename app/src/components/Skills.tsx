import { motion, useReducedMotion } from 'framer-motion'
import { skills, terminal } from '../data/content'
import { Icon } from './Icon'
import { Reveal } from './Reveal'

const ease = [0.22, 1, 0.36, 1] as const

export function Skills() {
  const reduced = useReducedMotion()

  return (
    <section id="skills" className="section section--grid">
      <div className="shell">
        <Reveal className="section-head section-head--center">
          <span className="mono-label">Toolkit</span>
          <h2>
            The tools I <span className="dim-text">reach for</span>
          </h2>
          <p>
            The platforms I work in every week, and how far along I am with each. Every one of
            them has work behind it in the portfolio below.
          </p>
        </Reveal>

        <Reveal className="term-stage" delay={0.05}>
          <motion.div
            className="float-card float-card--tr"
            animate={reduced ? undefined : { y: [0, -8, 0] }}
            transition={{ duration: 5.4, repeat: Infinity, ease: 'easeInOut' }}
          >
            <span className="float-card__icon">
              <Icon name="check" size={17} />
            </span>
            <span>
              <strong>287 Mbps fibre</strong>
              <span>Remote-ready setup</span>
            </span>
          </motion.div>

          <motion.div
            className="float-card float-card--bl"
            animate={reduced ? undefined : { y: [0, 9, 0] }}
            transition={{ duration: 6.2, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
          >
            <span className="float-card__icon">
              <Icon name="badge" size={17} />
            </span>
            <span>
              <strong>60 WPM</strong>
              <span>100% typing accuracy</span>
            </span>
          </motion.div>

          <div className="terminal">
            <div className="terminal__bar">
              <span className="terminal__dot" />
              <span className="terminal__dot" />
              <span className="terminal__dot" />
              <span className="terminal__title">{terminal.title}</span>
            </div>

            <div className="terminal__body">
              {terminal.lines.map((line, index) => (
                <motion.div
                  className="terminal__row"
                  key={line.text}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.4, delay: index * 0.18 }}
                >
                  {line.kind === 'prompt' ? (
                    <>
                      <span className="terminal__arrow">&rarr;</span>
                      <span className="terminal__cmd">{line.text}</span>
                    </>
                  ) : (
                    <span className="terminal__out">{line.text}</span>
                  )}
                </motion.div>
              ))}

              <div style={{ marginTop: 8 }}>
                {skills.map((skill, index) => (
                  <motion.div
                    className="term-skill"
                    key={skill.name}
                    initial={{ opacity: 0, x: -8 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.45, delay: 0.5 + index * 0.09, ease }}
                    title={skill.blurb}
                  >
                    <span>{skill.name}</span>
                    <span
                      className="term-skill__track"
                      role="progressbar"
                      aria-label={skill.name}
                      aria-valuenow={skill.level}
                      aria-valuemin={0}
                      aria-valuemax={100}
                    >
                      <motion.span
                        className="term-skill__fill"
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: skill.level / 100 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 1, delay: 0.62 + index * 0.09, ease }}
                      />
                    </span>
                    <span className="term-skill__val">{skill.level}%</span>
                  </motion.div>
                ))}
              </div>

              <motion.div
                className="terminal__done"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.4, delay: 1.3 }}
              >
                <Icon name="check" size={15} />
                {terminal.done}
              </motion.div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
