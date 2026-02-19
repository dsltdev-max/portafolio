import { useState, useEffect, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface TerminalLine {
  type: 'input' | 'output' | 'system' | 'error' | 'ascii'
  content: string
}

const COMMANDS: Record<string, TerminalLine[]> = {
  help: [
    { type: 'system', content: 'Available commands:' },
    { type: 'output', content: '  help          Show this message' },
    { type: 'output', content: '  about         Who is David López?' },
    { type: 'output', content: '  stack         Tech stack details' },
    { type: 'output', content: '  philosophy    Engineering philosophy' },
    { type: 'output', content: '  contact       Get in touch' },
    { type: 'output', content: '  hire          Why you should hire me' },
    { type: 'output', content: '  status        Current system status' },
    { type: 'output', content: '  secret        ???' },
    { type: 'output', content: '  clear         Clear terminal' },
    { type: 'output', content: '  exit          Close terminal' },
  ],
  about: [
    { type: 'system', content: '┌──── SENIOR SOFTWARE ENGINEER ────┐' },
    { type: 'output', content: '│                                  │' },
    { type: 'output', content: '│  David Stiven Lopez Tamayo       │' },
    { type: 'output', content: '│  Senior Software Engineer        │' },
    { type: 'output', content: '│  Financial Systems Specialist    │' },
    { type: 'output', content: '│  Medellín, Colombia 🇨🇴           │' },
    { type: 'output', content: '│  +9 years of experience          │' },
    { type: 'output', content: '│                                  │' },
    { type: 'system', content: '└──────────────────────────────────┘' },
    { type: 'output', content: '' },
    { type: 'output', content: 'I design, build and scale financial' },
    { type: 'output', content: 'transaction systems. High availability,' },
    { type: 'output', content: 'secure APIs, and clean architecture.' },
  ],
  stack: [
    { type: 'system', content: 'BACKEND:' },
    { type: 'output', content: '  Node.js     █████████████████████░ 95%' },
    { type: 'output', content: '  APIs REST   █████████████████████░ 95%' },
    { type: 'output', content: '  TypeScript  ████████████████████░░ 90%' },
    { type: 'output', content: '  Security    ████████████████████░░ 92%' },
    { type: 'system', content: 'ARCHITECTURE:' },
    { type: 'output', content: '  Microservices   █████████████████████░ 93%' },
    { type: 'output', content: '  Transactional   ████████████████████░░ 92%' },
    { type: 'output', content: '  Clean Arch      ████████████████████░░ 90%' },
    { type: 'output', content: '  High Avail.     ████████████████████░░ 90%' },
    { type: 'system', content: 'DATA:' },
    { type: 'output', content: '  SQL (Postgres)  ████████████████████░░ 90%' },
    { type: 'output', content: '  NoSQL (Mongo)   ██████████████████░░░░ 85%' },
    { type: 'system', content: 'CLOUD & TOOLS:' },
    { type: 'output', content: '  Docker      ██████████████████░░░░ 85%' },
    { type: 'output', content: '  CI/CD       ██████████████████░░░░ 85%' },
    { type: 'system', content: 'AI (daily driver):' },
    { type: 'output', content: '  Copilot · ChatGPT · Claude' },
  ],
  philosophy: [
    { type: 'output', content: '> "In financial systems, a production bug' },
    { type: 'output', content: '   isn\'t just an error — it\'s real money lost."' },
    { type: 'output', content: '' },
    { type: 'system', content: 'PRINCIPLES (9 years refined):' },
    { type: 'output', content: '  [1] Security is not a feature, it\'s the foundation' },
    { type: 'output', content: '  [2] Every transaction must be traceable' },
    { type: 'output', content: '  [3] Scalability is designed, not added later' },
    { type: 'output', content: '  [4] Clean architecture reduces the cost of change' },
    { type: 'output', content: '  [5] Optimize queries before adding hardware' },
    { type: 'output', content: '  [6] Incident management = calm under pressure' },
  ],
  contact: [
    { type: 'system', content: 'CONTACT ENDPOINTS:' },
    { type: 'output', content: '  📧 Email    → davidslt21@gmail.com' },
    { type: 'output', content: '  📞 Phone    → +57 310 359 3195' },
    { type: 'output', content: '  💼 LinkedIn → /in/david-lopez-b27163234' },
    { type: 'output', content: '  🐙 GitHub   → @dsltdev-max' },
    { type: 'output', content: '  📍 Location → Medellín, Colombia' },
    { type: 'output', content: '' },
    { type: 'system', content: 'STATUS: open_to_work' },
    { type: 'system', content: 'MODE: remote_international' },
    { type: 'system', content: 'SENIORITY: senior (9+ years)' },
  ],
  hire: [
    { type: 'system', content: 'RUNNING: senior_engineer_analysis.sh ...' },
    { type: 'output', content: '' },
    { type: 'output', content: '✓ 9+ years in production financial systems' },
    { type: 'output', content: '✓ Transaction processing & secure APIs' },
    { type: 'output', content: '✓ Microservices architect (not just user)' },
    { type: 'output', content: '✓ Incident management under pressure' },
    { type: 'output', content: '✓ Technical leadership & strategic decisions' },
    { type: 'output', content: '✓ Clean Architecture evangelist' },
    { type: 'output', content: '✓ AI-augmented development workflow' },
    { type: 'output', content: '' },
    { type: 'system', content: 'VERDICT: Strong senior hire. ✅' },
    { type: 'output', content: 'Previous: IUVITY (2016-2025)' },
  ],
  status: [
    { type: 'system', content: 'SYSTEM STATUS CHECK...' },
    { type: 'output', content: '' },
    { type: 'output', content: '  ● Availability   ── ACTIVE' },
    { type: 'output', content: '  ● Response Time  ── < 24h' },
    { type: 'output', content: '  ● Work Mode      ── Remote International' },
    { type: 'output', content: '  ● Seniority      ── Senior (9+ yrs)' },
    { type: 'output', content: '  ● Coffee Level   ── ████████░░ 80%' },
    { type: 'output', content: '  ● Motivation     ── ██████████ 100%' },
    { type: 'output', content: '  ● Uptime         ── 99.9%' },
    { type: 'output', content: '' },
    { type: 'system', content: 'All systems operational. 🟢' },
  ],
  secret: [
    { type: 'ascii', content: '' },
    { type: 'ascii', content: '  ██████╗ ██╗      ' },
    { type: 'ascii', content: '  ██╔══██╗██║      ' },
    { type: 'ascii', content: '  ██║  ██║██║      ' },
    { type: 'ascii', content: '  ██║  ██║██║      ' },
    { type: 'ascii', content: '  ██████╔╝███████╗ ' },
    { type: 'ascii', content: '  ╚═════╝ ╚══════╝ ' },
    { type: 'ascii', content: '' },
    { type: 'system', content: 'You found the secret. 🎉' },
    { type: 'output', content: '' },
    { type: 'output', content: 'This portfolio was built with:' },
    { type: 'output', content: '  React + Three.js + 9 years of' },
    { type: 'output', content: '  obsessive attention to systems.' },
    { type: 'output', content: '' },
    { type: 'output', content: 'Fun fact: I optimized a SQL query' },
    { type: 'output', content: '  from 340ms to 12ms once. That\'s' },
    { type: 'output', content: '  the kind of detail I bring. 🔧' },
    { type: 'output', content: '' },
    { type: 'system', content: 'Let\'s build something → davidslt21@gmail.com' },
  ],
}

const WELCOME: TerminalLine[] = [
  { type: 'ascii', content: '╔══════════════════════════════════════════╗' },
  { type: 'ascii', content: '║   david.lopez@fintech-systems ~ $       ║' },
  { type: 'ascii', content: '║   Senior Engineer · 9+ yrs · Fintech    ║' },
  { type: 'ascii', content: '╚══════════════════════════════════════════╝' },
  { type: 'output', content: '' },
  { type: 'system', content: 'Welcome to my hidden terminal. 🖥️' },
  { type: 'output', content: 'Type "help" to see available commands.' },
  { type: 'output', content: '' },
]

export default function TerminalEasterEgg() {
  const [open, setOpen] = useState(false)
  const [lines, setLines] = useState<TerminalLine[]>(WELCOME)
  const [input, setInput] = useState('')
  const [history, setHistory] = useState<string[]>([])
  const [historyIdx, setHistoryIdx] = useState(-1)
  const inputRef = useRef<HTMLInputElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)

  const executeCommand = useCallback(
    (cmd: string) => {
      const trimmed = cmd.trim().toLowerCase()

      const inputLine: TerminalLine = { type: 'input', content: `$ ${cmd}` }

      if (trimmed === 'clear') {
        setLines(WELCOME)
        return
      }

      if (trimmed === 'exit') {
        setOpen(false)
        return
      }

      const output = COMMANDS[trimmed]
      if (output) {
        setLines((prev) => [...prev, inputLine, ...output, { type: 'output', content: '' }])
      } else if (trimmed === '') {
        setLines((prev) => [...prev, inputLine])
      } else {
        setLines((prev) => [
          ...prev,
          inputLine,
          { type: 'error', content: `command not found: ${trimmed}. Type "help" for options.` },
          { type: 'output', content: '' },
        ])
      }

      if (trimmed) {
        setHistory((prev) => [...prev, trimmed])
        setHistoryIdx(-1)
      }
    },
    []
  )

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.shiftKey && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setOpen((prev) => !prev)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  useEffect(() => {
    if (open && inputRef.current) {
      inputRef.current.focus()
    }
  }, [open])

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [lines])

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      executeCommand(input)
      setInput('')
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      if (history.length > 0) {
        const idx = historyIdx === -1 ? history.length - 1 : Math.max(0, historyIdx - 1)
        setHistoryIdx(idx)
        setInput(history[idx])
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      if (historyIdx >= 0) {
        const idx = historyIdx + 1
        if (idx >= history.length) {
          setHistoryIdx(-1)
          setInput('')
        } else {
          setHistoryIdx(idx)
          setInput(history[idx])
        }
      }
    }
  }

  const lineColor = (type: TerminalLine['type']) => {
    switch (type) {
      case 'input': return 'text-electric-blue'
      case 'system': return 'text-matrix-green'
      case 'error': return 'text-red-400'
      case 'ascii': return 'text-accent-purple'
      default: return 'text-text-secondary'
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className="fixed bottom-6 right-6 z-[200] w-[min(600px,calc(100vw-3rem))]"
          onClick={() => inputRef.current?.focus()}
        >
          <div className="bg-[#0d0d14] border border-dark-border rounded-xl overflow-hidden shadow-2xl shadow-black/50">
            <div className="flex items-center justify-between px-4 py-2.5 bg-dark-surface border-b border-dark-border">
              <div className="flex items-center gap-2">
                <div className="flex gap-1.5">
                  <button
                    onClick={() => setOpen(false)}
                    className="w-3 h-3 rounded-full bg-red-500/80 hover:bg-red-500 transition-colors"
                  />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                </div>
                <span className="text-xs font-mono text-text-muted ml-2">
                  david.lopez@fintech-systems
                </span>
              </div>
              <span className="text-[10px] font-mono text-text-muted">
                ⌘⇧K to toggle
              </span>
            </div>

            <div
              ref={scrollRef}
              className="p-4 h-80 overflow-y-auto font-mono text-sm leading-relaxed"
            >
              {lines.map((line, i) => (
                <div key={i} className={`${lineColor(line.type)} whitespace-pre`}>
                  {line.content}
                </div>
              ))}

              <div className="flex items-center gap-2 mt-1">
                <span className="text-matrix-green">$</span>
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  className="flex-1 bg-transparent text-text-primary outline-none caret-electric-blue font-mono text-sm"
                  spellCheck={false}
                  autoComplete="off"
                />
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
