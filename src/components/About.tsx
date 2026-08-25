import { motion } from 'framer-motion'
import { interests, profile, quickFacts, stats } from '../data/content'
import { Counter } from './Counter'
import { Icon } from './Icon'
import { Reveal } from './Reveal'

export function About() {
  return (
    <section id="about" className="section section--tint">
      <div className="shell">
        <Reveal className="section-head">
          <span className="eyebrow">About me</span>
          <h2>
            Pure grind, discipline <span className="gradient-text">&amp; hard work</span>
          </h2>
          <p>
            A student who would rather ship one careful thing than five rushed ones. Here is
            the short version.
          </p>
        </Reveal>

        <div className="about__grid">
          <Reveal direction="right" className="about__media">
            <div className="about__media-shot">
              <img src={profile.portrait} alt={profile.name} loading="lazy" />
            </div>
            <div className="about__media-tag">
              <strong>{profile.name}</strong>
              <span>Information Systems &middot; Caraga State University</span>
            </div>
          </Reveal>

          <div className="about__body">
            {profile.bio.map((paragraph, index) => (
              <Reveal key={paragraph.slice(0, 24)} delay={0.08 * index}>
                <p>{paragraph}</p>
              </Reveal>
            ))}

            <ul className="facts">
              {quickFacts.map((fact, index) => (
                <Reveal as="li" key={fact.label} className="fact" delay={0.05 * index}>
                  <span className="fact__icon">
                    <Icon name={fact.icon} size={17} />
                  </span>
                  <span>
                    <span className="fact__label">{fact.label}</span>
                    <span className="fact__value">{fact.value}</span>
                  </span>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>

        <div className="stats">
          {stats.map((stat, index) => (
            <Reveal key={stat.label} delay={0.07 * index}>
              <motion.div className="stat" whileHover={{ y: -5 }}>
                <div className="stat__value">
                  <Counter to={stat.value} suffix={stat.suffix} />
                </div>
                <div className="stat__label">{stat.label}</div>
              </motion.div>
            </Reveal>
          ))}
        </div>

        <Reveal className="section-head section-head--spaced" delay={0.05}>
          <span className="eyebrow">What drives me</span>
          <h2>I&rsquo;m into learning</h2>
        </Reveal>

        <div className="interests">
          {interests.map((item, index) => (
            <Reveal key={item.title} delay={0.07 * index} direction="up">
              <div className="interest">
                <span
                  className="interest__icon"
                  style={{ background: `${item.color}1f`, color: item.color }}
                >
                  <Icon name={item.icon} size={20} />
                </span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
