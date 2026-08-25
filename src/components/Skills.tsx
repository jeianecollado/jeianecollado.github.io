import { motion } from 'framer-motion'
import { skills } from '../data/content'
import { Reveal } from './Reveal'

export function Skills() {
  return (
    <section id="skills" className="section">
      <div className="shell">
        <Reveal className="section-head">
          <span className="eyebrow">Toolkit</span>
          <h2>
            The tools I <span className="gradient-text">reach for</span>
          </h2>
          <p>
            Honest levels, not marketing numbers — where I am confident today and where I am
            still putting in the hours.
          </p>
        </Reveal>

        <div className="skills__grid">
          {skills.map((skill, index) => (
            <Reveal key={skill.name} delay={0.06 * index} className="skill">
              <div className="skill__head">
                <span className="skill__name">{skill.name}</span>
                <span className="skill__val">{skill.level}%</span>
              </div>
              <p className="skill__blurb">{skill.blurb}</p>
              <div
                className="skill__track"
                role="progressbar"
                aria-label={skill.name}
                aria-valuenow={skill.level}
                aria-valuemin={0}
                aria-valuemax={100}
              >
                <motion.span
                  className="skill__fill"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: skill.level / 100 }}
                  viewport={{ once: true, amount: 0.7 }}
                  transition={{
                    duration: 1.15,
                    delay: 0.1 + index * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
