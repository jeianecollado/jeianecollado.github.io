import { motion } from 'framer-motion'
import type { Capability } from '../data/content'
import { capabilities } from '../data/content'
import { Icon } from './Icon'
import { Reveal } from './Reveal'

/** Heights for the little bar-chart widgets, as fractions of the track. */
const BAR_PATTERN = [0.45, 0.7, 0.35, 0.9, 0.55, 0.75, 1, 0.6]

function Widget({ cap }: { cap: Capability }) {
  if (cap.widget === 'regions') {
    return (
      <div className="bento__regions">
        {(cap.regions ?? []).map((region) => (
          <span className="bento__region" key={region}>
            {region}
          </span>
        ))}
        <span className="bento__status">{cap.widgetLabel}</span>
      </div>
    )
  }

  if (cap.widget === 'meter') {
    return (
      <>
        <div className="bento__foot-row">
          <span>{cap.widgetLabel}</span>
          <span>{cap.widgetValue}</span>
        </div>
        <div className="bento__meter">
          <motion.span
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 0.88 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>
      </>
    )
  }

  if (cap.widget === 'bars') {
    return (
      <div className="bars">
        {BAR_PATTERN.map((height, i) => (
          <motion.span
            key={i}
            className={height === 1 ? 'is-hot' : undefined}
            style={{ height: `${height * 100}%` }}
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.045, ease: [0.22, 1, 0.36, 1] }}
          />
        ))}
      </div>
    )
  }

  return (
    <>
      <div className="bento__foot-row" style={{ marginBottom: 10 }}>
        <span>{cap.widgetLabel}</span>
        <span>{cap.widgetValue}</span>
      </div>
      <div className="bento__stack">
        {[0, 1, 2, 3].map((i) => (
          <i key={i} />
        ))}
      </div>
    </>
  )
}

export function Capabilities() {
  return (
    <section id="services" className="section section--raise">
      <div className="shell">
        <Reveal className="section-head section-head--center">
          <span className="mono-label">What I do</span>
          <h2>
            One person, <span className="dim-text">the whole back office</span>
          </h2>
          <p>
            The CRM, the automations, the content and the campaigns: the work that keeps a
            small business visible and its leads followed up, handled end to end.
          </p>
        </Reveal>

        <div className="bento">
          {capabilities.map((cap, index) => (
            <Reveal key={cap.title} delay={index * 0.07}>
              <article className="card bento__card">
                <span className="card__icon">
                  <Icon name={cap.icon} size={20} />
                </span>
                <h3>{cap.title}</h3>
                <p>{cap.body}</p>
                <div className="bento__foot">
                  <Widget cap={cap} />
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
