import type { FormEvent } from 'react'
import { useState } from 'react'
import { contactChannels, profile } from '../data/content'
import { Icon } from './Icon'
import { Reveal } from './Reveal'

export function Contact() {
  const [from, setFrom] = useState('')

  /**
   * There is no backend, so the form hands off to the visitor's mail client
   * with their address already quoted in the body. Nothing is silently dropped.
   */
  const send = (event: FormEvent) => {
    event.preventDefault()
    const subject = encodeURIComponent('Project enquiry')
    const body = encodeURIComponent(
      from ? `Hi Jeiane,\n\n\n\n— Reply to me at: ${from}` : 'Hi Jeiane,\n\n',
    )
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
  }

  return (
    <section id="contact" className="section section--grid cta">
      <div className="shell">
        <Reveal>
          <div className="cta__panel">
            <h2>
              Let&rsquo;s build something <span className="fade-text">amazing together</span>
            </h2>
            <p>
              A CRM that needs untangling, a content calendar that needs filling, or a role for a
              remote marketing and operations specialist: my inbox is open.
            </p>
            <div>
              <form className="cta__form" onSubmit={send}>
                <label htmlFor="from" className="sr-only">
                  Your email address
                </label>
                <input
                  id="from"
                  type="email"
                  value={from}
                  onChange={(event) => setFrom(event.target.value)}
                  placeholder="Enter your email address"
                  autoComplete="email"
                />
                <button type="submit" className="btn btn--solid btn--sm">
                  Get in touch
                  <Icon name="send" size={14} />
                </button>
              </form>
              <p className="cta__note">Opens your mail app · Usually replies within a day</p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.14}>
          <div className="cta__channels">
            {contactChannels.map((channel) =>
              channel.href ? (
                <a className="channel" href={channel.href} key={channel.label}>
                  <Icon name={channel.icon} size={16} />
                  {channel.value}
                </a>
              ) : (
                <span className="channel" key={channel.label}>
                  <Icon name={channel.icon} size={16} />
                  {channel.value}
                </span>
              ),
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
