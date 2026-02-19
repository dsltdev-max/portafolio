import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SectionTitle from '../components/ui/SectionTitle'
import TiltCard from '../components/ui/TiltCard'
import { projects } from '../data/portfolio'

const categoryFilters = [
  { key: 'all', label: 'Todos' },
  { key: 'fintech', label: 'Fintech' },
  { key: 'system', label: 'Sistemas' },
  { key: 'api', label: 'APIs' },
  { key: 'app', label: 'Apps' },
]

const categoryIcons: Record<string, string> = {
  fintech: '🏦',
  system: '⚙️',
  api: '🔗',
  app: '📱',
}

function ProjectCard({ project, index }: { project: (typeof projects)[0]; index: number }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <TiltCard className="group h-full" tiltStrength={6}>
        <article className="relative bg-dark-surface border border-dark-border rounded-xl overflow-hidden hover:border-electric-blue/40 transition-all duration-500 h-full">
          <div className="absolute inset-0 bg-gradient-to-br from-electric-blue/5 to-matrix-green/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

          <div className="relative p-6">
            <div className="flex items-start justify-between mb-4">
              <span className="text-2xl">{categoryIcons[project.category]}</span>
              {project.featured && (
                <span className="px-2 py-0.5 text-[10px] font-mono font-medium text-matrix-green bg-matrix-green/10 border border-matrix-green/20 rounded-full">
                  FEATURED
                </span>
              )}
            </div>

            <h3 className="text-xl font-bold text-text-primary mb-2 group-hover:text-electric-blue transition-colors duration-300">
              {project.title}
            </h3>

            <p className="text-sm text-text-secondary leading-relaxed mb-6">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-2 mb-6">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="px-2.5 py-1 text-[11px] font-mono text-text-muted bg-dark-card border border-dark-border rounded-md group-hover:border-dark-border/80 transition-colors"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="flex items-center gap-4 pt-4 border-t border-dark-border">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-text-muted hover:text-electric-blue transition-colors font-mono"
                >
                  {'<code />'}
                </a>
              )}
              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-text-muted hover:text-matrix-green transition-colors font-mono"
                >
                  {'→ demo'}
                </a>
              )}
              {!project.github && !project.link && (
                <span className="text-xs text-text-muted font-mono italic">
                  Proyecto corporativo
                </span>
              )}
            </div>
          </div>

          <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-electric-blue/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        </article>
      </TiltCard>
    </motion.div>
  )
}

export default function Projects() {
  const [filter, setFilter] = useState('all')

  const filtered =
    filter === 'all' ? projects : projects.filter((p) => p.category === filter)

  return (
    <section id="projects" className="py-24 md:py-32 relative">
      <div className="mx-auto max-w-6xl px-6">
        <SectionTitle
          tag="// proyectos"
          title="Sistemas en Producción"
          subtitle="Arquitectura real en entornos financieros de alta criticidad."
        />

        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categoryFilters.map((cat) => (
            <motion.button
              key={cat.key}
              onClick={() => setFilter(cat.key)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-4 py-2 text-sm font-mono rounded-lg border transition-all duration-300 ${
                filter === cat.key
                  ? 'bg-electric-blue/10 border-electric-blue text-electric-blue'
                  : 'bg-transparent border-dark-border text-text-muted hover:border-text-muted'
              }`}
            >
              {cat.label}
            </motion.button>
          ))}
        </div>

        <motion.div layout className="grid md:grid-cols-2 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
