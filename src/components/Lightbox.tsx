import { useCallback, useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Icon } from './Icon'

export interface LightboxItem {
  src: string
  title: string
  caption: string
}

export interface LightboxState {
  items: LightboxItem[]
  index: number
}

interface LightboxProps {
  state: LightboxState | null
  onClose: () => void
  onStep: (next: number) => void
}

const ease = [0.22, 1, 0.36, 1] as const

/**
 * A focus-trapping-lite image viewer: Escape closes, arrows step, the backdrop
 * is click-to-dismiss, and body scroll is locked while it is open.
 */
export function Lightbox({ state, onClose, onStep }: LightboxProps) {
  const open = state !== null
  const count = state?.items.length ?? 0

  const step = useCallback(
    (delta: number) => {
      if (!state || count === 0) return
      onStep((state.index + delta + count) % count)
    },
    [state, count, onStep],
  )

  useEffect(() => {
    if (!open) return

    document.body.classList.add('is-locked')

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowRight') step(1)
      if (event.key === 'ArrowLeft') step(-1)
    }

    window.addEventListener('keydown', onKey)
    return () => {
      document.body.classList.remove('is-locked')
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose, step])

  const item = state ? state.items[state.index] : null

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={item.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
        >
          <motion.div
            className="lightbox__panel"
            onClick={(event) => event.stopPropagation()}
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.4, ease }}
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={item.src}
                src={item.src}
                alt={item.title}
                initial={{ opacity: 0, x: 22 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -22 }}
                transition={{ duration: 0.3, ease }}
              />
            </AnimatePresence>

            <div className="lightbox__caption">
              <h3>{item.title}</h3>
              <p>{item.caption}</p>
              {count > 1 && (
                <p className="lightbox__count">
                  {String(state!.index + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
                </p>
              )}
            </div>
          </motion.div>

          <button type="button" className="lightbox__close" onClick={onClose} aria-label="Close">
            <Icon name="close" size={19} />
          </button>

          {count > 1 && (
            <>
              <button
                type="button"
                className="lightbox__nav lightbox__nav--prev"
                onClick={(event) => {
                  event.stopPropagation()
                  step(-1)
                }}
                aria-label="Previous"
              >
                <Icon name="chevronLeft" size={19} />
              </button>
              <button
                type="button"
                className="lightbox__nav lightbox__nav--next"
                onClick={(event) => {
                  event.stopPropagation()
                  step(1)
                }}
                aria-label="Next"
              >
                <Icon name="chevronRight" size={19} />
              </button>
            </>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  )
}
