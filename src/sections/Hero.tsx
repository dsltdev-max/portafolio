import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import NetworkScene from '../components/3d/NetworkScene'
import MagneticButton from '../components/ui/MagneticButton'
import TypingTerminal from '../components/ui/TypingTerminal'
import { personalInfo } from '../data/portfolio'

export default function Hero() {
  const titleRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    if (!titleRef.current) return
    const chars = titleRef.current.querySelectorAll('.char')
    gsap.fromTo(
      chars,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.03,
        duration: 0.6,
        ease: 'power3.out',
        delay: 0.5,
      }
    )
  }, [])

  const splitText = (text: string) =>
    text.split('').map((char, i) => (
      <span key={i} className="char inline-block opacity-0">
        {char === ' ' ? '\u00A0' : char}
      </span>
    ))

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <NetworkScene />

      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-dark-bg" />

      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-6"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 text-xs font-mono text-matrix-green bg-matrix-green/10 border border-matrix-green/20 rounded-full">
            <span className="w-2 h-2 bg-matrix-green rounded-full animate-pulse" />
            +{personalInfo.yearsOfExperience} años en sistemas financieros · Open to remote
          </span>
        </motion.div>

        <h1
          ref={titleRef}
          className="text-4xl sm:text-5xl md:text-7xl font-bold leading-tight mb-6"
        >
          <span className="text-text-primary block">
            {splitText(personalInfo.name)}
          </span>
          <span className="text-gradient block mt-2 text-2xl sm:text-3xl md:text-4xl">
            {splitText('Senior Software Engineer')}
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="text-lg md:text-xl text-text-secondary max-w-2xl mx-auto mb-10 font-light"
        >
          {personalInfo.tagline}
          <br />
          <span className="text-text-muted text-base">
            Fintech · Microservicios · Alta Disponibilidad · Clean Architecture
          </span>
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.5 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <MagneticButton
            as="a"
            href="#projects"
            className="group relative px-8 py-3 bg-electric-blue text-white font-medium rounded-lg overflow-hidden transition-all duration-300 hover:shadow-[0_0_30px_rgba(59,130,246,0.3)]"
          >
            <span className="relative z-10">Ver Proyectos</span>
            <div className="absolute inset-0 bg-gradient-to-r from-electric-blue to-matrix-green opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </MagneticButton>
          <MagneticButton
            as="a"
            href="#contact"
            className="px-8 py-3 border border-dark-border text-text-secondary font-medium rounded-lg hover:border-electric-blue hover:text-electric-blue transition-all duration-300"
          >
            Contactar
          </MagneticButton>
        </motion.div>

        <TypingTerminal />

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2.5 }}
          className="mt-12"
        >
          <div className="flex flex-col items-center gap-2 text-text-muted">
            <span className="text-xs font-mono">scroll</span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-5 h-8 border border-dark-border rounded-full flex items-start justify-center p-1"
            >
              <div className="w-1 h-2 bg-electric-blue rounded-full" />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
