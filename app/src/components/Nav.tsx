import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { navItems, profile } from '../data/content'
import { Icon } from './Icon'

interface NavProps {
  active: string
}

export function Nav({ active }: NavProps) {
  const [stuck, setStuck] = useState(false)
  const [open, setOpen] = useState(false)
  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, 'change', (value) => setStuck(value > 20))

  useEffect(() => {
    document.body.classList.toggle('is-locked', open)
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.classList.remove('is-locked')
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  const initials = profile.firstName[0] + profile.lastName[0]

  return (
    <>
      <motion.header
        className={`nav${stuck ? ' nav--stuck' : ''}`}
        initial={{ y: -70, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="nav__inner">
          <a className="nav__brand" href="#home" aria-label={`${profile.name} — back to top`}>
            <span className="nav__mark">{initials}</span>
            {profile.firstName} <em>{profile.lastName}</em>
          </a>

          <nav className="nav__links" aria-label="Primary">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`nav__link${active === item.id ? ' is-active' : ''}`}
                aria-current={active === item.id ? 'page' : undefined}
              >
                {item.label}
                {active === item.id && (
                  <motion.span
                    layoutId="nav-underline"
                    className="nav__underline"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  />
                )}
              </a>
            ))}
          </nav>

          <div className="nav__right">
            <a className="btn btn--ghost btn--sm" href={`mailto:${profile.email}`}>
              Email me
            </a>
            <a className="btn btn--solid btn--sm" href="#contact">
              Let&rsquo;s talk
              <Icon name="arrowRight" size={15} />
            </a>

            <button
              type="button"
              className={`nav__burger${open ? ' is-open' : ''}`}
              onClick={() => setOpen((value) => !value)}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="drawer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24 }}
          >
            <nav className="drawer__list" aria-label="Mobile">
              {navItems.map((item, index) => (
                <motion.a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`drawer__link${active === item.id ? ' is-active' : ''}`}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -14 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35, delay: 0.04 + index * 0.05 }}
                >
                  <span className="drawer__num">0{index + 1}</span>
                  {item.label}
                </motion.a>
              ))}

              <a
                className="btn btn--solid drawer__cta"
                href={`mailto:${profile.email}`}
                onClick={() => setOpen(false)}
              >
                Email me
                <Icon name="arrowRight" size={15} />
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
