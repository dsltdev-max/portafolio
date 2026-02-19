import { useState, useEffect, lazy, Suspense } from 'react'
import { AnimatePresence } from 'framer-motion'
import Navbar from './components/ui/Navbar'
import Footer from './components/ui/Footer'
import LoadingScreen from './components/ui/LoadingScreen'
import CursorGlow from './components/ui/CursorGlow'
import TerminalEasterEgg from './components/ui/TerminalEasterEgg'
import { useConsoleEasterEgg } from './hooks/useConsoleEasterEgg'

const Hero = lazy(() => import('./sections/Hero'))
const About = lazy(() => import('./sections/About'))
const Architecture = lazy(() => import('./sections/Architecture'))
const Projects = lazy(() => import('./sections/Projects'))
const Contact = lazy(() => import('./sections/Contact'))

export default function App() {
  const [loading, setLoading] = useState(true)

  useConsoleEasterEgg()

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <>
      <AnimatePresence>
        {loading && <LoadingScreen />}
      </AnimatePresence>

      <CursorGlow />
      <TerminalEasterEgg />
      <Navbar />

      <main>
        <Suspense fallback={null}>
          <Hero />
          <About />
          <Architecture />
          <Projects />
          <Contact />
        </Suspense>
      </main>

      <Footer />
    </>
  )
}
