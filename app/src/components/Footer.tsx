import { navItems, profile, socials } from '../data/content'
import { Icon } from './Icon'

export function Footer() {
  const year = new Date().getFullYear()
  const initials = profile.firstName[0] + profile.lastName[0]

  return (
    <footer className="footer">
      <div className="shell">
        <div className="footer__top">
          <div>
            <div className="footer__brand">
              <span className="nav__mark">{initials}</span>
              {profile.firstName} <em style={{ fontStyle: 'normal', color: 'var(--text-dim)' }}>
                {profile.lastName}
              </em>
            </div>
            <p className="footer__tagline">
              Information Systems student, front-end builder. Butuan City, Philippines.
            </p>
          </div>

          <nav className="footer__links" aria-label="Footer">
            {navItems.map((item) => (
              <a key={item.id} href={`#${item.id}`}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="footer__socials">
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
            <a className="icon-btn" href={`mailto:${profile.email}`} aria-label="Email">
              <Icon name="mail" size={16} />
            </a>
          </div>
        </div>

        <div className="footer__base">
          <span>
            © {year} {profile.name}
          </span>
          <span>React · TypeScript · Framer Motion</span>
        </div>
      </div>
    </footer>
  )
}
