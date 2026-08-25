import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import type { ProjectTag } from '../data/content'
import { project, projectTags } from '../data/content'
import type { LightboxItem } from './Lightbox'
import { Reveal } from './Reveal'

type Filter = 'All' | ProjectTag

interface WorkProps {
  onOpen: (items: LightboxItem[], index: number) => void
}

export function Work({ onOpen }: WorkProps) {
  const [filter, setFilter] = useState<Filter>('All')
  const filters: Filter[] = useMemo(() => ['All', ...projectTags], [])

  const shown = useMemo(
    () => project.shots.filter((shot) => filter === 'All' || shot.tag === filter),
    [filter],
  )

  return (
    <section id="work" className="section section--tint">
      <div className="shell">
        <div className="work__intro">
          <Reveal className="section-head">
            <span className="eyebrow">Selected work</span>
            <h2>
              {project.name} &mdash; <span className="gradient-text">{project.role}</span>
            </h2>
            <p>{project.summary}</p>
          </Reveal>

          <Reveal delay={0.12} direction="left">
            <div>
              <span className="work__focus-label">Focus</span>
              <div className="work__stack">
                {project.stack.map((item) => (
                  <span className="chip" key={item}>
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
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
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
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
                initial={{ opacity: 0, scale: 0.9, y: 22 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{
                  duration: 0.45,
                  delay: Math.min(position * 0.045, 0.3),
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -6 }}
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
