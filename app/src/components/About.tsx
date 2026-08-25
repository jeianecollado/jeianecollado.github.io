import { profile, quickFacts, tech } from '../data/content'
import { Reveal } from './Reveal'

export function About() {
  return (
    <>
      <section className="section">
        <div className="shell about">
          <Reveal direction="right" className="about__media">
            <div className="about__shot">
              <img src={profile.portrait} alt={profile.name} loading="lazy" />
            </div>
          </Reveal>

          <div>
            <Reveal>
              <span className="mono-label">Who I am</span>
              <h2 style={{ fontSize: 'clamp(2rem, 4.4vw, 3.1rem)', marginTop: 16 }}>
                Pure grind, discipline <span className="dim-text">&amp; hard work</span>
              </h2>
            </Reveal>

            <div className="about__body" style={{ marginTop: 22 }}>
              <Reveal delay={0.05}>
                <p>
                  I am a Bachelor of Science in Information Systems student at Caraga State
                  University, based in Butuan City. My work sits where business systems,
                  finance and interface design overlap.
                </p>
              </Reveal>
              <Reveal delay={0.1}>
                <p>
                  I have carried honors from elementary through senior high, and I bring the
                  same consistency to everything I build: readable code, considered layouts,
                  and interfaces that respect the person on the other side of the screen.
                </p>
              </Reveal>
              <Reveal delay={0.15}>
                <p>
                  Outside the degree I follow markets closely — reading the numbers behind a
                  product keeps me honest about whether the thing being built is worth
                  building.
                </p>
              </Reveal>
            </div>

            <Reveal delay={0.2}>
              <dl className="facts">
                {quickFacts.map((fact) => (
                  <div className="fact" key={fact.label}>
                    <dt>{fact.label}</dt>
                    <dd>{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section--raise" style={{ paddingBlock: 'clamp(64px, 8vw, 96px)' }}>
        <div className="shell">
          <Reveal className="section-head section-head--center" >
            <h2 style={{ fontSize: 'clamp(1.6rem, 3.2vw, 2.2rem)', marginTop: 0 }}>
              Works with
            </h2>
            <p>The stack I build in today, and the tools I keep sharp alongside it.</p>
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
