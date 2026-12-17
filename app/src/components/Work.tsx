import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import type { Category, Collection, WorkItem } from '../data/portfolio'
import { categories, collections, featured, totals } from '../data/portfolio'
import type { LightboxItem } from './Lightbox'
import { Icon } from './Icon'
import { Reveal } from './Reveal'

type Filter = 'all' | Category

interface WorkProps {
  onOpen: (items: LightboxItem[], index: number) => void
}

const ease = [0.22, 1, 0.36, 1] as const

const toLightbox = (items: WorkItem[]): LightboxItem[] =>
  items.map(({ src, title, caption, type, poster, w, h }) => ({
    src,
    title,
    caption,
    type,
    poster,
    w,
    h,
  }))

const labelFor = (id: Category) => categories.find((c) => c.id === id)?.label ?? id

function duration(seconds?: number) {
  if (!seconds) return ''
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`
}

/** How many tiles a collection shows before "Show all". Roughly two rows. */
function previewCount(c: Collection) {
  // Multiples that fill whole rows at the grid's common column counts.
  if (c.aspect === '16 / 10') return 4
  if (c.aspect === '9 / 16') return 8
  return 12
}

function Tile({ item, onClick }: { item: WorkItem; onClick: () => void }) {
  return (
    <motion.button
      type="button"
      className="tile"
      onClick={onClick}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3, ease }}
      aria-label={`Open ${item.title}${item.type === 'video' ? ' (video)' : ''}`}
    >
      <img src={item.thumb} alt="" loading="lazy" decoding="async" />
      {item.type === 'video' && (
        <span className="tile__play">
          <Icon name="play" size={14} />
          {duration(item.dur)}
        </span>
      )}
      <span className="tile__veil">
        <strong>{item.title}</strong>
      </span>
    </motion.button>
  )
}

function CollectionBlock({
  collection,
  onOpen,
}: {
  collection: Collection
  onOpen: WorkProps['onOpen']
}) {
  const [expanded, setExpanded] = useState(false)
  const limit = previewCount(collection)
  const shown = expanded ? collection.items : collection.items.slice(0, limit)
  const hidden = collection.items.length - shown.length
  const videos = collection.items.filter((item) => item.type === 'video').length
  const count = collection.items.length

  return (
    <article className="card coll" id={`work-${collection.id}`}>
      <header className="coll__head">
        <div>
          <span className="mono-label mono-label--blue">{labelFor(collection.category)}</span>
          <h3>{collection.title}</h3>
          <p className="coll__client">{collection.client}</p>
        </div>
        {count > 0 && (
          <span className="tag">
            {videos === count ? `${count} videos` : `${count} pieces`}
          </span>
        )}
      </header>

      <div className="coll__body">
        <div className="coll__text">
          <p className="coll__summary">{collection.summary}</p>

          {collection.highlights && (
            <ul className="coll__points">
              {collection.highlights.map((point) => (
                <li key={point}>
                  <Icon name="check" size={14} />
                  {point}
                </li>
              ))}
            </ul>
          )}

          <div className="coll__tools">
            {collection.tools.map((tool) => (
              <span className="coll__tool" key={tool}>
                {tool}
              </span>
            ))}
          </div>

          {collection.downloads && (
            <div className="coll__files">
              {collection.downloads.map((file) => (
                <a className="file-link" href={file.href} download key={file.href}>
                  <span className="file-link__icon">
                    <Icon name={file.meta.startsWith('XLSX') ? 'table' : 'file'} size={16} />
                  </span>
                  <span>
                    <strong>{file.label}</strong>
                    <small>{file.meta}</small>
                  </span>
                  <Icon name="download" size={15} />
                </a>
              ))}
            </div>
          )}
        </div>

        {collection.sheet && (
          <div className="sheet">
            <div className="sheet__bar">
              <Icon name="table" size={13} />
              {collection.sheet.title}
            </div>
            <div className="sheet__scroll">
              <table>
                <thead>
                  <tr>
                    {collection.sheet.columns.map((col) => (
                      <th key={col}>{col}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {collection.sheet.rows.map((row, r) => (
                    <tr key={r}>
                      {row.map((cell, c) => (
                        <td key={c}>{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {collection.sheet.note && <p className="sheet__note">{collection.sheet.note}</p>}
          </div>
        )}
      </div>

      {count > 0 && (
        <>
          <div
            className="tiles"
            data-aspect={collection.aspect.replace(/ /g, '')}
            style={{ ['--tile-ratio' as string]: collection.aspect }}
          >
            {shown.map((item, index) => (
              <Tile
                key={item.src}
                item={item}
                onClick={() => onOpen(toLightbox(collection.items), index)}
              />
            ))}
          </div>

          {(hidden > 0 || expanded) && count > limit && (
            <button
              type="button"
              className="btn btn--outline btn--sm coll__more"
              onClick={() => setExpanded((value) => !value)}
              aria-expanded={expanded}
            >
              {expanded ? 'Show less' : `Show all ${count}`}
              <Icon name={expanded ? 'arrowUp' : 'arrowDown'} size={15} />
            </button>
          )}
        </>
      )}
    </article>
  )
}

export function Work({ onOpen }: WorkProps) {
  const reduced = useReducedMotion()
  const [filter, setFilter] = useState<Filter>('all')

  /*
   * Hovering a category tab shows its work. A short delay means sweeping the
   * mouse across the row doesn't flash through every category on the way.
   * Only for real mouse pointers: on touch screens a tap still switches.
   */
  const hoverTimer = useRef<number>()
  const hoverTo = (id: Filter) => {
    window.clearTimeout(hoverTimer.current)
    hoverTimer.current = window.setTimeout(() => setFilter(id), 150)
  }
  const cancelHover = () => window.clearTimeout(hoverTimer.current)
  useEffect(() => cancelHover, [])

  const counts = useMemo(() => {
    const map = new Map<Filter, number>([['all', collections.length]])
    for (const c of collections) map.set(c.category, (map.get(c.category) ?? 0) + 1)
    return map
  }, [])

  const shown = useMemo(
    () => collections.filter((c) => filter === 'all' || c.category === filter),
    [filter],
  )

  return (
    <section id="work" className="section section--grid">
      <div className="shell">
        <Reveal className="section-head section-head--center">
          <span className="mono-label">Portfolio</span>
          <h2>
            Real client work, <span className="dim-text">all of it</span>
          </h2>
          <p>
            {totals.pieces} pieces across {totals.clients} projects: graphics, {totals.videos}{' '}
            videos, emails, automations and the strategy behind them. Click anything to see it
            full size.
          </p>
        </Reveal>

        <div className="case">
          <Reveal direction="right" className="case__panel">
            <span className="case__orbit case__orbit--a" aria-hidden="true" />
            <span className="case__orbit case__orbit--b" aria-hidden="true" />

            <div className="case__fan">
              {featured.fan.map((shot, index) => (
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
                  <button
                    type="button"
                    className={`case__phone case__phone--${['l', 'c', 'r'][index]}${
                      !reduced && index === 1 ? ' is-floating' : ''
                    }`}
                    onClick={() =>
                      onOpen(toLightbox(featured.items), featured.items.indexOf(shot))
                    }
                    aria-label={`Open ${shot.title}`}
                  >
                    <img src={shot.thumb} alt="" loading="lazy" />
                  </button>
                </motion.div>
              ))}
            </div>
          </Reveal>

          <div>
            <Reveal>
              <span className="mono-label mono-label--blue">{featured.eyebrow}</span>
              <h2 style={{ fontSize: 'clamp(2rem, 4.4vw, 3.1rem)', marginTop: 16 }}>
                {featured.name} <span className="dim-text">&mdash; {featured.role}</span>
              </h2>
              <p
                style={{
                  marginTop: 18,
                  color: 'var(--text-muted)',
                  fontSize: '1.02rem',
                  maxWidth: '52ch',
                }}
              >
                {featured.summary}
              </p>
            </Reveal>

            <div className="case__steps">
              {featured.steps.map((step, index) => (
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

            <Reveal delay={0.3}>
              <div className="duo__actions" style={{ marginTop: 30 }}>
                <button
                  type="button"
                  className="btn btn--solid btn--sm"
                  onClick={() => onOpen(toLightbox(featured.items), 0)}
                >
                  View the content
                  <Icon name="arrowRight" size={15} />
                </button>
                <a className="btn btn--outline btn--sm" href={featured.download.href} download>
                  <Icon name="download" size={15} />
                  30-day strategy (XLSX)
                </a>
              </div>
            </Reveal>
          </div>
        </div>

        <Reveal>
          <div className="filters" role="tablist" aria-label="Filter portfolio">
            {categories
              .filter((item) => counts.has(item.id))
              .map((item) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={filter === item.id}
                  className={`filter${filter === item.id ? ' is-active' : ''}`}
                  onClick={() => {
                    cancelHover()
                    setFilter(item.id)
                  }}
                  onPointerEnter={(event) => {
                    if (event.pointerType === 'mouse') hoverTo(item.id)
                  }}
                  onPointerLeave={cancelHover}
                  onFocus={() => setFilter(item.id)}
                >
                  {filter === item.id && (
                    <motion.span
                      layoutId="filter-bg"
                      className="filter__bg"
                      transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                    />
                  )}
                  <span className="filter__label">
                    {item.label}
                    <span className="filter__count">{counts.get(item.id)}</span>
                  </span>
                </button>
              ))}
          </div>
        </Reveal>

        <div className="colls">
          <AnimatePresence mode="popLayout" initial={false}>
            {shown.map((collection) => (
              <motion.div
                key={collection.id}
                layout={!reduced}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.45, ease }}
              >
                <CollectionBlock collection={collection} onOpen={onOpen} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
