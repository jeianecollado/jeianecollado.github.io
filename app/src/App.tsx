import { useCallback, useMemo, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import { About, AboutMore } from './components/About'
import { Capabilities } from './components/Capabilities'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Lightbox } from './components/Lightbox'
import type { LightboxItem, LightboxState } from './components/Lightbox'
import { Nav } from './components/Nav'
import { Preloader } from './components/Preloader'
import { Records } from './components/Records'
import { Skills } from './components/Skills'
import { ToTop } from './components/ToTop'
import { Work } from './components/Work'
import { navItems } from './data/content'
import { useScrollSpy } from './hooks/useScrollSpy'

export default function App() {
  const [loading, setLoading] = useState(true)
  const [lightbox, setLightbox] = useState<LightboxState | null>(null)

  // 'home' is spied but not a nav link, so nothing is highlighted at the top.
  const ids = useMemo(() => ['home', ...navItems.map((item) => item.id)], [])
  const active = useScrollSpy(ids)

  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, {
    stiffness: 130,
    damping: 28,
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

      <motion.div className="scroll-progress" style={{ scaleX: progress }} aria-hidden="true" />

      <Nav active={active} />

      <main>
        <Hero />
        <About onOpen={openLightbox} />
        <Capabilities />
        <Skills />
        <Records />
        <Work onOpen={openLightbox} />
        <AboutMore onOpen={openLightbox} />
        <Contact />
      </main>

      <Footer />
      <ToTop />

      <Lightbox state={lightbox} onClose={closeLightbox} onStep={stepLightbox} />
    </>
  )
}
