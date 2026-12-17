import { records } from '../data/content'
import { Icon } from './Icon'
import { Reveal } from './Reveal'

export function Records() {
  return (
    <section id="experience" className="section section--raise">
      <div className="shell">
        <Reveal className="records__head">
          <div>
            <span className="mono-label mono-label--blue">Experience &amp; education</span>
            <h2 style={{ fontSize: 'clamp(2rem, 4.4vw, 3.1rem)', marginTop: 16 }}>
              Client work by day, <span className="dim-text">honors since 2010</span>
            </h2>
          </div>
          <span className="tag">{records.length} ENTRIES</span>
        </Reveal>

        <div className="records">
          {records.map((record, index) => (
            <Reveal
              key={record.id}
              delay={index * 0.07}
              className={record.bullets ? 'record-wide' : undefined}
            >
              <article className="card record">
                <div className="record__top">
                  <span className="record__badge">
                    <Icon name={record.kind === 'work' ? 'briefcase' : 'cap'} size={17} />
                  </span>
                  <span className="record__id">
                    ID: <b>{record.id}</b>
                  </span>
                  <span className="record__period">{record.period}</span>
                </div>

                <h3>{record.school}</h3>
                <p className="record__stage">{record.stage}</p>
                <p>{record.note}</p>

                {record.bullets && (
                  <ul className="record__list">
                    {record.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                )}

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
