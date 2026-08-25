import { useRef } from 'react'
import { motion, useScroll, useSpring, useTransform } from 'framer-motion'
import { education } from '../data/content'
import { Reveal } from './Reveal'

export function Education() {
  const ref = useRef<HTMLDivElement>(null)

  // The spine draws itself as the timeline passes through the viewport.
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 78%', 'end 55%'],
  })
  const scaleY = useSpring(useTransform(scrollYProgress, [0, 1], [0, 1]), {
    stiffness: 90,
    damping: 26,
    restDelta: 0.001,
  })

  return (
    <section id="education" className="section section--tint">
      <div className="shell">
        <Reveal className="section-head">
          <span className="eyebrow">Education</span>
          <h2>
            Change is the end result <span className="gradient-text">of all true learning</span>
          </h2>
          <p>
            Twelve years of consistent honors, and a degree still in progress at Caraga State
            University.
          </p>
        </Reveal>

        <div className="timeline" ref={ref}>
          <motion.span className="timeline__spine" style={{ scaleY }} aria-hidden="true" />

          <ol>
            {education.map((entry, index) => (
              <Reveal
                as="li"
                key={`${entry.stage}-${entry.school}`}
                className={`tl-item${entry.current ? ' tl-item--current' : ''}`}
                delay={0.06 * index}
                direction="left"
                distance={20}
              >
                <span className="tl-item__node" aria-hidden="true" />
                <div className="tl-item__card">
                  <div className="tl-item__meta">
                    <span className="tl-item__stage">{entry.stage}</span>
                    <span className="tl-item__period">{entry.period}</span>
                  </div>
                  <h3>{entry.school}</h3>
                  <ul>
                    {entry.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
