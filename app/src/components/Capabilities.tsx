import { motion } from 'framer-motion'
import type { Capability } from '../data/content'
import { capabilities, certificates, honorStat } from '../data/content'
import type { LightboxItem } from './Lightbox'
import { Counter } from './Counter'
import { Icon } from './Icon'
import { Reveal } from './Reveal'

/** Heights for the little bar-chart widgets, as fractions of the track. */
const BAR_PATTERN = [0.45, 0.7, 0.35, 0.9, 0.55, 0.75, 1, 0.6]
const SPARK_PATTERN = [0.4, 0.62, 0.5, 0.78, 0.55, 0.9, 0.68, 1, 0.72, 0.85, 0.6, 0.95]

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

interface CapabilitiesProps {
  onOpen: (items: LightboxItem[], index: number) => void
}

export function Capabilities({ onOpen }: CapabilitiesProps) {
  const certItems: LightboxItem[] = certificates.map((cert) => ({
    src: cert.image,
    title: cert.title,
    caption: `Issued by ${cert.issuer} — ${cert.skills.join(', ')}.`,
  }))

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

        <div className="duo">
          <Reveal delay={0.05}>
            <article className="card duo__wide">
              <div>
                <span className="mono-label mono-label--blue">Certified</span>
                <h3>Web fundamentals, verified</h3>
                <p>
                  Three SoloLearn certifications in HTML, CSS and JavaScript: the base under
                  every landing page, funnel and email template I build.
                </p>
                <div className="duo__actions">
                  <button
                    type="button"
                    className="btn btn--solid btn--sm"
                    onClick={() => onOpen(certItems, 0)}
                  >
                    View certificates
                    <Icon name="arrowRight" size={15} />
                  </button>
                  <a className="btn btn--ghost btn--sm" href="#skills">
                    See the levels
                  </a>
                </div>
              </div>

              <div className="cert-stack">
                {certificates.map((cert, index) => (
                  <motion.button
                    type="button"
                    key={cert.title}
                    className="cert-stack__item"
                    style={{ zIndex: certificates.length - index }}
                    initial={{ opacity: 0, y: 22 + index * 8 }}
                    whileInView={{ opacity: 1, y: index * 34 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{
                      duration: 0.7,
                      delay: 0.12 + index * 0.09,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    whileHover={{ y: index * 34 - 8 }}
                    onClick={() => onOpen(certItems, index)}
                    aria-label={`View the ${cert.title}`}
                  >
                    <img src={cert.image} alt={cert.title} loading="lazy" />
                  </motion.button>
                ))}
              </div>
            </article>
          </Reveal>

          <Reveal delay={0.12}>
            <article className="card duo__narrow">
              <div className="duo__narrow-head">
                <span className="mono-label">{honorStat.label}</span>
                <span className="tag">Verified</span>
              </div>

              <div className="spark">
                {SPARK_PATTERN.map((height, i) => (
                  <motion.span
                    key={i}
                    className={height === 1 ? 'is-hot' : undefined}
                    style={{ height: `${height * 100}%` }}
                    initial={{ scaleY: 0 }}
                    whileInView={{ scaleY: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.55, delay: i * 0.04 }}
                  />
                ))}
              </div>

              <div className="stat-big">
                <Counter to={honorStat.value} suffix={honorStat.suffix} />
                <small>{honorStat.unit}</small>
              </div>
              <p className="duo__caption">{honorStat.caption}</p>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
