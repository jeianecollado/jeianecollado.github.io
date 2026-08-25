import type { PointerEvent } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import type { Certificate } from '../data/content'
import { certificates } from '../data/content'
import type { LightboxItem } from './Lightbox'
import { Icon } from './Icon'
import { Reveal } from './Reveal'

interface CardProps {
  cert: Certificate
  onOpen: () => void
}

function CertCard({ cert, onOpen }: CardProps) {
  const reduced = useReducedMotion()
  const px = useMotionValue(0)
  const py = useMotionValue(0)

  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [7, -7]), {
    stiffness: 180,
    damping: 20,
  })
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-9, 9]), {
    stiffness: 180,
    damping: 20,
  })

  const handleMove = (event: PointerEvent<HTMLDivElement>) => {
    if (reduced) return
    const bounds = event.currentTarget.getBoundingClientRect()
    px.set((event.clientX - bounds.left) / bounds.width - 0.5)
    py.set((event.clientY - bounds.top) / bounds.height - 0.5)
  }

  const reset = () => {
    px.set(0)
    py.set(0)
  }

  return (
    <motion.div
      className="cert"
      onPointerMove={handleMove}
      onPointerLeave={reset}
      style={{ rotateX, rotateY }}
      whileHover={{ y: -7 }}
      transition={{ type: 'spring', stiffness: 220, damping: 24 }}
    >
      <span
        className="cert__glow"
        style={{ boxShadow: `0 24px 60px -18px ${cert.accent}66` }}
        aria-hidden="true"
      />

      <button
        type="button"
        className="cert__shot"
        onClick={onOpen}
        aria-label={`View the ${cert.title} in full size`}
        style={{ display: 'block', width: '100%', padding: 0 }}
      >
        <img src={cert.image} alt={`${cert.title} issued by ${cert.issuer}`} loading="lazy" />
        <span className="cert__zoom">
          <Icon name="zoom" size={16} />
        </span>
      </button>

      <div className="cert__body">
        <span className="cert__issuer" style={{ color: cert.accent }}>
          {cert.issuer}
        </span>
        <h3>{cert.title}</h3>
        <div className="cert__skills">
          {cert.skills.map((skill) => (
            <span className="chip" key={skill}>
              {skill}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

interface CertificatesProps {
  onOpen: (items: LightboxItem[], index: number) => void
}

export function Certificates({ onOpen }: CertificatesProps) {
  const items: LightboxItem[] = certificates.map((cert) => ({
    src: cert.image,
    title: cert.title,
    caption: `Issued by ${cert.issuer} — ${cert.skills.join(', ')}.`,
  }))

  return (
    <section id="certificates" className="section">
      <div className="shell">
        <Reveal className="section-head">
          <span className="eyebrow">Certificates</span>
          <h2>
            Proof of the <span className="gradient-text">hours put in</span>
          </h2>
          <p>Three SoloLearn certifications covering the front-end fundamentals I build on.</p>
        </Reveal>

        <div className="certs" style={{ perspective: 1100 }}>
          {certificates.map((cert, index) => (
            <Reveal key={cert.title} delay={0.08 * index}>
              <CertCard
                cert={cert}
                onOpen={() => onOpen(items, index)}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
