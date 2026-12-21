import { motion } from 'framer-motion'
import { skills } from '../data/content'
import { Icon } from './Icon'
import { Reveal } from './Reveal'

const ease = [0.22, 1, 0.36, 1] as const

/** Word shown beside each percentage. */
const levelLabel = (level: number) =>
  level >= 90 ? 'Expert' : level >= 80 ? 'Advanced' : 'Intermediate'

export function Skills() {
  return (
    <section id="skills" className="section section--grid">
      <div className="shell">
        <Reveal className="section-head">
          <span className="mono-label">My expertise</span>
          <h2>
            Skills &amp; <span className="dim-text">tools</span>
          </h2>
          <p>
            The platforms I work in every week, and how far along I am with each. Every one of
            them has work behind it in the portfolio below.
          </p>
        </Reveal>

        <div className="skill-grid">
          {skills.map((skill, index) => (
            <Reveal key={skill.name} delay={(index % 4) * 0.06 + Math.floor(index / 4) * 0.05}>
              <article className="skill-card" title={skill.blurb}>
                <span className="skill-card__icon">
                  <Icon name={skill.icon} size={22} />
                </span>
                <h3>{skill.name}</h3>
                <p className="skill-card__blurb">{skill.blurb}</p>
                <div className="skill-card__head">
                  <span className="skill-card__level">{levelLabel(skill.level)}</span>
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
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
