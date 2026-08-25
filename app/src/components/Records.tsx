import { records } from '../data/content'
import { Icon } from './Icon'
import { Reveal } from './Reveal'

export function Records() {
  return (
    <section id="education" className="section section--raise">
      <div className="shell">
        <Reveal className="records__head">
          <div>
            <span className="mono-label mono-label--blue">Academic record</span>
            <h2 style={{ fontSize: 'clamp(2rem, 4.4vw, 3.1rem)', marginTop: 16 }}>
              Twelve years, <span className="dim-text">no gaps</span>
            </h2>
          </div>
          <span className="tag">4 ENTRIES</span>
        </Reveal>

        <div className="records">
          {records.map((record, index) => (
            <Reveal key={record.id} delay={index * 0.07}>
              <article className="card record">
                <div className="record__top">
                  <span className="record__badge">
                    <Icon name="cap" size={17} />
                  </span>
                  <span className="record__id">
                    ID: <b>{record.id}</b>
                  </span>
                  <span className="record__period">{record.period}</span>
                </div>

                <h3>{record.school}</h3>
                <p className="record__stage">{record.stage}</p>
                <p>{record.note}</p>

                <div className="record__tags">
                  {record.tags.map((tag) => (
                    <span className="tag" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
