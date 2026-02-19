import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

const COMMANDS = [
  { prompt: '$ deploy --env=production --ha', output: '"Financial systems online ✓"' },
  { prompt: '$ kubectl get pods -n fintech', output: '"All 12 microservices healthy"' },
  { prompt: '$ npm run test:coverage', output: '"Coverage: 92% — All tests passing"' },
  { prompt: '$ psql -c "EXPLAIN ANALYZE"', output: '"Query optimized: 340ms → 12ms"' },
]

export default function TypingTerminal() {
  const [cmdIndex, setCmdIndex] = useState(0)
  const [charIndex, setCharIndex] = useState(0)
  const [showOutput, setShowOutput] = useState(false)
  const [phase, setPhase] = useState<'typing' | 'output' | 'pause'>('typing')

  const current = COMMANDS[cmdIndex]

  useEffect(() => {
    if (phase === 'typing') {
      if (charIndex < current.prompt.length) {
        const timeout = setTimeout(() => setCharIndex((c) => c + 1), 40 + Math.random() * 30)
        return () => clearTimeout(timeout)
      } else {
        const timeout = setTimeout(() => {
          setShowOutput(true)
          setPhase('output')
        }, 300)
        return () => clearTimeout(timeout)
      }
    }

    if (phase === 'output') {
      const timeout = setTimeout(() => setPhase('pause'), 2000)
      return () => clearTimeout(timeout)
    }

    if (phase === 'pause') {
      const timeout = setTimeout(() => {
        setCharIndex(0)
        setShowOutput(false)
        setCmdIndex((i) => (i + 1) % COMMANDS.length)
        setPhase('typing')
      }, 500)
      return () => clearTimeout(timeout)
    }
  }, [phase, charIndex, current.prompt.length])

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 1.8 }}
      className="mt-8 mx-auto max-w-md"
    >
      <div className="bg-dark-surface/80 backdrop-blur border border-dark-border rounded-lg overflow-hidden">
        <div className="flex items-center gap-1.5 px-3 py-2 border-b border-dark-border">
          <div className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
          <div className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
          <span className="text-[10px] font-mono text-text-muted ml-2">~/fintech-systems</span>
        </div>
        <div className="p-3 font-mono text-sm min-h-[4rem]">
          <div className="text-electric-blue">
            {current.prompt.slice(0, charIndex)}
            {phase === 'typing' && (
              <span className="animate-pulse text-text-primary">▋</span>
            )}
          </div>
          {showOutput && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-matrix-green text-xs mt-1"
            >
              {current.output}
            </motion.div>
          )}
        </div>
      </div>
    </motion.div>
  )
}
