import { useMemo, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import type { ProjectTag } from '../data/content'
import { project, projectTags } from '../data/content'
import type { LightboxItem } from './Lightbox'
import { Reveal } from './Reveal'

type Filter = 'All' | ProjectTag

interface WorkProps {
  onOpen: (items: LightboxItem[], index: number) => void
}

const ease = [0.22, 1, 0.36, 1] as const

export function Work({ onOpen }: WorkProps) {
  const reduced = useReducedMotion()
  const [filter, setFilter] = useState<Filter>('All')
  const filters: Filter[] = useMemo(() => ['All', ...projectTags], [])

  const shown = useMemo(
    () => project.shots.filter((shot) => filter === 'All' || shot.tag === filter),
    [filter],
  )

  // One representative screen per flow, fanned out in the panel.
  const fan = [project.shots[3], project.shots[0], project.shots[8]]

  return (
    <section id="work" className="section section--grid">
      <div className="shell">
        <div className="case">
          <Reveal direction="right" className="case__panel">
            <span className="case__orbit case__orbit--a" aria-hidden="true" />
            <span className="case__orbit case__orbit--b" aria-hidden="true" />

            <div className="case__fan">
              {fan.map((shot, index) => (
                /*
                 * Framer writes `transform`, so the fan's rotation has to live
                 * on an inner element or it gets overwritten on every frame.
                 */
                <motion.div
                  key={shot.src}
                  className={`case__slot case__slot--${['l', 'c', 'r'][index]}`}
                  initial={{ opacity: 0, y: 26 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.75, delay: 0.1 + index * 0.12, ease }}
                >
                  <div
                    className={`case__phone case__phone--${['l', 'c', 'r'][index]}${
                      !reduced && index === 1 ? ' is-floating' : ''
                    }`}
                  >
                    <img src={shot.src} alt={shot.title} loading="lazy" />
                  </div>
                </motion.div>
              ))}
            </div>
          </Reveal>

          <div>
            <Reveal>
              <span className="mono-label mono-label--blue">{project.eyebrow}</span>
              <h2 style={{ fontSize: 'clamp(2rem, 4.4vw, 3.1rem)', marginTop: 16 }}>
                {project.name} <span className="dim-text">&mdash; {project.role}</span>
              </h2>
              <p
                style={{
                  marginTop: 18,
                  color: 'var(--text-muted)',
                  fontSize: '1.02rem',
                  maxWidth: '52ch',
                }}
              >
                {project.summary}
              </p>
            </Reveal>

            <div className="case__steps">
              {project.steps.map((step, index) => (
                <Reveal key={step.index} delay={0.08 + index * 0.07} className="step">
                  <span className="step__num">{step.index}</span>
                  <div>
                    <h3>
                      {step.title}
                      {step.pill && <span className="step__pill">{step.pill}</span>}
                    </h3>
                    <p>{step.body}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>

        <Reveal>
          <div className="filters" role="tablist" aria-label="Filter screens">
            {filters.map((item) => (
              <button
                key={item}
                type="button"
                role="tab"
                aria-selected={filter === item}
                className={`filter${filter === item ? ' is-active' : ''}`}
                onClick={() => setFilter(item)}
              >
                {filter === item && (
                  <motion.span
                    layoutId="filter-bg"
                    className="filter__bg"
                    transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                  />
                )}
                <span className="filter__label">{item}</span>
              </button>
            ))}
          </div>
        </Reveal>

        <motion.div className="gallery" layout>
          <AnimatePresence mode="popLayout">
            {shown.map((shot, position) => (
              <motion.button
                type="button"
                layout
                key={shot.src}
                className="shot"
                onClick={() => onOpen(shown, position)}
                initial={{ opacity: 0, scale: 0.92, y: 18 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{
                  duration: 0.42,
                  delay: Math.min(position * 0.04, 0.28),
                  ease,
                }}
                whileHover={{ y: -5 }}
                aria-label={`Open ${shot.title}`}
              >
                <img src={shot.src} alt={shot.title} loading="lazy" />
                <span className="shot__veil">
                  <span className="shot__tag">{shot.tag}</span>
                  <h3>{shot.title}</h3>
                  <p>{shot.caption}</p>
                </span>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
