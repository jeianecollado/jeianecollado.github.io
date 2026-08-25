import { navItems, profile, socials } from '../data/content'
import { Icon } from './Icon'
import { Reveal } from './Reveal'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="shell">
        <Reveal className="footer__inner">
          <div className="footer__brand">
            {profile.shortName}&rsquo;s Web
            <span>{profile.tagline}</span>
          </div>

          <nav className="footer__links" aria-label="Footer">
            {navItems.map((item) => (
              <a key={item.id} href={`#${item.id}`}>
                {item.label}
              </a>
            ))}
          </nav>

          <div style={{ display: 'flex', gap: '10px' }}>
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
        </Reveal>

        <div className="footer__base">
          <span>
            &copy; {year} {profile.name}. All rights reserved.
          </span>
          <span>Built with React, TypeScript &amp; Framer Motion.</span>
        </div>
      </div>
    </footer>
  )
}
