import { motion } from 'framer-motion'
import { personality, profile, setup, tech } from '../data/content'
import { personalityReport, setupShots, totals } from '../data/portfolio'
import type { LightboxItem } from './Lightbox'
import { Icon } from './Icon'
import { Reveal } from './Reveal'

interface AboutProps {
  onOpen: (items: LightboxItem[], index: number) => void
}

const ease = [0.22, 1, 0.36, 1] as const

/** The stat tiles under the bio. Counts come from the portfolio itself. */
const stats = [
  {
    icon: 'briefcase',
    value: `${Math.max(2, new Date().getFullYear() - 2024)}+`,
    label: 'Years remote experience',
  },
  { icon: 'folder', value: `${Math.floor(totals.pieces / 10) * 10}+`, label: 'Portfolio pieces' },
  { icon: 'layers', value: `${totals.clients}`, label: 'Projects showcased' },
]

export function About({ onOpen }: AboutProps) {
  const cvItem: LightboxItem[] = [
    {
      src: profile.cvImage,
      title: `${profile.name} — CV`,
      caption: profile.title,
      w: 1545,
      h: 1999,
    },
  ]

  return (
    <>
      <section id="about" className="section">
        <div className="shell about-intro">
          <div className="about-intro__media">
            <Reveal>
              <figure className="about__photo">
                <img
                  src={profile.graduation}
                  alt={`${profile.name} in graduation toga`}
                  loading="lazy"
                  width={1366}
                  height={2048}
                />
                <figcaption>
                  <Icon name="cap" size={15} />
                  BS Information Systems &middot; Caraga State University
                </figcaption>
              </figure>
            </Reveal>
          </div>

          <div>
            <Reveal>
              <span className="mono-label">About me</span>
              <h2 style={{ fontSize: 'clamp(2rem, 4.4vw, 3.1rem)', marginTop: 16 }}>
                Results-driven operations,{' '}
                <span className="dim-text">detail-oriented marketing</span>
              </h2>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="duo__actions" style={{ marginTop: 28 }}>
                <button
                  type="button"
                  className="btn btn--solid btn--sm"
                  onClick={() => onOpen(cvItem, 0)}
                >
                  View my CV
                  <Icon name="arrowRight" size={15} />
                </button>
                <a className="btn btn--outline btn--sm" href={profile.cv} download>
                  <Icon name="download" size={15} />
                  Download CV
                </a>
              </div>
            </Reveal>

            <div className="about__body">
              <Reveal delay={0.05}>
                <p>
                  I am a Digital Operations &amp; Marketing Specialist from Butuan City, and a
                  Bachelor of Science in Information Systems graduate of Caraga State University,
                  where I was an Academic Achiever every year.
                </p>
              </Reveal>
              <Reveal delay={0.1}>
                <p>
                  Since 2024 I have worked remotely for businesses in the US, Australia and
                  Singapore: managing GoHighLevel CRMs, building the workflows that follow up on
                  every lead, and making the graphics, videos, emails and social content that
                  bring those leads in. I also keep the books tidy.
                </p>
              </Reveal>
              <Reveal delay={0.15}>
                <p>
                  I am results-driven and detail-oriented. I like organised workflows, I learn new
                  tools fast, and I would rather build a system once than do the same task by hand
                  every week.
                </p>
              </Reveal>
            </div>

            <Reveal delay={0.2}>
              <div className="stats">
                {stats.map((stat) => (
                  <div className="stat" key={stat.label}>
                    <span className="stat__icon">
                      <Icon name={stat.icon} size={18} />
                    </span>
                    <span>
                      <strong>{stat.value}</strong>
                      <small>{stat.label}</small>
                    </span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  )
}

/** Big Five results, remote setup and the "works with" row, further down the page. */
export function AboutMore({ onOpen }: AboutProps) {
  return (
    <>
      <section className="section">
        <div className="shell traits" style={{ marginTop: 0 }}>
          <Reveal>
            <article className="card traits__card">
              <span className="mono-label mono-label--blue">How I work</span>
              <h3>Big Five personality results</h3>
              <p>Percentiles from my Big Five personality test report.</p>

              {personality.map((trait, index) => (
                <div className="trait" key={trait.trait}>
                  <span>{trait.trait}</span>
                  <span
                    className="trait__track"
                    role="progressbar"
                    aria-label={trait.trait}
                    aria-valuenow={trait.value}
                    aria-valuemin={0}
                    aria-valuemax={100}
                  >
                    <motion.span
                      className="trait__fill"
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: trait.value / 100 }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{ duration: 0.9, delay: 0.1 + index * 0.08, ease }}
                    />
                  </span>
                  <span className="trait__val">{trait.value}</span>
                  <span className="trait__note">{trait.note}</span>
                </div>
              ))}

              <div className="duo__actions">
                <button
                  type="button"
                  className="btn btn--ghost btn--sm"
                  onClick={() => onOpen(personalityReport, 0)}
                >
                  See the full report
                  <Icon name="arrowRight" size={15} />
                </button>
              </div>
            </article>
          </Reveal>

          <Reveal delay={0.08}>
            <article className="card traits__card">
              <span className="mono-label mono-label--blue">Remote-ready</span>
              <h3>My work setup</h3>
              <p>Fast, stable and tested: the basics a remote client should not have to worry about.</p>

              <dl className="setup-list">
                {setup.map((row) => (
                  <div className="setup-row" key={row.label}>
                    <dt>{row.label}</dt>
                    <dd>
                      <strong>{row.value}</strong>
                      <small>{row.detail}</small>
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="duo__actions">
                <button
                  type="button"
                  className="btn btn--ghost btn--sm"
                  onClick={() => onOpen(setupShots, 0)}
                >
                  See the test results
                  <Icon name="arrowRight" size={15} />
                </button>
              </div>
            </article>
          </Reveal>
        </div>
      </section>

      <section className="section section--raise" style={{ paddingBlock: 'clamp(64px, 8vw, 96px)' }}>
        <div className="shell">
          <Reveal className="section-head section-head--center">
            <h2 style={{ fontSize: 'clamp(1.6rem, 3.2vw, 2.2rem)', marginTop: 0 }}>
              Works with
            </h2>
            <p>The platforms and tools behind the work above.</p>
          </Reveal>

          <Reveal delay={0.06}>
            <div className="tech-row" style={{ marginTop: 0 }}>
              {tech.map((mark) => (
                <span className="tech-mark" key={mark}>
                  {mark}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
