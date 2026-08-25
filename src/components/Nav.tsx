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

  useMotionValueEvent(scrollY, 'change', (value) => setStuck(value > 24))

  // Lock the page behind the mobile drawer and let Escape close it.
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

  const initials = profile.name
    .split(' ')
    .map((part) => part[0])
    .join('')

  return (
    <>
      <motion.header
        className={`nav${stuck ? ' nav--stuck' : ''}`}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="nav__inner">
          <a className="nav__brand" href="#home" aria-label={`${profile.name} — back to top`}>
            <span className="nav__monogram">{initials}</span>
            {profile.name}
          </a>

          <nav className="nav__links" aria-label="Primary">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`nav__link${active === item.id ? ' is-active' : ''}`}
                aria-current={active === item.id ? 'page' : undefined}
              >
                {active === item.id && (
                  <motion.span
                    layoutId="nav-pill"
                    className="nav__pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                {item.label}
              </a>
            ))}
          </nav>

          <a className="btn btn--primary nav__cta" href="#contact">
            Let&rsquo;s talk
            <Icon name="arrowRight" size={16} />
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
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="drawer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
          >
            <nav className="drawer__list" aria-label="Mobile">
              {navItems.map((item, index) => (
                <motion.a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`drawer__link${active === item.id ? ' is-active' : ''}`}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 22 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 12 }}
                  transition={{
                    duration: 0.4,
                    delay: 0.05 + index * 0.055,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <span className="drawer__index">0{index + 1}</span>
                  {item.label}
                </motion.a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
