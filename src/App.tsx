import { useCallback, useMemo, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import { About } from './components/About'
import { Backdrop } from './components/Backdrop'
import { Certificates } from './components/Certificates'
import { Contact } from './components/Contact'
import { Cursor } from './components/Cursor'
import { Education } from './components/Education'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Lightbox } from './components/Lightbox'
import type { LightboxItem, LightboxState } from './components/Lightbox'
import { Marquee } from './components/Marquee'
import { Nav } from './components/Nav'
import { Skills } from './components/Skills'
import { ToTop } from './components/ToTop'
import { Work } from './components/Work'
import { navItems } from './data/content'
import { useScrollSpy } from './hooks/useScrollSpy'
import { Preloader } from './components/Preloader'

export default function App() {
  const [loading, setLoading] = useState(true)
  const [lightbox, setLightbox] = useState<LightboxState | null>(null)

  const ids = useMemo(() => navItems.map((item) => item.id), [])
  const active = useScrollSpy(ids)

  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  })

  const openLightbox = useCallback((items: LightboxItem[], index: number) => {
    setLightbox({ items, index })
  }, [])

  const stepLightbox = useCallback((index: number) => {
    setLightbox((state) => (state ? { ...state, index } : state))
  }, [])

  const closeLightbox = useCallback(() => setLightbox(null), [])

  return (
    <>
      <AnimatePresence>
        {loading && <Preloader key="preloader" onDone={() => setLoading(false)} />}
      </AnimatePresence>

      <Backdrop />
      <Cursor />
      <motion.div className="scroll-progress" style={{ scaleX: progress }} aria-hidden="true" />

      <Nav active={active} />

      <main style={{ position: 'relative', zIndex: 2 }}>
        <Hero />
        <Marquee />
        <About />
        <Skills />
        <Education />
        <Certificates onOpen={openLightbox} />
        <Work onOpen={openLightbox} />
        <Contact />
      </main>

      <Footer />
      <ToTop />

      <Lightbox state={lightbox} onClose={closeLightbox} onStep={stepLightbox} />
    </>
  )
}
