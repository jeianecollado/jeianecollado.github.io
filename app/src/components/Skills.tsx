import { motion } from 'framer-motion'
import { skills } from '../data/content'
import { Icon } from './Icon'
import { Reveal } from './Reveal'

const ease = [0.22, 1, 0.36, 1] as const

export function Skills() {
  return (
    <section id="skills" className="section section--grid">
      <div className="shell">
        <Reveal className="section-head">
          <span className="mono-label">My skills</span>
          <h2>
            Technical skills &amp; <span className="dim-text">expertise</span>
          </h2>
          <p>
            The platforms I work in every week, and how far along I am with each. Every one of
            them has work behind it in the portfolio below.
          </p>
        </Reveal>

        <div className="skill-grid">
          {skills.map((skill, index) => (
            <Reveal key={skill.name} delay={(index % 2) * 0.06 + Math.floor(index / 2) * 0.05}>
              <article className="skill-card" title={skill.blurb}>
                <span className="skill-card__icon">
                  <Icon name={skill.icon} size={20} />
                </span>
                <div className="skill-card__body">
                  <div className="skill-card__head">
                    <h3>{skill.name}</h3>
                    <span className="skill-card__val">{skill.level}%</span>
                  </div>
                  <span
                    className="skill-card__track"
                    role="progressbar"
                    aria-label={skill.name}
                    aria-valuenow={skill.level}
                    aria-valuemin={0}
                    aria-valuemax={100}
                  >
                    <motion.span
                      className="skill-card__fill"
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: skill.level / 100 }}
                      viewport={{ once: true, amount: 0.5 }}
                      transition={{ duration: 1, delay: 0.15 + index * 0.05, ease }}
                    />
                  </span>
                  <p className="skill-card__blurb">{skill.blurb}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
