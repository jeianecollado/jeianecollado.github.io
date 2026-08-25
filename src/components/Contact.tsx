import { motion } from 'framer-motion'
import { contactChannels, socials } from '../data/content'
import { Icon } from './Icon'
import { Reveal } from './Reveal'

export function Contact() {
  return (
    <section id="contact" className="section">
      <div className="shell">
        <Reveal className="section-head">
          <span className="eyebrow">Contact</span>
          <h2>
            Let&rsquo;s build <span className="gradient-text">something together</span>
          </h2>
          <p>
            Internships, freelance front-end work, or a project you want a second pair of hands
            on — my inbox is open.
          </p>
        </Reveal>

        <div className="contact__grid">
          <div className="channels">
            {contactChannels.map((channel, index) => {
              const inner = (
                <>
                  <span className="channel__icon">
                    <Icon name={channel.icon} size={19} />
                  </span>
                  <span>
                    <span className="channel__label">{channel.label}</span>
                    <span className="channel__value">{channel.value}</span>
                  </span>
                </>
              )

              return (
                <Reveal key={channel.label} delay={0.06 * index} direction="right">
                  {channel.href ? (
                    <a className="channel" href={channel.href}>
                      {inner}
                    </a>
                  ) : (
                    <div className="channel">{inner}</div>
                  )}
                </Reveal>
              )
            })}
          </div>

          <Reveal direction="left" delay={0.1}>
            <div className="contact__cta">
              <h3>
                Available for work in <span className="gradient-text">2026</span>
              </h3>
              <p>
                Tell me what you are building and where you are stuck. I reply to every message
                that is not a bot.
              </p>

              <motion.a
                className="btn btn--primary"
                href="mailto:jeianezach@gmail.com?subject=Project%20enquiry"
                whileHover={{ y: -3, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Email me
                <Icon name="arrowRight" size={17} />
              </motion.a>

              <div className="contact__note">
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <span>Or find me on</span>
                  {socials.map((social) => (
                    <a
                      key={social.label}
                      className="icon-btn"
                      href={social.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      aria-label={social.label}
                    >
                      <Icon name={social.icon} size={16} />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
